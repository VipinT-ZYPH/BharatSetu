from app.models import Scheme
from app.schemas import LanguageCode, LocalizedSchemeText, SchemeResponse

LANGUAGES: tuple[LanguageCode, ...] = ("en", "hi", "mr")
LOCALIZED_FIELDS = (
    "title",
    "short_description",
    "benefit_headline",
    "full_description",
    "eligibility_criteria",
    "benefits",
    "required_documents",
    "application_procedure",
)


def scheme_response_for_language(
    scheme: Scheme, language: LanguageCode = "en"
) -> SchemeResponse:
    response = SchemeResponse.model_validate(scheme)
    raw_translations = scheme.translations or {}
    translations: dict[LanguageCode, LocalizedSchemeText] = {}

    for code in LANGUAGES:
        raw_text = raw_translations.get(code)
        localized = response.translations.get(code)
        if raw_text is None or localized is None:
            translations[code] = LocalizedSchemeText(verification_status="missing")
            continue

        status = raw_text.get(
            "verificationStatus",
            raw_text.get(
                "verification_status",
                "verified" if code == "en" else "unverified",
            ),
        )
        source_url = localized.source_url or (
            scheme.official_url if code == "en" else None
        )
        last_verified_date = localized.last_verified_date or (
            scheme.last_verified_date if code == "en" else None
        )
        if status == "verified" and (not source_url or not last_verified_date):
            status = "unverified"
        translations[code] = localized.model_copy(
            update={
                "verification_status": status,
                "source_url": source_url,
                "last_verified_date": last_verified_date,
            }
        )

    selected = translations[language]
    updates = {"translations": translations}
    if language != "en":
        updates.update(
            {
                field: value
                for field in LOCALIZED_FIELDS
                if (value := getattr(selected, field)) is not None
            }
        )
    return response.model_copy(update=updates)
