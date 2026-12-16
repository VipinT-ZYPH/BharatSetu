from app.schemas import (
    EligibilityMatch,
    EligibilityProfile,
    EligibilityResponse,
    SchemeResponse,
)


def _format_inr(value: int) -> str:
    digits = str(value)
    if len(digits) <= 3:
        return digits
    last_three = digits[-3:]
    preceding = digits[:-3]
    groups: list[str] = []
    while preceding:
        groups.insert(0, preceding[-2:])
        preceding = preceding[:-2]
    return ",".join([*groups, last_three])


def evaluate_eligibility(
    schemes: list[SchemeResponse], profile: EligibilityProfile
) -> EligibilityResponse:
    matches: list[EligibilityMatch] = []

    for scheme in schemes:
        rules = scheme.eligibility_rules
        matched: list[str] = []
        notes: list[str] = []
        disqualified = False
        score = 45

        if scheme.applicable_state != "All India":
            if scheme.applicable_state.casefold() != profile.state.casefold():
                disqualified = True
            else:
                matched.append(f"Resident of {profile.state}")
                score += 18
        else:
            matched.append("Applicable across All India")
            score += 10

        senior_health = scheme.id == "ayushman-bharat-pmjay" and profile.age >= 70
        if senior_health:
            matched.append("Universal senior citizen coverage (Age 70+)")
            score += 25
        else:
            if rules.min_age is not None and profile.age < rules.min_age:
                disqualified = True
            if rules.max_age is not None and profile.age > rules.max_age:
                disqualified = True
            if not disqualified and (
                rules.min_age is not None or rules.max_age is not None
            ):
                matched.append(f"Age {profile.age} falls within scheme age criteria")
                score += 10

        if rules.genders and "All" not in rules.genders:
            if profile.gender not in rules.genders:
                disqualified = True
            else:
                matched.append(f"Targeted support for {profile.gender} beneficiaries")
                score += 14

        if not senior_health and rules.max_annual_income_inr is not None:
            if profile.annual_income_inr > rules.max_annual_income_inr:
                disqualified = True
            else:
                matched.append(
                    "Annual income within ₹"
                    f"{_format_inr(rules.max_annual_income_inr)} threshold"
                )
                score += 15

        if rules.residence and "All" not in rules.residence:
            if profile.residence not in rules.residence:
                disqualified = True
            else:
                matched.append(f"Matches {profile.residence} area eligibility")
                score += 12

        if rules.occupations:
            if profile.occupation in rules.occupations:
                matched.append(f"Occupation match: {profile.occupation}")
                score += 18
            elif rules.requires_business_intent and profile.needs_business_loan:
                matched.append("Matches business / entrepreneurship financing requirement")
                score += 14
            elif rules.requires_student_status and profile.occupation != "Student":
                disqualified = True
            else:
                score -= 10

        if rules.requires_landholding:
            if profile.owns_agricultural_land:
                matched.append("Agricultural landholding confirmed")
                score += 14
            elif profile.occupation == "Farmer":
                notes.append(
                    "Requires cultivable land record (7/12 or Khatauni) in family name."
                )
            else:
                disqualified = True

        if (
            rules.requires_business_intent
            and not profile.needs_business_loan
            and profile.occupation != "Self-Employed / Entrepreneur"
        ):
            score -= 12

        if scheme.category == "Housing" and profile.needs_housing_support:
            matched.append("Matches housing assistance priority")
            score += 15

        if rules.social_categories and "All" not in rules.social_categories:
            if profile.social_category in rules.social_categories:
                matched.append(f"Eligible social category ({profile.social_category})")
                score += 10
            elif scheme.id == "standup-india" and profile.gender == "Female":
                matched.append("Eligible under Women Entrepreneur quota")
                score += 10
            else:
                disqualified = True

        if not disqualified and score >= 55:
            matches.append(
                EligibilityMatch(
                    scheme=scheme,
                    match_score=min(99, max(58, round(score))),
                    matched_criteria=matched,
                    advisory_notes=notes,
                )
            )

    matches.sort(key=lambda match: match.match_score, reverse=True)
    return EligibilityResponse(total_matches=len(matches), matches=matches)
