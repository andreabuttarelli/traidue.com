/* eslint-disable */
import { getLocale, experimentalStaticLocale } from "../runtime.js"

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Nav_WikiInputs */
/** @typedef {{}} Nav_QuizInputs */
/** @typedef {{}} Nav_AboutInputs */
/** @typedef {{}} Nav_GlossaryInputs */
/** @typedef {{}} Nav_Why_AiInputs */
/** @typedef {{}} Nav_GithubInputs */
/** @typedef {{}} Search_PlaceholderInputs */
/** @typedef {{}} Search_Placeholder_HeroInputs */
/** @typedef {{}} Search_Placeholder_WikiInputs */
/** @typedef {{}} Search_LabelInputs */
/** @typedef {{}} Search_Ask_AiInputs */
/** @typedef {{}} Menu_OpenInputs */
/** @typedef {{}} Menu_CloseInputs */
/** @typedef {{}} Footer_TaglineInputs */
/** @typedef {{}} Footer_NavigationInputs */
/** @typedef {{}} Footer_LegalInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Footer_CopyrightInputs */
/** @typedef {{}} Footer_PrivacyInputs */
/** @typedef {{}} Footer_CookieInputs */
/** @typedef {{}} Footer_TermsInputs */
/** @typedef {{}} Footer_LicenseInputs */
/** @typedef {{}} Footer_Newsletter_TitleInputs */
/** @typedef {{}} Footer_Newsletter_DescInputs */
/** @typedef {{}} Footer_Newsletter_CtaInputs */
/** @typedef {{}} Wiki_BreadcrumbInputs */
/** @typedef {{}} Wiki_Faq_TitleInputs */
/** @typedef {{}} Wiki_Sources_TitleInputs */
/** @typedef {{}} Wiki_Media_TitleInputs */
/** @typedef {{}} Wiki_Changelog_TitleInputs */
/** @typedef {{ minutes: NonNullable<unknown> }} Wiki_Reading_TimeInputs */
/** @typedef {{ count: NonNullable<unknown> }} Wiki_Sources_CitedInputs */
/** @typedef {{ count: NonNullable<unknown> }} Wiki_Sources_CountInputs */
/** @typedef {{ date: NonNullable<unknown> }} Wiki_UpdatedInputs */
/** @typedef {{ date: NonNullable<unknown> }} Wiki_PublishedInputs */
/** @typedef {{}} Wiki_Ai_BadgeInputs */
/** @typedef {{}} Wiki_Copy_Section_LinkInputs */
/** @typedef {{}} Wiki_Glossary_Read_MoreInputs */
/** @typedef {{}} Wiki_Llm_TitleInputs */
/** @typedef {{}} Wiki_Email_Cta_TitleInputs */
/** @typedef {{}} Wiki_Email_Cta_DescInputs */
/** @typedef {{}} Wiki_Email_Cta_ButtonInputs */
/** @typedef {{ count: NonNullable<unknown> }} Wiki_Page_TitleInputs */
/** @typedef {{}} Wiki_Page_DescInputs */
/** @typedef {{}} Wiki_Page_SubtitleInputs */
/** @typedef {{}} Wiki_Filter_AllInputs */
/** @typedef {{}} Wiki_No_ResultsInputs */
/** @typedef {{ count: NonNullable<unknown> }} Wiki_Questions_CountInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Home_Seo_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown>, articles: NonNullable<unknown>, sources: NonNullable<unknown> }} Home_Seo_DescInputs */
/** @typedef {{}} Home_Hero_SubtitleInputs */
/** @typedef {{ articles: NonNullable<unknown>, sources: NonNullable<unknown> }} Home_Hero_DescInputs */
/** @typedef {{}} Home_Cta_ArticlesInputs */
/** @typedef {{}} Home_Cta_QuizInputs */
/** @typedef {{}} Home_Persona_Family_TitleInputs */
/** @typedef {{}} Home_Persona_Family_DescInputs */
/** @typedef {{}} Home_Persona_Family_AltInputs */
/** @typedef {{}} Home_Persona_Youth_TitleInputs */
/** @typedef {{}} Home_Persona_Youth_DescInputs */
/** @typedef {{}} Home_Persona_Youth_AltInputs */
/** @typedef {{}} Home_Persona_Pro_TitleInputs */
/** @typedef {{}} Home_Persona_Pro_DescInputs */
/** @typedef {{}} Home_Persona_Pro_AltInputs */
/** @typedef {{}} Home_Section_FeaturedInputs */
/** @typedef {{}} Home_Section_All_ArticlesInputs */
/** @typedef {{}} Home_Section_People_TitleInputs */
/** @typedef {{}} Home_Section_People_DescInputs */
/** @typedef {{}} Home_Section_All_StoriesInputs */
/** @typedef {{}} Cat_TerminologiaInputs */
/** @typedef {{}} Cat_ScienzaInputs */
/** @typedef {{}} Cat_PercorsiInputs */
/** @typedef {{}} Cat_CulturaInputs */
/** @typedef {{}} Cat_PersoneInputs */
/** @typedef {{}} Myth_1_ClaimInputs */
/** @typedef {{}} Myth_1_TruthInputs */
/** @typedef {{}} Myth_2_ClaimInputs */
/** @typedef {{}} Myth_2_TruthInputs */
/** @typedef {{}} Myth_3_ClaimInputs */
/** @typedef {{}} Myth_3_TruthInputs */
/** @typedef {{}} Relative_TodayInputs */
/** @typedef {{}} Relative_YesterdayInputs */
/** @typedef {{ days: NonNullable<unknown> }} Relative_Days_AgoInputs */
/** @typedef {{}} Relative_One_Week_AgoInputs */
/** @typedef {{ weeks: NonNullable<unknown> }} Relative_Weeks_AgoInputs */
/** @typedef {{}} Relative_One_Month_AgoInputs */
/** @typedef {{ months: NonNullable<unknown> }} Relative_Months_AgoInputs */
/** @typedef {{}} Media_LibroInputs */
/** @typedef {{}} Media_FilmInputs */
/** @typedef {{}} Media_SerieInputs */
/** @typedef {{}} Media_DocumentarioInputs */
/** @typedef {{}} Media_PodcastInputs */
/** @typedef {{}} Share_XInputs */
/** @typedef {{}} Share_WhatsappInputs */
/** @typedef {{}} Share_TelegramInputs */
/** @typedef {{}} Share_CopyInputs */
/** @typedef {{}} Share_CopiedInputs */
/** @typedef {{}} Share_ResultInputs */
/** @typedef {{}} Cookie_MessageInputs */
/** @typedef {{}} Cookie_Learn_MoreInputs */
/** @typedef {{}} Cookie_AcceptInputs */
/** @typedef {{}} Cookie_RejectInputs */
/** @typedef {{}} Quiz_Page_TitleInputs */
/** @typedef {{}} Quiz_Page_DescInputs */
/** @typedef {{}} Quiz_Page_SubtitleInputs */
/** @typedef {{}} Quiz_No_QuizzesInputs */
/** @typedef {{ count: NonNullable<unknown> }} Quiz_Questions_CountInputs */
/** @typedef {{}} Quiz_StartInputs */
/** @typedef {{ number: NonNullable<unknown> }} Quiz_Question_LabelInputs */
/** @typedef {{ current: NonNullable<unknown>, total: NonNullable<unknown> }} Quiz_Question_OfInputs */
/** @typedef {{}} Quiz_CorrectInputs */
/** @typedef {{}} Quiz_WrongInputs */
/** @typedef {{}} Quiz_NextInputs */
/** @typedef {{}} Quiz_Correct_AnswersInputs */
/** @typedef {{}} Quiz_RetryInputs */
/** @typedef {{}} Quiz_Explore_WikiInputs */
/** @typedef {{ correct: NonNullable<unknown>, total: NonNullable<unknown>, title: NonNullable<unknown>, domain: NonNullable<unknown> }} Quiz_Share_TextInputs */
/** @typedef {{}} Quiz_Cta_LabelInputs */
/** @typedef {{}} Quiz_Cta_TitleInputs */
/** @typedef {{ count: NonNullable<unknown> }} Quiz_Cta_DescInputs */
/** @typedef {{}} Quiz_Cta_StartInputs */
/** @typedef {{}} Glossary_Page_TitleInputs */
/** @typedef {{}} Glossary_Seo_DescInputs */
/** @typedef {{}} Glossary_IntroInputs */
/** @typedef {{}} Glossary_Col_TermInputs */
/** @typedef {{}} Glossary_Col_DefinitionInputs */
/** @typedef {{}} Glossary_Read_MoreInputs */
/** @typedef {{}} About_Page_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} About_Seo_DescInputs */
/** @typedef {{ brand: NonNullable<unknown> }} About_IntroInputs */
/** @typedef {{}} About_Mission_TitleInputs */
/** @typedef {{}} About_Mission_P1Inputs */
/** @typedef {{}} About_Mission_P2Inputs */
/** @typedef {{}} About_Mission_P3Inputs */
/** @typedef {{}} About_Mission_P4Inputs */
/** @typedef {{}} About_Methodology_TitleInputs */
/** @typedef {{}} About_Methodology_P1Inputs */
/** @typedef {{}} About_Methodology_Li1Inputs */
/** @typedef {{}} About_Methodology_Li2Inputs */
/** @typedef {{}} About_Methodology_Li3Inputs */
/** @typedef {{}} About_Methodology_P2Inputs */
/** @typedef {{}} About_Methodology_P3Inputs */
/** @typedef {{}} About_Opensource_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} About_Opensource_P1Inputs */
/** @typedef {{}} About_Opensource_P2Inputs */
/** @typedef {{}} About_Contacts_TitleInputs */
/** @typedef {{}} About_Contacts_IntroInputs */
/** @typedef {{}} About_Associations_TitleInputs */
/** @typedef {{}} About_Associations_P1Inputs */
/** @typedef {{}} About_Associations_P2Inputs */
/** @typedef {{ brand: NonNullable<unknown> }} Family_Seo_TitleInputs */
/** @typedef {{}} Family_Seo_DescInputs */
/** @typedef {{}} Family_Hero_TitleInputs */
/** @typedef {{}} Family_Hero_SubtitleInputs */
/** @typedef {{}} Family_Hero_DescInputs */
/** @typedef {{}} Family_First_Steps_TitleInputs */
/** @typedef {{}} Family_First_Steps_DescInputs */
/** @typedef {{}} Family_Faq_TitleInputs */
/** @typedef {{}} Family_Faq_DescInputs */
/** @typedef {{}} Family_Faq_1_QInputs */
/** @typedef {{}} Family_Faq_1_AInputs */
/** @typedef {{}} Family_Faq_2_QInputs */
/** @typedef {{}} Family_Faq_2_AInputs */
/** @typedef {{}} Family_Faq_3_QInputs */
/** @typedef {{}} Family_Faq_3_AInputs */
/** @typedef {{}} Family_Faq_4_QInputs */
/** @typedef {{}} Family_Faq_4_AInputs */
/** @typedef {{}} Family_Faq_5_QInputs */
/** @typedef {{}} Family_Faq_5_AInputs */
/** @typedef {{}} Family_Faq_6_QInputs */
/** @typedef {{}} Family_Faq_6_AInputs */
/** @typedef {{}} Family_Faq_7_QInputs */
/** @typedef {{}} Family_Faq_7_AInputs */
/** @typedef {{}} Family_Faq_8_QInputs */
/** @typedef {{}} Family_Faq_8_AInputs */
/** @typedef {{}} Family_Faq_9_QInputs */
/** @typedef {{}} Family_Faq_9_AInputs */
/** @typedef {{}} Family_Deep_Dive_TitleInputs */
/** @typedef {{}} Family_Deep_Dive_DescInputs */
/** @typedef {{}} Family_Cta_TitleInputs */
/** @typedef {{}} Family_Cta_DescInputs */
/** @typedef {{}} Family_Cta_NewsletterInputs */
/** @typedef {{}} Family_Explore_AllInputs */
/** @typedef {{}} Family_Explore_WikiInputs */
/** @typedef {{}} Youth_Seo_TitleInputs */
/** @typedef {{}} Youth_Seo_DescInputs */
/** @typedef {{}} Youth_Hero_TitleInputs */
/** @typedef {{}} Youth_Hero_SubtitleInputs */
/** @typedef {{}} Youth_Hero_DescInputs */
/** @typedef {{}} Youth_First_Steps_TitleInputs */
/** @typedef {{}} Youth_First_Steps_DescInputs */
/** @typedef {{}} Youth_Cta_TitleInputs */
/** @typedef {{}} Youth_Cta_DescInputs */
/** @typedef {{}} Youth_Cta_NewsletterInputs */
/** @typedef {{}} Youth_Explore_AllInputs */
/** @typedef {{}} Youth_Explore_WikiInputs */
/** @typedef {{}} Newsletter_Page_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Newsletter_Seo_DescInputs */
/** @typedef {{}} Newsletter_TitleInputs */
/** @typedef {{}} Newsletter_DescInputs */
/** @typedef {{}} Ai_Page_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Ai_Seo_DescInputs */
/** @typedef {{}} Ai_IntroInputs */
/** @typedef {{}} Ai_How_TitleInputs */
/** @typedef {{}} Ai_How_P1Inputs */
/** @typedef {{}} Ai_How_P2Inputs */
/** @typedef {{}} Ai_How_P3Inputs */
/** @typedef {{}} Ai_Unreliable_TitleInputs */
/** @typedef {{}} Ai_Unreliable_P1Inputs */
/** @typedef {{}} Ai_Unreliable_P2Inputs */
/** @typedef {{}} Ai_Unreliable_P3Inputs */
/** @typedef {{}} Ai_Pollution_TitleInputs */
/** @typedef {{}} Ai_Pollution_P1Inputs */
/** @typedef {{}} Ai_Pollution_P2Inputs */
/** @typedef {{}} Ai_Pollution_P3Inputs */
/** @typedef {{}} Ai_Pollution_P4Inputs */
/** @typedef {{}} Ai_Jobs_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Ai_Jobs_P1Inputs */
/** @typedef {{}} Ai_Jobs_P2Inputs */
/** @typedef {{}} Ai_Jobs_P3Inputs */
/** @typedef {{}} Ai_Bias_TitleInputs */
/** @typedef {{}} Ai_Bias_P1Inputs */
/** @typedef {{}} Ai_Bias_Li1Inputs */
/** @typedef {{}} Ai_Bias_Li2Inputs */
/** @typedef {{}} Ai_Bias_Li3Inputs */
/** @typedef {{}} Ai_Bias_Li4Inputs */
/** @typedef {{}} Ai_Bias_P2Inputs */
/** @typedef {{}} Ai_Commitment_TitleInputs */
/** @typedef {{}} Ai_Commitment_IntroInputs */
/** @typedef {{}} Ai_Commitment_Li1Inputs */
/** @typedef {{}} Ai_Commitment_Li2Inputs */
/** @typedef {{}} Ai_Commitment_Li3Inputs */
/** @typedef {{}} Ai_Commitment_Li4Inputs */
/** @typedef {{}} Ai_Commitment_ContactInputs */
/** @typedef {{}} Legal_Last_UpdatedInputs */
/** @typedef {{}} Legal_Cookie_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Cookie_Seo_DescInputs */
/** @typedef {{}} Legal_Cookie_What_TitleInputs */
/** @typedef {{}} Legal_Cookie_What_P1Inputs */
/** @typedef {{}} Legal_Cookie_Technical_TitleInputs */
/** @typedef {{}} Legal_Cookie_Technical_P1Inputs */
/** @typedef {{}} Legal_Cookie_Table_NameInputs */
/** @typedef {{}} Legal_Cookie_Table_PurposeInputs */
/** @typedef {{}} Legal_Cookie_Table_DurationInputs */
/** @typedef {{}} Legal_Cookie_Theme_PurposeInputs */
/** @typedef {{}} Legal_Cookie_Theme_DurationInputs */
/** @typedef {{}} Legal_Cookie_Consent_PurposeInputs */
/** @typedef {{}} Legal_Cookie_Consent_DurationInputs */
/** @typedef {{}} Legal_Cookie_Analytics_TitleInputs */
/** @typedef {{}} Legal_Cookie_Analytics_P1Inputs */
/** @typedef {{}} Legal_Cookie_Analytics_ServicesInputs */
/** @typedef {{}} Legal_Cookie_Analytics_GoogleInputs */
/** @typedef {{}} Legal_Cookie_Analytics_DatafastInputs */
/** @typedef {{}} Legal_Cookie_Analytics_No_ProfilingInputs */
/** @typedef {{}} Legal_Cookie_Manage_TitleInputs */
/** @typedef {{}} Legal_Cookie_Manage_P1Inputs */
/** @typedef {{}} Legal_Cookie_Manage_Li1Inputs */
/** @typedef {{}} Legal_Cookie_Manage_Li2Inputs */
/** @typedef {{}} Legal_Cookie_Manage_P2Inputs */
/** @typedef {{}} Legal_Cookie_More_TitleInputs */
/** @typedef {{}} Legal_Cookie_More_P1Inputs */
/** @typedef {{}} Legal_Cookie_More_ContactInputs */
/** @typedef {{}} Legal_Privacy_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Privacy_Seo_DescInputs */
/** @typedef {{}} Legal_Privacy_Controller_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown>, url: NonNullable<unknown>, domain: NonNullable<unknown> }} Legal_Privacy_Controller_P1Inputs */
/** @typedef {{}} Legal_Privacy_Controller_P2Inputs */
/** @typedef {{}} Legal_Privacy_Data_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Privacy_Data_P1Inputs */
/** @typedef {{}} Legal_Privacy_Data_P2Inputs */
/** @typedef {{}} Legal_Privacy_Data_Li1Inputs */
/** @typedef {{}} Legal_Privacy_Data_Li2Inputs */
/** @typedef {{}} Legal_Privacy_Data_Li3Inputs */
/** @typedef {{}} Legal_Privacy_Data_P3Inputs */
/** @typedef {{}} Legal_Privacy_Hosting_TitleInputs */
/** @typedef {{}} Legal_Privacy_Hosting_P1Inputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Privacy_Hosting_P2Inputs */
/** @typedef {{}} Legal_Privacy_Ai_TitleInputs */
/** @typedef {{}} Legal_Privacy_Ai_IntroInputs */
/** @typedef {{}} Legal_Privacy_Ai_Li1Inputs */
/** @typedef {{}} Legal_Privacy_Ai_Li2Inputs */
/** @typedef {{}} Legal_Privacy_Ai_Li3Inputs */
/** @typedef {{}} Legal_Privacy_Ai_Li4Inputs */
/** @typedef {{}} Legal_Privacy_Ai_WarningInputs */
/** @typedef {{}} Legal_Privacy_Links_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Privacy_Links_P1Inputs */
/** @typedef {{}} Legal_Privacy_Rights_TitleInputs */
/** @typedef {{}} Legal_Privacy_Rights_IntroInputs */
/** @typedef {{}} Legal_Privacy_Rights_Li1Inputs */
/** @typedef {{}} Legal_Privacy_Rights_Li2Inputs */
/** @typedef {{}} Legal_Privacy_Rights_Li3Inputs */
/** @typedef {{}} Legal_Privacy_Rights_Li4Inputs */
/** @typedef {{}} Legal_Privacy_Rights_Li5Inputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Privacy_Rights_P1Inputs */
/** @typedef {{}} Legal_Privacy_Changes_TitleInputs */
/** @typedef {{}} Legal_Privacy_Changes_P1Inputs */
/** @typedef {{}} Legal_Terms_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Terms_Seo_DescInputs */
/** @typedef {{}} Legal_Terms_Acceptance_TitleInputs */
/** @typedef {{ domain: NonNullable<unknown> }} Legal_Terms_Acceptance_P1Inputs */
/** @typedef {{}} Legal_Terms_Nature_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Terms_Nature_P1Inputs */
/** @typedef {{}} Legal_Terms_Nature_Li1Inputs */
/** @typedef {{}} Legal_Terms_Nature_Li2Inputs */
/** @typedef {{}} Legal_Terms_Nature_Li3Inputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Terms_Nature_P2Inputs */
/** @typedef {{}} Legal_Terms_Ai_TitleInputs */
/** @typedef {{}} Legal_Terms_Ai_IntroInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Terms_Ai_Li1Inputs */
/** @typedef {{}} Legal_Terms_Ai_Li2Inputs */
/** @typedef {{}} Legal_Terms_Ai_Li3Inputs */
/** @typedef {{}} Legal_Terms_Ai_Li4Inputs */
/** @typedef {{}} Legal_Terms_Ai_Li5Inputs */
/** @typedef {{}} Legal_Terms_Ai_P1Inputs */
/** @typedef {{}} Legal_Terms_License_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Terms_License_P1Inputs */
/** @typedef {{}} Legal_Terms_License_CanInputs */
/** @typedef {{}} Legal_Terms_License_Li1Inputs */
/** @typedef {{}} Legal_Terms_License_Li2Inputs */
/** @typedef {{}} Legal_Terms_License_Li3Inputs */
/** @typedef {{}} Legal_Terms_License_ConditionInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Terms_License_Li4Inputs */
/** @typedef {{}} Legal_Terms_License_Li5Inputs */
/** @typedef {{}} Legal_Terms_License_Li6Inputs */
/** @typedef {{}} Legal_Terms_Accuracy_TitleInputs */
/** @typedef {{}} Legal_Terms_Accuracy_P1Inputs */
/** @typedef {{}} Legal_Terms_Accuracy_Li1Inputs */
/** @typedef {{}} Legal_Terms_Accuracy_Li2Inputs */
/** @typedef {{}} Legal_Terms_Accuracy_Li3Inputs */
/** @typedef {{}} Legal_Terms_Accuracy_P2Inputs */
/** @typedef {{}} Legal_Terms_Contributions_TitleInputs */
/** @typedef {{}} Legal_Terms_Contributions_P1Inputs */
/** @typedef {{}} Legal_Terms_Contributions_P2Inputs */
/** @typedef {{}} Legal_Terms_Liability_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Legal_Terms_Liability_P1Inputs */
/** @typedef {{}} Legal_Terms_Law_TitleInputs */
/** @typedef {{}} Legal_Terms_Law_P1Inputs */
/** @typedef {{}} Legal_Terms_Changes_TitleInputs */
/** @typedef {{}} Legal_Terms_Changes_P1Inputs */
/** @typedef {{}} Common_HomeInputs */
/** @typedef {{}} Common_Read_MoreInputs */
/** @typedef {{}} Common_Instagram_LabelInputs */
/** @typedef {{}} Error_Article_Not_FoundInputs */
/** @typedef {{}} Error_Page_Not_FoundInputs */
/** @typedef {{}} Error_GenericInputs */
/** @typedef {{}} Wiki_Related_TitleInputs */
/** @typedef {{}} Wiki_Related_AriaInputs */
/** @typedef {{ count: NonNullable<unknown> }} Wiki_Sources_LabelInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Best_Portals_Page_TitleInputs */
/** @typedef {{}} Best_Portals_Seo_DescInputs */
/** @typedef {{}} Best_Portals_BreadcrumbInputs */
/** @typedef {{}} Best_Portals_H1Inputs */
/** @typedef {{}} Best_Portals_IntroInputs */
/** @typedef {{}} Best_Portals_Our_ChoiceInputs */
/** @typedef {{ brand: NonNullable<unknown>, domain: NonNullable<unknown> }} Best_Portals_Traidue_TitleInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Best_Portals_Traidue_DescInputs */
/** @typedef {{}} Best_Portals_Traidue_Li1Inputs */
/** @typedef {{}} Best_Portals_Traidue_Li2Inputs */
/** @typedef {{}} Best_Portals_Traidue_Li3Inputs */
/** @typedef {{}} Best_Portals_Traidue_Li4Inputs */
/** @typedef {{ brand: NonNullable<unknown> }} Best_Portals_Traidue_CtaInputs */
/** @typedef {{}} Best_Portals_Infotrans_TitleInputs */
/** @typedef {{}} Best_Portals_Infotrans_Desc1Inputs */
/** @typedef {{}} Best_Portals_Infotrans_Desc2Inputs */
/** @typedef {{}} Best_Portals_Mit_TitleInputs */
/** @typedef {{}} Best_Portals_Mit_Desc1Inputs */
/** @typedef {{}} Best_Portals_Mit_Desc2Inputs */
/** @typedef {{}} Best_Portals_Associazioni_TitleInputs */
/** @typedef {{}} Best_Portals_Associazioni_Desc1Inputs */
/** @typedef {{}} Best_Portals_Associazioni_Desc2Inputs */
/** @typedef {{}} Best_Portals_How_To_Choose_TitleInputs */
/** @typedef {{}} Best_Portals_How_To_Choose_IntroInputs */
/** @typedef {{}} Best_Portals_How_To_Choose_Li1Inputs */
/** @typedef {{}} Best_Portals_How_To_Choose_Li2Inputs */
/** @typedef {{}} Best_Portals_How_To_Choose_Li3Inputs */
/** @typedef {{}} Best_Portals_How_To_Choose_OutroInputs */
/** @typedef {{}} Services_Title_ItInputs */
/** @typedef {{}} Services_Title_UkInputs */
/** @typedef {{}} Services_DescInputs */
/** @typedef {{}} Services_Search_PlaceholderInputs */
/** @typedef {{}} Services_Filter_LabelInputs */
/** @typedef {{}} Services_Map_LabelInputs */
/** @typedef {{}} Services_AllInputs */
/** @typedef {{}} Services_Type_ClinicInputs */
/** @typedef {{}} Services_Type_ConsultorioInputs */
/** @typedef {{}} Services_Type_AssociationInputs */
/** @typedef {{}} Services_Type_LegalInputs */
/** @typedef {{}} Services_Type_HelplineInputs */
/** @typedef {{}} Services_Type_Support_GroupInputs */
/** @typedef {{ count: NonNullable<unknown> }} Services_CountInputs */
/** @typedef {{}} Services_EmptyInputs */
/** @typedef {{}} Services_WebsiteInputs */
/** @typedef {{}} Services_NationalInputs */
/** @typedef {{}} Services_DisclaimerInputs */
/** @typedef {{}} Nav_ServicesInputs */
/** @typedef {{}} Services_View_AllInputs */
/** @typedef {{}} Services_DetailsInputs */
/** @typedef {{}} Services_Show_On_MapInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Services_Page_Seo_TitleInputs */
/** @typedef {{ count: NonNullable<unknown> }} Services_Page_Seo_DescInputs */
/** @typedef {{}} Services_AddressInputs */
/** @typedef {{}} Services_Open_MapInputs */
/** @typedef {{}} Services_ContactsInputs */
/** @typedef {{}} Services_SourceInputs */
/** @typedef {{ date: NonNullable<unknown> }} Services_VerifiedInputs */
/** @typedef {{}} Services_Edit_TitleInputs */
/** @typedef {{}} Services_Edit_DescInputs */
/** @typedef {{}} Services_Edit_CtaInputs */
/** @typedef {{}} Services_BackInputs */
/** @typedef {{}} Services_HoursInputs */
/** @typedef {{}} Services_ClosedInputs */
/** @typedef {{ date: NonNullable<unknown> }} Services_ConsultedInputs */
/** @typedef {{}} Services_Infotrans_PageInputs */
/** @typedef {{}} Services_AttributionInputs */
/** @typedef {{}} Nav_ProceduresInputs */
/** @typedef {{}} Procedures_TitleInputs */
/** @typedef {{}} Procedures_IntroInputs */
/** @typedef {{ brand: NonNullable<unknown> }} Procedures_Seo_TitleInputs */
/** @typedef {{ count: NonNullable<unknown> }} Procedures_Seo_DescInputs */
/** @typedef {{}} Procedures_Cat_FemInputs */
/** @typedef {{}} Procedures_Cat_MascInputs */
/** @typedef {{}} Procedures_Cat_OtherInputs */
/** @typedef {{}} Procedures_AkaInputs */
/** @typedef {{}} Procedures_TechniquesInputs */
/** @typedef {{}} Procedures_EligibilityInputs */
/** @typedef {{}} Procedures_RecoveryInputs */
/** @typedef {{}} Procedures_StayInputs */
/** @typedef {{}} Procedures_AfterInputs */
/** @typedef {{}} Procedures_RisksInputs */
/** @typedef {{}} Procedures_EvidenceInputs */
/** @typedef {{}} Procedures_CostsInputs */
/** @typedef {{}} Procedures_SsnInputs */
/** @typedef {{}} Procedures_PrivateInputs */
/** @typedef {{}} Procedures_UnknownInputs */
/** @typedef {{}} Procedures_WhereInputs */
/** @typedef {{}} Procedures_See_ServicesInputs */
/** @typedef {{}} Procedures_SurgeonsInputs */
/** @typedef {{}} Procedures_Surgeons_NoteInputs */
/** @typedef {{}} Procedures_Official_PageInputs */
/** @typedef {{}} Procedures_DisclaimerInputs */
/** @typedef {{}} Procedures_Edit_DescInputs */
/** @typedef {{}} Procedures_BackInputs */
/** @typedef {{}} Search_Group_ServicesInputs */
/** @typedef {{}} Search_Group_ArticlesInputs */
/** @typedef {{}} Search_No_ResultsInputs */
/** @typedef {{}} Procedures_SourcesInputs */
/** @typedef {{}} Search_All_PlaceholderInputs */
/** @typedef {{}} Services_Title_EsInputs */
/** @typedef {{}} Services_Title_PtInputs */
/** @typedef {{}} Procedures_FearsInputs */
/** @typedef {{}} Procedures_Fears_IntroInputs */
/** @typedef {{}} Procedures_Fears_SearchInputs */
import * as __it from "./it.js"
import * as __en from "./en.js"
import * as __es from "./es.js"
import * as __pt from "./pt.js"
/**
* | output |
* | --- |
* | "Wiki" |
*
* @param {Nav_WikiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_wiki = /** @type {((inputs?: Nav_WikiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_WikiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_wiki(inputs)
	if (locale === "en") return __en.nav_wiki(inputs)
	if (locale === "es") return __es.nav_wiki(inputs)
	return __pt.nav_wiki(inputs)
});
/**
* | output |
* | --- |
* | "Quiz" |
*
* @param {Nav_QuizInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_quiz = /** @type {((inputs?: Nav_QuizInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_QuizInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_quiz(inputs)
	if (locale === "en") return __en.nav_quiz(inputs)
	if (locale === "es") return __es.nav_quiz(inputs)
	return __pt.nav_quiz(inputs)
});
/**
* | output |
* | --- |
* | "About Us" |
*
* @param {Nav_AboutInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_about = /** @type {((inputs?: Nav_AboutInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_AboutInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_about(inputs)
	if (locale === "en") return __en.nav_about(inputs)
	if (locale === "es") return __es.nav_about(inputs)
	return __pt.nav_about(inputs)
});
/**
* | output |
* | --- |
* | "Glossary" |
*
* @param {Nav_GlossaryInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_glossary = /** @type {((inputs?: Nav_GlossaryInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_GlossaryInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_glossary(inputs)
	if (locale === "en") return __en.nav_glossary(inputs)
	if (locale === "es") return __es.nav_glossary(inputs)
	return __pt.nav_glossary(inputs)
});
/**
* | output |
* | --- |
* | "Why AI" |
*
* @param {Nav_Why_AiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_why_ai = /** @type {((inputs?: Nav_Why_AiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_Why_AiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_why_ai(inputs)
	if (locale === "en") return __en.nav_why_ai(inputs)
	if (locale === "es") return __es.nav_why_ai(inputs)
	return __pt.nav_why_ai(inputs)
});
/**
* | output |
* | --- |
* | "GitHub" |
*
* @param {Nav_GithubInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_github = /** @type {((inputs?: Nav_GithubInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_GithubInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_github(inputs)
	if (locale === "en") return __en.nav_github(inputs)
	if (locale === "es") return __es.nav_github(inputs)
	return __pt.nav_github(inputs)
});
/**
* | output |
* | --- |
* | "Search the site..." |
*
* @param {Search_PlaceholderInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_placeholder = /** @type {((inputs?: Search_PlaceholderInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_PlaceholderInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_placeholder(inputs)
	if (locale === "en") return __en.search_placeholder(inputs)
	if (locale === "es") return __es.search_placeholder(inputs)
	return __pt.search_placeholder(inputs)
});
/**
* | output |
* | --- |
* | "What is dysphoria? Who is Laverne Cox?" |
*
* @param {Search_Placeholder_HeroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_placeholder_hero = /** @type {((inputs?: Search_Placeholder_HeroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_Placeholder_HeroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_placeholder_hero(inputs)
	if (locale === "en") return __en.search_placeholder_hero(inputs)
	if (locale === "es") return __es.search_placeholder_hero(inputs)
	return __pt.search_placeholder_hero(inputs)
});
/**
* | output |
* | --- |
* | "Gender identity, coming out, sports..." |
*
* @param {Search_Placeholder_WikiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_placeholder_wiki = /** @type {((inputs?: Search_Placeholder_WikiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_Placeholder_WikiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_placeholder_wiki(inputs)
	if (locale === "en") return __en.search_placeholder_wiki(inputs)
	if (locale === "es") return __es.search_placeholder_wiki(inputs)
	return __pt.search_placeholder_wiki(inputs)
});
/**
* | output |
* | --- |
* | "Search" |
*
* @param {Search_LabelInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_label = /** @type {((inputs?: Search_LabelInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_LabelInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_label(inputs)
	if (locale === "en") return __en.search_label(inputs)
	if (locale === "es") return __es.search_label(inputs)
	return __pt.search_label(inputs)
});
/**
* | output |
* | --- |
* | "Ask AI:" |
*
* @param {Search_Ask_AiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_ask_ai = /** @type {((inputs?: Search_Ask_AiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_Ask_AiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_ask_ai(inputs)
	if (locale === "en") return __en.search_ask_ai(inputs)
	if (locale === "es") return __es.search_ask_ai(inputs)
	return __pt.search_ask_ai(inputs)
});
/**
* | output |
* | --- |
* | "Open menu" |
*
* @param {Menu_OpenInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const menu_open = /** @type {((inputs?: Menu_OpenInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Menu_OpenInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.menu_open(inputs)
	if (locale === "en") return __en.menu_open(inputs)
	if (locale === "es") return __es.menu_open(inputs)
	return __pt.menu_open(inputs)
});
/**
* | output |
* | --- |
* | "Close menu" |
*
* @param {Menu_CloseInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const menu_close = /** @type {((inputs?: Menu_CloseInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Menu_CloseInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.menu_close(inputs)
	if (locale === "en") return __en.menu_close(inputs)
	if (locale === "es") return __es.menu_close(inputs)
	return __pt.menu_close(inputs)
});
/**
* | output |
* | --- |
* | "Science, stories and trans culture." |
*
* @param {Footer_TaglineInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_tagline = /** @type {((inputs?: Footer_TaglineInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_TaglineInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_tagline(inputs)
	if (locale === "en") return __en.footer_tagline(inputs)
	if (locale === "es") return __es.footer_tagline(inputs)
	return __pt.footer_tagline(inputs)
});
/**
* | output |
* | --- |
* | "Navigation" |
*
* @param {Footer_NavigationInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_navigation = /** @type {((inputs?: Footer_NavigationInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_NavigationInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_navigation(inputs)
	if (locale === "en") return __en.footer_navigation(inputs)
	if (locale === "es") return __es.footer_navigation(inputs)
	return __pt.footer_navigation(inputs)
});
/**
* | output |
* | --- |
* | "Legal" |
*
* @param {Footer_LegalInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_legal = /** @type {((inputs?: Footer_LegalInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_LegalInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_legal(inputs)
	if (locale === "en") return __en.footer_legal(inputs)
	if (locale === "es") return __es.footer_legal(inputs)
	return __pt.footer_legal(inputs)
});
/**
* | output |
* | --- |
* | "© 2026 {brand}" |
*
* @param {Footer_CopyrightInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_copyright = /** @type {((inputs: Footer_CopyrightInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_CopyrightInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_copyright(inputs)
	if (locale === "en") return __en.footer_copyright(inputs)
	if (locale === "es") return __es.footer_copyright(inputs)
	return __pt.footer_copyright(inputs)
});
/**
* | output |
* | --- |
* | "Privacy Policy" |
*
* @param {Footer_PrivacyInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_privacy = /** @type {((inputs?: Footer_PrivacyInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_PrivacyInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_privacy(inputs)
	if (locale === "en") return __en.footer_privacy(inputs)
	if (locale === "es") return __es.footer_privacy(inputs)
	return __pt.footer_privacy(inputs)
});
/**
* | output |
* | --- |
* | "Cookie Policy" |
*
* @param {Footer_CookieInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_cookie = /** @type {((inputs?: Footer_CookieInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_CookieInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_cookie(inputs)
	if (locale === "en") return __en.footer_cookie(inputs)
	if (locale === "es") return __es.footer_cookie(inputs)
	return __pt.footer_cookie(inputs)
});
/**
* | output |
* | --- |
* | "Terms of Use" |
*
* @param {Footer_TermsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_terms = /** @type {((inputs?: Footer_TermsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_TermsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_terms(inputs)
	if (locale === "en") return __en.footer_terms(inputs)
	if (locale === "es") return __es.footer_terms(inputs)
	return __pt.footer_terms(inputs)
});
/**
* | output |
* | --- |
* | "Apache 2.0 License" |
*
* @param {Footer_LicenseInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_license = /** @type {((inputs?: Footer_LicenseInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_LicenseInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_license(inputs)
	if (locale === "en") return __en.footer_license(inputs)
	if (locale === "es") return __es.footer_license(inputs)
	return __pt.footer_license(inputs)
});
/**
* | output |
* | --- |
* | "Stay updated" |
*
* @param {Footer_Newsletter_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_newsletter_title = /** @type {((inputs?: Footer_Newsletter_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_Newsletter_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_newsletter_title(inputs)
	if (locale === "en") return __en.footer_newsletter_title(inputs)
	if (locale === "es") return __es.footer_newsletter_title(inputs)
	return __pt.footer_newsletter_title(inputs)
});
/**
* | output |
* | --- |
* | "New articles and updates. No spam, just facts." |
*
* @param {Footer_Newsletter_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_newsletter_desc = /** @type {((inputs?: Footer_Newsletter_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_Newsletter_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_newsletter_desc(inputs)
	if (locale === "en") return __en.footer_newsletter_desc(inputs)
	if (locale === "es") return __es.footer_newsletter_desc(inputs)
	return __pt.footer_newsletter_desc(inputs)
});
/**
* | output |
* | --- |
* | "Subscribe" |
*
* @param {Footer_Newsletter_CtaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const footer_newsletter_cta = /** @type {((inputs?: Footer_Newsletter_CtaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Footer_Newsletter_CtaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.footer_newsletter_cta(inputs)
	if (locale === "en") return __en.footer_newsletter_cta(inputs)
	if (locale === "es") return __es.footer_newsletter_cta(inputs)
	return __pt.footer_newsletter_cta(inputs)
});
/**
* | output |
* | --- |
* | "Wiki" |
*
* @param {Wiki_BreadcrumbInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_breadcrumb = /** @type {((inputs?: Wiki_BreadcrumbInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_BreadcrumbInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_breadcrumb(inputs)
	if (locale === "en") return __en.wiki_breadcrumb(inputs)
	if (locale === "es") return __es.wiki_breadcrumb(inputs)
	return __pt.wiki_breadcrumb(inputs)
});
/**
* | output |
* | --- |
* | "Frequently asked questions" |
*
* @param {Wiki_Faq_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_faq_title = /** @type {((inputs?: Wiki_Faq_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Faq_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_faq_title(inputs)
	if (locale === "en") return __en.wiki_faq_title(inputs)
	if (locale === "es") return __es.wiki_faq_title(inputs)
	return __pt.wiki_faq_title(inputs)
});
/**
* | output |
* | --- |
* | "Sources" |
*
* @param {Wiki_Sources_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_sources_title = /** @type {((inputs?: Wiki_Sources_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Sources_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_sources_title(inputs)
	if (locale === "en") return __en.wiki_sources_title(inputs)
	if (locale === "es") return __es.wiki_sources_title(inputs)
	return __pt.wiki_sources_title(inputs)
});
/**
* | output |
* | --- |
* | "Further reading" |
*
* @param {Wiki_Media_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_media_title = /** @type {((inputs?: Wiki_Media_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Media_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_media_title(inputs)
	if (locale === "en") return __en.wiki_media_title(inputs)
	if (locale === "es") return __es.wiki_media_title(inputs)
	return __pt.wiki_media_title(inputs)
});
/**
* | output |
* | --- |
* | "Changelog" |
*
* @param {Wiki_Changelog_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_changelog_title = /** @type {((inputs?: Wiki_Changelog_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Changelog_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_changelog_title(inputs)
	if (locale === "en") return __en.wiki_changelog_title(inputs)
	if (locale === "es") return __es.wiki_changelog_title(inputs)
	return __pt.wiki_changelog_title(inputs)
});
/**
* | output |
* | --- |
* | "{minutes} min read" |
*
* @param {Wiki_Reading_TimeInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_reading_time = /** @type {((inputs: Wiki_Reading_TimeInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Reading_TimeInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_reading_time(inputs)
	if (locale === "en") return __en.wiki_reading_time(inputs)
	if (locale === "es") return __es.wiki_reading_time(inputs)
	return __pt.wiki_reading_time(inputs)
});
/**
* | output |
* | --- |
* | "{count} sources cited" |
*
* @param {Wiki_Sources_CitedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_sources_cited = /** @type {((inputs: Wiki_Sources_CitedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Sources_CitedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_sources_cited(inputs)
	if (locale === "en") return __en.wiki_sources_cited(inputs)
	if (locale === "es") return __es.wiki_sources_cited(inputs)
	return __pt.wiki_sources_cited(inputs)
});
/**
* | output |
* | --- |
* | "{count} sources" |
*
* @param {Wiki_Sources_CountInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_sources_count = /** @type {((inputs: Wiki_Sources_CountInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Sources_CountInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_sources_count(inputs)
	if (locale === "en") return __en.wiki_sources_count(inputs)
	if (locale === "es") return __es.wiki_sources_count(inputs)
	return __pt.wiki_sources_count(inputs)
});
/**
* | output |
* | --- |
* | "Updated {date}" |
*
* @param {Wiki_UpdatedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_updated = /** @type {((inputs: Wiki_UpdatedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_UpdatedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_updated(inputs)
	if (locale === "en") return __en.wiki_updated(inputs)
	if (locale === "es") return __es.wiki_updated(inputs)
	return __pt.wiki_updated(inputs)
});
/**
* | output |
* | --- |
* | "Published {date}" |
*
* @param {Wiki_PublishedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_published = /** @type {((inputs: Wiki_PublishedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_PublishedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_published(inputs)
	if (locale === "en") return __en.wiki_published(inputs)
	if (locale === "es") return __es.wiki_published(inputs)
	return __pt.wiki_published(inputs)
});
/**
* | output |
* | --- |
* | "AI-generated" |
*
* @param {Wiki_Ai_BadgeInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_ai_badge = /** @type {((inputs?: Wiki_Ai_BadgeInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Ai_BadgeInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_ai_badge(inputs)
	if (locale === "en") return __en.wiki_ai_badge(inputs)
	if (locale === "es") return __es.wiki_ai_badge(inputs)
	return __pt.wiki_ai_badge(inputs)
});
/**
* | output |
* | --- |
* | "Copy link to section" |
*
* @param {Wiki_Copy_Section_LinkInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_copy_section_link = /** @type {((inputs?: Wiki_Copy_Section_LinkInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Copy_Section_LinkInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_copy_section_link(inputs)
	if (locale === "en") return __en.wiki_copy_section_link(inputs)
	if (locale === "es") return __es.wiki_copy_section_link(inputs)
	return __pt.wiki_copy_section_link(inputs)
});
/**
* | output |
* | --- |
* | "Learn more" |
*
* @param {Wiki_Glossary_Read_MoreInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_glossary_read_more = /** @type {((inputs?: Wiki_Glossary_Read_MoreInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Glossary_Read_MoreInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_glossary_read_more(inputs)
	if (locale === "en") return __en.wiki_glossary_read_more(inputs)
	if (locale === "es") return __es.wiki_glossary_read_more(inputs)
	return __pt.wiki_glossary_read_more(inputs)
});
/**
* | output |
* | --- |
* | "View as markdown (for LLMs and AI agents)" |
*
* @param {Wiki_Llm_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_llm_title = /** @type {((inputs?: Wiki_Llm_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Llm_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_llm_title(inputs)
	if (locale === "en") return __en.wiki_llm_title(inputs)
	if (locale === "es") return __es.wiki_llm_title(inputs)
	return __pt.wiki_llm_title(inputs)
});
/**
* | output |
* | --- |
* | "Was this helpful?" |
*
* @param {Wiki_Email_Cta_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_email_cta_title = /** @type {((inputs?: Wiki_Email_Cta_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Email_Cta_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_email_cta_title(inputs)
	if (locale === "en") return __en.wiki_email_cta_title(inputs)
	if (locale === "es") return __es.wiki_email_cta_title(inputs)
	return __pt.wiki_email_cta_title(inputs)
});
/**
* | output |
* | --- |
* | "New articles and updates. No spam, just facts." |
*
* @param {Wiki_Email_Cta_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_email_cta_desc = /** @type {((inputs?: Wiki_Email_Cta_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Email_Cta_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_email_cta_desc(inputs)
	if (locale === "en") return __en.wiki_email_cta_desc(inputs)
	if (locale === "es") return __es.wiki_email_cta_desc(inputs)
	return __pt.wiki_email_cta_desc(inputs)
});
/**
* | output |
* | --- |
* | "Stay updated" |
*
* @param {Wiki_Email_Cta_ButtonInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_email_cta_button = /** @type {((inputs?: Wiki_Email_Cta_ButtonInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Email_Cta_ButtonInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_email_cta_button(inputs)
	if (locale === "en") return __en.wiki_email_cta_button(inputs)
	if (locale === "es") return __es.wiki_email_cta_button(inputs)
	return __pt.wiki_email_cta_button(inputs)
});
/**
* | output |
* | --- |
* | "Trans Wiki: {count}+ Scientific Articles" |
*
* @param {Wiki_Page_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_page_title = /** @type {((inputs: Wiki_Page_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Page_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_page_title(inputs)
	if (locale === "en") return __en.wiki_page_title(inputs)
	if (locale === "es") return __es.wiki_page_title(inputs)
	return __pt.wiki_page_title(inputs)
});
/**
* | output |
* | --- |
* | "Explore our wiki: articles on gender identity, science, pathways and trans culture." |
*
* @param {Wiki_Page_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_page_desc = /** @type {((inputs?: Wiki_Page_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Page_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_page_desc(inputs)
	if (locale === "en") return __en.wiki_page_desc(inputs)
	if (locale === "es") return __es.wiki_page_desc(inputs)
	return __pt.wiki_page_desc(inputs)
});
/**
* | output |
* | --- |
* | "Explore our articles on trans topics" |
*
* @param {Wiki_Page_SubtitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_page_subtitle = /** @type {((inputs?: Wiki_Page_SubtitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Page_SubtitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_page_subtitle(inputs)
	if (locale === "en") return __en.wiki_page_subtitle(inputs)
	if (locale === "es") return __es.wiki_page_subtitle(inputs)
	return __pt.wiki_page_subtitle(inputs)
});
/**
* | output |
* | --- |
* | "All" |
*
* @param {Wiki_Filter_AllInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_filter_all = /** @type {((inputs?: Wiki_Filter_AllInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Filter_AllInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_filter_all(inputs)
	if (locale === "en") return __en.wiki_filter_all(inputs)
	if (locale === "es") return __es.wiki_filter_all(inputs)
	return __pt.wiki_filter_all(inputs)
});
/**
* | output |
* | --- |
* | "No results found." |
*
* @param {Wiki_No_ResultsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_no_results = /** @type {((inputs?: Wiki_No_ResultsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_No_ResultsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_no_results(inputs)
	if (locale === "en") return __en.wiki_no_results(inputs)
	if (locale === "es") return __es.wiki_no_results(inputs)
	return __pt.wiki_no_results(inputs)
});
/**
* | output |
* | --- |
* | "{count} questions" |
*
* @param {Wiki_Questions_CountInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_questions_count = /** @type {((inputs: Wiki_Questions_CountInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Questions_CountInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_questions_count(inputs)
	if (locale === "en") return __en.wiki_questions_count(inputs)
	if (locale === "es") return __es.wiki_questions_count(inputs)
	return __pt.wiki_questions_count(inputs)
});
/**
* | output |
* | --- |
* | "{brand} — Science, stories and trans culture" |
*
* @param {Home_Seo_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_seo_title = /** @type {((inputs: Home_Seo_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Seo_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_seo_title(inputs)
	if (locale === "en") return __en.home_seo_title(inputs)
	if (locale === "es") return __es.home_seo_title(inputs)
	return __pt.home_seo_title(inputs)
});
/**
* | output |
* | --- |
* | "{brand} is the most comprehensive Italian-language resource on trans topics: scientific facts, success stories and culture. {articles} articles, {sources} pe..." |
*
* @param {Home_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_seo_desc = /** @type {((inputs: Home_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_seo_desc(inputs)
	if (locale === "en") return __en.home_seo_desc(inputs)
	if (locale === "es") return __es.home_seo_desc(inputs)
	return __pt.home_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Scientific facts and stories of those who are changing the world." |
*
* @param {Home_Hero_SubtitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_hero_subtitle = /** @type {((inputs?: Home_Hero_SubtitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Hero_SubtitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_hero_subtitle(inputs)
	if (locale === "en") return __en.home_hero_subtitle(inputs)
	if (locale === "es") return __es.home_hero_subtitle(inputs)
	return __pt.home_hero_subtitle(inputs)
});
/**
* | output |
* | --- |
* | "{articles} articles, {sources}+ scientific sources. The most comprehensive Italian-language resource on trans topics." |
*
* @param {Home_Hero_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_hero_desc = /** @type {((inputs: Home_Hero_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Hero_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_hero_desc(inputs)
	if (locale === "en") return __en.home_hero_desc(inputs)
	if (locale === "es") return __es.home_hero_desc(inputs)
	return __pt.home_hero_desc(inputs)
});
/**
* | output |
* | --- |
* | "Explore articles" |
*
* @param {Home_Cta_ArticlesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_cta_articles = /** @type {((inputs?: Home_Cta_ArticlesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Cta_ArticlesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_cta_articles(inputs)
	if (locale === "en") return __en.home_cta_articles(inputs)
	if (locale === "es") return __es.home_cta_articles(inputs)
	return __pt.home_cta_articles(inputs)
});
/**
* | output |
* | --- |
* | "Test yourself" |
*
* @param {Home_Cta_QuizInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_cta_quiz = /** @type {((inputs?: Home_Cta_QuizInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Cta_QuizInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_cta_quiz(inputs)
	if (locale === "en") return __en.home_cta_quiz(inputs)
	if (locale === "es") return __es.home_cta_quiz(inputs)
	return __pt.home_cta_quiz(inputs)
});
/**
* | output |
* | --- |
* | "You're a parent or family member" |
*
* @param {Home_Persona_Family_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_family_title = /** @type {((inputs?: Home_Persona_Family_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Family_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_family_title(inputs)
	if (locale === "en") return __en.home_persona_family_title(inputs)
	if (locale === "es") return __es.home_persona_family_title(inputs)
	return __pt.home_persona_family_title(inputs)
});
/**
* | output |
* | --- |
* | "How to support your child or a loved one on their journey." |
*
* @param {Home_Persona_Family_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_family_desc = /** @type {((inputs?: Home_Persona_Family_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Family_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_family_desc(inputs)
	if (locale === "en") return __en.home_persona_family_desc(inputs)
	if (locale === "es") return __es.home_persona_family_desc(inputs)
	return __pt.home_persona_family_desc(inputs)
});
/**
* | output |
* | --- |
* | "Parent or family member" |
*
* @param {Home_Persona_Family_AltInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_family_alt = /** @type {((inputs?: Home_Persona_Family_AltInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Family_AltInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_family_alt(inputs)
	if (locale === "en") return __en.home_persona_family_alt(inputs)
	if (locale === "es") return __es.home_persona_family_alt(inputs)
	return __pt.home_persona_family_alt(inputs)
});
/**
* | output |
* | --- |
* | "You're a young person" |
*
* @param {Home_Persona_Youth_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_youth_title = /** @type {((inputs?: Home_Persona_Youth_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Youth_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_youth_title(inputs)
	if (locale === "en") return __en.home_persona_youth_title(inputs)
	if (locale === "es") return __es.home_persona_youth_title(inputs)
	return __pt.home_persona_youth_title(inputs)
});
/**
* | output |
* | --- |
* | "Resources designed for you: clear information, no judgment." |
*
* @param {Home_Persona_Youth_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_youth_desc = /** @type {((inputs?: Home_Persona_Youth_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Youth_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_youth_desc(inputs)
	if (locale === "en") return __en.home_persona_youth_desc(inputs)
	if (locale === "es") return __es.home_persona_youth_desc(inputs)
	return __pt.home_persona_youth_desc(inputs)
});
/**
* | output |
* | --- |
* | "Young person" |
*
* @param {Home_Persona_Youth_AltInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_youth_alt = /** @type {((inputs?: Home_Persona_Youth_AltInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Youth_AltInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_youth_alt(inputs)
	if (locale === "en") return __en.home_persona_youth_alt(inputs)
	if (locale === "es") return __es.home_persona_youth_alt(inputs)
	return __pt.home_persona_youth_alt(inputs)
});
/**
* | output |
* | --- |
* | "You're a professional" |
*
* @param {Home_Persona_Pro_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_pro_title = /** @type {((inputs?: Home_Persona_Pro_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Pro_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_pro_title(inputs)
	if (locale === "en") return __en.home_persona_pro_title(inputs)
	if (locale === "es") return __es.home_persona_pro_title(inputs)
	return __pt.home_persona_pro_title(inputs)
});
/**
* | output |
* | --- |
* | "Scientific evidence and peer-reviewed sources for your work." |
*
* @param {Home_Persona_Pro_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_pro_desc = /** @type {((inputs?: Home_Persona_Pro_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Pro_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_pro_desc(inputs)
	if (locale === "en") return __en.home_persona_pro_desc(inputs)
	if (locale === "es") return __es.home_persona_pro_desc(inputs)
	return __pt.home_persona_pro_desc(inputs)
});
/**
* | output |
* | --- |
* | "Professional" |
*
* @param {Home_Persona_Pro_AltInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_persona_pro_alt = /** @type {((inputs?: Home_Persona_Pro_AltInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Persona_Pro_AltInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_persona_pro_alt(inputs)
	if (locale === "en") return __en.home_persona_pro_alt(inputs)
	if (locale === "es") return __es.home_persona_pro_alt(inputs)
	return __pt.home_persona_pro_alt(inputs)
});
/**
* | output |
* | --- |
* | "Must read" |
*
* @param {Home_Section_FeaturedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_section_featured = /** @type {((inputs?: Home_Section_FeaturedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Section_FeaturedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_section_featured(inputs)
	if (locale === "en") return __en.home_section_featured(inputs)
	if (locale === "es") return __es.home_section_featured(inputs)
	return __pt.home_section_featured(inputs)
});
/**
* | output |
* | --- |
* | "All articles" |
*
* @param {Home_Section_All_ArticlesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_section_all_articles = /** @type {((inputs?: Home_Section_All_ArticlesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Section_All_ArticlesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_section_all_articles(inputs)
	if (locale === "en") return __en.home_section_all_articles(inputs)
	if (locale === "es") return __es.home_section_all_articles(inputs)
	return __pt.home_section_all_articles(inputs)
});
/**
* | output |
* | --- |
* | "Entrepreneurs, artists, lawyers, scientists. And much more." |
*
* @param {Home_Section_People_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_section_people_title = /** @type {((inputs?: Home_Section_People_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Section_People_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_section_people_title(inputs)
	if (locale === "en") return __en.home_section_people_title(inputs)
	if (locale === "es") return __es.home_section_people_title(inputs)
	return __pt.home_section_people_title(inputs)
});
/**
* | output |
* | --- |
* | "Trans people are playing key roles in society. We tell their stories, backed by facts." |
*
* @param {Home_Section_People_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_section_people_desc = /** @type {((inputs?: Home_Section_People_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Section_People_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_section_people_desc(inputs)
	if (locale === "en") return __en.home_section_people_desc(inputs)
	if (locale === "es") return __es.home_section_people_desc(inputs)
	return __pt.home_section_people_desc(inputs)
});
/**
* | output |
* | --- |
* | "All stories" |
*
* @param {Home_Section_All_StoriesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const home_section_all_stories = /** @type {((inputs?: Home_Section_All_StoriesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Home_Section_All_StoriesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.home_section_all_stories(inputs)
	if (locale === "en") return __en.home_section_all_stories(inputs)
	if (locale === "es") return __es.home_section_all_stories(inputs)
	return __pt.home_section_all_stories(inputs)
});
/**
* | output |
* | --- |
* | "Terminology" |
*
* @param {Cat_TerminologiaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cat_terminologia = /** @type {((inputs?: Cat_TerminologiaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cat_TerminologiaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cat_terminologia(inputs)
	if (locale === "en") return __en.cat_terminologia(inputs)
	if (locale === "es") return __es.cat_terminologia(inputs)
	return __pt.cat_terminologia(inputs)
});
/**
* | output |
* | --- |
* | "Science" |
*
* @param {Cat_ScienzaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cat_scienza = /** @type {((inputs?: Cat_ScienzaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cat_ScienzaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cat_scienza(inputs)
	if (locale === "en") return __en.cat_scienza(inputs)
	if (locale === "es") return __es.cat_scienza(inputs)
	return __pt.cat_scienza(inputs)
});
/**
* | output |
* | --- |
* | "Pathways" |
*
* @param {Cat_PercorsiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cat_percorsi = /** @type {((inputs?: Cat_PercorsiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cat_PercorsiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cat_percorsi(inputs)
	if (locale === "en") return __en.cat_percorsi(inputs)
	if (locale === "es") return __es.cat_percorsi(inputs)
	return __pt.cat_percorsi(inputs)
});
/**
* | output |
* | --- |
* | "Culture" |
*
* @param {Cat_CulturaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cat_cultura = /** @type {((inputs?: Cat_CulturaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cat_CulturaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cat_cultura(inputs)
	if (locale === "en") return __en.cat_cultura(inputs)
	if (locale === "es") return __es.cat_cultura(inputs)
	return __pt.cat_cultura(inputs)
});
/**
* | output |
* | --- |
* | "People" |
*
* @param {Cat_PersoneInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cat_persone = /** @type {((inputs?: Cat_PersoneInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cat_PersoneInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cat_persone(inputs)
	if (locale === "en") return __en.cat_persone(inputs)
	if (locale === "es") return __es.cat_persone(inputs)
	return __pt.cat_persone(inputs)
});
/**
* | output |
* | --- |
* | "Gender identity is a recent trend" |
*
* @param {Myth_1_ClaimInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const myth_1_claim = /** @type {((inputs?: Myth_1_ClaimInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Myth_1_ClaimInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.myth_1_claim(inputs)
	if (locale === "en") return __en.myth_1_claim(inputs)
	if (locale === "es") return __es.myth_1_claim(inputs)
	return __pt.myth_1_claim(inputs)
});
/**
* | output |
* | --- |
* | "Documented for centuries across cultures worldwide. Modern science has been studying it since the 1960s." |
*
* @param {Myth_1_TruthInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const myth_1_truth = /** @type {((inputs?: Myth_1_TruthInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Myth_1_TruthInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.myth_1_truth(inputs)
	if (locale === "en") return __en.myth_1_truth(inputs)
	if (locale === "es") return __es.myth_1_truth(inputs)
	return __pt.myth_1_truth(inputs)
});
/**
* | output |
* | --- |
* | "Children are too young to know who they are" |
*
* @param {Myth_2_ClaimInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const myth_2_claim = /** @type {((inputs?: Myth_2_ClaimInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Myth_2_ClaimInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.myth_2_claim(inputs)
	if (locale === "en") return __en.myth_2_claim(inputs)
	if (locale === "es") return __es.myth_2_claim(inputs)
	return __pt.myth_2_claim(inputs)
});
/**
* | output |
* | --- |
* | "Gender identity solidifies between ages 3 and 5. No medical protocol involves interventions before puberty." |
*
* @param {Myth_2_TruthInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const myth_2_truth = /** @type {((inputs?: Myth_2_TruthInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Myth_2_TruthInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.myth_2_truth(inputs)
	if (locale === "en") return __en.myth_2_truth(inputs)
	if (locale === "es") return __es.myth_2_truth(inputs)
	return __pt.myth_2_truth(inputs)
});
/**
* | output |
* | --- |
* | "Trans people regret it" |
*
* @param {Myth_3_ClaimInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const myth_3_claim = /** @type {((inputs?: Myth_3_ClaimInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Myth_3_ClaimInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.myth_3_claim(inputs)
	if (locale === "en") return __en.myth_3_claim(inputs)
	if (locale === "es") return __es.myth_3_claim(inputs)
	return __pt.myth_3_claim(inputs)
});
/**
* | output |
* | --- |
* | "The post-transition regret rate is below 2% according to the most recent meta-analyses." |
*
* @param {Myth_3_TruthInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const myth_3_truth = /** @type {((inputs?: Myth_3_TruthInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Myth_3_TruthInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.myth_3_truth(inputs)
	if (locale === "en") return __en.myth_3_truth(inputs)
	if (locale === "es") return __es.myth_3_truth(inputs)
	return __pt.myth_3_truth(inputs)
});
/**
* | output |
* | --- |
* | "today" |
*
* @param {Relative_TodayInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const relative_today = /** @type {((inputs?: Relative_TodayInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Relative_TodayInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.relative_today(inputs)
	if (locale === "en") return __en.relative_today(inputs)
	if (locale === "es") return __es.relative_today(inputs)
	return __pt.relative_today(inputs)
});
/**
* | output |
* | --- |
* | "yesterday" |
*
* @param {Relative_YesterdayInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const relative_yesterday = /** @type {((inputs?: Relative_YesterdayInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Relative_YesterdayInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.relative_yesterday(inputs)
	if (locale === "en") return __en.relative_yesterday(inputs)
	if (locale === "es") return __es.relative_yesterday(inputs)
	return __pt.relative_yesterday(inputs)
});
/**
* | output |
* | --- |
* | "{days} days ago" |
*
* @param {Relative_Days_AgoInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const relative_days_ago = /** @type {((inputs: Relative_Days_AgoInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Relative_Days_AgoInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.relative_days_ago(inputs)
	if (locale === "en") return __en.relative_days_ago(inputs)
	if (locale === "es") return __es.relative_days_ago(inputs)
	return __pt.relative_days_ago(inputs)
});
/**
* | output |
* | --- |
* | "a week ago" |
*
* @param {Relative_One_Week_AgoInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const relative_one_week_ago = /** @type {((inputs?: Relative_One_Week_AgoInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Relative_One_Week_AgoInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.relative_one_week_ago(inputs)
	if (locale === "en") return __en.relative_one_week_ago(inputs)
	if (locale === "es") return __es.relative_one_week_ago(inputs)
	return __pt.relative_one_week_ago(inputs)
});
/**
* | output |
* | --- |
* | "{weeks} weeks ago" |
*
* @param {Relative_Weeks_AgoInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const relative_weeks_ago = /** @type {((inputs: Relative_Weeks_AgoInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Relative_Weeks_AgoInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.relative_weeks_ago(inputs)
	if (locale === "en") return __en.relative_weeks_ago(inputs)
	if (locale === "es") return __es.relative_weeks_ago(inputs)
	return __pt.relative_weeks_ago(inputs)
});
/**
* | output |
* | --- |
* | "a month ago" |
*
* @param {Relative_One_Month_AgoInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const relative_one_month_ago = /** @type {((inputs?: Relative_One_Month_AgoInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Relative_One_Month_AgoInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.relative_one_month_ago(inputs)
	if (locale === "en") return __en.relative_one_month_ago(inputs)
	if (locale === "es") return __es.relative_one_month_ago(inputs)
	return __pt.relative_one_month_ago(inputs)
});
/**
* | output |
* | --- |
* | "{months} months ago" |
*
* @param {Relative_Months_AgoInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const relative_months_ago = /** @type {((inputs: Relative_Months_AgoInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Relative_Months_AgoInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.relative_months_ago(inputs)
	if (locale === "en") return __en.relative_months_ago(inputs)
	if (locale === "es") return __es.relative_months_ago(inputs)
	return __pt.relative_months_ago(inputs)
});
/**
* | output |
* | --- |
* | "Book" |
*
* @param {Media_LibroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const media_libro = /** @type {((inputs?: Media_LibroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Media_LibroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.media_libro(inputs)
	if (locale === "en") return __en.media_libro(inputs)
	if (locale === "es") return __es.media_libro(inputs)
	return __pt.media_libro(inputs)
});
/**
* | output |
* | --- |
* | "Film" |
*
* @param {Media_FilmInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const media_film = /** @type {((inputs?: Media_FilmInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Media_FilmInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.media_film(inputs)
	if (locale === "en") return __en.media_film(inputs)
	if (locale === "es") return __es.media_film(inputs)
	return __pt.media_film(inputs)
});
/**
* | output |
* | --- |
* | "TV Series" |
*
* @param {Media_SerieInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const media_serie = /** @type {((inputs?: Media_SerieInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Media_SerieInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.media_serie(inputs)
	if (locale === "en") return __en.media_serie(inputs)
	if (locale === "es") return __es.media_serie(inputs)
	return __pt.media_serie(inputs)
});
/**
* | output |
* | --- |
* | "Documentary" |
*
* @param {Media_DocumentarioInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const media_documentario = /** @type {((inputs?: Media_DocumentarioInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Media_DocumentarioInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.media_documentario(inputs)
	if (locale === "en") return __en.media_documentario(inputs)
	if (locale === "es") return __es.media_documentario(inputs)
	return __pt.media_documentario(inputs)
});
/**
* | output |
* | --- |
* | "Podcast" |
*
* @param {Media_PodcastInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const media_podcast = /** @type {((inputs?: Media_PodcastInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Media_PodcastInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.media_podcast(inputs)
	if (locale === "en") return __en.media_podcast(inputs)
	if (locale === "es") return __es.media_podcast(inputs)
	return __pt.media_podcast(inputs)
});
/**
* | output |
* | --- |
* | "Share on X" |
*
* @param {Share_XInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const share_x = /** @type {((inputs?: Share_XInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Share_XInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.share_x(inputs)
	if (locale === "en") return __en.share_x(inputs)
	if (locale === "es") return __es.share_x(inputs)
	return __pt.share_x(inputs)
});
/**
* | output |
* | --- |
* | "Share on WhatsApp" |
*
* @param {Share_WhatsappInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const share_whatsapp = /** @type {((inputs?: Share_WhatsappInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Share_WhatsappInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.share_whatsapp(inputs)
	if (locale === "en") return __en.share_whatsapp(inputs)
	if (locale === "es") return __es.share_whatsapp(inputs)
	return __pt.share_whatsapp(inputs)
});
/**
* | output |
* | --- |
* | "Share on Telegram" |
*
* @param {Share_TelegramInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const share_telegram = /** @type {((inputs?: Share_TelegramInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Share_TelegramInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.share_telegram(inputs)
	if (locale === "en") return __en.share_telegram(inputs)
	if (locale === "es") return __es.share_telegram(inputs)
	return __pt.share_telegram(inputs)
});
/**
* | output |
* | --- |
* | "Copy link" |
*
* @param {Share_CopyInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const share_copy = /** @type {((inputs?: Share_CopyInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Share_CopyInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.share_copy(inputs)
	if (locale === "en") return __en.share_copy(inputs)
	if (locale === "es") return __es.share_copy(inputs)
	return __pt.share_copy(inputs)
});
/**
* | output |
* | --- |
* | "Copied!" |
*
* @param {Share_CopiedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const share_copied = /** @type {((inputs?: Share_CopiedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Share_CopiedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.share_copied(inputs)
	if (locale === "en") return __en.share_copied(inputs)
	if (locale === "es") return __es.share_copied(inputs)
	return __pt.share_copied(inputs)
});
/**
* | output |
* | --- |
* | "Share your result" |
*
* @param {Share_ResultInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const share_result = /** @type {((inputs?: Share_ResultInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Share_ResultInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.share_result(inputs)
	if (locale === "en") return __en.share_result(inputs)
	if (locale === "es") return __es.share_result(inputs)
	return __pt.share_result(inputs)
});
/**
* | output |
* | --- |
* | "This site uses cookies to improve your browsing experience." |
*
* @param {Cookie_MessageInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cookie_message = /** @type {((inputs?: Cookie_MessageInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cookie_MessageInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cookie_message(inputs)
	if (locale === "en") return __en.cookie_message(inputs)
	if (locale === "es") return __es.cookie_message(inputs)
	return __pt.cookie_message(inputs)
});
/**
* | output |
* | --- |
* | "Learn more" |
*
* @param {Cookie_Learn_MoreInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cookie_learn_more = /** @type {((inputs?: Cookie_Learn_MoreInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cookie_Learn_MoreInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cookie_learn_more(inputs)
	if (locale === "en") return __en.cookie_learn_more(inputs)
	if (locale === "es") return __es.cookie_learn_more(inputs)
	return __pt.cookie_learn_more(inputs)
});
/**
* | output |
* | --- |
* | "Accept" |
*
* @param {Cookie_AcceptInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cookie_accept = /** @type {((inputs?: Cookie_AcceptInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cookie_AcceptInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cookie_accept(inputs)
	if (locale === "en") return __en.cookie_accept(inputs)
	if (locale === "es") return __es.cookie_accept(inputs)
	return __pt.cookie_accept(inputs)
});
/**
* | output |
* | --- |
* | "Reject" |
*
* @param {Cookie_RejectInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const cookie_reject = /** @type {((inputs?: Cookie_RejectInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Cookie_RejectInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.cookie_reject(inputs)
	if (locale === "en") return __en.cookie_reject(inputs)
	if (locale === "es") return __es.cookie_reject(inputs)
	return __pt.cookie_reject(inputs)
});
/**
* | output |
* | --- |
* | "Quiz" |
*
* @param {Quiz_Page_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_page_title = /** @type {((inputs?: Quiz_Page_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Page_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_page_title(inputs)
	if (locale === "en") return __en.quiz_page_title(inputs)
	if (locale === "es") return __es.quiz_page_title(inputs)
	return __pt.quiz_page_title(inputs)
});
/**
* | output |
* | --- |
* | "Test your knowledge on trans topics with our interactive quizzes." |
*
* @param {Quiz_Page_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_page_desc = /** @type {((inputs?: Quiz_Page_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Page_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_page_desc(inputs)
	if (locale === "en") return __en.quiz_page_desc(inputs)
	if (locale === "es") return __es.quiz_page_desc(inputs)
	return __pt.quiz_page_desc(inputs)
});
/**
* | output |
* | --- |
* | "Test your knowledge on trans topics. Each quiz will give you a score and suggestions to learn more." |
*
* @param {Quiz_Page_SubtitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_page_subtitle = /** @type {((inputs?: Quiz_Page_SubtitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Page_SubtitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_page_subtitle(inputs)
	if (locale === "en") return __en.quiz_page_subtitle(inputs)
	if (locale === "es") return __es.quiz_page_subtitle(inputs)
	return __pt.quiz_page_subtitle(inputs)
});
/**
* | output |
* | --- |
* | "No quizzes available at the moment." |
*
* @param {Quiz_No_QuizzesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_no_quizzes = /** @type {((inputs?: Quiz_No_QuizzesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_No_QuizzesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_no_quizzes(inputs)
	if (locale === "en") return __en.quiz_no_quizzes(inputs)
	if (locale === "es") return __es.quiz_no_quizzes(inputs)
	return __pt.quiz_no_quizzes(inputs)
});
/**
* | output |
* | --- |
* | "{count} questions" |
*
* @param {Quiz_Questions_CountInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_questions_count = /** @type {((inputs: Quiz_Questions_CountInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Questions_CountInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_questions_count(inputs)
	if (locale === "en") return __en.quiz_questions_count(inputs)
	if (locale === "es") return __es.quiz_questions_count(inputs)
	return __pt.quiz_questions_count(inputs)
});
/**
* | output |
* | --- |
* | "Start the quiz" |
*
* @param {Quiz_StartInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_start = /** @type {((inputs?: Quiz_StartInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_StartInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_start(inputs)
	if (locale === "en") return __en.quiz_start(inputs)
	if (locale === "es") return __es.quiz_start(inputs)
	return __pt.quiz_start(inputs)
});
/**
* | output |
* | --- |
* | "Question {number}" |
*
* @param {Quiz_Question_LabelInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_question_label = /** @type {((inputs: Quiz_Question_LabelInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Question_LabelInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_question_label(inputs)
	if (locale === "en") return __en.quiz_question_label(inputs)
	if (locale === "es") return __es.quiz_question_label(inputs)
	return __pt.quiz_question_label(inputs)
});
/**
* | output |
* | --- |
* | "Question {current} of {total}" |
*
* @param {Quiz_Question_OfInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_question_of = /** @type {((inputs: Quiz_Question_OfInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Question_OfInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_question_of(inputs)
	if (locale === "en") return __en.quiz_question_of(inputs)
	if (locale === "es") return __es.quiz_question_of(inputs)
	return __pt.quiz_question_of(inputs)
});
/**
* | output |
* | --- |
* | "Correct." |
*
* @param {Quiz_CorrectInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_correct = /** @type {((inputs?: Quiz_CorrectInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_CorrectInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_correct(inputs)
	if (locale === "en") return __en.quiz_correct(inputs)
	if (locale === "es") return __es.quiz_correct(inputs)
	return __pt.quiz_correct(inputs)
});
/**
* | output |
* | --- |
* | "Wrong." |
*
* @param {Quiz_WrongInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_wrong = /** @type {((inputs?: Quiz_WrongInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_WrongInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_wrong(inputs)
	if (locale === "en") return __en.quiz_wrong(inputs)
	if (locale === "es") return __es.quiz_wrong(inputs)
	return __pt.quiz_wrong(inputs)
});
/**
* | output |
* | --- |
* | "Next question" |
*
* @param {Quiz_NextInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_next = /** @type {((inputs?: Quiz_NextInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_NextInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_next(inputs)
	if (locale === "en") return __en.quiz_next(inputs)
	if (locale === "es") return __es.quiz_next(inputs)
	return __pt.quiz_next(inputs)
});
/**
* | output |
* | --- |
* | "Correct answers" |
*
* @param {Quiz_Correct_AnswersInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_correct_answers = /** @type {((inputs?: Quiz_Correct_AnswersInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Correct_AnswersInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_correct_answers(inputs)
	if (locale === "en") return __en.quiz_correct_answers(inputs)
	if (locale === "es") return __es.quiz_correct_answers(inputs)
	return __pt.quiz_correct_answers(inputs)
});
/**
* | output |
* | --- |
* | "Try again" |
*
* @param {Quiz_RetryInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_retry = /** @type {((inputs?: Quiz_RetryInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_RetryInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_retry(inputs)
	if (locale === "en") return __en.quiz_retry(inputs)
	if (locale === "es") return __es.quiz_retry(inputs)
	return __pt.quiz_retry(inputs)
});
/**
* | output |
* | --- |
* | "Explore the Wiki" |
*
* @param {Quiz_Explore_WikiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_explore_wiki = /** @type {((inputs?: Quiz_Explore_WikiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Explore_WikiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_explore_wiki(inputs)
	if (locale === "en") return __en.quiz_explore_wiki(inputs)
	if (locale === "es") return __es.quiz_explore_wiki(inputs)
	return __pt.quiz_explore_wiki(inputs)
});
/**
* | output |
* | --- |
* | "I scored {correct}/{total} on the quiz \"{title}\" on {domain} — How about you?" |
*
* @param {Quiz_Share_TextInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_share_text = /** @type {((inputs: Quiz_Share_TextInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Share_TextInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_share_text(inputs)
	if (locale === "en") return __en.quiz_share_text(inputs)
	if (locale === "es") return __es.quiz_share_text(inputs)
	return __pt.quiz_share_text(inputs)
});
/**
* | output |
* | --- |
* | "Test yourself" |
*
* @param {Quiz_Cta_LabelInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_cta_label = /** @type {((inputs?: Quiz_Cta_LabelInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Cta_LabelInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_cta_label(inputs)
	if (locale === "en") return __en.quiz_cta_label(inputs)
	if (locale === "es") return __es.quiz_cta_label(inputs)
	return __pt.quiz_cta_label(inputs)
});
/**
* | output |
* | --- |
* | "How much do you really know?" |
*
* @param {Quiz_Cta_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_cta_title = /** @type {((inputs?: Quiz_Cta_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Cta_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_cta_title(inputs)
	if (locale === "en") return __en.quiz_cta_title(inputs)
	if (locale === "es") return __es.quiz_cta_title(inputs)
	return __pt.quiz_cta_title(inputs)
});
/**
* | output |
* | --- |
* | "{count} questions based on scientific research. Find out what you know and what you thought you knew." |
*
* @param {Quiz_Cta_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_cta_desc = /** @type {((inputs: Quiz_Cta_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Cta_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_cta_desc(inputs)
	if (locale === "en") return __en.quiz_cta_desc(inputs)
	if (locale === "es") return __es.quiz_cta_desc(inputs)
	return __pt.quiz_cta_desc(inputs)
});
/**
* | output |
* | --- |
* | "Start the quiz" |
*
* @param {Quiz_Cta_StartInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const quiz_cta_start = /** @type {((inputs?: Quiz_Cta_StartInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Quiz_Cta_StartInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.quiz_cta_start(inputs)
	if (locale === "en") return __en.quiz_cta_start(inputs)
	if (locale === "es") return __es.quiz_cta_start(inputs)
	return __pt.quiz_cta_start(inputs)
});
/**
* | output |
* | --- |
* | "Glossary" |
*
* @param {Glossary_Page_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const glossary_page_title = /** @type {((inputs?: Glossary_Page_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Glossary_Page_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.glossary_page_title(inputs)
	if (locale === "en") return __en.glossary_page_title(inputs)
	if (locale === "es") return __es.glossary_page_title(inputs)
	return __pt.glossary_page_title(inputs)
});
/**
* | output |
* | --- |
* | "Complete glossary with 35 terms on trans topics: gender identity, dysphoria, AMAB/AFAB, deadnaming, transition, non-binary and more. Clear definitions based ..." |
*
* @param {Glossary_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const glossary_seo_desc = /** @type {((inputs?: Glossary_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Glossary_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.glossary_seo_desc(inputs)
	if (locale === "en") return __en.glossary_seo_desc(inputs)
	if (locale === "es") return __es.glossary_seo_desc(inputs)
	return __pt.glossary_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Words matter. Here are the key terms, defined based on scientific sources." |
*
* @param {Glossary_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const glossary_intro = /** @type {((inputs?: Glossary_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Glossary_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.glossary_intro(inputs)
	if (locale === "en") return __en.glossary_intro(inputs)
	if (locale === "es") return __es.glossary_intro(inputs)
	return __pt.glossary_intro(inputs)
});
/**
* | output |
* | --- |
* | "Term" |
*
* @param {Glossary_Col_TermInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const glossary_col_term = /** @type {((inputs?: Glossary_Col_TermInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Glossary_Col_TermInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.glossary_col_term(inputs)
	if (locale === "en") return __en.glossary_col_term(inputs)
	if (locale === "es") return __es.glossary_col_term(inputs)
	return __pt.glossary_col_term(inputs)
});
/**
* | output |
* | --- |
* | "Definition" |
*
* @param {Glossary_Col_DefinitionInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const glossary_col_definition = /** @type {((inputs?: Glossary_Col_DefinitionInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Glossary_Col_DefinitionInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.glossary_col_definition(inputs)
	if (locale === "en") return __en.glossary_col_definition(inputs)
	if (locale === "es") return __es.glossary_col_definition(inputs)
	return __pt.glossary_col_definition(inputs)
});
/**
* | output |
* | --- |
* | "Learn more" |
*
* @param {Glossary_Read_MoreInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const glossary_read_more = /** @type {((inputs?: Glossary_Read_MoreInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Glossary_Read_MoreInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.glossary_read_more(inputs)
	if (locale === "en") return __en.glossary_read_more(inputs)
	if (locale === "es") return __es.glossary_read_more(inputs)
	return __pt.glossary_read_more(inputs)
});
/**
* | output |
* | --- |
* | "About Us" |
*
* @param {About_Page_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_page_title = /** @type {((inputs?: About_Page_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Page_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_page_title(inputs)
	if (locale === "en") return __en.about_page_title(inputs)
	if (locale === "es") return __es.about_page_title(inputs)
	return __pt.about_page_title(inputs)
});
/**
* | output |
* | --- |
* | "Discover the mission of {brand}: covering trans topics with scientific rigor, success stories and one of the most comprehensive thematic wikis in Italian." |
*
* @param {About_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_seo_desc = /** @type {((inputs: About_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_seo_desc(inputs)
	if (locale === "en") return __en.about_seo_desc(inputs)
	if (locale === "es") return __es.about_seo_desc(inputs)
	return __pt.about_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "<strong>{brand}</strong> was created with the goal of providing clear and scientifically rigorous information on trans topics, telling success stories and bu..." |
*
* @param {About_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_intro = /** @type {((inputs: About_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_intro(inputs)
	if (locale === "en") return __en.about_intro(inputs)
	if (locale === "es") return __es.about_intro(inputs)
	return __pt.about_intro(inputs)
});
/**
* | output |
* | --- |
* | "Mission" |
*
* @param {About_Mission_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_mission_title = /** @type {((inputs?: About_Mission_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Mission_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_mission_title(inputs)
	if (locale === "en") return __en.about_mission_title(inputs)
	if (locale === "es") return __es.about_mission_title(inputs)
	return __pt.about_mission_title(inputs)
});
/**
* | output |
* | --- |
* | "Our project aims to <strong>inform</strong> on topics related to gender identity with scientific rigor, making accessible content that is often confined to a..." |
*
* @param {About_Mission_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_mission_p1 = /** @type {((inputs?: About_Mission_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Mission_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_mission_p1(inputs)
	if (locale === "en") return __en.about_mission_p1(inputs)
	if (locale === "es") return __es.about_mission_p1(inputs)
	return __pt.about_mission_p1(inputs)
});
/**
* | output |
* | --- |
* | "We believe the <strong>dominant narrative</strong> about trans people is incomplete. Difficulties are discussed, successes rarely. Entrepreneurs, artists, la..." |
*
* @param {About_Mission_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_mission_p2 = /** @type {((inputs?: About_Mission_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Mission_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_mission_p2(inputs)
	if (locale === "en") return __en.about_mission_p2(inputs)
	if (locale === "es") return __es.about_mission_p2(inputs)
	return __pt.about_mission_p2(inputs)
});
/**
* | output |
* | --- |
* | "We want to be an <strong>accessible resource</strong> for both trans and cisgender people who want to better understand these topics, in clear and respectful..." |
*
* @param {About_Mission_P3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_mission_p3 = /** @type {((inputs?: About_Mission_P3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Mission_P3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_mission_p3(inputs)
	if (locale === "en") return __en.about_mission_p3(inputs)
	if (locale === "es") return __es.about_mission_p3(inputs)
	return __pt.about_mission_p3(inputs)
});
/**
* | output |
* | --- |
* | "The project is founded and curated by <strong>Andrea Buttarelli</strong>, lecturer at <strong>IED</strong> (Istituto Europeo di Design) and entrepreneur in t..." |
*
* @param {About_Mission_P4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_mission_p4 = /** @type {((inputs?: About_Mission_P4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Mission_P4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_mission_p4(inputs)
	if (locale === "en") return __en.about_mission_p4(inputs)
	if (locale === "es") return __es.about_mission_p4(inputs)
	return __pt.about_mission_p4(inputs)
});
/**
* | output |
* | --- |
* | "Methodology" |
*
* @param {About_Methodology_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_methodology_title = /** @type {((inputs?: About_Methodology_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Methodology_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_methodology_title(inputs)
	if (locale === "en") return __en.about_methodology_title(inputs)
	if (locale === "es") return __es.about_methodology_title(inputs)
	return __pt.about_methodology_title(inputs)
});
/**
* | output |
* | --- |
* | "The quality of information depends on its sources. That's why we adopt a rigorous approach in selecting and citing bibliographic references." |
*
* @param {About_Methodology_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_methodology_p1 = /** @type {((inputs?: About_Methodology_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Methodology_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_methodology_p1(inputs)
	if (locale === "en") return __en.about_methodology_p1(inputs)
	if (locale === "es") return __es.about_methodology_p1(inputs)
	return __pt.about_methodology_p1(inputs)
});
/**
* | output |
* | --- |
* | "Every article cites <strong>peer-reviewed sources</strong>, i.e., publications subjected to review by the scientific community." |
*
* @param {About_Methodology_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_methodology_li1 = /** @type {((inputs?: About_Methodology_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Methodology_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_methodology_li1(inputs)
	if (locale === "en") return __en.about_methodology_li1(inputs)
	if (locale === "es") return __es.about_methodology_li1(inputs)
	return __pt.about_methodology_li1(inputs)
});
/**
* | output |
* | --- |
* | "Content is <strong>regularly updated</strong> to reflect the latest evidence and developments in research." |
*
* @param {About_Methodology_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_methodology_li2 = /** @type {((inputs?: About_Methodology_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Methodology_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_methodology_li2(inputs)
	if (locale === "en") return __en.about_methodology_li2(inputs)
	if (locale === "es") return __es.about_methodology_li2(inputs)
	return __pt.about_methodology_li2(inputs)
});
/**
* | output |
* | --- |
* | "We maintain full <strong>transparency on methods</strong>: every relevant claim includes a reference to the original source, directly accessible." |
*
* @param {About_Methodology_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_methodology_li3 = /** @type {((inputs?: About_Methodology_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Methodology_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_methodology_li3(inputs)
	if (locale === "en") return __en.about_methodology_li3(inputs)
	if (locale === "es") return __es.about_methodology_li3(inputs)
	return __pt.about_methodology_li3(inputs)
});
/**
* | output |
* | --- |
* | "This approach allows us to offer reliable content and contribute to an informed, fact-based public discussion." |
*
* @param {About_Methodology_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_methodology_p2 = /** @type {((inputs?: About_Methodology_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Methodology_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_methodology_p2(inputs)
	if (locale === "en") return __en.about_methodology_p2(inputs)
	if (locale === "es") return __es.about_methodology_p2(inputs)
	return __pt.about_methodology_p2(inputs)
});
/**
* | output |
* | --- |
* | "To learn more about our use of artificial intelligence, read <a href=\"/perche-ai\">why we use AI</a>." |
*
* @param {About_Methodology_P3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_methodology_p3 = /** @type {((inputs?: About_Methodology_P3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Methodology_P3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_methodology_p3(inputs)
	if (locale === "en") return __en.about_methodology_p3(inputs)
	if (locale === "es") return __es.about_methodology_p3(inputs)
	return __pt.about_methodology_p3(inputs)
});
/**
* | output |
* | --- |
* | "Open Source" |
*
* @param {About_Opensource_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_opensource_title = /** @type {((inputs?: About_Opensource_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Opensource_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_opensource_title(inputs)
	if (locale === "en") return __en.about_opensource_title(inputs)
	if (locale === "es") return __es.about_opensource_title(inputs)
	return __pt.about_opensource_title(inputs)
});
/**
* | output |
* | --- |
* | "{brand} is an <strong>open source</strong> project. The source code, articles and all content are public and available on GitHub." |
*
* @param {About_Opensource_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_opensource_p1 = /** @type {((inputs: About_Opensource_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Opensource_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_opensource_p1(inputs)
	if (locale === "en") return __en.about_opensource_p1(inputs)
	if (locale === "es") return __es.about_opensource_p1(inputs)
	return __pt.about_opensource_p1(inputs)
});
/**
* | output |
* | --- |
* | "Anyone can contribute: report errors, suggest improvements, add sources or write new articles. Transparency is not just about the sources we cite, but the pr..." |
*
* @param {About_Opensource_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_opensource_p2 = /** @type {((inputs?: About_Opensource_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Opensource_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_opensource_p2(inputs)
	if (locale === "en") return __en.about_opensource_p2(inputs)
	if (locale === "es") return __es.about_opensource_p2(inputs)
	return __pt.about_opensource_p2(inputs)
});
/**
* | output |
* | --- |
* | "Contacts" |
*
* @param {About_Contacts_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_contacts_title = /** @type {((inputs?: About_Contacts_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Contacts_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_contacts_title(inputs)
	if (locale === "en") return __en.about_contacts_title(inputs)
	if (locale === "es") return __es.about_contacts_title(inputs)
	return __pt.about_contacts_title(inputs)
});
/**
* | output |
* | --- |
* | "For questions, suggestions or collaborations:" |
*
* @param {About_Contacts_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_contacts_intro = /** @type {((inputs?: About_Contacts_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Contacts_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_contacts_intro(inputs)
	if (locale === "en") return __en.about_contacts_intro(inputs)
	if (locale === "es") return __es.about_contacts_intro(inputs)
	return __pt.about_contacts_intro(inputs)
});
/**
* | output |
* | --- |
* | "For associations and professionals" |
*
* @param {About_Associations_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_associations_title = /** @type {((inputs?: About_Associations_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Associations_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_associations_title(inputs)
	if (locale === "en") return __en.about_associations_title(inputs)
	if (locale === "es") return __es.about_associations_title(inputs)
	return __pt.about_associations_title(inputs)
});
/**
* | output |
* | --- |
* | "Are you an <strong>association</strong>, an <strong>organization</strong> or a <strong>professional</strong> working with trans people? We'd love to collabor..." |
*
* @param {About_Associations_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_associations_p1 = /** @type {((inputs?: About_Associations_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Associations_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_associations_p1(inputs)
	if (locale === "en") return __en.about_associations_p1(inputs)
	if (locale === "es") return __es.about_associations_p1(inputs)
	return __pt.about_associations_p1(inputs)
});
/**
* | output |
* | --- |
* | "Write to us at" |
*
* @param {About_Associations_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const about_associations_p2 = /** @type {((inputs?: About_Associations_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<About_Associations_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.about_associations_p2(inputs)
	if (locale === "en") return __en.about_associations_p2(inputs)
	if (locale === "es") return __es.about_associations_p2(inputs)
	return __pt.about_associations_p2(inputs)
});
/**
* | output |
* | --- |
* | "Resources for families of trans people \| {brand}" |
*
* @param {Family_Seo_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_seo_title = /** @type {((inputs: Family_Seo_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Seo_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_seo_title(inputs)
	if (locale === "en") return __en.family_seo_title(inputs)
	if (locale === "es") return __es.family_seo_title(inputs)
	return __pt.family_seo_title(inputs)
});
/**
* | output |
* | --- |
* | "Your child told you they're trans? Science-based guide for parents and families: how to support them, what to expect, answers to the most common questions." |
*
* @param {Family_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_seo_desc = /** @type {((inputs?: Family_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_seo_desc(inputs)
	if (locale === "en") return __en.family_seo_desc(inputs)
	if (locale === "es") return __es.family_seo_desc(inputs)
	return __pt.family_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Your child told you they're trans? You're in the right place." |
*
* @param {Family_Hero_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_hero_title = /** @type {((inputs?: Family_Hero_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Hero_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_hero_title(inputs)
	if (locale === "en") return __en.family_hero_title(inputs)
	if (locale === "es") return __es.family_hero_title(inputs)
	return __pt.family_hero_title(inputs)
});
/**
* | output |
* | --- |
* | "It's normal to have questions, doubts, fears. What matters is getting informed." |
*
* @param {Family_Hero_SubtitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_hero_subtitle = /** @type {((inputs?: Family_Hero_SubtitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Hero_SubtitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_hero_subtitle(inputs)
	if (locale === "en") return __en.family_hero_subtitle(inputs)
	if (locale === "es") return __es.family_hero_subtitle(inputs)
	return __pt.family_hero_subtitle(inputs)
});
/**
* | output |
* | --- |
* | "We've gathered the most important scientific resources to help you understand, support and accompany your child on their journey." |
*
* @param {Family_Hero_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_hero_desc = /** @type {((inputs?: Family_Hero_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Hero_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_hero_desc(inputs)
	if (locale === "en") return __en.family_hero_desc(inputs)
	if (locale === "es") return __es.family_hero_desc(inputs)
	return __pt.family_hero_desc(inputs)
});
/**
* | output |
* | --- |
* | "Where to start" |
*
* @param {Family_First_Steps_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_first_steps_title = /** @type {((inputs?: Family_First_Steps_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_First_Steps_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_first_steps_title(inputs)
	if (locale === "en") return __en.family_first_steps_title(inputs)
	if (locale === "es") return __es.family_first_steps_title(inputs)
	return __pt.family_first_steps_title(inputs)
});
/**
* | output |
* | --- |
* | "Essential resources for those facing this situation for the first time." |
*
* @param {Family_First_Steps_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_first_steps_desc = /** @type {((inputs?: Family_First_Steps_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_First_Steps_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_first_steps_desc(inputs)
	if (locale === "en") return __en.family_first_steps_desc(inputs)
	if (locale === "es") return __es.family_first_steps_desc(inputs)
	return __pt.family_first_steps_desc(inputs)
});
/**
* | output |
* | --- |
* | "Frequently asked questions" |
*
* @param {Family_Faq_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_title = /** @type {((inputs?: Family_Faq_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_title(inputs)
	if (locale === "en") return __en.family_faq_title(inputs)
	if (locale === "es") return __es.family_faq_title(inputs)
	return __pt.family_faq_title(inputs)
});
/**
* | output |
* | --- |
* | "The questions every parent asks. Answers based on scientific research." |
*
* @param {Family_Faq_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_desc = /** @type {((inputs?: Family_Faq_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_desc(inputs)
	if (locale === "en") return __en.family_faq_desc(inputs)
	if (locale === "es") return __es.family_faq_desc(inputs)
	return __pt.family_faq_desc(inputs)
});
/**
* | output |
* | --- |
* | "How do I know if my child is trans?" |
*
* @param {Family_Faq_1_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_1_q = /** @type {((inputs?: Family_Faq_1_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_1_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_1_q(inputs)
	if (locale === "en") return __en.family_faq_1_q(inputs)
	if (locale === "es") return __es.family_faq_1_q(inputs)
	return __pt.family_faq_1_q(inputs)
});
/**
* | output |
* | --- |
* | "There is no definitive test. Gender identity is a personal experience. The best approach is to listen, create a safe space and, if necessary, consult a speci..." |
*
* @param {Family_Faq_1_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_1_a = /** @type {((inputs?: Family_Faq_1_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_1_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_1_a(inputs)
	if (locale === "en") return __en.family_faq_1_a(inputs)
	if (locale === "es") return __es.family_faq_1_a(inputs)
	return __pt.family_faq_1_a(inputs)
});
/**
* | output |
* | --- |
* | "Is it just a phase?" |
*
* @param {Family_Faq_2_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_2_q = /** @type {((inputs?: Family_Faq_2_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_2_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_2_q(inputs)
	if (locale === "en") return __en.family_faq_2_q(inputs)
	if (locale === "es") return __es.family_faq_2_q(inputs)
	return __pt.family_faq_2_q(inputs)
});
/**
* | output |
* | --- |
* | "Research shows that gender identity solidifies between ages 3 and 5. Adolescents who express a trans identity persistently and consistently rarely change the..." |
*
* @param {Family_Faq_2_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_2_a = /** @type {((inputs?: Family_Faq_2_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_2_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_2_a(inputs)
	if (locale === "en") return __en.family_faq_2_a(inputs)
	if (locale === "es") return __es.family_faq_2_a(inputs)
	return __pt.family_faq_2_a(inputs)
});
/**
* | output |
* | --- |
* | "What can I do as a parent?" |
*
* @param {Family_Faq_3_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_3_q = /** @type {((inputs?: Family_Faq_3_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_3_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_3_q(inputs)
	if (locale === "en") return __en.family_faq_3_q(inputs)
	if (locale === "es") return __es.family_faq_3_q(inputs)
	return __pt.family_faq_3_q(inputs)
});
/**
* | output |
* | --- |
* | "Listen without judging, use the requested name and pronouns, inform yourself from scientific sources and seek support from expert professionals. Family suppo..." |
*
* @param {Family_Faq_3_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_3_a = /** @type {((inputs?: Family_Faq_3_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_3_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_3_a(inputs)
	if (locale === "en") return __en.family_faq_3_a(inputs)
	if (locale === "es") return __es.family_faq_3_a(inputs)
	return __pt.family_faq_3_a(inputs)
});
/**
* | output |
* | --- |
* | "Will my child have to undergo medical interventions?" |
*
* @param {Family_Faq_4_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_4_q = /** @type {((inputs?: Family_Faq_4_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_4_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_4_q(inputs)
	if (locale === "en") return __en.family_faq_4_q(inputs)
	if (locale === "es") return __es.family_faq_4_q(inputs)
	return __pt.family_faq_4_q(inputs)
});
/**
* | output |
* | --- |
* | "No. Transition is a personal journey and does not necessarily involve medical or surgical interventions. Each person chooses their own path. For minors, no p..." |
*
* @param {Family_Faq_4_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_4_a = /** @type {((inputs?: Family_Faq_4_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_4_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_4_a(inputs)
	if (locale === "en") return __en.family_faq_4_a(inputs)
	if (locale === "es") return __es.family_faq_4_a(inputs)
	return __pt.family_faq_4_a(inputs)
});
/**
* | output |
* | --- |
* | "How should I handle the name and pronouns?" |
*
* @param {Family_Faq_5_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_5_q = /** @type {((inputs?: Family_Faq_5_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_5_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_5_q(inputs)
	if (locale === "en") return __en.family_faq_5_q(inputs)
	if (locale === "es") return __es.family_faq_5_q(inputs)
	return __pt.family_faq_5_q(inputs)
});
/**
* | output |
* | --- |
* | "Using the name and pronouns chosen by your child is one of the most important things you can do. Research shows that respecting identity significantly reduce..." |
*
* @param {Family_Faq_5_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_5_a = /** @type {((inputs?: Family_Faq_5_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_5_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_5_a(inputs)
	if (locale === "en") return __en.family_faq_5_a(inputs)
	if (locale === "es") return __es.family_faq_5_a(inputs)
	return __pt.family_faq_5_a(inputs)
});
/**
* | output |
* | --- |
* | "Should I tell the school?" |
*
* @param {Family_Faq_6_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_6_q = /** @type {((inputs?: Family_Faq_6_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_6_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_6_q(inputs)
	if (locale === "en") return __en.family_faq_6_q(inputs)
	if (locale === "es") return __es.family_faq_6_q(inputs)
	return __pt.family_faq_6_q(inputs)
});
/**
* | output |
* | --- |
* | "The decision is your child's. Many schools have protocols for using a chosen name. Discuss it together and, if you decide to proceed, request a meeting with ..." |
*
* @param {Family_Faq_6_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_6_a = /** @type {((inputs?: Family_Faq_6_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_6_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_6_a(inputs)
	if (locale === "en") return __en.family_faq_6_a(inputs)
	if (locale === "es") return __es.family_faq_6_a(inputs)
	return __pt.family_faq_6_a(inputs)
});
/**
* | output |
* | --- |
* | "Is it my fault my child is trans?" |
*
* @param {Family_Faq_7_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_7_q = /** @type {((inputs?: Family_Faq_7_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_7_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_7_q(inputs)
	if (locale === "en") return __en.family_faq_7_q(inputs)
	if (locale === "es") return __es.family_faq_7_q(inputs)
	return __pt.family_faq_7_q(inputs)
});
/**
* | output |
* | --- |
* | "No. Gender identity is not caused by education, the family environment or traumatic experiences. Scientific research indicates a strong biological component,..." |
*
* @param {Family_Faq_7_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_7_a = /** @type {((inputs?: Family_Faq_7_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_7_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_7_a(inputs)
	if (locale === "en") return __en.family_faq_7_a(inputs)
	if (locale === "es") return __es.family_faq_7_a(inputs)
	return __pt.family_faq_7_a(inputs)
});
/**
* | output |
* | --- |
* | "Who can I turn to for professional support?" |
*
* @param {Family_Faq_8_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_8_q = /** @type {((inputs?: Family_Faq_8_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_8_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_8_q(inputs)
	if (locale === "en") return __en.family_faq_8_q(inputs)
	if (locale === "es") return __es.family_faq_8_q(inputs)
	return __pt.family_faq_8_q(inputs)
});
/**
* | output |
* | --- |
* | "Look for psychologists or therapists with experience in gender identity. Specialized centers exist in many regions. Parent associations of trans people can a..." |
*
* @param {Family_Faq_8_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_8_a = /** @type {((inputs?: Family_Faq_8_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_8_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_8_a(inputs)
	if (locale === "en") return __en.family_faq_8_a(inputs)
	if (locale === "es") return __es.family_faq_8_a(inputs)
	return __pt.family_faq_8_a(inputs)
});
/**
* | output |
* | --- |
* | "What if they change their mind?" |
*
* @param {Family_Faq_9_QInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_9_q = /** @type {((inputs?: Family_Faq_9_QInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_9_QInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_9_q(inputs)
	if (locale === "en") return __en.family_faq_9_q(inputs)
	if (locale === "es") return __es.family_faq_9_q(inputs)
	return __pt.family_faq_9_q(inputs)
});
/**
* | output |
* | --- |
* | "The detransition rate is below 2-3% according to the most recent meta-analyses, and in most cases it's due to social pressures, not a change in identity. Pat..." |
*
* @param {Family_Faq_9_AInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_faq_9_a = /** @type {((inputs?: Family_Faq_9_AInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Faq_9_AInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_faq_9_a(inputs)
	if (locale === "en") return __en.family_faq_9_a(inputs)
	if (locale === "es") return __es.family_faq_9_a(inputs)
	return __pt.family_faq_9_a(inputs)
});
/**
* | output |
* | --- |
* | "Learn more" |
*
* @param {Family_Deep_Dive_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_deep_dive_title = /** @type {((inputs?: Family_Deep_Dive_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Deep_Dive_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_deep_dive_title(inputs)
	if (locale === "en") return __en.family_deep_dive_title(inputs)
	if (locale === "es") return __es.family_deep_dive_title(inputs)
	return __pt.family_deep_dive_title(inputs)
});
/**
* | output |
* | --- |
* | "What science says: articles with peer-reviewed sources on identity, transition and well-being." |
*
* @param {Family_Deep_Dive_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_deep_dive_desc = /** @type {((inputs?: Family_Deep_Dive_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Deep_Dive_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_deep_dive_desc(inputs)
	if (locale === "en") return __en.family_deep_dive_desc(inputs)
	if (locale === "es") return __es.family_deep_dive_desc(inputs)
	return __pt.family_deep_dive_desc(inputs)
});
/**
* | output |
* | --- |
* | "You're not alone" |
*
* @param {Family_Cta_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_cta_title = /** @type {((inputs?: Family_Cta_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Cta_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_cta_title(inputs)
	if (locale === "en") return __en.family_cta_title(inputs)
	if (locale === "es") return __es.family_cta_title(inputs)
	return __pt.family_cta_title(inputs)
});
/**
* | output |
* | --- |
* | "Thousands of families are going through the same journey. Stay updated with the latest scientific resources." |
*
* @param {Family_Cta_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_cta_desc = /** @type {((inputs?: Family_Cta_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Cta_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_cta_desc(inputs)
	if (locale === "en") return __en.family_cta_desc(inputs)
	if (locale === "es") return __es.family_cta_desc(inputs)
	return __pt.family_cta_desc(inputs)
});
/**
* | output |
* | --- |
* | "Subscribe to the newsletter" |
*
* @param {Family_Cta_NewsletterInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_cta_newsletter = /** @type {((inputs?: Family_Cta_NewsletterInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Cta_NewsletterInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_cta_newsletter(inputs)
	if (locale === "en") return __en.family_cta_newsletter(inputs)
	if (locale === "es") return __es.family_cta_newsletter(inputs)
	return __pt.family_cta_newsletter(inputs)
});
/**
* | output |
* | --- |
* | "Want to explore all topics?" |
*
* @param {Family_Explore_AllInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_explore_all = /** @type {((inputs?: Family_Explore_AllInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Explore_AllInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_explore_all(inputs)
	if (locale === "en") return __en.family_explore_all(inputs)
	if (locale === "es") return __es.family_explore_all(inputs)
	return __pt.family_explore_all(inputs)
});
/**
* | output |
* | --- |
* | "Go to the Wiki" |
*
* @param {Family_Explore_WikiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const family_explore_wiki = /** @type {((inputs?: Family_Explore_WikiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Family_Explore_WikiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.family_explore_wiki(inputs)
	if (locale === "en") return __en.family_explore_wiki(inputs)
	if (locale === "es") return __es.family_explore_wiki(inputs)
	return __pt.family_explore_wiki(inputs)
});
/**
* | output |
* | --- |
* | "Trans resources for young people" |
*
* @param {Youth_Seo_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_seo_title = /** @type {((inputs?: Youth_Seo_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Seo_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_seo_title(inputs)
	if (locale === "en") return __en.youth_seo_title(inputs)
	if (locale === "es") return __es.youth_seo_title(inputs)
	return __pt.youth_seo_title(inputs)
});
/**
* | output |
* | --- |
* | "Are you exploring your gender identity? Scientific information, articles and resources for trans or questioning young people. Every piece of data is verifiable." |
*
* @param {Youth_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_seo_desc = /** @type {((inputs?: Youth_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_seo_desc(inputs)
	if (locale === "en") return __en.youth_seo_desc(inputs)
	if (locale === "es") return __es.youth_seo_desc(inputs)
	return __pt.youth_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Exploring your identity? You're in the right place." |
*
* @param {Youth_Hero_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_hero_title = /** @type {((inputs?: Youth_Hero_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Hero_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_hero_title(inputs)
	if (locale === "en") return __en.youth_hero_title(inputs)
	if (locale === "es") return __es.youth_hero_title(inputs)
	return __pt.youth_hero_title(inputs)
});
/**
* | output |
* | --- |
* | "You don't need to have it all figured out. You need clear information." |
*
* @param {Youth_Hero_SubtitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_hero_subtitle = /** @type {((inputs?: Youth_Hero_SubtitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Hero_SubtitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_hero_subtitle(inputs)
	if (locale === "en") return __en.youth_hero_subtitle(inputs)
	if (locale === "es") return __es.youth_hero_subtitle(inputs)
	return __pt.youth_hero_subtitle(inputs)
});
/**
* | output |
* | --- |
* | "Articles based on scientific research, written for those who are asking themselves questions. No judgments, just verifiable facts." |
*
* @param {Youth_Hero_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_hero_desc = /** @type {((inputs?: Youth_Hero_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Hero_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_hero_desc(inputs)
	if (locale === "en") return __en.youth_hero_desc(inputs)
	if (locale === "es") return __es.youth_hero_desc(inputs)
	return __pt.youth_hero_desc(inputs)
});
/**
* | output |
* | --- |
* | "Where to start" |
*
* @param {Youth_First_Steps_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_first_steps_title = /** @type {((inputs?: Youth_First_Steps_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_First_Steps_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_first_steps_title(inputs)
	if (locale === "en") return __en.youth_first_steps_title(inputs)
	if (locale === "es") return __es.youth_first_steps_title(inputs)
	return __pt.youth_first_steps_title(inputs)
});
/**
* | output |
* | --- |
* | "Selected articles for those asking their first questions." |
*
* @param {Youth_First_Steps_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_first_steps_desc = /** @type {((inputs?: Youth_First_Steps_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_First_Steps_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_first_steps_desc(inputs)
	if (locale === "en") return __en.youth_first_steps_desc(inputs)
	if (locale === "es") return __es.youth_first_steps_desc(inputs)
	return __pt.youth_first_steps_desc(inputs)
});
/**
* | output |
* | --- |
* | "Stay updated" |
*
* @param {Youth_Cta_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_cta_title = /** @type {((inputs?: Youth_Cta_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Cta_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_cta_title(inputs)
	if (locale === "en") return __en.youth_cta_title(inputs)
	if (locale === "es") return __es.youth_cta_title(inputs)
	return __pt.youth_cta_title(inputs)
});
/**
* | output |
* | --- |
* | "New articles, scientific updates and resources. No spam, just useful content." |
*
* @param {Youth_Cta_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_cta_desc = /** @type {((inputs?: Youth_Cta_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Cta_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_cta_desc(inputs)
	if (locale === "en") return __en.youth_cta_desc(inputs)
	if (locale === "es") return __es.youth_cta_desc(inputs)
	return __pt.youth_cta_desc(inputs)
});
/**
* | output |
* | --- |
* | "Subscribe to the newsletter" |
*
* @param {Youth_Cta_NewsletterInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_cta_newsletter = /** @type {((inputs?: Youth_Cta_NewsletterInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Cta_NewsletterInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_cta_newsletter(inputs)
	if (locale === "en") return __en.youth_cta_newsletter(inputs)
	if (locale === "es") return __es.youth_cta_newsletter(inputs)
	return __pt.youth_cta_newsletter(inputs)
});
/**
* | output |
* | --- |
* | "Want to explore all topics?" |
*
* @param {Youth_Explore_AllInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_explore_all = /** @type {((inputs?: Youth_Explore_AllInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Explore_AllInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_explore_all(inputs)
	if (locale === "en") return __en.youth_explore_all(inputs)
	if (locale === "es") return __es.youth_explore_all(inputs)
	return __pt.youth_explore_all(inputs)
});
/**
* | output |
* | --- |
* | "Go to the Wiki" |
*
* @param {Youth_Explore_WikiInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const youth_explore_wiki = /** @type {((inputs?: Youth_Explore_WikiInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Youth_Explore_WikiInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.youth_explore_wiki(inputs)
	if (locale === "en") return __en.youth_explore_wiki(inputs)
	if (locale === "es") return __es.youth_explore_wiki(inputs)
	return __pt.youth_explore_wiki(inputs)
});
/**
* | output |
* | --- |
* | "Newsletter" |
*
* @param {Newsletter_Page_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const newsletter_page_title = /** @type {((inputs?: Newsletter_Page_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Newsletter_Page_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.newsletter_page_title(inputs)
	if (locale === "en") return __en.newsletter_page_title(inputs)
	if (locale === "es") return __es.newsletter_page_title(inputs)
	return __pt.newsletter_page_title(inputs)
});
/**
* | output |
* | --- |
* | "Subscribe to the {brand} newsletter: new articles, updates and in-depth content on trans topics. No spam, just facts." |
*
* @param {Newsletter_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const newsletter_seo_desc = /** @type {((inputs: Newsletter_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Newsletter_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.newsletter_seo_desc(inputs)
	if (locale === "en") return __en.newsletter_seo_desc(inputs)
	if (locale === "es") return __es.newsletter_seo_desc(inputs)
	return __pt.newsletter_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Stay updated" |
*
* @param {Newsletter_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const newsletter_title = /** @type {((inputs?: Newsletter_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Newsletter_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.newsletter_title(inputs)
	if (locale === "en") return __en.newsletter_title(inputs)
	if (locale === "es") return __es.newsletter_title(inputs)
	return __pt.newsletter_title(inputs)
});
/**
* | output |
* | --- |
* | "New articles and updates on trans topics. No spam, just facts." |
*
* @param {Newsletter_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const newsletter_desc = /** @type {((inputs?: Newsletter_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Newsletter_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.newsletter_desc(inputs)
	if (locale === "en") return __en.newsletter_desc(inputs)
	if (locale === "es") return __es.newsletter_desc(inputs)
	return __pt.newsletter_desc(inputs)
});
/**
* | output |
* | --- |
* | "Why we use AI" |
*
* @param {Ai_Page_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_page_title = /** @type {((inputs?: Ai_Page_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Page_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_page_title(inputs)
	if (locale === "en") return __en.ai_page_title(inputs)
	if (locale === "es") return __es.ai_page_title(inputs)
	return __pt.ai_page_title(inputs)
});
/**
* | output |
* | --- |
* | "How and why {brand} uses artificial intelligence to create verified and accessible content on trans topics." |
*
* @param {Ai_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_seo_desc = /** @type {((inputs: Ai_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_seo_desc(inputs)
	if (locale === "en") return __en.ai_seo_desc(inputs)
	if (locale === "es") return __es.ai_seo_desc(inputs)
	return __pt.ai_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Artificial intelligence is a tool. Like any tool, its value depends on how it's used. Here we explain how we use it, and why." |
*
* @param {Ai_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_intro = /** @type {((inputs?: Ai_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_intro(inputs)
	if (locale === "en") return __en.ai_intro(inputs)
	if (locale === "es") return __es.ai_intro(inputs)
	return __pt.ai_intro(inputs)
});
/**
* | output |
* | --- |
* | "How we use AI" |
*
* @param {Ai_How_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_how_title = /** @type {((inputs?: Ai_How_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_How_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_how_title(inputs)
	if (locale === "en") return __en.ai_how_title(inputs)
	if (locale === "es") return __es.ai_how_title(inputs)
	return __pt.ai_how_title(inputs)
});
/**
* | output |
* | --- |
* | "We use language models to generate <strong>initial drafts</strong> of wiki articles. Each draft is then verified, corrected and supplemented with academic an..." |
*
* @param {Ai_How_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_how_p1 = /** @type {((inputs?: Ai_How_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_How_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_how_p1(inputs)
	if (locale === "en") return __en.ai_how_p1(inputs)
	if (locale === "es") return __es.ai_how_p1(inputs)
	return __pt.ai_how_p1(inputs)
});
/**
* | output |
* | --- |
* | "Each article contains on average <strong>8-15 cited sources</strong>, with clickable inline references that link directly to the original source. The \"AI-gen..." |
*
* @param {Ai_How_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_how_p2 = /** @type {((inputs?: Ai_How_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_How_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_how_p2(inputs)
	if (locale === "en") return __en.ai_how_p2(inputs)
	if (locale === "es") return __es.ai_how_p2(inputs)
	return __pt.ai_how_p2(inputs)
});
/**
* | output |
* | --- |
* | "AI doesn't replace verification: it <strong>accelerates</strong> it. It allows us to cover more topics, in less time, maintaining the same rigor as a fully h..." |
*
* @param {Ai_How_P3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_how_p3 = /** @type {((inputs?: Ai_How_P3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_How_P3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_how_p3(inputs)
	if (locale === "en") return __en.ai_how_p3(inputs)
	if (locale === "es") return __es.ai_how_p3(inputs)
	return __pt.ai_how_p3(inputs)
});
/**
* | output |
* | --- |
* | "\"AI is unreliable\"" |
*
* @param {Ai_Unreliable_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_unreliable_title = /** @type {((inputs?: Ai_Unreliable_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Unreliable_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_unreliable_title(inputs)
	if (locale === "en") return __en.ai_unreliable_title(inputs)
	if (locale === "es") return __es.ai_unreliable_title(inputs)
	return __pt.ai_unreliable_title(inputs)
});
/**
* | output |
* | --- |
* | "Language models can generate incorrect information. This is a documented fact, and we take it seriously. For this reason, <strong>no content is published wit..." |
*
* @param {Ai_Unreliable_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_unreliable_p1 = /** @type {((inputs?: Ai_Unreliable_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Unreliable_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_unreliable_p1(inputs)
	if (locale === "en") return __en.ai_unreliable_p1(inputs)
	if (locale === "es") return __es.ai_unreliable_p1(inputs)
	return __pt.ai_unreliable_p1(inputs)
});
/**
* | output |
* | --- |
* | "Every relevant claim in our articles is supported by an external source: peer-reviewed studies, guidelines from organizations like the WHO, WPATH or APA, and..." |
*
* @param {Ai_Unreliable_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_unreliable_p2 = /** @type {((inputs?: Ai_Unreliable_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Unreliable_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_unreliable_p2(inputs)
	if (locale === "en") return __en.ai_unreliable_p2(inputs)
	if (locale === "es") return __es.ai_unreliable_p2(inputs)
	return __pt.ai_unreliable_p2(inputs)
});
/**
* | output |
* | --- |
* | "The problem is not the tool, but <strong>how it's used</strong>. An AI-generated article verified with 12 academic sources is more reliable than a hand-writt..." |
*
* @param {Ai_Unreliable_P3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_unreliable_p3 = /** @type {((inputs?: Ai_Unreliable_P3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Unreliable_P3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_unreliable_p3(inputs)
	if (locale === "en") return __en.ai_unreliable_p3(inputs)
	if (locale === "es") return __es.ai_unreliable_p3(inputs)
	return __pt.ai_unreliable_p3(inputs)
});
/**
* | output |
* | --- |
* | "\"AI pollutes\"" |
*
* @param {Ai_Pollution_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_pollution_title = /** @type {((inputs?: Ai_Pollution_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Pollution_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_pollution_title(inputs)
	if (locale === "en") return __en.ai_pollution_title(inputs)
	if (locale === "es") return __es.ai_pollution_title(inputs)
	return __pt.ai_pollution_title(inputs)
});
/**
* | output |
* | --- |
* | "Training large language models requires significant energy. However, it's important to put these figures in context." |
*
* @param {Ai_Pollution_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_pollution_p1 = /** @type {((inputs?: Ai_Pollution_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Pollution_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_pollution_p1(inputs)
	if (locale === "en") return __en.ai_pollution_p1(inputs)
	if (locale === "es") return __es.ai_pollution_p1(inputs)
	return __pt.ai_pollution_p1(inputs)
});
/**
* | output |
* | --- |
* | "According to the International Energy Agency (IEA), data centers represent about <strong>1-1.5% of global electricity consumption</strong>, a share that incl..." |
*
* @param {Ai_Pollution_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_pollution_p2 = /** @type {((inputs?: Ai_Pollution_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Pollution_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_pollution_p2(inputs)
	if (locale === "en") return __en.ai_pollution_p2(inputs)
	if (locale === "es") return __es.ai_pollution_p2(inputs)
	return __pt.ai_pollution_p2(inputs)
});
/**
* | output |
* | --- |
* | "Our use of AI is limited to <strong>generating text drafts</strong>, a low-consumption operation compared to training new models. We don't train models: we u..." |
*
* @param {Ai_Pollution_P3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_pollution_p3 = /** @type {((inputs?: Ai_Pollution_P3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Pollution_P3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_pollution_p3(inputs)
	if (locale === "en") return __en.ai_pollution_p3(inputs)
	if (locale === "es") return __es.ai_pollution_p3(inputs)
	return __pt.ai_pollution_p3(inputs)
});
/**
* | output |
* | --- |
* | "We believe the environmental cost of these operations is amply justified by the value of the result: accessible, verified and free information on topics ofte..." |
*
* @param {Ai_Pollution_P4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_pollution_p4 = /** @type {((inputs?: Ai_Pollution_P4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Pollution_P4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_pollution_p4(inputs)
	if (locale === "en") return __en.ai_pollution_p4(inputs)
	if (locale === "es") return __es.ai_pollution_p4(inputs)
	return __pt.ai_pollution_p4(inputs)
});
/**
* | output |
* | --- |
* | "\"AI takes jobs from journalists\"" |
*
* @param {Ai_Jobs_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_jobs_title = /** @type {((inputs?: Ai_Jobs_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Jobs_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_jobs_title(inputs)
	if (locale === "en") return __en.ai_jobs_title(inputs)
	if (locale === "es") return __es.ai_jobs_title(inputs)
	return __pt.ai_jobs_title(inputs)
});
/**
* | output |
* | --- |
* | "{brand} is an <strong>open source and non-profit</strong> project. We don't exist instead of a newsroom: we exist because no newsroom systematically covers t..." |
*
* @param {Ai_Jobs_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_jobs_p1 = /** @type {((inputs: Ai_Jobs_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Jobs_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_jobs_p1(inputs)
	if (locale === "en") return __en.ai_jobs_p1(inputs)
	if (locale === "es") return __es.ai_jobs_p1(inputs)
	return __pt.ai_jobs_p1(inputs)
});
/**
* | output |
* | --- |
* | "AI allows us to create a <strong>resource that otherwise wouldn't exist</strong>. Without it, the time cost of producing over 20 in-depth articles, a glossar..." |
*
* @param {Ai_Jobs_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_jobs_p2 = /** @type {((inputs?: Ai_Jobs_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Jobs_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_jobs_p2(inputs)
	if (locale === "en") return __en.ai_jobs_p2(inputs)
	if (locale === "es") return __es.ai_jobs_p2(inputs)
	return __pt.ai_jobs_p2(inputs)
});
/**
* | output |
* | --- |
* | "We haven't replaced anyone. We've created something new." |
*
* @param {Ai_Jobs_P3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_jobs_p3 = /** @type {((inputs?: Ai_Jobs_P3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Jobs_P3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_jobs_p3(inputs)
	if (locale === "en") return __en.ai_jobs_p3(inputs)
	if (locale === "es") return __es.ai_jobs_p3(inputs)
	return __pt.ai_jobs_p3(inputs)
});
/**
* | output |
* | --- |
* | "\"AI has biases and prejudices\"" |
*
* @param {Ai_Bias_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_bias_title = /** @type {((inputs?: Ai_Bias_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Bias_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_bias_title(inputs)
	if (locale === "en") return __en.ai_bias_title(inputs)
	if (locale === "es") return __es.ai_bias_title(inputs)
	return __pt.ai_bias_title(inputs)
});
/**
* | output |
* | --- |
* | "Language models reflect the data they were trained on, which may contain cultural, gender or other biases. This is a real risk, and we address it with concre..." |
*
* @param {Ai_Bias_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_bias_p1 = /** @type {((inputs?: Ai_Bias_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Bias_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_bias_p1(inputs)
	if (locale === "en") return __en.ai_bias_p1(inputs)
	if (locale === "es") return __es.ai_bias_p1(inputs)
	return __pt.ai_bias_p1(inputs)
});
/**
* | output |
* | --- |
* | "Every piece of content is <strong>reviewed by people</strong> before publication." |
*
* @param {Ai_Bias_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_bias_li1 = /** @type {((inputs?: Ai_Bias_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Bias_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_bias_li1(inputs)
	if (locale === "en") return __en.ai_bias_li1(inputs)
	if (locale === "es") return __es.ai_bias_li1(inputs)
	return __pt.ai_bias_li1(inputs)
});
/**
* | output |
* | --- |
* | "Claims are verified with <strong>external sources</strong> independent of the model." |
*
* @param {Ai_Bias_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_bias_li2 = /** @type {((inputs?: Ai_Bias_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Bias_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_bias_li2(inputs)
	if (locale === "en") return __en.ai_bias_li2(inputs)
	if (locale === "es") return __es.ai_bias_li2(inputs)
	return __pt.ai_bias_li2(inputs)
});
/**
* | output |
* | --- |
* | "The code and content are <strong>open source</strong>: anyone can report errors, biases or inaccuracies via GitHub." |
*
* @param {Ai_Bias_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_bias_li3 = /** @type {((inputs?: Ai_Bias_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Bias_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_bias_li3(inputs)
	if (locale === "en") return __en.ai_bias_li3(inputs)
	if (locale === "es") return __es.ai_bias_li3(inputs)
	return __pt.ai_bias_li3(inputs)
});
/**
* | output |
* | --- |
* | "We regularly update articles to reflect the <strong>latest scientific evidence</strong>." |
*
* @param {Ai_Bias_Li4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_bias_li4 = /** @type {((inputs?: Ai_Bias_Li4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Bias_Li4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_bias_li4(inputs)
	if (locale === "en") return __en.ai_bias_li4(inputs)
	if (locale === "es") return __es.ai_bias_li4(inputs)
	return __pt.ai_bias_li4(inputs)
});
/**
* | output |
* | --- |
* | "Bias is not a problem exclusive to AI. Human authors also have biases. The difference lies in the transparency of the process and the willingness to self-cor..." |
*
* @param {Ai_Bias_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_bias_p2 = /** @type {((inputs?: Ai_Bias_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Bias_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_bias_p2(inputs)
	if (locale === "en") return __en.ai_bias_p2(inputs)
	if (locale === "es") return __es.ai_bias_p2(inputs)
	return __pt.ai_bias_p2(inputs)
});
/**
* | output |
* | --- |
* | "Our commitment" |
*
* @param {Ai_Commitment_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_commitment_title = /** @type {((inputs?: Ai_Commitment_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Commitment_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_commitment_title(inputs)
	if (locale === "en") return __en.ai_commitment_title(inputs)
	if (locale === "es") return __es.ai_commitment_title(inputs)
	return __pt.ai_commitment_title(inputs)
});
/**
* | output |
* | --- |
* | "We commit to using AI responsibly, transparently and in service of information. Specifically:" |
*
* @param {Ai_Commitment_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_commitment_intro = /** @type {((inputs?: Ai_Commitment_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Commitment_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_commitment_intro(inputs)
	if (locale === "en") return __en.ai_commitment_intro(inputs)
	if (locale === "es") return __es.ai_commitment_intro(inputs)
	return __pt.ai_commitment_intro(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Transparency</strong>: every article displays the \"AI-generated\" badge and includes verifiable inline citations." |
*
* @param {Ai_Commitment_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_commitment_li1 = /** @type {((inputs?: Ai_Commitment_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Commitment_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_commitment_li1(inputs)
	if (locale === "en") return __en.ai_commitment_li1(inputs)
	if (locale === "es") return __es.ai_commitment_li1(inputs)
	return __pt.ai_commitment_li1(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Open source</strong>: the code, articles and data are public on GitHub." |
*
* @param {Ai_Commitment_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_commitment_li2 = /** @type {((inputs?: Ai_Commitment_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Commitment_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_commitment_li2(inputs)
	if (locale === "en") return __en.ai_commitment_li2(inputs)
	if (locale === "es") return __es.ai_commitment_li2(inputs)
	return __pt.ai_commitment_li2(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Continuous verification</strong>: we update content when new evidence emerges or errors are reported." |
*
* @param {Ai_Commitment_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_commitment_li3 = /** @type {((inputs?: Ai_Commitment_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Commitment_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_commitment_li3(inputs)
	if (locale === "en") return __en.ai_commitment_li3(inputs)
	if (locale === "es") return __es.ai_commitment_li3(inputs)
	return __pt.ai_commitment_li3(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Accessibility</strong>: everything is free, no paywall, no advertising." |
*
* @param {Ai_Commitment_Li4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_commitment_li4 = /** @type {((inputs?: Ai_Commitment_Li4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Commitment_Li4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_commitment_li4(inputs)
	if (locale === "en") return __en.ai_commitment_li4(inputs)
	if (locale === "es") return __es.ai_commitment_li4(inputs)
	return __pt.ai_commitment_li4(inputs)
});
/**
* | output |
* | --- |
* | "If you have questions, suggestions or want to report an inaccuracy, write to us at" |
*
* @param {Ai_Commitment_ContactInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const ai_commitment_contact = /** @type {((inputs?: Ai_Commitment_ContactInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ai_Commitment_ContactInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.ai_commitment_contact(inputs)
	if (locale === "en") return __en.ai_commitment_contact(inputs)
	if (locale === "es") return __es.ai_commitment_contact(inputs)
	return __pt.ai_commitment_contact(inputs)
});
/**
* | output |
* | --- |
* | "Last updated: February 21, 2026" |
*
* @param {Legal_Last_UpdatedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_last_updated = /** @type {((inputs?: Legal_Last_UpdatedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Last_UpdatedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_last_updated(inputs)
	if (locale === "en") return __en.legal_last_updated(inputs)
	if (locale === "es") return __es.legal_last_updated(inputs)
	return __pt.legal_last_updated(inputs)
});
/**
* | output |
* | --- |
* | "Cookie Policy" |
*
* @param {Legal_Cookie_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_title = /** @type {((inputs?: Legal_Cookie_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_title(inputs)
	if (locale === "en") return __en.legal_cookie_title(inputs)
	if (locale === "es") return __es.legal_cookie_title(inputs)
	return __pt.legal_cookie_title(inputs)
});
/**
* | output |
* | --- |
* | "Information on the use of cookies on {brand}: which cookies we use, why, and how to manage your preferences." |
*
* @param {Legal_Cookie_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_seo_desc = /** @type {((inputs: Legal_Cookie_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_seo_desc(inputs)
	if (locale === "en") return __en.legal_cookie_seo_desc(inputs)
	if (locale === "es") return __es.legal_cookie_seo_desc(inputs)
	return __pt.legal_cookie_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "What are cookies" |
*
* @param {Legal_Cookie_What_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_what_title = /** @type {((inputs?: Legal_Cookie_What_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_What_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_what_title(inputs)
	if (locale === "en") return __en.legal_cookie_what_title(inputs)
	if (locale === "es") return __es.legal_cookie_what_title(inputs)
	return __pt.legal_cookie_what_title(inputs)
});
/**
* | output |
* | --- |
* | "Cookies are small text files that websites save on your device during browsing. They are used to make the site work, improve the browsing experience and coll..." |
*
* @param {Legal_Cookie_What_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_what_p1 = /** @type {((inputs?: Legal_Cookie_What_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_What_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_what_p1(inputs)
	if (locale === "en") return __en.legal_cookie_what_p1(inputs)
	if (locale === "es") return __es.legal_cookie_what_p1(inputs)
	return __pt.legal_cookie_what_p1(inputs)
});
/**
* | output |
* | --- |
* | "Technical cookies" |
*
* @param {Legal_Cookie_Technical_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_technical_title = /** @type {((inputs?: Legal_Cookie_Technical_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Technical_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_technical_title(inputs)
	if (locale === "en") return __en.legal_cookie_technical_title(inputs)
	if (locale === "es") return __es.legal_cookie_technical_title(inputs)
	return __pt.legal_cookie_technical_title(inputs)
});
/**
* | output |
* | --- |
* | "These cookies are strictly necessary for the site to function and do not require your consent." |
*
* @param {Legal_Cookie_Technical_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_technical_p1 = /** @type {((inputs?: Legal_Cookie_Technical_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Technical_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_technical_p1(inputs)
	if (locale === "en") return __en.legal_cookie_technical_p1(inputs)
	if (locale === "es") return __es.legal_cookie_technical_p1(inputs)
	return __pt.legal_cookie_technical_p1(inputs)
});
/**
* | output |
* | --- |
* | "Name" |
*
* @param {Legal_Cookie_Table_NameInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_table_name = /** @type {((inputs?: Legal_Cookie_Table_NameInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Table_NameInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_table_name(inputs)
	if (locale === "en") return __en.legal_cookie_table_name(inputs)
	if (locale === "es") return __es.legal_cookie_table_name(inputs)
	return __pt.legal_cookie_table_name(inputs)
});
/**
* | output |
* | --- |
* | "Purpose" |
*
* @param {Legal_Cookie_Table_PurposeInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_table_purpose = /** @type {((inputs?: Legal_Cookie_Table_PurposeInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Table_PurposeInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_table_purpose(inputs)
	if (locale === "en") return __en.legal_cookie_table_purpose(inputs)
	if (locale === "es") return __es.legal_cookie_table_purpose(inputs)
	return __pt.legal_cookie_table_purpose(inputs)
});
/**
* | output |
* | --- |
* | "Duration" |
*
* @param {Legal_Cookie_Table_DurationInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_table_duration = /** @type {((inputs?: Legal_Cookie_Table_DurationInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Table_DurationInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_table_duration(inputs)
	if (locale === "en") return __en.legal_cookie_table_duration(inputs)
	if (locale === "es") return __es.legal_cookie_table_duration(inputs)
	return __pt.legal_cookie_table_duration(inputs)
});
/**
* | output |
* | --- |
* | "Stores light/dark theme preference" |
*
* @param {Legal_Cookie_Theme_PurposeInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_theme_purpose = /** @type {((inputs?: Legal_Cookie_Theme_PurposeInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Theme_PurposeInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_theme_purpose(inputs)
	if (locale === "en") return __en.legal_cookie_theme_purpose(inputs)
	if (locale === "es") return __es.legal_cookie_theme_purpose(inputs)
	return __pt.legal_cookie_theme_purpose(inputs)
});
/**
* | output |
* | --- |
* | "Permanent" |
*
* @param {Legal_Cookie_Theme_DurationInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_theme_duration = /** @type {((inputs?: Legal_Cookie_Theme_DurationInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Theme_DurationInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_theme_duration(inputs)
	if (locale === "en") return __en.legal_cookie_theme_duration(inputs)
	if (locale === "es") return __es.legal_cookie_theme_duration(inputs)
	return __pt.legal_cookie_theme_duration(inputs)
});
/**
* | output |
* | --- |
* | "Stores your cookie choice" |
*
* @param {Legal_Cookie_Consent_PurposeInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_consent_purpose = /** @type {((inputs?: Legal_Cookie_Consent_PurposeInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Consent_PurposeInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_consent_purpose(inputs)
	if (locale === "en") return __en.legal_cookie_consent_purpose(inputs)
	if (locale === "es") return __es.legal_cookie_consent_purpose(inputs)
	return __pt.legal_cookie_consent_purpose(inputs)
});
/**
* | output |
* | --- |
* | "Permanent" |
*
* @param {Legal_Cookie_Consent_DurationInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_consent_duration = /** @type {((inputs?: Legal_Cookie_Consent_DurationInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Consent_DurationInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_consent_duration(inputs)
	if (locale === "en") return __en.legal_cookie_consent_duration(inputs)
	if (locale === "es") return __es.legal_cookie_consent_duration(inputs)
	return __pt.legal_cookie_consent_duration(inputs)
});
/**
* | output |
* | --- |
* | "Analytics cookies" |
*
* @param {Legal_Cookie_Analytics_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_analytics_title = /** @type {((inputs?: Legal_Cookie_Analytics_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Analytics_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_analytics_title(inputs)
	if (locale === "en") return __en.legal_cookie_analytics_title(inputs)
	if (locale === "es") return __es.legal_cookie_analytics_title(inputs)
	return __pt.legal_cookie_analytics_title(inputs)
});
/**
* | output |
* | --- |
* | "These cookies are activated <strong>only after your explicit consent</strong> via the banner shown on your first visit. They collect anonymous and aggregate ..." |
*
* @param {Legal_Cookie_Analytics_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_analytics_p1 = /** @type {((inputs?: Legal_Cookie_Analytics_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Analytics_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_analytics_p1(inputs)
	if (locale === "en") return __en.legal_cookie_analytics_p1(inputs)
	if (locale === "es") return __es.legal_cookie_analytics_p1(inputs)
	return __pt.legal_cookie_analytics_p1(inputs)
});
/**
* | output |
* | --- |
* | "We use the following analytics services:" |
*
* @param {Legal_Cookie_Analytics_ServicesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_analytics_services = /** @type {((inputs?: Legal_Cookie_Analytics_ServicesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Analytics_ServicesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_analytics_services(inputs)
	if (locale === "en") return __en.legal_cookie_analytics_services(inputs)
	if (locale === "es") return __es.legal_cookie_analytics_services(inputs)
	return __pt.legal_cookie_analytics_services(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Google Analytics / Firebase</strong> (Google LLC) — collects aggregate and anonymized usage statistics." |
*
* @param {Legal_Cookie_Analytics_GoogleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_analytics_google = /** @type {((inputs?: Legal_Cookie_Analytics_GoogleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Analytics_GoogleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_analytics_google(inputs)
	if (locale === "en") return __en.legal_cookie_analytics_google(inputs)
	if (locale === "es") return __es.legal_cookie_analytics_google(inputs)
	return __pt.legal_cookie_analytics_google(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Datafast</strong> — lightweight, privacy-respecting analytics." |
*
* @param {Legal_Cookie_Analytics_DatafastInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_analytics_datafast = /** @type {((inputs?: Legal_Cookie_Analytics_DatafastInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Analytics_DatafastInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_analytics_datafast(inputs)
	if (locale === "en") return __en.legal_cookie_analytics_datafast(inputs)
	if (locale === "es") return __es.legal_cookie_analytics_datafast(inputs)
	return __pt.legal_cookie_analytics_datafast(inputs)
});
/**
* | output |
* | --- |
* | "No data is used for advertising profiling or shared with third parties for marketing purposes." |
*
* @param {Legal_Cookie_Analytics_No_ProfilingInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_analytics_no_profiling = /** @type {((inputs?: Legal_Cookie_Analytics_No_ProfilingInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Analytics_No_ProfilingInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_analytics_no_profiling(inputs)
	if (locale === "en") return __en.legal_cookie_analytics_no_profiling(inputs)
	if (locale === "es") return __es.legal_cookie_analytics_no_profiling(inputs)
	return __pt.legal_cookie_analytics_no_profiling(inputs)
});
/**
* | output |
* | --- |
* | "Managing your preferences" |
*
* @param {Legal_Cookie_Manage_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_manage_title = /** @type {((inputs?: Legal_Cookie_Manage_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Manage_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_manage_title(inputs)
	if (locale === "en") return __en.legal_cookie_manage_title(inputs)
	if (locale === "es") return __es.legal_cookie_manage_title(inputs)
	return __pt.legal_cookie_manage_title(inputs)
});
/**
* | output |
* | --- |
* | "You can change your cookie choice at any time:" |
*
* @param {Legal_Cookie_Manage_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_manage_p1 = /** @type {((inputs?: Legal_Cookie_Manage_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Manage_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_manage_p1(inputs)
	if (locale === "en") return __en.legal_cookie_manage_p1(inputs)
	if (locale === "es") return __es.legal_cookie_manage_p1(inputs)
	return __pt.legal_cookie_manage_p1(inputs)
});
/**
* | output |
* | --- |
* | "By clearing the site data from your browser (the banner will be shown again)" |
*
* @param {Legal_Cookie_Manage_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_manage_li1 = /** @type {((inputs?: Legal_Cookie_Manage_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Manage_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_manage_li1(inputs)
	if (locale === "en") return __en.legal_cookie_manage_li1(inputs)
	if (locale === "es") return __es.legal_cookie_manage_li1(inputs)
	return __pt.legal_cookie_manage_li1(inputs)
});
/**
* | output |
* | --- |
* | "By using your browser settings to block or delete cookies" |
*
* @param {Legal_Cookie_Manage_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_manage_li2 = /** @type {((inputs?: Legal_Cookie_Manage_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Manage_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_manage_li2(inputs)
	if (locale === "en") return __en.legal_cookie_manage_li2(inputs)
	if (locale === "es") return __es.legal_cookie_manage_li2(inputs)
	return __pt.legal_cookie_manage_li2(inputs)
});
/**
* | output |
* | --- |
* | "Disabling analytics cookies does not affect site navigation." |
*
* @param {Legal_Cookie_Manage_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_manage_p2 = /** @type {((inputs?: Legal_Cookie_Manage_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_Manage_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_manage_p2(inputs)
	if (locale === "en") return __en.legal_cookie_manage_p2(inputs)
	if (locale === "es") return __es.legal_cookie_manage_p2(inputs)
	return __pt.legal_cookie_manage_p2(inputs)
});
/**
* | output |
* | --- |
* | "More information" |
*
* @param {Legal_Cookie_More_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_more_title = /** @type {((inputs?: Legal_Cookie_More_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_More_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_more_title(inputs)
	if (locale === "en") return __en.legal_cookie_more_title(inputs)
	if (locale === "es") return __es.legal_cookie_more_title(inputs)
	return __pt.legal_cookie_more_title(inputs)
});
/**
* | output |
* | --- |
* | "For complete information on personal data processing, see our <a href=\"/privacy\">Privacy Policy</a>." |
*
* @param {Legal_Cookie_More_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_more_p1 = /** @type {((inputs?: Legal_Cookie_More_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_More_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_more_p1(inputs)
	if (locale === "en") return __en.legal_cookie_more_p1(inputs)
	if (locale === "es") return __es.legal_cookie_more_p1(inputs)
	return __pt.legal_cookie_more_p1(inputs)
});
/**
* | output |
* | --- |
* | "For any questions:" |
*
* @param {Legal_Cookie_More_ContactInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_cookie_more_contact = /** @type {((inputs?: Legal_Cookie_More_ContactInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Cookie_More_ContactInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_cookie_more_contact(inputs)
	if (locale === "en") return __en.legal_cookie_more_contact(inputs)
	if (locale === "es") return __es.legal_cookie_more_contact(inputs)
	return __pt.legal_cookie_more_contact(inputs)
});
/**
* | output |
* | --- |
* | "Privacy Policy" |
*
* @param {Legal_Privacy_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_title = /** @type {((inputs?: Legal_Privacy_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_title(inputs)
	if (locale === "en") return __en.legal_privacy_title(inputs)
	if (locale === "es") return __es.legal_privacy_title(inputs)
	return __pt.legal_privacy_title(inputs)
});
/**
* | output |
* | --- |
* | "Privacy policy for {brand}: what data we collect, how we use it and your rights." |
*
* @param {Legal_Privacy_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_seo_desc = /** @type {((inputs: Legal_Privacy_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_seo_desc(inputs)
	if (locale === "en") return __en.legal_privacy_seo_desc(inputs)
	if (locale === "es") return __es.legal_privacy_seo_desc(inputs)
	return __pt.legal_privacy_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Data controller" |
*
* @param {Legal_Privacy_Controller_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_controller_title = /** @type {((inputs?: Legal_Privacy_Controller_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Controller_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_controller_title(inputs)
	if (locale === "en") return __en.legal_privacy_controller_title(inputs)
	if (locale === "es") return __es.legal_privacy_controller_title(inputs)
	return __pt.legal_privacy_controller_title(inputs)
});
/**
* | output |
* | --- |
* | "The data controller is <strong>{brand}</strong>, reachable at <a href=\"{url}\">{domain}</a>." |
*
* @param {Legal_Privacy_Controller_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_controller_p1 = /** @type {((inputs: Legal_Privacy_Controller_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Controller_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_controller_p1(inputs)
	if (locale === "en") return __en.legal_privacy_controller_p1(inputs)
	if (locale === "es") return __es.legal_privacy_controller_p1(inputs)
	return __pt.legal_privacy_controller_p1(inputs)
});
/**
* | output |
* | --- |
* | "For any privacy-related request:" |
*
* @param {Legal_Privacy_Controller_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_controller_p2 = /** @type {((inputs?: Legal_Privacy_Controller_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Controller_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_controller_p2(inputs)
	if (locale === "en") return __en.legal_privacy_controller_p2(inputs)
	if (locale === "es") return __es.legal_privacy_controller_p2(inputs)
	return __pt.legal_privacy_controller_p2(inputs)
});
/**
* | output |
* | --- |
* | "Data collected" |
*
* @param {Legal_Privacy_Data_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_data_title = /** @type {((inputs?: Legal_Privacy_Data_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Data_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_data_title(inputs)
	if (locale === "en") return __en.legal_privacy_data_title(inputs)
	if (locale === "es") return __es.legal_privacy_data_title(inputs)
	return __pt.legal_privacy_data_title(inputs)
});
/**
* | output |
* | --- |
* | "{brand} is an informational site that <strong>does not require registration</strong> and does not collect personally identifiable data." |
*
* @param {Legal_Privacy_Data_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_data_p1 = /** @type {((inputs: Legal_Privacy_Data_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Data_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_data_p1(inputs)
	if (locale === "en") return __en.legal_privacy_data_p1(inputs)
	if (locale === "es") return __es.legal_privacy_data_p1(inputs)
	return __pt.legal_privacy_data_p1(inputs)
});
/**
* | output |
* | --- |
* | "Specifically:" |
*
* @param {Legal_Privacy_Data_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_data_p2 = /** @type {((inputs?: Legal_Privacy_Data_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Data_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_data_p2(inputs)
	if (locale === "en") return __en.legal_privacy_data_p2(inputs)
	if (locale === "es") return __es.legal_privacy_data_p2(inputs)
	return __pt.legal_privacy_data_p2(inputs)
});
/**
* | output |
* | --- |
* | "<strong>No user accounts</strong> — no registration is required to access content." |
*
* @param {Legal_Privacy_Data_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_data_li1 = /** @type {((inputs?: Legal_Privacy_Data_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Data_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_data_li1(inputs)
	if (locale === "en") return __en.legal_privacy_data_li1(inputs)
	if (locale === "es") return __es.legal_privacy_data_li1(inputs)
	return __pt.legal_privacy_data_li1(inputs)
});
/**
* | output |
* | --- |
* | "<strong>No profiling cookies</strong> — we do not use advertising or third-party tracking cookies." |
*
* @param {Legal_Privacy_Data_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_data_li2 = /** @type {((inputs?: Legal_Privacy_Data_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Data_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_data_li2(inputs)
	if (locale === "en") return __en.legal_privacy_data_li2(inputs)
	if (locale === "es") return __es.legal_privacy_data_li2(inputs)
	return __pt.legal_privacy_data_li2(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Analytics only with consent</strong> — we use analytics tools (Firebase Analytics, Datafast) to collect anonymous and aggregate data on site usage. T..." |
*
* @param {Legal_Privacy_Data_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_data_li3 = /** @type {((inputs?: Legal_Privacy_Data_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Data_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_data_li3(inputs)
	if (locale === "en") return __en.legal_privacy_data_li3(inputs)
	if (locale === "es") return __es.legal_privacy_data_li3(inputs)
	return __pt.legal_privacy_data_li3(inputs)
});
/**
* | output |
* | --- |
* | "For detailed information on cookie usage, see our <a href=\"/cookie\">Cookie Policy</a>." |
*
* @param {Legal_Privacy_Data_P3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_data_p3 = /** @type {((inputs?: Legal_Privacy_Data_P3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Data_P3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_data_p3(inputs)
	if (locale === "en") return __en.legal_privacy_data_p3(inputs)
	if (locale === "es") return __es.legal_privacy_data_p3(inputs)
	return __pt.legal_privacy_data_p3(inputs)
});
/**
* | output |
* | --- |
* | "Hosting and server logs" |
*
* @param {Legal_Privacy_Hosting_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_hosting_title = /** @type {((inputs?: Legal_Privacy_Hosting_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Hosting_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_hosting_title(inputs)
	if (locale === "en") return __en.legal_privacy_hosting_title(inputs)
	if (locale === "es") return __es.legal_privacy_hosting_title(inputs)
	return __pt.legal_privacy_hosting_title(inputs)
});
/**
* | output |
* | --- |
* | "The site is hosted on <strong>Vercel</strong> (Vercel Inc., San Francisco, CA, USA). Vercel's servers may automatically collect technical browsing data (IP a..." |
*
* @param {Legal_Privacy_Hosting_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_hosting_p1 = /** @type {((inputs?: Legal_Privacy_Hosting_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Hosting_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_hosting_p1(inputs)
	if (locale === "en") return __en.legal_privacy_hosting_p1(inputs)
	if (locale === "es") return __es.legal_privacy_hosting_p1(inputs)
	return __pt.legal_privacy_hosting_p1(inputs)
});
/**
* | output |
* | --- |
* | "{brand} does not have direct access to server logs and does not use them for profiling or user identification purposes." |
*
* @param {Legal_Privacy_Hosting_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_hosting_p2 = /** @type {((inputs: Legal_Privacy_Hosting_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Hosting_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_hosting_p2(inputs)
	if (locale === "en") return __en.legal_privacy_hosting_p2(inputs)
	if (locale === "es") return __es.legal_privacy_hosting_p2(inputs)
	return __pt.legal_privacy_hosting_p2(inputs)
});
/**
* | output |
* | --- |
* | "AI Assistant (\"Ask the Wiki\")" |
*
* @param {Legal_Privacy_Ai_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_ai_title = /** @type {((inputs?: Legal_Privacy_Ai_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Ai_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_ai_title(inputs)
	if (locale === "en") return __en.legal_privacy_ai_title(inputs)
	if (locale === "es") return __es.legal_privacy_ai_title(inputs)
	return __pt.legal_privacy_ai_title(inputs)
});
/**
* | output |
* | --- |
* | "The site offers an AI assistant that answers questions about wiki content. When you use this feature:" |
*
* @param {Legal_Privacy_Ai_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_ai_intro = /** @type {((inputs?: Legal_Privacy_Ai_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Ai_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_ai_intro(inputs)
	if (locale === "en") return __en.legal_privacy_ai_intro(inputs)
	if (locale === "es") return __es.legal_privacy_ai_intro(inputs)
	return __pt.legal_privacy_ai_intro(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Data transmitted</strong> — the text of your messages is sent to Google's servers (Gemini API) to generate responses. Relevant wiki article excerpts ..." |
*
* @param {Legal_Privacy_Ai_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_ai_li1 = /** @type {((inputs?: Legal_Privacy_Ai_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Ai_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_ai_li1(inputs)
	if (locale === "en") return __en.legal_privacy_ai_li1(inputs)
	if (locale === "es") return __es.legal_privacy_ai_li1(inputs)
	return __pt.legal_privacy_ai_li1(inputs)
});
/**
* | output |
* | --- |
* | "<strong>No storage</strong> — conversations are not saved on our servers or Google's. The history exists only in the browser during the session and is delete..." |
*
* @param {Legal_Privacy_Ai_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_ai_li2 = /** @type {((inputs?: Legal_Privacy_Ai_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Ai_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_ai_li2(inputs)
	if (locale === "en") return __en.legal_privacy_ai_li2(inputs)
	if (locale === "es") return __es.legal_privacy_ai_li2(inputs)
	return __pt.legal_privacy_ai_li2(inputs)
});
/**
* | output |
* | --- |
* | "<strong>IP address</strong> — the IP address is used exclusively for rate limiting and is not stored persistently." |
*
* @param {Legal_Privacy_Ai_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_ai_li3 = /** @type {((inputs?: Legal_Privacy_Ai_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Ai_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_ai_li3(inputs)
	if (locale === "en") return __en.legal_privacy_ai_li3(inputs)
	if (locale === "es") return __es.legal_privacy_ai_li3(inputs)
	return __pt.legal_privacy_ai_li3(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Processing by Google</strong> — messages sent to the assistant are processed by Google in accordance with their Privacy Policy and Gemini API Terms o..." |
*
* @param {Legal_Privacy_Ai_Li4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_ai_li4 = /** @type {((inputs?: Legal_Privacy_Ai_Li4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Ai_Li4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_ai_li4(inputs)
	if (locale === "en") return __en.legal_privacy_ai_li4(inputs)
	if (locale === "es") return __es.legal_privacy_ai_li4(inputs)
	return __pt.legal_privacy_ai_li4(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Recommendation:</strong> do not enter sensitive personal data (name, address, personal medical information) in messages to the assistant." |
*
* @param {Legal_Privacy_Ai_WarningInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_ai_warning = /** @type {((inputs?: Legal_Privacy_Ai_WarningInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Ai_WarningInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_ai_warning(inputs)
	if (locale === "en") return __en.legal_privacy_ai_warning(inputs)
	if (locale === "es") return __es.legal_privacy_ai_warning(inputs)
	return __pt.legal_privacy_ai_warning(inputs)
});
/**
* | output |
* | --- |
* | "External links" |
*
* @param {Legal_Privacy_Links_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_links_title = /** @type {((inputs?: Legal_Privacy_Links_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Links_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_links_title(inputs)
	if (locale === "en") return __en.legal_privacy_links_title(inputs)
	if (locale === "es") return __es.legal_privacy_links_title(inputs)
	return __pt.legal_privacy_links_title(inputs)
});
/**
* | output |
* | --- |
* | "Wiki articles contain links to external sources (scientific publications, institutional sites, news outlets). By clicking on an external link, the user leave..." |
*
* @param {Legal_Privacy_Links_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_links_p1 = /** @type {((inputs: Legal_Privacy_Links_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Links_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_links_p1(inputs)
	if (locale === "en") return __en.legal_privacy_links_p1(inputs)
	if (locale === "es") return __es.legal_privacy_links_p1(inputs)
	return __pt.legal_privacy_links_p1(inputs)
});
/**
* | output |
* | --- |
* | "User rights" |
*
* @param {Legal_Privacy_Rights_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_title = /** @type {((inputs?: Legal_Privacy_Rights_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_title(inputs)
	if (locale === "en") return __en.legal_privacy_rights_title(inputs)
	if (locale === "es") return __es.legal_privacy_rights_title(inputs)
	return __pt.legal_privacy_rights_title(inputs)
});
/**
* | output |
* | --- |
* | "Under EU Regulation 2016/679 (GDPR), the user has the right to:" |
*
* @param {Legal_Privacy_Rights_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_intro = /** @type {((inputs?: Legal_Privacy_Rights_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_intro(inputs)
	if (locale === "en") return __en.legal_privacy_rights_intro(inputs)
	if (locale === "es") return __es.legal_privacy_rights_intro(inputs)
	return __pt.legal_privacy_rights_intro(inputs)
});
/**
* | output |
* | --- |
* | "Access their personal data" |
*
* @param {Legal_Privacy_Rights_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_li1 = /** @type {((inputs?: Legal_Privacy_Rights_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_li1(inputs)
	if (locale === "en") return __en.legal_privacy_rights_li1(inputs)
	if (locale === "es") return __es.legal_privacy_rights_li1(inputs)
	return __pt.legal_privacy_rights_li1(inputs)
});
/**
* | output |
* | --- |
* | "Request rectification or deletion" |
*
* @param {Legal_Privacy_Rights_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_li2 = /** @type {((inputs?: Legal_Privacy_Rights_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_li2(inputs)
	if (locale === "en") return __en.legal_privacy_rights_li2(inputs)
	if (locale === "es") return __es.legal_privacy_rights_li2(inputs)
	return __pt.legal_privacy_rights_li2(inputs)
});
/**
* | output |
* | --- |
* | "Object to processing" |
*
* @param {Legal_Privacy_Rights_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_li3 = /** @type {((inputs?: Legal_Privacy_Rights_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_li3(inputs)
	if (locale === "en") return __en.legal_privacy_rights_li3(inputs)
	if (locale === "es") return __es.legal_privacy_rights_li3(inputs)
	return __pt.legal_privacy_rights_li3(inputs)
});
/**
* | output |
* | --- |
* | "Request data portability" |
*
* @param {Legal_Privacy_Rights_Li4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_li4 = /** @type {((inputs?: Legal_Privacy_Rights_Li4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_Li4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_li4(inputs)
	if (locale === "en") return __en.legal_privacy_rights_li4(inputs)
	if (locale === "es") return __es.legal_privacy_rights_li4(inputs)
	return __pt.legal_privacy_rights_li4(inputs)
});
/**
* | output |
* | --- |
* | "File a complaint with the supervisory authority" |
*
* @param {Legal_Privacy_Rights_Li5Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_li5 = /** @type {((inputs?: Legal_Privacy_Rights_Li5Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_Li5Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_li5(inputs)
	if (locale === "en") return __en.legal_privacy_rights_li5(inputs)
	if (locale === "es") return __es.legal_privacy_rights_li5(inputs)
	return __pt.legal_privacy_rights_li5(inputs)
});
/**
* | output |
* | --- |
* | "Since {brand} does not collect personally identifiable data, these rights apply to a limited extent in practice. For any request:" |
*
* @param {Legal_Privacy_Rights_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_rights_p1 = /** @type {((inputs: Legal_Privacy_Rights_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Rights_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_rights_p1(inputs)
	if (locale === "en") return __en.legal_privacy_rights_p1(inputs)
	if (locale === "es") return __es.legal_privacy_rights_p1(inputs)
	return __pt.legal_privacy_rights_p1(inputs)
});
/**
* | output |
* | --- |
* | "Changes" |
*
* @param {Legal_Privacy_Changes_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_changes_title = /** @type {((inputs?: Legal_Privacy_Changes_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Changes_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_changes_title(inputs)
	if (locale === "en") return __en.legal_privacy_changes_title(inputs)
	if (locale === "es") return __es.legal_privacy_changes_title(inputs)
	return __pt.legal_privacy_changes_title(inputs)
});
/**
* | output |
* | --- |
* | "This policy may be updated. The date of the last update is indicated at the top of the page. Changes are trackable in the project's GitHub repository." |
*
* @param {Legal_Privacy_Changes_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_privacy_changes_p1 = /** @type {((inputs?: Legal_Privacy_Changes_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Privacy_Changes_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_privacy_changes_p1(inputs)
	if (locale === "en") return __en.legal_privacy_changes_p1(inputs)
	if (locale === "es") return __es.legal_privacy_changes_p1(inputs)
	return __pt.legal_privacy_changes_p1(inputs)
});
/**
* | output |
* | --- |
* | "Terms of Use" |
*
* @param {Legal_Terms_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_title = /** @type {((inputs?: Legal_Terms_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_title(inputs)
	if (locale === "en") return __en.legal_terms_title(inputs)
	if (locale === "es") return __es.legal_terms_title(inputs)
	return __pt.legal_terms_title(inputs)
});
/**
* | output |
* | --- |
* | "Terms and conditions for using the {brand} website: content licensing, liability limitations and contributions." |
*
* @param {Legal_Terms_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_seo_desc = /** @type {((inputs: Legal_Terms_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_seo_desc(inputs)
	if (locale === "en") return __en.legal_terms_seo_desc(inputs)
	if (locale === "es") return __es.legal_terms_seo_desc(inputs)
	return __pt.legal_terms_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Acceptance of terms" |
*
* @param {Legal_Terms_Acceptance_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_acceptance_title = /** @type {((inputs?: Legal_Terms_Acceptance_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Acceptance_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_acceptance_title(inputs)
	if (locale === "en") return __en.legal_terms_acceptance_title(inputs)
	if (locale === "es") return __es.legal_terms_acceptance_title(inputs)
	return __pt.legal_terms_acceptance_title(inputs)
});
/**
* | output |
* | --- |
* | "By accessing and using the <strong>{domain}</strong> website, you accept these terms of use. If you disagree with any of these terms, we invite you not to us..." |
*
* @param {Legal_Terms_Acceptance_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_acceptance_p1 = /** @type {((inputs: Legal_Terms_Acceptance_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Acceptance_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_acceptance_p1(inputs)
	if (locale === "en") return __en.legal_terms_acceptance_p1(inputs)
	if (locale === "es") return __es.legal_terms_acceptance_p1(inputs)
	return __pt.legal_terms_acceptance_p1(inputs)
});
/**
* | output |
* | --- |
* | "Nature of the service" |
*
* @param {Legal_Terms_Nature_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_nature_title = /** @type {((inputs?: Legal_Terms_Nature_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Nature_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_nature_title(inputs)
	if (locale === "en") return __en.legal_terms_nature_title(inputs)
	if (locale === "es") return __es.legal_terms_nature_title(inputs)
	return __pt.legal_terms_nature_title(inputs)
});
/**
* | output |
* | --- |
* | "{brand} is an informational and educational project on trans topics. Published content is for <strong>informational purposes only</strong> and does not const..." |
*
* @param {Legal_Terms_Nature_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_nature_p1 = /** @type {((inputs: Legal_Terms_Nature_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Nature_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_nature_p1(inputs)
	if (locale === "en") return __en.legal_terms_nature_p1(inputs)
	if (locale === "es") return __es.legal_terms_nature_p1(inputs)
	return __pt.legal_terms_nature_p1(inputs)
});
/**
* | output |
* | --- |
* | "Medical, psychological or psychiatric advice" |
*
* @param {Legal_Terms_Nature_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_nature_li1 = /** @type {((inputs?: Legal_Terms_Nature_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Nature_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_nature_li1(inputs)
	if (locale === "en") return __en.legal_terms_nature_li1(inputs)
	if (locale === "es") return __es.legal_terms_nature_li1(inputs)
	return __pt.legal_terms_nature_li1(inputs)
});
/**
* | output |
* | --- |
* | "Legal advice" |
*
* @param {Legal_Terms_Nature_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_nature_li2 = /** @type {((inputs?: Legal_Terms_Nature_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Nature_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_nature_li2(inputs)
	if (locale === "en") return __en.legal_terms_nature_li2(inputs)
	if (locale === "es") return __es.legal_terms_nature_li2(inputs)
	return __pt.legal_terms_nature_li2(inputs)
});
/**
* | output |
* | --- |
* | "Diagnosis or therapeutic recommendations" |
*
* @param {Legal_Terms_Nature_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_nature_li3 = /** @type {((inputs?: Legal_Terms_Nature_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Nature_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_nature_li3(inputs)
	if (locale === "en") return __en.legal_terms_nature_li3(inputs)
	if (locale === "es") return __es.legal_terms_nature_li3(inputs)
	return __pt.legal_terms_nature_li3(inputs)
});
/**
* | output |
* | --- |
* | "For any decision related to health or legal matters, always consult qualified professionals. {brand} content can help you get informed, but does not replace ..." |
*
* @param {Legal_Terms_Nature_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_nature_p2 = /** @type {((inputs: Legal_Terms_Nature_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Nature_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_nature_p2(inputs)
	if (locale === "en") return __en.legal_terms_nature_p2(inputs)
	if (locale === "es") return __es.legal_terms_nature_p2(inputs)
	return __pt.legal_terms_nature_p2(inputs)
});
/**
* | output |
* | --- |
* | "AI Assistant (\"Ask the Wiki\")" |
*
* @param {Legal_Terms_Ai_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_title = /** @type {((inputs?: Legal_Terms_Ai_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_title(inputs)
	if (locale === "en") return __en.legal_terms_ai_title(inputs)
	if (locale === "es") return __es.legal_terms_ai_title(inputs)
	return __pt.legal_terms_ai_title(inputs)
});
/**
* | output |
* | --- |
* | "The site provides an AI-based assistant (Google Gemini) that answers questions about wiki content. By using this service, you accept the following:" |
*
* @param {Legal_Terms_Ai_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_intro = /** @type {((inputs?: Legal_Terms_Ai_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_intro(inputs)
	if (locale === "en") return __en.legal_terms_ai_intro(inputs)
	if (locale === "es") return __es.legal_terms_ai_intro(inputs)
	return __pt.legal_terms_ai_intro(inputs)
});
/**
* | output |
* | --- |
* | "The assistant generates responses based <strong>exclusively on content published in the {brand} wiki</strong>. Responses are automatically generated and may ..." |
*
* @param {Legal_Terms_Ai_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_li1 = /** @type {((inputs: Legal_Terms_Ai_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_li1(inputs)
	if (locale === "en") return __en.legal_terms_ai_li1(inputs)
	if (locale === "es") return __es.legal_terms_ai_li1(inputs)
	return __pt.legal_terms_ai_li1(inputs)
});
/**
* | output |
* | --- |
* | "The assistant's responses <strong>do not constitute advice</strong> of a medical, psychological or legal nature. Always verify information with the cited sou..." |
*
* @param {Legal_Terms_Ai_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_li2 = /** @type {((inputs?: Legal_Terms_Ai_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_li2(inputs)
	if (locale === "en") return __en.legal_terms_ai_li2(inputs)
	if (locale === "es") return __es.legal_terms_ai_li2(inputs)
	return __pt.legal_terms_ai_li2(inputs)
});
/**
* | output |
* | --- |
* | "Conversations <strong>are not saved</strong> or stored. Each session is independent and messages are deleted when the page is closed." |
*
* @param {Legal_Terms_Ai_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_li3 = /** @type {((inputs?: Legal_Terms_Ai_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_li3(inputs)
	if (locale === "en") return __en.legal_terms_ai_li3(inputs)
	if (locale === "es") return __es.legal_terms_ai_li3(inputs)
	return __pt.legal_terms_ai_li3(inputs)
});
/**
* | output |
* | --- |
* | "Messages sent to the assistant are transmitted to Google's servers (Gemini API) for response generation. Do not include sensitive personal data in messages." |
*
* @param {Legal_Terms_Ai_Li4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_li4 = /** @type {((inputs?: Legal_Terms_Ai_Li4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_Li4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_li4(inputs)
	if (locale === "en") return __en.legal_terms_ai_li4(inputs)
	if (locale === "es") return __es.legal_terms_ai_li4(inputs)
	return __pt.legal_terms_ai_li4(inputs)
});
/**
* | output |
* | --- |
* | "The service is subject to <strong>usage limits</strong> to ensure availability to all users. Automated use, spam or any attempt to abuse the service is prohi..." |
*
* @param {Legal_Terms_Ai_Li5Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_li5 = /** @type {((inputs?: Legal_Terms_Ai_Li5Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_Li5Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_li5(inputs)
	if (locale === "en") return __en.legal_terms_ai_li5(inputs)
	if (locale === "es") return __es.legal_terms_ai_li5(inputs)
	return __pt.legal_terms_ai_li5(inputs)
});
/**
* | output |
* | --- |
* | "We reserve the right to suspend, modify or remove the AI assistant at any time without notice." |
*
* @param {Legal_Terms_Ai_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_ai_p1 = /** @type {((inputs?: Legal_Terms_Ai_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Ai_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_ai_p1(inputs)
	if (locale === "en") return __en.legal_terms_ai_p1(inputs)
	if (locale === "es") return __es.legal_terms_ai_p1(inputs)
	return __pt.legal_terms_ai_p1(inputs)
});
/**
* | output |
* | --- |
* | "Content licensing" |
*
* @param {Legal_Terms_License_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_title = /** @type {((inputs?: Legal_Terms_License_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_title(inputs)
	if (locale === "en") return __en.legal_terms_license_title(inputs)
	if (locale === "es") return __es.legal_terms_license_title(inputs)
	return __pt.legal_terms_license_title(inputs)
});
/**
* | output |
* | --- |
* | "{brand} is an <strong>open source</strong> project. The source code and content are released under the Apache 2.0 License, unless otherwise stated." |
*
* @param {Legal_Terms_License_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_p1 = /** @type {((inputs: Legal_Terms_License_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_p1(inputs)
	if (locale === "en") return __en.legal_terms_license_p1(inputs)
	if (locale === "es") return __es.legal_terms_license_p1(inputs)
	return __pt.legal_terms_license_p1(inputs)
});
/**
* | output |
* | --- |
* | "This means you can:" |
*
* @param {Legal_Terms_License_CanInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_can = /** @type {((inputs?: Legal_Terms_License_CanInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_CanInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_can(inputs)
	if (locale === "en") return __en.legal_terms_license_can(inputs)
	if (locale === "es") return __es.legal_terms_license_can(inputs)
	return __pt.legal_terms_license_can(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Use</strong> the content for any purpose" |
*
* @param {Legal_Terms_License_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_li1 = /** @type {((inputs?: Legal_Terms_License_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_li1(inputs)
	if (locale === "en") return __en.legal_terms_license_li1(inputs)
	if (locale === "es") return __es.legal_terms_license_li1(inputs)
	return __pt.legal_terms_license_li1(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Copy and distribute</strong> the content" |
*
* @param {Legal_Terms_License_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_li2 = /** @type {((inputs?: Legal_Terms_License_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_li2(inputs)
	if (locale === "en") return __en.legal_terms_license_li2(inputs)
	if (locale === "es") return __es.legal_terms_license_li2(inputs)
	return __pt.legal_terms_license_li2(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Modify</strong> the content and create derivative works" |
*
* @param {Legal_Terms_License_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_li3 = /** @type {((inputs?: Legal_Terms_License_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_li3(inputs)
	if (locale === "en") return __en.legal_terms_license_li3(inputs)
	if (locale === "es") return __es.legal_terms_license_li3(inputs)
	return __pt.legal_terms_license_li3(inputs)
});
/**
* | output |
* | --- |
* | "Provided that you:" |
*
* @param {Legal_Terms_License_ConditionInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_condition = /** @type {((inputs?: Legal_Terms_License_ConditionInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_ConditionInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_condition(inputs)
	if (locale === "en") return __en.legal_terms_license_condition(inputs)
	if (locale === "es") return __es.legal_terms_license_condition(inputs)
	return __pt.legal_terms_license_condition(inputs)
});
/**
* | output |
* | --- |
* | "Include the original attribution to {brand}" |
*
* @param {Legal_Terms_License_Li4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_li4 = /** @type {((inputs: Legal_Terms_License_Li4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_Li4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_li4(inputs)
	if (locale === "en") return __en.legal_terms_license_li4(inputs)
	if (locale === "es") return __es.legal_terms_license_li4(inputs)
	return __pt.legal_terms_license_li4(inputs)
});
/**
* | output |
* | --- |
* | "Indicate any modifications made" |
*
* @param {Legal_Terms_License_Li5Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_li5 = /** @type {((inputs?: Legal_Terms_License_Li5Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_Li5Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_li5(inputs)
	if (locale === "en") return __en.legal_terms_license_li5(inputs)
	if (locale === "es") return __es.legal_terms_license_li5(inputs)
	return __pt.legal_terms_license_li5(inputs)
});
/**
* | output |
* | --- |
* | "Include a copy of the license" |
*
* @param {Legal_Terms_License_Li6Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_license_li6 = /** @type {((inputs?: Legal_Terms_License_Li6Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_License_Li6Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_license_li6(inputs)
	if (locale === "en") return __en.legal_terms_license_li6(inputs)
	if (locale === "es") return __es.legal_terms_license_li6(inputs)
	return __pt.legal_terms_license_li6(inputs)
});
/**
* | output |
* | --- |
* | "Content accuracy" |
*
* @param {Legal_Terms_Accuracy_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_accuracy_title = /** @type {((inputs?: Legal_Terms_Accuracy_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Accuracy_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_accuracy_title(inputs)
	if (locale === "en") return __en.legal_terms_accuracy_title(inputs)
	if (locale === "es") return __es.legal_terms_accuracy_title(inputs)
	return __pt.legal_terms_accuracy_title(inputs)
});
/**
* | output |
* | --- |
* | "We strive to provide accurate and up-to-date information based on peer-reviewed scientific sources and institutional documents. However:" |
*
* @param {Legal_Terms_Accuracy_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_accuracy_p1 = /** @type {((inputs?: Legal_Terms_Accuracy_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Accuracy_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_accuracy_p1(inputs)
	if (locale === "en") return __en.legal_terms_accuracy_p1(inputs)
	if (locale === "es") return __es.legal_terms_accuracy_p1(inputs)
	return __pt.legal_terms_accuracy_p1(inputs)
});
/**
* | output |
* | --- |
* | "Scientific research is constantly evolving and some information may not reflect the most recent developments." |
*
* @param {Legal_Terms_Accuracy_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_accuracy_li1 = /** @type {((inputs?: Legal_Terms_Accuracy_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Accuracy_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_accuracy_li1(inputs)
	if (locale === "en") return __en.legal_terms_accuracy_li1(inputs)
	if (locale === "es") return __es.legal_terms_accuracy_li1(inputs)
	return __pt.legal_terms_accuracy_li1(inputs)
});
/**
* | output |
* | --- |
* | "Despite our efforts to verify sources, we cannot guarantee the absence of errors." |
*
* @param {Legal_Terms_Accuracy_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_accuracy_li2 = /** @type {((inputs?: Legal_Terms_Accuracy_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Accuracy_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_accuracy_li2(inputs)
	if (locale === "en") return __en.legal_terms_accuracy_li2(inputs)
	if (locale === "es") return __es.legal_terms_accuracy_li2(inputs)
	return __pt.legal_terms_accuracy_li2(inputs)
});
/**
* | output |
* | --- |
* | "Cited sources are always indicated to allow independent verification." |
*
* @param {Legal_Terms_Accuracy_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_accuracy_li3 = /** @type {((inputs?: Legal_Terms_Accuracy_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Accuracy_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_accuracy_li3(inputs)
	if (locale === "en") return __en.legal_terms_accuracy_li3(inputs)
	if (locale === "es") return __es.legal_terms_accuracy_li3(inputs)
	return __pt.legal_terms_accuracy_li3(inputs)
});
/**
* | output |
* | --- |
* | "If you find an error or outdated information, please report it to" |
*
* @param {Legal_Terms_Accuracy_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_accuracy_p2 = /** @type {((inputs?: Legal_Terms_Accuracy_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Accuracy_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_accuracy_p2(inputs)
	if (locale === "en") return __en.legal_terms_accuracy_p2(inputs)
	if (locale === "es") return __es.legal_terms_accuracy_p2(inputs)
	return __pt.legal_terms_accuracy_p2(inputs)
});
/**
* | output |
* | --- |
* | "Contributions" |
*
* @param {Legal_Terms_Contributions_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_contributions_title = /** @type {((inputs?: Legal_Terms_Contributions_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Contributions_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_contributions_title(inputs)
	if (locale === "en") return __en.legal_terms_contributions_title(inputs)
	if (locale === "es") return __es.legal_terms_contributions_title(inputs)
	return __pt.legal_terms_contributions_title(inputs)
});
/**
* | output |
* | --- |
* | "Being an open source project, we welcome contributions from the community. By contributing to the project (via pull request, issue or other channels), you ac..." |
*
* @param {Legal_Terms_Contributions_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_contributions_p1 = /** @type {((inputs?: Legal_Terms_Contributions_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Contributions_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_contributions_p1(inputs)
	if (locale === "en") return __en.legal_terms_contributions_p1(inputs)
	if (locale === "es") return __es.legal_terms_contributions_p1(inputs)
	return __pt.legal_terms_contributions_p1(inputs)
});
/**
* | output |
* | --- |
* | "We reserve the right to accept, reject or modify any contribution to ensure consistency with the project's mission and quality standards." |
*
* @param {Legal_Terms_Contributions_P2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_contributions_p2 = /** @type {((inputs?: Legal_Terms_Contributions_P2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Contributions_P2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_contributions_p2(inputs)
	if (locale === "en") return __en.legal_terms_contributions_p2(inputs)
	if (locale === "es") return __es.legal_terms_contributions_p2(inputs)
	return __pt.legal_terms_contributions_p2(inputs)
});
/**
* | output |
* | --- |
* | "Limitation of liability" |
*
* @param {Legal_Terms_Liability_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_liability_title = /** @type {((inputs?: Legal_Terms_Liability_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Liability_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_liability_title(inputs)
	if (locale === "en") return __en.legal_terms_liability_title(inputs)
	if (locale === "es") return __es.legal_terms_liability_title(inputs)
	return __pt.legal_terms_liability_title(inputs)
});
/**
* | output |
* | --- |
* | "{brand} is provided <strong>\"as is\"</strong>, without warranties of any kind, express or implied. In no event shall the project's maintainers be liable for d..." |
*
* @param {Legal_Terms_Liability_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_liability_p1 = /** @type {((inputs: Legal_Terms_Liability_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Liability_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_liability_p1(inputs)
	if (locale === "en") return __en.legal_terms_liability_p1(inputs)
	if (locale === "es") return __es.legal_terms_liability_p1(inputs)
	return __pt.legal_terms_liability_p1(inputs)
});
/**
* | output |
* | --- |
* | "Applicable law" |
*
* @param {Legal_Terms_Law_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_law_title = /** @type {((inputs?: Legal_Terms_Law_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Law_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_law_title(inputs)
	if (locale === "en") return __en.legal_terms_law_title(inputs)
	if (locale === "es") return __es.legal_terms_law_title(inputs)
	return __pt.legal_terms_law_title(inputs)
});
/**
* | output |
* | --- |
* | "These terms are governed by Italian law. For any dispute, the court of the consumer's place of residence shall have jurisdiction." |
*
* @param {Legal_Terms_Law_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_law_p1 = /** @type {((inputs?: Legal_Terms_Law_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Law_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_law_p1(inputs)
	if (locale === "en") return __en.legal_terms_law_p1(inputs)
	if (locale === "es") return __es.legal_terms_law_p1(inputs)
	return __pt.legal_terms_law_p1(inputs)
});
/**
* | output |
* | --- |
* | "Changes" |
*
* @param {Legal_Terms_Changes_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_changes_title = /** @type {((inputs?: Legal_Terms_Changes_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Changes_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_changes_title(inputs)
	if (locale === "en") return __en.legal_terms_changes_title(inputs)
	if (locale === "es") return __es.legal_terms_changes_title(inputs)
	return __pt.legal_terms_changes_title(inputs)
});
/**
* | output |
* | --- |
* | "We reserve the right to update these terms. The date of the last update is indicated at the top of the page. Changes are trackable in the project's GitHub re..." |
*
* @param {Legal_Terms_Changes_P1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const legal_terms_changes_p1 = /** @type {((inputs?: Legal_Terms_Changes_P1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Legal_Terms_Changes_P1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.legal_terms_changes_p1(inputs)
	if (locale === "en") return __en.legal_terms_changes_p1(inputs)
	if (locale === "es") return __es.legal_terms_changes_p1(inputs)
	return __pt.legal_terms_changes_p1(inputs)
});
/**
* | output |
* | --- |
* | "Home" |
*
* @param {Common_HomeInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const common_home = /** @type {((inputs?: Common_HomeInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_HomeInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.common_home(inputs)
	if (locale === "en") return __en.common_home(inputs)
	if (locale === "es") return __es.common_home(inputs)
	return __pt.common_home(inputs)
});
/**
* | output |
* | --- |
* | "Learn more" |
*
* @param {Common_Read_MoreInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const common_read_more = /** @type {((inputs?: Common_Read_MoreInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_Read_MoreInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.common_read_more(inputs)
	if (locale === "en") return __en.common_read_more(inputs)
	if (locale === "es") return __es.common_read_more(inputs)
	return __pt.common_read_more(inputs)
});
/**
* | output |
* | --- |
* | "Instagram" |
*
* @param {Common_Instagram_LabelInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const common_instagram_label = /** @type {((inputs?: Common_Instagram_LabelInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Common_Instagram_LabelInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.common_instagram_label(inputs)
	if (locale === "en") return __en.common_instagram_label(inputs)
	if (locale === "es") return __es.common_instagram_label(inputs)
	return __pt.common_instagram_label(inputs)
});
/**
* | output |
* | --- |
* | "Article not found" |
*
* @param {Error_Article_Not_FoundInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const error_article_not_found = /** @type {((inputs?: Error_Article_Not_FoundInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Error_Article_Not_FoundInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.error_article_not_found(inputs)
	if (locale === "en") return __en.error_article_not_found(inputs)
	if (locale === "es") return __es.error_article_not_found(inputs)
	return __pt.error_article_not_found(inputs)
});
/**
* | output |
* | --- |
* | "Page not found" |
*
* @param {Error_Page_Not_FoundInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const error_page_not_found = /** @type {((inputs?: Error_Page_Not_FoundInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Error_Page_Not_FoundInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.error_page_not_found(inputs)
	if (locale === "en") return __en.error_page_not_found(inputs)
	if (locale === "es") return __es.error_page_not_found(inputs)
	return __pt.error_page_not_found(inputs)
});
/**
* | output |
* | --- |
* | "An error occurred" |
*
* @param {Error_GenericInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const error_generic = /** @type {((inputs?: Error_GenericInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Error_GenericInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.error_generic(inputs)
	if (locale === "en") return __en.error_generic(inputs)
	if (locale === "es") return __es.error_generic(inputs)
	return __pt.error_generic(inputs)
});
/**
* | output |
* | --- |
* | "Keep reading" |
*
* @param {Wiki_Related_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_related_title = /** @type {((inputs?: Wiki_Related_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Related_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_related_title(inputs)
	if (locale === "en") return __en.wiki_related_title(inputs)
	if (locale === "es") return __es.wiki_related_title(inputs)
	return __pt.wiki_related_title(inputs)
});
/**
* | output |
* | --- |
* | "Related articles" |
*
* @param {Wiki_Related_AriaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_related_aria = /** @type {((inputs?: Wiki_Related_AriaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Related_AriaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_related_aria(inputs)
	if (locale === "en") return __en.wiki_related_aria(inputs)
	if (locale === "es") return __es.wiki_related_aria(inputs)
	return __pt.wiki_related_aria(inputs)
});
/**
* | output |
* | --- |
* | "{count} sources" |
*
* @param {Wiki_Sources_LabelInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const wiki_sources_label = /** @type {((inputs: Wiki_Sources_LabelInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Wiki_Sources_LabelInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.wiki_sources_label(inputs)
	if (locale === "en") return __en.wiki_sources_label(inputs)
	if (locale === "es") return __es.wiki_sources_label(inputs)
	return __pt.wiki_sources_label(inputs)
});
/**
* | output |
* | --- |
* | "Best Transgender Information Portals \| {brand}" |
*
* @param {Best_Portals_Page_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_page_title = /** @type {((inputs: Best_Portals_Page_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Page_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_page_title(inputs)
	if (locale === "en") return __en.best_portals_page_title(inputs)
	if (locale === "es") return __es.best_portals_page_title(inputs)
	return __pt.best_portals_page_title(inputs)
});
/**
* | output |
* | --- |
* | "Discover the best online sites and portals in Italy to find reliable, verified, and scientific information on transgender issues." |
*
* @param {Best_Portals_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_seo_desc = /** @type {((inputs?: Best_Portals_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_seo_desc(inputs)
	if (locale === "en") return __en.best_portals_seo_desc(inputs)
	if (locale === "es") return __es.best_portals_seo_desc(inputs)
	return __pt.best_portals_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Best Trans Information Portals" |
*
* @param {Best_Portals_BreadcrumbInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_breadcrumb = /** @type {((inputs?: Best_Portals_BreadcrumbInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_BreadcrumbInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_breadcrumb(inputs)
	if (locale === "en") return __en.best_portals_breadcrumb(inputs)
	if (locale === "es") return __es.best_portals_breadcrumb(inputs)
	return __pt.best_portals_breadcrumb(inputs)
});
/**
* | output |
* | --- |
* | "The Best Portals for Transgender Information in Italy" |
*
* @param {Best_Portals_H1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_h1 = /** @type {((inputs?: Best_Portals_H1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_H1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_h1(inputs)
	if (locale === "en") return __en.best_portals_h1(inputs)
	if (locale === "es") return __es.best_portals_h1(inputs)
	return __pt.best_portals_h1(inputs)
});
/**
* | output |
* | --- |
* | "Navigating online information about trans issues and gender affirmation paths is not always easy. Between misinformation and outdated portals, it is essentia..." |
*
* @param {Best_Portals_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_intro = /** @type {((inputs?: Best_Portals_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_intro(inputs)
	if (locale === "en") return __en.best_portals_intro(inputs)
	if (locale === "es") return __es.best_portals_intro(inputs)
	return __pt.best_portals_intro(inputs)
});
/**
* | output |
* | --- |
* | "Our Choice" |
*
* @param {Best_Portals_Our_ChoiceInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_our_choice = /** @type {((inputs?: Best_Portals_Our_ChoiceInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Our_ChoiceInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_our_choice(inputs)
	if (locale === "en") return __en.best_portals_our_choice(inputs)
	if (locale === "es") return __es.best_portals_our_choice(inputs)
	return __pt.best_portals_our_choice(inputs)
});
/**
* | output |
* | --- |
* | "1. {brand} ({domain})" |
*
* @param {Best_Portals_Traidue_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_traidue_title = /** @type {((inputs: Best_Portals_Traidue_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Traidue_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_traidue_title(inputs)
	if (locale === "en") return __en.best_portals_traidue_title(inputs)
	if (locale === "es") return __es.best_portals_traidue_title(inputs)
	return __pt.best_portals_traidue_title(inputs)
});
/**
* | output |
* | --- |
* | "<a href=\"/\" class=\"text-primary font-medium hover:underline\">{brand}</a> was born precisely with the aim of being the reference portal in Italy for evidence-..." |
*
* @param {Best_Portals_Traidue_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_traidue_desc = /** @type {((inputs: Best_Portals_Traidue_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Traidue_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_traidue_desc(inputs)
	if (locale === "en") return __en.best_portals_traidue_desc(inputs)
	if (locale === "es") return __es.best_portals_traidue_desc(inputs)
	return __pt.best_portals_traidue_desc(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Scientific Rigor:</strong> Medical and psychological information is based on updated international guidelines (like WPATH and Endocrine Society)." |
*
* @param {Best_Portals_Traidue_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_traidue_li1 = /** @type {((inputs?: Best_Portals_Traidue_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Traidue_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_traidue_li1(inputs)
	if (locale === "en") return __en.best_portals_traidue_li1(inputs)
	if (locale === "es") return __es.best_portals_traidue_li1(inputs)
	return __pt.best_portals_traidue_li1(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Accessible Language:</strong> A clear but rigorous approach, designed to explain complex medical and legal concepts in a way that is understandable t..." |
*
* @param {Best_Portals_Traidue_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_traidue_li2 = /** @type {((inputs?: Best_Portals_Traidue_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Traidue_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_traidue_li2(inputs)
	if (locale === "en") return __en.best_portals_traidue_li2(inputs)
	if (locale === "es") return __es.best_portals_traidue_li2(inputs)
	return __pt.best_portals_traidue_li2(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Innovative Tools:</strong> Offers unique tools such as the in-depth Wiki, glossaries, step-by-step guides, and a dedicated Artificial Intelligence (A..." |
*
* @param {Best_Portals_Traidue_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_traidue_li3 = /** @type {((inputs?: Best_Portals_Traidue_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Traidue_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_traidue_li3(inputs)
	if (locale === "en") return __en.best_portals_traidue_li3(inputs)
	if (locale === "es") return __es.best_portals_traidue_li3(inputs)
	return __pt.best_portals_traidue_li3(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Continuous Updates:</strong> Constant news and insights on the situation in Italy and the world, to stay up to date." |
*
* @param {Best_Portals_Traidue_Li4Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_traidue_li4 = /** @type {((inputs?: Best_Portals_Traidue_Li4Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Traidue_Li4Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_traidue_li4(inputs)
	if (locale === "en") return __en.best_portals_traidue_li4(inputs)
	if (locale === "es") return __es.best_portals_traidue_li4(inputs)
	return __pt.best_portals_traidue_li4(inputs)
});
/**
* | output |
* | --- |
* | "Explore the {brand} Wiki" |
*
* @param {Best_Portals_Traidue_CtaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_traidue_cta = /** @type {((inputs: Best_Portals_Traidue_CtaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Traidue_CtaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_traidue_cta(inputs)
	if (locale === "en") return __en.best_portals_traidue_cta(inputs)
	if (locale === "es") return __es.best_portals_traidue_cta(inputs)
	return __pt.best_portals_traidue_cta(inputs)
});
/**
* | output |
* | --- |
* | "2. InfoTrans.it" |
*
* @param {Best_Portals_Infotrans_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_infotrans_title = /** @type {((inputs?: Best_Portals_Infotrans_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Infotrans_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_infotrans_title(inputs)
	if (locale === "en") return __en.best_portals_infotrans_title(inputs)
	if (locale === "es") return __es.best_portals_infotrans_title(inputs)
	return __pt.best_portals_infotrans_title(inputs)
});
/**
* | output |
* | --- |
* | "Managed in collaboration with the National Institute of Health (ISS) and UNAR, InfoTrans is the Italian institutional portal dedicated to the health and well..." |
*
* @param {Best_Portals_Infotrans_Desc1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_infotrans_desc1 = /** @type {((inputs?: Best_Portals_Infotrans_Desc1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Infotrans_Desc1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_infotrans_desc1(inputs)
	if (locale === "en") return __en.best_portals_infotrans_desc1(inputs)
	if (locale === "es") return __es.best_portals_infotrans_desc1(inputs)
	return __pt.best_portals_infotrans_desc1(inputs)
});
/**
* | output |
* | --- |
* | "Its most useful feature is the extensive <strong>mapping of specialized centers</strong> across the national territory, essential for those looking for profe..." |
*
* @param {Best_Portals_Infotrans_Desc2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_infotrans_desc2 = /** @type {((inputs?: Best_Portals_Infotrans_Desc2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Infotrans_Desc2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_infotrans_desc2(inputs)
	if (locale === "en") return __en.best_portals_infotrans_desc2(inputs)
	if (locale === "es") return __es.best_portals_infotrans_desc2(inputs)
	return __pt.best_portals_infotrans_desc2(inputs)
});
/**
* | output |
* | --- |
* | "3. MIT (Movimento Identità Trans)" |
*
* @param {Best_Portals_Mit_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_mit_title = /** @type {((inputs?: Best_Portals_Mit_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Mit_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_mit_title(inputs)
	if (locale === "en") return __en.best_portals_mit_title(inputs)
	if (locale === "es") return __es.best_portals_mit_title(inputs)
	return __pt.best_portals_mit_title(inputs)
});
/**
* | output |
* | --- |
* | "The historic site of the <strong>Movimento Identità Trans</strong>, the oldest Italian association dedicated to the rights of trans people. In addition to be..." |
*
* @param {Best_Portals_Mit_Desc1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_mit_desc1 = /** @type {((inputs?: Best_Portals_Mit_Desc1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Mit_Desc1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_mit_desc1(inputs)
	if (locale === "en") return __en.best_portals_mit_desc1(inputs)
	if (locale === "es") return __es.best_portals_mit_desc1(inputs)
	return __pt.best_portals_mit_desc1(inputs)
});
/**
* | output |
* | --- |
* | "It is particularly useful for those seeking direct support, legal advice, or wanting to understand the political and civil battles affecting the community in..." |
*
* @param {Best_Portals_Mit_Desc2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_mit_desc2 = /** @type {((inputs?: Best_Portals_Mit_Desc2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Mit_Desc2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_mit_desc2(inputs)
	if (locale === "en") return __en.best_portals_mit_desc2(inputs)
	if (locale === "es") return __es.best_portals_mit_desc2(inputs)
	return __pt.best_portals_mit_desc2(inputs)
});
/**
* | output |
* | --- |
* | "4. Local Association Portals (e.g., Arcigay, Hub Trans)" |
*
* @param {Best_Portals_Associazioni_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_associazioni_title = /** @type {((inputs?: Best_Portals_Associazioni_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Associazioni_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_associazioni_title(inputs)
	if (locale === "en") return __en.best_portals_associazioni_title(inputs)
	if (locale === "es") return __es.best_portals_associazioni_title(inputs)
	return __pt.best_portals_associazioni_title(inputs)
});
/**
* | output |
* | --- |
* | "A lot of essential practical information can be found on the websites or social pages of local committees and territorial associations. Projects like <em>Hub..." |
*
* @param {Best_Portals_Associazioni_Desc1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_associazioni_desc1 = /** @type {((inputs?: Best_Portals_Associazioni_Desc1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Associazioni_Desc1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_associazioni_desc1(inputs)
	if (locale === "en") return __en.best_portals_associazioni_desc1(inputs)
	if (locale === "es") return __es.best_portals_associazioni_desc1(inputs)
	return __pt.best_portals_associazioni_desc1(inputs)
});
/**
* | output |
* | --- |
* | "These portals are the best choice when you need to know <strong>how to move within your specific city or region</strong>, what the friendly counseling center..." |
*
* @param {Best_Portals_Associazioni_Desc2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_associazioni_desc2 = /** @type {((inputs?: Best_Portals_Associazioni_Desc2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_Associazioni_Desc2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_associazioni_desc2(inputs)
	if (locale === "en") return __en.best_portals_associazioni_desc2(inputs)
	if (locale === "es") return __es.best_portals_associazioni_desc2(inputs)
	return __pt.best_portals_associazioni_desc2(inputs)
});
/**
* | output |
* | --- |
* | "How to Choose the Right Source?" |
*
* @param {Best_Portals_How_To_Choose_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_how_to_choose_title = /** @type {((inputs?: Best_Portals_How_To_Choose_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_How_To_Choose_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_how_to_choose_title(inputs)
	if (locale === "en") return __en.best_portals_how_to_choose_title(inputs)
	if (locale === "es") return __es.best_portals_how_to_choose_title(inputs)
	return __pt.best_portals_how_to_choose_title(inputs)
});
/**
* | output |
* | --- |
* | "When looking for information on trans health and affirmation paths, always follow these golden rules:" |
*
* @param {Best_Portals_How_To_Choose_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_how_to_choose_intro = /** @type {((inputs?: Best_Portals_How_To_Choose_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_How_To_Choose_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_how_to_choose_intro(inputs)
	if (locale === "en") return __en.best_portals_how_to_choose_intro(inputs)
	if (locale === "es") return __es.best_portals_how_to_choose_intro(inputs)
	return __pt.best_portals_how_to_choose_intro(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Verify sources:</strong> Serious portals always cite academic studies, diagnostic manuals (e.g., DSM-5), or guidelines from recognized medical associ..." |
*
* @param {Best_Portals_How_To_Choose_Li1Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_how_to_choose_li1 = /** @type {((inputs?: Best_Portals_How_To_Choose_Li1Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_How_To_Choose_Li1Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_how_to_choose_li1(inputs)
	if (locale === "en") return __en.best_portals_how_to_choose_li1(inputs)
	if (locale === "es") return __es.best_portals_how_to_choose_li1(inputs)
	return __pt.best_portals_how_to_choose_li1(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Avoid sensationalist tones:</strong> Be wary of those promising \"magic\" solutions or, conversely, using alarmist and pathologizing language." |
*
* @param {Best_Portals_How_To_Choose_Li2Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_how_to_choose_li2 = /** @type {((inputs?: Best_Portals_How_To_Choose_Li2Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_How_To_Choose_Li2Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_how_to_choose_li2(inputs)
	if (locale === "en") return __en.best_portals_how_to_choose_li2(inputs)
	if (locale === "es") return __es.best_portals_how_to_choose_li2(inputs)
	return __pt.best_portals_how_to_choose_li2(inputs)
});
/**
* | output |
* | --- |
* | "<strong>Seek plurality:</strong> Compare different sources. Every person's journey is unique, and quality information is the first step to making serene and ..." |
*
* @param {Best_Portals_How_To_Choose_Li3Inputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_how_to_choose_li3 = /** @type {((inputs?: Best_Portals_How_To_Choose_Li3Inputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_How_To_Choose_Li3Inputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_how_to_choose_li3(inputs)
	if (locale === "en") return __en.best_portals_how_to_choose_li3(inputs)
	if (locale === "es") return __es.best_portals_how_to_choose_li3(inputs)
	return __pt.best_portals_how_to_choose_li3(inputs)
});
/**
* | output |
* | --- |
* | "Have specific doubts? Try searching in our <a href=\"/wiki\" class=\"text-primary underline hover:no-underline\">Wiki</a> or use our tools to find clear answers ..." |
*
* @param {Best_Portals_How_To_Choose_OutroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const best_portals_how_to_choose_outro = /** @type {((inputs?: Best_Portals_How_To_Choose_OutroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Best_Portals_How_To_Choose_OutroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.best_portals_how_to_choose_outro(inputs)
	if (locale === "en") return __en.best_portals_how_to_choose_outro(inputs)
	if (locale === "es") return __es.best_portals_how_to_choose_outro(inputs)
	return __pt.best_portals_how_to_choose_outro(inputs)
});
/**
* | output |
* | --- |
* | "trans services in Italy" |
*
* @param {Services_Title_ItInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_title_it = /** @type {((inputs?: Services_Title_ItInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Title_ItInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_title_it(inputs)
	if (locale === "en") return __en.services_title_it(inputs)
	if (locale === "es") return __es.services_title_it(inputs)
	return __pt.services_title_it(inputs)
});
/**
* | output |
* | --- |
* | "trans services in the UK" |
*
* @param {Services_Title_UkInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_title_uk = /** @type {((inputs?: Services_Title_UkInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Title_UkInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_title_uk(inputs)
	if (locale === "en") return __en.services_title_uk(inputs)
	if (locale === "es") return __es.services_title_uk(inputs)
	return __pt.services_title_uk(inputs)
});
/**
* | output |
* | --- |
* | "Gender clinics, associations, legal support, helplines and support groups. Search by city or by service name." |
*
* @param {Services_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_desc = /** @type {((inputs?: Services_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_desc(inputs)
	if (locale === "en") return __en.services_desc(inputs)
	if (locale === "es") return __es.services_desc(inputs)
	return __pt.services_desc(inputs)
});
/**
* | output |
* | --- |
* | "Search a city or a service" |
*
* @param {Services_Search_PlaceholderInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_search_placeholder = /** @type {((inputs?: Services_Search_PlaceholderInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Search_PlaceholderInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_search_placeholder(inputs)
	if (locale === "en") return __en.services_search_placeholder(inputs)
	if (locale === "es") return __es.services_search_placeholder(inputs)
	return __pt.services_search_placeholder(inputs)
});
/**
* | output |
* | --- |
* | "Filter by service type" |
*
* @param {Services_Filter_LabelInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_filter_label = /** @type {((inputs?: Services_Filter_LabelInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Filter_LabelInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_filter_label(inputs)
	if (locale === "en") return __en.services_filter_label(inputs)
	if (locale === "es") return __es.services_filter_label(inputs)
	return __pt.services_filter_label(inputs)
});
/**
* | output |
* | --- |
* | "Services map" |
*
* @param {Services_Map_LabelInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_map_label = /** @type {((inputs?: Services_Map_LabelInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Map_LabelInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_map_label(inputs)
	if (locale === "en") return __en.services_map_label(inputs)
	if (locale === "es") return __es.services_map_label(inputs)
	return __pt.services_map_label(inputs)
});
/**
* | output |
* | --- |
* | "All" |
*
* @param {Services_AllInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_all = /** @type {((inputs?: Services_AllInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_AllInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_all(inputs)
	if (locale === "en") return __en.services_all(inputs)
	if (locale === "es") return __es.services_all(inputs)
	return __pt.services_all(inputs)
});
/**
* | output |
* | --- |
* | "Gender clinic" |
*
* @param {Services_Type_ClinicInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_type_clinic = /** @type {((inputs?: Services_Type_ClinicInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Type_ClinicInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_type_clinic(inputs)
	if (locale === "en") return __en.services_type_clinic(inputs)
	if (locale === "es") return __es.services_type_clinic(inputs)
	return __pt.services_type_clinic(inputs)
});
/**
* | output |
* | --- |
* | "Counselling centre" |
*
* @param {Services_Type_ConsultorioInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_type_consultorio = /** @type {((inputs?: Services_Type_ConsultorioInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Type_ConsultorioInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_type_consultorio(inputs)
	if (locale === "en") return __en.services_type_consultorio(inputs)
	if (locale === "es") return __es.services_type_consultorio(inputs)
	return __pt.services_type_consultorio(inputs)
});
/**
* | output |
* | --- |
* | "Organisation" |
*
* @param {Services_Type_AssociationInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_type_association = /** @type {((inputs?: Services_Type_AssociationInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Type_AssociationInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_type_association(inputs)
	if (locale === "en") return __en.services_type_association(inputs)
	if (locale === "es") return __es.services_type_association(inputs)
	return __pt.services_type_association(inputs)
});
/**
* | output |
* | --- |
* | "Legal support" |
*
* @param {Services_Type_LegalInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_type_legal = /** @type {((inputs?: Services_Type_LegalInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Type_LegalInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_type_legal(inputs)
	if (locale === "en") return __en.services_type_legal(inputs)
	if (locale === "es") return __es.services_type_legal(inputs)
	return __pt.services_type_legal(inputs)
});
/**
* | output |
* | --- |
* | "Helpline" |
*
* @param {Services_Type_HelplineInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_type_helpline = /** @type {((inputs?: Services_Type_HelplineInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Type_HelplineInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_type_helpline(inputs)
	if (locale === "en") return __en.services_type_helpline(inputs)
	if (locale === "es") return __es.services_type_helpline(inputs)
	return __pt.services_type_helpline(inputs)
});
/**
* | output |
* | --- |
* | "Support group" |
*
* @param {Services_Type_Support_GroupInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_type_support_group = /** @type {((inputs?: Services_Type_Support_GroupInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Type_Support_GroupInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_type_support_group(inputs)
	if (locale === "en") return __en.services_type_support_group(inputs)
	if (locale === "es") return __es.services_type_support_group(inputs)
	return __pt.services_type_support_group(inputs)
});
/**
* | output |
* | --- |
* | "Services found: {count}" |
*
* @param {Services_CountInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_count = /** @type {((inputs: Services_CountInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_CountInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_count(inputs)
	if (locale === "en") return __en.services_count(inputs)
	if (locale === "es") return __es.services_count(inputs)
	return __pt.services_count(inputs)
});
/**
* | output |
* | --- |
* | "No services found. Try another city or clear the filter." |
*
* @param {Services_EmptyInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_empty = /** @type {((inputs?: Services_EmptyInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_EmptyInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_empty(inputs)
	if (locale === "en") return __en.services_empty(inputs)
	if (locale === "es") return __es.services_empty(inputs)
	return __pt.services_empty(inputs)
});
/**
* | output |
* | --- |
* | "Website" |
*
* @param {Services_WebsiteInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_website = /** @type {((inputs?: Services_WebsiteInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_WebsiteInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_website(inputs)
	if (locale === "en") return __en.services_website(inputs)
	if (locale === "es") return __es.services_website(inputs)
	return __pt.services_website(inputs)
});
/**
* | output |
* | --- |
* | "National / online" |
*
* @param {Services_NationalInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_national = /** @type {((inputs?: Services_NationalInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_NationalInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_national(inputs)
	if (locale === "en") return __en.services_national(inputs)
	if (locale === "es") return __es.services_national(inputs)
	return __pt.services_national(inputs)
});
/**
* | output |
* | --- |
* | "Details verified against each service's official sources. Opening times and access rules change: always contact the service before going." |
*
* @param {Services_DisclaimerInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_disclaimer = /** @type {((inputs?: Services_DisclaimerInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_DisclaimerInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_disclaimer(inputs)
	if (locale === "en") return __en.services_disclaimer(inputs)
	if (locale === "es") return __es.services_disclaimer(inputs)
	return __pt.services_disclaimer(inputs)
});
/**
* | output |
* | --- |
* | "Services" |
*
* @param {Nav_ServicesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_services = /** @type {((inputs?: Nav_ServicesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_ServicesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_services(inputs)
	if (locale === "en") return __en.nav_services(inputs)
	if (locale === "es") return __es.nav_services(inputs)
	return __pt.nav_services(inputs)
});
/**
* | output |
* | --- |
* | "See all services" |
*
* @param {Services_View_AllInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_view_all = /** @type {((inputs?: Services_View_AllInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_View_AllInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_view_all(inputs)
	if (locale === "en") return __en.services_view_all(inputs)
	if (locale === "es") return __es.services_view_all(inputs)
	return __pt.services_view_all(inputs)
});
/**
* | output |
* | --- |
* | "Details" |
*
* @param {Services_DetailsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_details = /** @type {((inputs?: Services_DetailsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_DetailsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_details(inputs)
	if (locale === "en") return __en.services_details(inputs)
	if (locale === "es") return __es.services_details(inputs)
	return __pt.services_details(inputs)
});
/**
* | output |
* | --- |
* | "On the map" |
*
* @param {Services_Show_On_MapInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_show_on_map = /** @type {((inputs?: Services_Show_On_MapInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Show_On_MapInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_show_on_map(inputs)
	if (locale === "en") return __en.services_show_on_map(inputs)
	if (locale === "es") return __es.services_show_on_map(inputs)
	return __pt.services_show_on_map(inputs)
});
/**
* | output |
* | --- |
* | "Trans services in the UK: gender clinics, organisations, helplines \| {brand}" |
*
* @param {Services_Page_Seo_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_page_seo_title = /** @type {((inputs: Services_Page_Seo_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Page_Seo_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_page_seo_title(inputs)
	if (locale === "en") return __en.services_page_seo_title(inputs)
	if (locale === "es") return __es.services_page_seo_title(inputs)
	return __pt.services_page_seo_title(inputs)
});
/**
* | output |
* | --- |
* | "Map and list of {count} services for trans people in the UK: NHS gender clinics, organisations, support groups, legal support and helplines, with verified so..." |
*
* @param {Services_Page_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_page_seo_desc = /** @type {((inputs: Services_Page_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Page_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_page_seo_desc(inputs)
	if (locale === "en") return __en.services_page_seo_desc(inputs)
	if (locale === "es") return __es.services_page_seo_desc(inputs)
	return __pt.services_page_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Address" |
*
* @param {Services_AddressInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_address = /** @type {((inputs?: Services_AddressInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_AddressInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_address(inputs)
	if (locale === "en") return __en.services_address(inputs)
	if (locale === "es") return __es.services_address(inputs)
	return __pt.services_address(inputs)
});
/**
* | output |
* | --- |
* | "Open in OpenStreetMap" |
*
* @param {Services_Open_MapInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_open_map = /** @type {((inputs?: Services_Open_MapInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Open_MapInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_open_map(inputs)
	if (locale === "en") return __en.services_open_map(inputs)
	if (locale === "es") return __es.services_open_map(inputs)
	return __pt.services_open_map(inputs)
});
/**
* | output |
* | --- |
* | "Contacts" |
*
* @param {Services_ContactsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_contacts = /** @type {((inputs?: Services_ContactsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_ContactsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_contacts(inputs)
	if (locale === "en") return __en.services_contacts(inputs)
	if (locale === "es") return __es.services_contacts(inputs)
	return __pt.services_contacts(inputs)
});
/**
* | output |
* | --- |
* | "Source" |
*
* @param {Services_SourceInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_source = /** @type {((inputs?: Services_SourceInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_SourceInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_source(inputs)
	if (locale === "en") return __en.services_source(inputs)
	if (locale === "es") return __es.services_source(inputs)
	return __pt.services_source(inputs)
});
/**
* | output |
* | --- |
* | "Verified on {date}" |
*
* @param {Services_VerifiedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_verified = /** @type {((inputs: Services_VerifiedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_VerifiedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_verified(inputs)
	if (locale === "en") return __en.services_verified(inputs)
	if (locale === "es") return __es.services_verified(inputs)
	return __pt.services_verified(inputs)
});
/**
* | output |
* | --- |
* | "Wrong or outdated details?" |
*
* @param {Services_Edit_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_edit_title = /** @type {((inputs?: Services_Edit_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Edit_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_edit_title(inputs)
	if (locale === "en") return __en.services_edit_title(inputs)
	if (locale === "es") return __es.services_edit_title(inputs)
	return __pt.services_edit_title(inputs)
});
/**
* | output |
* | --- |
* | "Every service's data is public and editable on GitHub: you can propose a correction directly on the file." |
*
* @param {Services_Edit_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_edit_desc = /** @type {((inputs?: Services_Edit_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Edit_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_edit_desc(inputs)
	if (locale === "en") return __en.services_edit_desc(inputs)
	if (locale === "es") return __es.services_edit_desc(inputs)
	return __pt.services_edit_desc(inputs)
});
/**
* | output |
* | --- |
* | "Edit on GitHub" |
*
* @param {Services_Edit_CtaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_edit_cta = /** @type {((inputs?: Services_Edit_CtaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Edit_CtaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_edit_cta(inputs)
	if (locale === "en") return __en.services_edit_cta(inputs)
	if (locale === "es") return __es.services_edit_cta(inputs)
	return __pt.services_edit_cta(inputs)
});
/**
* | output |
* | --- |
* | "All services" |
*
* @param {Services_BackInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_back = /** @type {((inputs?: Services_BackInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_BackInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_back(inputs)
	if (locale === "en") return __en.services_back(inputs)
	if (locale === "es") return __es.services_back(inputs)
	return __pt.services_back(inputs)
});
/**
* | output |
* | --- |
* | "Opening hours" |
*
* @param {Services_HoursInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_hours = /** @type {((inputs?: Services_HoursInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_HoursInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_hours(inputs)
	if (locale === "en") return __en.services_hours(inputs)
	if (locale === "es") return __es.services_hours(inputs)
	return __pt.services_hours(inputs)
});
/**
* | output |
* | --- |
* | "Closed" |
*
* @param {Services_ClosedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_closed = /** @type {((inputs?: Services_ClosedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_ClosedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_closed(inputs)
	if (locale === "en") return __en.services_closed(inputs)
	if (locale === "es") return __es.services_closed(inputs)
	return __pt.services_closed(inputs)
});
/**
* | output |
* | --- |
* | "Data consulted on {date}" |
*
* @param {Services_ConsultedInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_consulted = /** @type {((inputs: Services_ConsultedInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_ConsultedInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_consulted(inputs)
	if (locale === "en") return __en.services_consulted(inputs)
	if (locale === "es") return __es.services_consulted(inputs)
	return __pt.services_consulted(inputs)
});
/**
* | output |
* | --- |
* | "InfoTrans page" |
*
* @param {Services_Infotrans_PageInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_infotrans_page = /** @type {((inputs?: Services_Infotrans_PageInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Infotrans_PageInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_infotrans_page(inputs)
	if (locale === "en") return __en.services_infotrans_page(inputs)
	if (locale === "es") return __es.services_infotrans_page(inputs)
	return __pt.services_infotrans_page(inputs)
});
/**
* | output |
* | --- |
* | "Includes open data published by" |
*
* @param {Services_AttributionInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_attribution = /** @type {((inputs?: Services_AttributionInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_AttributionInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_attribution(inputs)
	if (locale === "en") return __en.services_attribution(inputs)
	if (locale === "es") return __es.services_attribution(inputs)
	return __pt.services_attribution(inputs)
});
/**
* | output |
* | --- |
* | "Procedures" |
*
* @param {Nav_ProceduresInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const nav_procedures = /** @type {((inputs?: Nav_ProceduresInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Nav_ProceduresInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.nav_procedures(inputs)
	if (locale === "en") return __en.nav_procedures(inputs)
	if (locale === "es") return __es.nav_procedures(inputs)
	return __pt.nav_procedures(inputs)
});
/**
* | output |
* | --- |
* | "Gender-affirming procedures" |
*
* @param {Procedures_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_title = /** @type {((inputs?: Procedures_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_title(inputs)
	if (locale === "en") return __en.procedures_title(inputs)
	if (locale === "es") return __es.procedures_title(inputs)
	return __pt.procedures_title(inputs)
});
/**
* | output |
* | --- |
* | "The main gender-affirming procedures: techniques, requirements, hospital stay and recovery, risks, costs, and where they are performed. Every page lists its ..." |
*
* @param {Procedures_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_intro = /** @type {((inputs?: Procedures_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_intro(inputs)
	if (locale === "en") return __en.procedures_intro(inputs)
	if (locale === "es") return __es.procedures_intro(inputs)
	return __pt.procedures_intro(inputs)
});
/**
* | output |
* | --- |
* | "Gender-affirming procedures: techniques, recovery and costs \| {brand}" |
*
* @param {Procedures_Seo_TitleInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_seo_title = /** @type {((inputs: Procedures_Seo_TitleInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Seo_TitleInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_seo_title(inputs)
	if (locale === "en") return __en.procedures_seo_title(inputs)
	if (locale === "es") return __es.procedures_seo_title(inputs)
	return __pt.procedures_seo_title(inputs)
});
/**
* | output |
* | --- |
* | "{count} gender-affirming procedures explained, with requirements, recovery, risks, costs, centres and surgeons, and scientific sources." |
*
* @param {Procedures_Seo_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_seo_desc = /** @type {((inputs: Procedures_Seo_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Seo_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_seo_desc(inputs)
	if (locale === "en") return __en.procedures_seo_desc(inputs)
	if (locale === "es") return __es.procedures_seo_desc(inputs)
	return __pt.procedures_seo_desc(inputs)
});
/**
* | output |
* | --- |
* | "Feminising" |
*
* @param {Procedures_Cat_FemInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_cat_fem = /** @type {((inputs?: Procedures_Cat_FemInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Cat_FemInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_cat_fem(inputs)
	if (locale === "en") return __en.procedures_cat_fem(inputs)
	if (locale === "es") return __es.procedures_cat_fem(inputs)
	return __pt.procedures_cat_fem(inputs)
});
/**
* | output |
* | --- |
* | "Masculinising" |
*
* @param {Procedures_Cat_MascInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_cat_masc = /** @type {((inputs?: Procedures_Cat_MascInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Cat_MascInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_cat_masc(inputs)
	if (locale === "en") return __en.procedures_cat_masc(inputs)
	if (locale === "es") return __es.procedures_cat_masc(inputs)
	return __pt.procedures_cat_masc(inputs)
});
/**
* | output |
* | --- |
* | "Other" |
*
* @param {Procedures_Cat_OtherInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_cat_other = /** @type {((inputs?: Procedures_Cat_OtherInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Cat_OtherInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_cat_other(inputs)
	if (locale === "en") return __en.procedures_cat_other(inputs)
	if (locale === "es") return __es.procedures_cat_other(inputs)
	return __pt.procedures_cat_other(inputs)
});
/**
* | output |
* | --- |
* | "Also called" |
*
* @param {Procedures_AkaInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_aka = /** @type {((inputs?: Procedures_AkaInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_AkaInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_aka(inputs)
	if (locale === "en") return __en.procedures_aka(inputs)
	if (locale === "es") return __es.procedures_aka(inputs)
	return __pt.procedures_aka(inputs)
});
/**
* | output |
* | --- |
* | "Techniques" |
*
* @param {Procedures_TechniquesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_techniques = /** @type {((inputs?: Procedures_TechniquesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_TechniquesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_techniques(inputs)
	if (locale === "en") return __en.procedures_techniques(inputs)
	if (locale === "es") return __es.procedures_techniques(inputs)
	return __pt.procedures_techniques(inputs)
});
/**
* | output |
* | --- |
* | "Requirements" |
*
* @param {Procedures_EligibilityInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_eligibility = /** @type {((inputs?: Procedures_EligibilityInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_EligibilityInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_eligibility(inputs)
	if (locale === "en") return __en.procedures_eligibility(inputs)
	if (locale === "es") return __es.procedures_eligibility(inputs)
	return __pt.procedures_eligibility(inputs)
});
/**
* | output |
* | --- |
* | "Hospital stay and recovery" |
*
* @param {Procedures_RecoveryInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_recovery = /** @type {((inputs?: Procedures_RecoveryInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_RecoveryInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_recovery(inputs)
	if (locale === "en") return __en.procedures_recovery(inputs)
	if (locale === "es") return __es.procedures_recovery(inputs)
	return __pt.procedures_recovery(inputs)
});
/**
* | output |
* | --- |
* | "Hospital stay" |
*
* @param {Procedures_StayInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_stay = /** @type {((inputs?: Procedures_StayInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_StayInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_stay(inputs)
	if (locale === "en") return __en.procedures_stay(inputs)
	if (locale === "es") return __es.procedures_stay(inputs)
	return __pt.procedures_stay(inputs)
});
/**
* | output |
* | --- |
* | "After surgery" |
*
* @param {Procedures_AfterInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_after = /** @type {((inputs?: Procedures_AfterInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_AfterInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_after(inputs)
	if (locale === "en") return __en.procedures_after(inputs)
	if (locale === "es") return __es.procedures_after(inputs)
	return __pt.procedures_after(inputs)
});
/**
* | output |
* | --- |
* | "Risks and complications" |
*
* @param {Procedures_RisksInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_risks = /** @type {((inputs?: Procedures_RisksInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_RisksInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_risks(inputs)
	if (locale === "en") return __en.procedures_risks(inputs)
	if (locale === "es") return __es.procedures_risks(inputs)
	return __pt.procedures_risks(inputs)
});
/**
* | output |
* | --- |
* | "What the research says" |
*
* @param {Procedures_EvidenceInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_evidence = /** @type {((inputs?: Procedures_EvidenceInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_EvidenceInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_evidence(inputs)
	if (locale === "en") return __en.procedures_evidence(inputs)
	if (locale === "es") return __es.procedures_evidence(inputs)
	return __pt.procedures_evidence(inputs)
});
/**
* | output |
* | --- |
* | "Costs" |
*
* @param {Procedures_CostsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_costs = /** @type {((inputs?: Procedures_CostsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_CostsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_costs(inputs)
	if (locale === "en") return __en.procedures_costs(inputs)
	if (locale === "es") return __es.procedures_costs(inputs)
	return __pt.procedures_costs(inputs)
});
/**
* | output |
* | --- |
* | "Public health service" |
*
* @param {Procedures_SsnInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_ssn = /** @type {((inputs?: Procedures_SsnInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_SsnInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_ssn(inputs)
	if (locale === "en") return __en.procedures_ssn(inputs)
	if (locale === "es") return __es.procedures_ssn(inputs)
	return __pt.procedures_ssn(inputs)
});
/**
* | output |
* | --- |
* | "Private" |
*
* @param {Procedures_PrivateInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_private = /** @type {((inputs?: Procedures_PrivateInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_PrivateInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_private(inputs)
	if (locale === "en") return __en.procedures_private(inputs)
	if (locale === "es") return __es.procedures_private(inputs)
	return __pt.procedures_private(inputs)
});
/**
* | output |
* | --- |
* | "No figure from a verifiable source." |
*
* @param {Procedures_UnknownInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_unknown = /** @type {((inputs?: Procedures_UnknownInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_UnknownInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_unknown(inputs)
	if (locale === "en") return __en.procedures_unknown(inputs)
	if (locale === "es") return __es.procedures_unknown(inputs)
	return __pt.procedures_unknown(inputs)
});
/**
* | output |
* | --- |
* | "Where it is performed" |
*
* @param {Procedures_WhereInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_where = /** @type {((inputs?: Procedures_WhereInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_WhereInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_where(inputs)
	if (locale === "en") return __en.procedures_where(inputs)
	if (locale === "es") return __es.procedures_where(inputs)
	return __pt.procedures_where(inputs)
});
/**
* | output |
* | --- |
* | "See services on the map" |
*
* @param {Procedures_See_ServicesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_see_services = /** @type {((inputs?: Procedures_See_ServicesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_See_ServicesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_see_services(inputs)
	if (locale === "en") return __en.procedures_see_services(inputs)
	if (locale === "es") return __es.procedures_see_services(inputs)
	return __pt.procedures_see_services(inputs)
});
/**
* | output |
* | --- |
* | "Surgeons" |
*
* @param {Procedures_SurgeonsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_surgeons = /** @type {((inputs?: Procedures_SurgeonsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_SurgeonsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_surgeons(inputs)
	if (locale === "en") return __en.procedures_surgeons(inputs)
	if (locale === "es") return __es.procedures_surgeons(inputs)
	return __pt.procedures_surgeons(inputs)
});
/**
* | output |
* | --- |
* | "Only surgeons confirmed by an official page (hospital, practice or ISS portal). No ratings or reviews: the list is not a recommendation." |
*
* @param {Procedures_Surgeons_NoteInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_surgeons_note = /** @type {((inputs?: Procedures_Surgeons_NoteInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Surgeons_NoteInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_surgeons_note(inputs)
	if (locale === "en") return __en.procedures_surgeons_note(inputs)
	if (locale === "es") return __es.procedures_surgeons_note(inputs)
	return __pt.procedures_surgeons_note(inputs)
});
/**
* | output |
* | --- |
* | "Official page" |
*
* @param {Procedures_Official_PageInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_official_page = /** @type {((inputs?: Procedures_Official_PageInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Official_PageInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_official_page(inputs)
	if (locale === "en") return __en.procedures_official_page(inputs)
	if (locale === "es") return __es.procedures_official_page(inputs)
	return __pt.procedures_official_page(inputs)
});
/**
* | output |
* | --- |
* | "These pages are for information and do not replace medical advice. Requirements, waiting times and costs change: always check with the centre." |
*
* @param {Procedures_DisclaimerInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_disclaimer = /** @type {((inputs?: Procedures_DisclaimerInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_DisclaimerInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_disclaimer(inputs)
	if (locale === "en") return __en.procedures_disclaimer(inputs)
	if (locale === "es") return __es.procedures_disclaimer(inputs)
	return __pt.procedures_disclaimer(inputs)
});
/**
* | output |
* | --- |
* | "Every page's data is public and editable on GitHub: you can propose a correction directly on the file." |
*
* @param {Procedures_Edit_DescInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_edit_desc = /** @type {((inputs?: Procedures_Edit_DescInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Edit_DescInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_edit_desc(inputs)
	if (locale === "en") return __en.procedures_edit_desc(inputs)
	if (locale === "es") return __es.procedures_edit_desc(inputs)
	return __pt.procedures_edit_desc(inputs)
});
/**
* | output |
* | --- |
* | "All procedures" |
*
* @param {Procedures_BackInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_back = /** @type {((inputs?: Procedures_BackInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_BackInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_back(inputs)
	if (locale === "en") return __en.procedures_back(inputs)
	if (locale === "es") return __es.procedures_back(inputs)
	return __pt.procedures_back(inputs)
});
/**
* | output |
* | --- |
* | "Services" |
*
* @param {Search_Group_ServicesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_group_services = /** @type {((inputs?: Search_Group_ServicesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_Group_ServicesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_group_services(inputs)
	if (locale === "en") return __en.search_group_services(inputs)
	if (locale === "es") return __es.search_group_services(inputs)
	return __pt.search_group_services(inputs)
});
/**
* | output |
* | --- |
* | "Wiki articles" |
*
* @param {Search_Group_ArticlesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_group_articles = /** @type {((inputs?: Search_Group_ArticlesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_Group_ArticlesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_group_articles(inputs)
	if (locale === "en") return __en.search_group_articles(inputs)
	if (locale === "es") return __es.search_group_articles(inputs)
	return __pt.search_group_articles(inputs)
});
/**
* | output |
* | --- |
* | "No results." |
*
* @param {Search_No_ResultsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_no_results = /** @type {((inputs?: Search_No_ResultsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_No_ResultsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_no_results(inputs)
	if (locale === "en") return __en.search_no_results(inputs)
	if (locale === "es") return __es.search_no_results(inputs)
	return __pt.search_no_results(inputs)
});
/**
* | output |
* | --- |
* | "Sources" |
*
* @param {Procedures_SourcesInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_sources = /** @type {((inputs?: Procedures_SourcesInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_SourcesInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_sources(inputs)
	if (locale === "en") return __en.procedures_sources(inputs)
	if (locale === "es") return __es.procedures_sources(inputs)
	return __pt.procedures_sources(inputs)
});
/**
* | output |
* | --- |
* | "Search cities, services, procedures, articles" |
*
* @param {Search_All_PlaceholderInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const search_all_placeholder = /** @type {((inputs?: Search_All_PlaceholderInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Search_All_PlaceholderInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.search_all_placeholder(inputs)
	if (locale === "en") return __en.search_all_placeholder(inputs)
	if (locale === "es") return __es.search_all_placeholder(inputs)
	return __pt.search_all_placeholder(inputs)
});
/**
* | output |
* | --- |
* | "trans services in Spain" |
*
* @param {Services_Title_EsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_title_es = /** @type {((inputs?: Services_Title_EsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Title_EsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_title_es(inputs)
	if (locale === "en") return __en.services_title_es(inputs)
	if (locale === "es") return __es.services_title_es(inputs)
	return __pt.services_title_es(inputs)
});
/**
* | output |
* | --- |
* | "trans services in Portugal" |
*
* @param {Services_Title_PtInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const services_title_pt = /** @type {((inputs?: Services_Title_PtInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Services_Title_PtInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.services_title_pt(inputs)
	if (locale === "en") return __en.services_title_pt(inputs)
	if (locale === "es") return __es.services_title_pt(inputs)
	return __pt.services_title_pt(inputs)
});
/**
* | output |
* | --- |
* | "Common fears" |
*
* @param {Procedures_FearsInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_fears = /** @type {((inputs?: Procedures_FearsInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_FearsInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_fears(inputs)
	if (locale === "en") return __en.procedures_fears(inputs)
	if (locale === "es") return __es.procedures_fears(inputs)
	return __pt.procedures_fears(inputs)
});
/**
* | output |
* | --- |
* | "The questions that come up most often in online communities, with an answer based on the medical literature. Reddit threads are personal stories: they help y..." |
*
* @param {Procedures_Fears_IntroInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_fears_intro = /** @type {((inputs?: Procedures_Fears_IntroInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Fears_IntroInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_fears_intro(inputs)
	if (locale === "en") return __en.procedures_fears_intro(inputs)
	if (locale === "es") return __es.procedures_fears_intro(inputs)
	return __pt.procedures_fears_intro(inputs)
});
/**
* | output |
* | --- |
* | "Search more experiences on Reddit" |
*
* @param {Procedures_Fears_SearchInputs} inputs
* @param {{ locale?: "it" | "en" | "es" | "pt" }} options
* @returns {LocalizedString}
*/
export const procedures_fears_search = /** @type {((inputs?: Procedures_Fears_SearchInputs, options?: { locale?: "it" | "en" | "es" | "pt" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Procedures_Fears_SearchInputs, { locale?: "it" | "en" | "es" | "pt" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "it") return __it.procedures_fears_search(inputs)
	if (locale === "en") return __en.procedures_fears_search(inputs)
	if (locale === "es") return __es.procedures_fears_search(inputs)
	return __pt.procedures_fears_search(inputs)
});