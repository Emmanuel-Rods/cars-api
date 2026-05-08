const fs = require("fs/promises");

// Configuration
const START_PAGE = 1;
const END_PAGE = 10;
const DELAY_BETWEEN_REQUESTS_MS = 2000;

const url = "https://graph.cars.com/graphql/api";

const headers = {
  accept:
    "multipart/mixed;deferSpec=20220824, application/graphql-response+json, application/json",
  traceparent: "00-69fd8e97000000000c2f0aa80d28d4dc-47bec94b850d556b-00",
  "x-api-key": "Uq0w3f9i/XgSGpe8XKLAzLErkzwIFvTt",
  "x-cars-app-version": "26.8.0",
  "x-cars-platform": "android-app",
  "x-user-timezone": "Asia/Calcutta",
  "accept-language": "en-US",
  "user-agent":
    "Dalvik/2.1.0 (Linux; U; Android 13; sdk_gphone64_x86_64 Build/TE1A.240213.009)",
  "device-type": "mobile",
  "x-cars-trip-id": "32200b5a-0935-43bd-8ab6-08515fd85111",
  "content-type": "application/json",
};

// The base payload parsed as a JavaScript object so we can easily modify variables.page
const payloadTemplate = {
  operationName: "SearchResultsPageSearch",
  variables: {
    additionalSupportedResultComponents: [
      "INFO_PANEL",
      "SRP_LISTING_SLIM_CARD",
      "CAROUSEL",
    ],
    selectedSearchFilters: [
      { filter: "BODY_STYLE_SLUGS", values: ["suv"] },
      { filter: "AREA", radiusMiles: 9999, zipCode: "60606" },
    ],
    page: 1,
    pageSize: 100,
    searchSource: "searchResultFilterV2SearchSource",
  },
  query:
    "query SearchResultsPageSearch($additionalSupportedResultComponents: [SrpResultComponent!], $selectedSearchFilters: [SelectedSearchFilterInput!]!, $page: Int!, $pageSize: Int!, $searchInstanceId: String, $searchSource: String, $sort: ListingSearchSortField, $agenticSearchQuery: String) { srpSearch(additionalSupportedResultComponents: $additionalSupportedResultComponents, selectedSearchFilters: $selectedSearchFilters, page: $page, pageSize: $pageSize, searchInstanceId: $searchInstanceId, searchSource: $searchSource, sort: $sort, agenticSearchQuery: $agenticSearchQuery) { adTargetingParameters { key value } analytics { __typename ...AnalyticsContextProperties } title { __typename ...TextDisplayProperties } metadata { filtersCountLabel isDealerInventory page pageSize totalPages totalListings selectedSearchFilters { __typename ...SelectedSearchFilterProperties } searchSummary { title subtitle } } results { __typename ... on SrpListingGridCard { __typename analytics { __typename ...AnalyticsContextProperties } body { __typename ...Stack1 } footer { __typename ...Stack1 } gallery { __typename ...TruncatedGalleryProperties } isSaved savedListingAnalyticsContext { __typename ...AnalyticsContextProperties } attributionType sponsoredType listingId ...HasViewInteractionProperties } ...ListingsCarouselProperties ...AdUnitModuleProperties ...TextProperties ...InfoPanel } sortSelector { buttonTitle options { name isSelected value } } savedSearchIdentifier savedSearchAnalyticsContext { __typename ...AnalyticsContextProperties } searchInstanceId } }  fragment AnalyticsContextProperties on AnalyticsContext { context fingerprint }  fragment NavigationLinkProperties on NavigationLink { __typename ... on NavigateLink { analyticsContext { __typename ...AnalyticsContextProperties } destination linkAction linkLength linkPosition } ... on ReportLink { analyticsContext { __typename ...AnalyticsContextProperties } destination linkAction linkLength linkPosition } }  fragment TextDisplayProperties on TextDisplay { navigationLinks { __typename ...NavigationLinkProperties } text textStyle }  fragment SelectedSearchFilterProperties on SelectedSearchFilter { enabled filter radiusMiles value values zipCode }  fragment SharedStackProperties on Stack { alignItems customGap direction gap justifyContent wrap }  fragment NavigateInteractionProperties on NavigateInteraction { destination }  fragment AnalyticsInteractionProperties on AnalyticsInteraction { payload }  fragment UndefinedInteractionProperties on Interaction { __typename }  fragment DniInteractionProperties on DniInteraction { dniCorrelationData fallbackNumber listingId }  fragment OpenLeadFormInteractionProperties on OpenLeadFormInteraction { action }  fragment OpenMakeOfferFormInteractionProperties on OpenMakeOfferFormInteraction { action target url }  fragment SendVerificationEmailInteractionProperties on SendVerificationEmailInteraction { interactionType }  fragment OpenPopoverInteractionProperties on OpenPopoverInteraction { appearance content { __typename ... on GraphqlQuery { queryParams { key value } uri } } }  fragment SubmitLeadFormInteractionProperties on SubmitLeadFormInteraction { uri }  fragment InteractionPropertiesNested on Interaction { __typename ...NavigateInteractionProperties ...AnalyticsInteractionProperties ...UndefinedInteractionProperties ...DniInteractionProperties ...OpenLeadFormInteractionProperties ...OpenMakeOfferFormInteractionProperties ...SendVerificationEmailInteractionProperties ...OpenPopoverInteractionProperties ...SubmitLeadFormInteractionProperties }  fragment OpenSignInInteractionProperties on OpenSignInInteraction { onSuccess { __typename ...InteractionPropertiesNested } }  fragment InteractionProperties on Interaction { __typename ...InteractionPropertiesNested ...OpenSignInInteractionProperties }  fragment HasClickInteractionProperties on HasClickInteractions { onClickInteractions { __typename ...InteractionProperties } }  fragment TextSnippetProperties on TextSnippet { __typename text fontColor textStyle ...HasClickInteractionProperties }  fragment TextProperties on Text { textSnippets { __typename ...TextSnippetProperties } }  fragment ActionInputProperties on ActionInput { key value }  fragment ActionElementProperties on ActionElement { actionInputs { __typename ...ActionInputProperties } actionLabel actionTarget analyticsContext { __typename ...AnalyticsContextProperties } prefixIcon suffixIcon buttonAction }  fragment NavigateButtonProperties on NavigateButton { __typename ...ActionElementProperties actionTarget }  fragment ExplainerProperties on Explainer { title body { __typename ...TextProperties } button { __typename ...NavigateButtonProperties } }  fragment BadgeProperties on Badge { analyticsContext { __typename ...AnalyticsContextProperties } explainer { __typename ...ExplainerProperties } badgeIcon: icon badgeValue: value badgeVariant: variant }  fragment ButtonProperties on Button { __typename displayLabel suffixIcon prefixIcon enabled ...HasClickInteractionProperties buttonVariant: variant }  fragment CoordinateElementProperties on CoordinateElement { keyLatitude keyLongitude }  fragment DatumIconProperties on DatumIcon { datumIcon: icon datumIconValue: value datumIconFontColor: fontColor datumIconColor: iconColor datumIconTextStyle: textStyle }  fragment DescriptionListProperties on DescriptionList { descriptionListPropertiesItems: items { label value } }  fragment DeviceInsightsProperties on DeviceInsights { key }  fragment FormActionElementProperties on FormActionElement { actionElement { __typename ... on DismissButton { __typename ...ActionElementProperties } ... on SubmitButton { __typename ...ActionElementProperties } ... on NavigateButton { __typename ...ActionElementProperties } } }  fragment MediaElementProperties on MediaElement { __typename altText analyticsContext { __typename ...AnalyticsContextProperties } type url darkModeUrl ...HasClickInteractionProperties }  fragment GalleryElementProperties on GalleryElement { galleryMedia { __typename ...MediaElementProperties } }  fragment LayeredImageProperties on LayeredImage { __typename altText backgroundImageDarkModeUrl backgroundImageUrl foregroundImageDarkModeUrl foregroundImageUrl ...HasClickInteractionProperties }  fragment InlineLinkProperties on InlineLink { actionTarget analyticsContext { __typename ...AnalyticsContextProperties } destinationUrl length location }  fragment DisplayProperties on DisplayValue { links { __typename ...InlineLinkProperties } text }  fragment DatumDisplayProperties on DatumDisplay { label displayIcon: iconName displayValue { __typename ...DisplayProperties } displayText: text { __typename ...TextProperties } }  fragment MonthlyPaymentProperties on MonthlyPayment { analyticsContext { __typename ...AnalyticsContextProperties } icon label popover { datums { __typename ...DatumDisplayProperties } disclaimer { __typename ...DisplayProperties } title } }  fragment EntryCommonProperties on Entry { error heading hint key maxLength minLength required visible readonly }  fragment NumberEntryProperties on NumericEntry { __typename ...EntryCommonProperties numericValue: value }  fragment RatingActionProperties on RatingReviews { __typename ... on NavigateButton { __typename ...ActionElementProperties } ... on UnionBoxString { string } }  fragment RatingProperties on Rating { action { __typename ...RatingActionProperties } rating size variant }  fragment SalespersonProperties on Salesperson { id value name { __typename ...TextProperties } position { __typename ...TextProperties } averageRating { __typename ...RatingProperties } image { __typename ...MediaElementProperties } }  fragment SalespersonSelectionProperties on SalespersonSelection { key value header { __typename ...TextProperties } showAll { __typename ...ButtonProperties } salespeople { __typename ...SalespersonProperties } }  fragment SeparatorProperties on Separator { separatorVariant: variant }  fragment ServerInputProperties on ServerInput { key value }  fragment TextEntryProperties on TextEntry { __typename ...EntryCommonProperties textValue: value }  fragment ElementItemProperties on Element { __typename ... on Badge { __typename ...BadgeProperties } ... on Button { __typename ...ButtonProperties } ... on CoordinateElement { __typename ...CoordinateElementProperties } ... on DatumIcon { __typename ...DatumIconProperties } ... on DescriptionList { __typename ...DescriptionListProperties } ... on DeviceInsights { __typename ...DeviceInsightsProperties } ... on FormActionElement { __typename ...FormActionElementProperties } ... on GalleryElement { __typename ...GalleryElementProperties } ... on LayeredImage { __typename ...LayeredImageProperties } ... on MediaElement { __typename ...MediaElementProperties } ... on MonthlyPayment { __typename ...MonthlyPaymentProperties } ... on NumericEntry { __typename ...NumberEntryProperties } ... on Rating { __typename ...RatingProperties } ... on SalespersonSelection { __typename ...SalespersonSelectionProperties } ... on Separator { __typename ...SeparatorProperties } ... on ServerInput { __typename ...ServerInputProperties } ... on TextDisplay { __typename ...TextDisplayProperties } ... on TextEntry { __typename ...TextEntryProperties } ... on Text { __typename ...TextProperties } }  fragment Stack4 on Stack { __typename ...SharedStackProperties items { __typename ...ElementItemProperties } }  fragment Stack3 on Stack { __typename ...SharedStackProperties items { __typename ...ElementItemProperties ...Stack4 } }  fragment Stack2 on Stack { __typename ...SharedStackProperties items { __typename ...ElementItemProperties ...Stack3 } }  fragment Stack1 on Stack { __typename ...SharedStackProperties items { __typename ...ElementItemProperties ...Stack2 } }  fragment TruncatedGalleryProperties on TruncatedGallery { images { __typename ...MediaElementProperties } }  fragment HasViewInteractionProperties on HasViewInteractions { onViewInteractions { __typename ...InteractionProperties } }  fragment InfoPanelDisclaimer on InfoPanelDisclaimer { infoPanelDisclaimerBody: body { __typename ...TextProperties } trigger }  fragment SaveListingProperties on SaveListing { isSaved analyticsContext { __typename ...AnalyticsContextProperties } }  fragment ListingCardProperties on ListingCard { __typename accessory { __typename ...SaveListingProperties } analyticsContext { __typename ...AnalyticsContextProperties } body footer { __typename ...DatumDisplayProperties ...DatumIconProperties } header image { __typename ...MediaElementProperties } listingId ...HasClickInteractionProperties ...HasViewInteractionProperties }  fragment ListingsCarouselProperties on ListingsCarouselModule { __typename analyticsContext { __typename ...AnalyticsContextProperties } carouselDisclaimer: disclaimer { __typename ...InfoPanelDisclaimer } header listingCards { __typename ...ListingCardProperties } seeAll { __typename ...NavigateButtonProperties } ...HasViewInteractionProperties }  fragment AdModuleProperties on AdModule { adSizeLayout { adSizes { height width } fluid } adUnitPath fingerprint }  fragment AdUnitModuleProperties on AdUnitModule { __typename ...AdModuleProperties }  fragment InfoPanel on InfoPanel { title icon infoPanelBody: body { __typename ...TextProperties } disclaimer { __typename ...InfoPanelDisclaimer } }",
  extensions: {
    clientLibrary: {
      name: "apollo-kotlin",
      version: "4.3.3",
    },
  },
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchCarsData() {
  for (let page = START_PAGE; page <= END_PAGE; page++) {
    console.log(`Fetching page ${page}...`);

    payloadTemplate.variables.page = page;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(payloadTemplate),
      });

      if (!response.ok) {
        console.error(
          `❌ HTTP Error on page ${page}: ${response.status} ${response.statusText}`,
        );
        continue;
      }

      const data = await response.json();
      const filename = `page_${page}.json`;

      await fs.writeFile(filename, JSON.stringify(data, null, 2));
      console.log(`✅ Saved successfully: ${filename}`);

      // Optional: Check if we reached the last page to stop the loop early
      // const totalPages = data?.data?.srpSearch?.metadata?.totalPages;
      // if (totalPages && page >= totalPages) {
      //     console.log(`Reached total pages (${totalPages}). Stopping loop.`);
      //     break;
      // }

      if (page < END_PAGE) {
        await sleep(DELAY_BETWEEN_REQUESTS_MS);
      }
    } catch (error) {
      console.error(`❌ Request failed on page ${page}:`, error.message);
    }
  }

  console.log("Job finished.");
}

// Execute the script
fetchCarsData();
