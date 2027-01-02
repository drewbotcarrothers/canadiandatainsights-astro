import { compareBlogPosts } from './blog-compare-posts';
import { day7Posts } from './blog-day7-posts';

export interface ChartDataPoint {
 name: string;
 value: number;
 full?: number;
}

export interface BlogPost {
 title: string;
 slug: string;
 date: string;
 excerpt: string;
 content: string;
 category: string;
 readTime: string;
 heroImage: string;
 /** Visible byline. First name only. */
 author?: string;
 chartType?: 'bar' | 'area' | 'pie';
 chartData?: ChartDataPoint[];
 chartTitle?: string;
}

const existingBlogPosts: BlogPost[] = [
  {
    title: "Canada Middle East Travel Warnings: 96,980 Residents Were Born in the Five Affected Countries",
    slug: "canada-middle-east-travel-warnings-israel-uae-2027",
    date: "January 2, 2027",
    category: "News",
    readTime: "6 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2027-01-02.webp",
    chartType: 'bar',
    chartTitle: "People born in Israel, Jordan, Oman, Qatar or the UAE, by province, 2021 Census",
    chartData: [
      { name: "Ontario", value: 62095 },
      { name: "Quebec", value: 11365 },
      { name: "Alberta", value: 8665 },
      { name: "British Columbia", value: 8355 }
    ],
    excerpt: "Ottawa raised travel warnings for Israel, Jordan, Oman, Qatar and the UAE after renewed strikes on Iran. The 2021 Census counted 96,980 residents born in those five countries, 64.0% of them in Ontario.",
    content: `
<p><strong>TL;DR:</strong> Global Affairs Canada raised its travel risk levels on the evening of Jan. 1 after the United States and Israel renewed attacks on Iran and Tehran fired retaliatory strikes. Canadians should now avoid all travel to Israel and avoid non-essential travel to Jordan, Oman, Qatar and the United Arab Emirates. The 2021 Census counted <strong>96,980 people living in Canada who were born in those five countries</strong>, 64.0% of them in Ontario.</p>

<h2 id="canada-middle-east-travel-warnings-census-2027">Ottawa raises travel warnings for five Middle East countries</h2>
<p>The new warnings affect Canadians in the region, people with booked trips and families trying to reach relatives. Israel is at Canada's highest risk level. Ben Gurion International Airport is closed, and all flights to and from Israel are cancelled until further notice.</p>
<p>Canada told Canadians in Israel and Jerusalem to shelter in place. If they judge it safe, they should leave by the earliest available commercial option. The government says its ability to provide consular services during an active conflict is limited. It also told Canadians in Israel and Palestine to make contingency plans that do not rely on government evacuations or assisted departures (<a href="https://ca.finance.yahoo.com/news/canada-raises-travel-risk-levels-032447361.html" target="_blank" rel="noopener">The Canadian Press</a>).</p>
<p>The changes followed joint U.S. and Israeli strikes on Iran on Jan. 1, after a months-long lull, and retaliatory strikes by Tehran (<a href="https://www.cbc.ca/news/world/livestory/us-israel-strikes-iran-conflict-9.7479106" target="_blank" rel="noopener">CBC News</a>). The first of the five advisories, for Israel, was updated at 9:48 p.m. ET. The last, for the UAE, was updated at 10:59 p.m. ET. The government said all other travel risk levels remained unchanged.</p>

<table>
<thead><tr><th>Destination</th><th>Current advice from Global Affairs Canada</th></tr></thead>
<tbody>
<tr><td><a href="https://travel.gc.ca/destinations/israel" target="_blank" rel="noopener">Israel and Jerusalem</a></td><td>Avoid all travel. Shelter in place, or leave by the earliest available commercial option if it is safe.</td></tr>
<tr><td><a href="https://travel.gc.ca/destinations/jordan" target="_blank" rel="noopener">Jordan</a></td><td>Avoid non-essential travel. Avoid all travel near the borders with Iraq and Syria and in parts of the northeast.</td></tr>
<tr><td><a href="https://travel.gc.ca/destinations/oman" target="_blank" rel="noopener">Oman</a></td><td>Avoid non-essential travel. Avoid all travel within 10 km of the border with Yemen.</td></tr>
<tr><td><a href="https://travel.gc.ca/destinations/qatar" target="_blank" rel="noopener">Qatar</a></td><td>Avoid non-essential travel.</td></tr>
<tr><td><a href="https://travel.gc.ca/destinations/united-arab-emirates" target="_blank" rel="noopener">United Arab Emirates</a></td><td>Avoid non-essential travel.</td></tr>
<tr><td><a href="https://travel.gc.ca/destinations/iran" target="_blank" rel="noopener">Iran</a></td><td>Avoid all travel. Canadians in Iran should shelter in place.</td></tr>
</tbody>
</table>

<p>Canada also updated its existing advice for Iran at 2:52 a.m. ET on Jan. 2. It said drone and missile attacks had resumed and struck targets in Iran, including civilian infrastructure. Canada's consular services in Iran are extremely limited, and the government warned of connectivity problems there.</p>

<h2>What travellers should do now</h2>
<ul>
<li><strong>Travel insurance:</strong> The Government of Canada says many travel insurance policies will not cover people who travel to regions where it advises avoiding non-essential travel or all travel. Contact your insurer about your coverage, and your airline or booking provider about cancelling or changing a trip (<a href="https://travel.gc.ca/travelling/documents/travel-insurance" target="_blank" rel="noopener">Government of Canada travel insurance guidance</a>).</li>
<li><strong>Connecting flights:</strong> Check the advice for every destination and transit point before travelling. The government warns that border restrictions, flight cancellations and airspace closures can happen without warning.</li>
<li><strong>Registration:</strong> Sign up for <a href="https://travel.gc.ca/travelling/registration" target="_blank" rel="noopener">Registration of Canadians Abroad</a>. If a Canadian citizen or permanent resident in the Middle East cannot register, a loved one can register on their behalf.</li>
<li><strong>Emergency help:</strong> Global Affairs Canada's 24/7 Emergency Watch and Response Centre can be reached at +1-613-996-8885 or by email at SOS@international.gc.ca (<a href="https://www.international.gc.ca/world-monde/issues_development-enjeux_developpement/response_conflict-reponse_conflits/crisis-crises/middle-east-moyen-orient.aspx?lang=eng" target="_blank" rel="noopener">information for Canadians in the Middle East</a>).</li>
</ul>
<p>People in Israel are advised to locate nearby shelters and keep enough cash, medication, food, fuel and water in case they need to shelter in place. In the UAE, the government warns that missiles, drones and other projectiles could strike anywhere in the region.</p>
<p>The conflict could also affect households that are not travelling. CBC reported that traders added about 6% to oil futures on New Year's Eve in anticipation of renewed fighting. CBC put the Canadian average gas price at 137.5 cents a litre on Jan. 1.</p>

<h2>The data: people in Canada born in the affected countries</h2>
<p>The news reports reviewed for this article do not say how many Canadians are currently in the five countries. CDI combined country-of-birth figures from <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810030201" target="_blank" rel="noopener">Statistics Canada's 2021 Census table 98-10-0302-01</a> to show how many people living in Canada were born in those countries and where they lived.</p>
<p>The UAE and Israel accounted for most of the 96,980 residents born in the five countries. The census counted 35,180 people born in the UAE and 33,840 born in Israel. Another 213,160 residents were born in Iran, where Canada continues to advise against all travel. Together, the six countries account for <strong>310,140 residents</strong>.</p>

<table>
<thead><tr><th>Country of birth</th><th>People living in Canada, 2021 Census</th><th>Canadian citizens among them</th></tr></thead>
<tbody>
<tr><td>United Arab Emirates</td><td>35,180</td><td>21,820</td></tr>
<tr><td>Israel</td><td>33,840</td><td>25,175</td></tr>
<tr><td>Jordan</td><td>20,050</td><td>13,120</td></tr>
<tr><td>Qatar</td><td>4,955</td><td>2,990</td></tr>
<tr><td>Oman</td><td>2,955</td><td>1,695</td></tr>
<tr><td><strong>Five countries with raised risk levels</strong></td><td><strong>96,980</strong></td><td><strong>64,800</strong></td></tr>
<tr><td>Iran</td><td>213,160</td><td>146,735</td></tr>
<tr><td><strong>Total, six countries</strong></td><td><strong>310,140</strong></td><td><strong>211,535</strong></td></tr>
</tbody>
</table>

<p>These figures describe people living in Canada during the 2021 Census. They do not count people who are abroad now. They also exclude people born in Canada who have family or other ties to the region.</p>

<h2>Nearly two-thirds of those born in the five countries lived in Ontario</h2>
<table>
<thead><tr><th>Province</th><th>Born in the five countries</th><th>Share of Canada total</th><th>Born in Iran</th></tr></thead>
<tbody>
<tr><td>Ontario</td><td>62,095</td><td>64.0%</td><td>117,415</td></tr>
<tr><td>Quebec</td><td>11,365</td><td>11.7%</td><td>25,755</td></tr>
<tr><td>Alberta</td><td>8,665</td><td>8.9%</td><td>10,485</td></tr>
<tr><td>British Columbia</td><td>8,355</td><td>8.6%</td><td>54,015</td></tr>
<tr><td>Other provinces and territories (remainder)</td><td>6,500</td><td>6.7%</td><td>5,490</td></tr>
</tbody>
</table>
<p>Ontario had 62,095 residents born in the five countries, or 64.0% of the national total. The Toronto census metropolitan area alone had 42,625, or 44.0%. Montréal had 10,590 and Vancouver had 6,785.</p>
<p>Iran-born residents were also most numerous in Ontario (117,415). British Columbia was second, with 54,015, followed by Quebec with 25,755. Census counts are randomly rounded, so components may not add exactly to totals. See CDI's <a href="/data/migration/">migration data</a> and <a href="/data/population/">population data</a> for broader national trends.</p>

<h2>Travel and trade between Canada and the five countries</h2>
<p>Canada recorded 123,940 visitors from the five countries in 2025, up from 107,610 in 2024, according to <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2410005001" target="_blank" rel="noopener">Statistics Canada table 24-10-0050-01</a>. From January to October 2026, the count was 107,038, compared with 109,132 in the same months of 2025, a decline of 1.9%. Visitors from Israel fell 9.1%, from 52,612 to 47,840, while visitors from the UAE rose 5.6%.</p>
<p>In 2025, Canada exported $3.96 billion in goods to the five countries and imported $2.55 billion, for a total of <strong>$6.51 billion</strong> (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017101" target="_blank" rel="noopener">Statistics Canada table 12-10-0171-01</a>). The UAE received 71.8% of those exports.</p>

<table>
<thead><tr><th>Country</th><th>Canadian exports, 2025</th><th>Canadian imports, 2025</th><th>Visitors to Canada, 2025</th></tr></thead>
<tbody>
<tr><td>United Arab Emirates</td><td>$2.84 billion</td><td>$679 million</td><td>46,441</td></tr>
<tr><td>Israel</td><td>$751 million</td><td>$1.38 billion</td><td>58,617</td></tr>
<tr><td>Qatar</td><td>$142 million</td><td>$213 million</td><td>9,756</td></tr>
<tr><td>Jordan</td><td>$105 million</td><td>$169 million</td><td>7,050</td></tr>
<tr><td>Oman</td><td>$121 million</td><td>$101 million</td><td>2,076</td></tr>
<tr><td><strong>Five-country total</strong></td><td><strong>$3.96 billion</strong></td><td><strong>$2.55 billion</strong></td><td><strong>123,940</strong></td></tr>
</tbody>
</table>

<p>U.S. President Donald Trump was scheduled to hold a news conference at 9 a.m. ET on Saturday, Jan. 2, according to CBC. Canadians with travel plans should recheck Global Affairs Canada's advisories and their flight status before leaving.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://ca.finance.yahoo.com/news/canada-raises-travel-risk-levels-032447361.html" target="_blank" rel="noopener">The Canadian Press — Canada raises travel risk levels in Middle East amid military strikes</a></li>
<li><a href="https://www.cbc.ca/news/world/livestory/us-israel-strikes-iran-conflict-9.7479106" target="_blank" rel="noopener">CBC News — Tehran fires retaliatory strikes after U.S., Israel renew attacks against Iran</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-ottawa-raises-middle-east-travel-risk-levels-amid-renewed-military/" target="_blank" rel="noopener">The Globe and Mail — Ottawa raises Middle East travel risk levels amid renewed military strikes</a></li>
<li><a href="https://www.international.gc.ca/world-monde/issues_development-enjeux_developpement/response_conflict-reponse_conflits/crisis-crises/middle-east-moyen-orient.aspx?lang=eng" target="_blank" rel="noopener">Government of Canada — Situation in the Middle East: Information for Canadians in the region</a></li>
<li>Government of Canada travel advice — <a href="https://travel.gc.ca/destinations/israel" target="_blank" rel="noopener">Israel and Palestine</a>, <a href="https://travel.gc.ca/destinations/jordan" target="_blank" rel="noopener">Jordan</a>, <a href="https://travel.gc.ca/destinations/oman" target="_blank" rel="noopener">Oman</a>, <a href="https://travel.gc.ca/destinations/qatar" target="_blank" rel="noopener">Qatar</a>, <a href="https://travel.gc.ca/destinations/united-arab-emirates" target="_blank" rel="noopener">United Arab Emirates</a>, <a href="https://travel.gc.ca/destinations/iran" target="_blank" rel="noopener">Iran</a></li>
<li><a href="https://travel.gc.ca/travelling/documents/travel-insurance" target="_blank" rel="noopener">Government of Canada — Travel insurance</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810030201" target="_blank" rel="noopener">Statistics Canada — Table 98-10-0302-01: Immigrant status and period of immigration by place of birth and citizenship</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2410005001" target="_blank" rel="noopener">Statistics Canada — Table 24-10-0050-01: Non-resident visitors entering Canada, by country of residence</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017101" target="_blank" rel="noopener">Statistics Canada — Table 12-10-0171-01: Canadian international merchandise trade by country and by product section, annual</a></li>
<li><a href="/sources/">Canadian Data Insights — Sources</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Auto tariffs:</strong> Canada-U.S. Trade Minister Dominic LeBlanc said Canada would not accept a trade deal that is not in its long-term economic interest. Talks were expected to continue over the weekend (<a href="https://www.ctvnews.ca/world/trumps-tariffs/article/leblanc-says-canada-wont-accept-bad-trade-deal-despite-new-us-tariff-threat/" target="_blank" rel="noopener">CTV News</a>).</li>
<li><strong>Cabinet and furniture tariffs:</strong> Higher U.S. tariffs took effect Jan. 1: 50% on wooden kitchen cabinets, bathroom vanities and specified wooden components, and 30% on upholstered wood-frame seating. Both had been 25% (<a href="https://www.cbc.ca/news/canada/british-columbia/cabinets-vanities-upholstered-seating-tariffs-9.7479078" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Remote border crossings:</strong> Local leaders in Ontario are criticizing the federal decision, effective Dec. 1, to end a program that let pre-approved travellers use permits at remote border crossings (<a href="https://www.ctvnews.ca/canada/article/canada-shut-down-its-longtime-remote-border-crossing-program-some-local-leaders-dont-agree/" target="_blank" rel="noopener">CTV News</a>).</li>
<li><strong>Ontario battery rules:</strong> New Ontario fire-code rules on storing, charging and modifying lithium-ion batteries are now in effect (<a href="https://www.cbc.ca/news/canada/toronto/new-lithium-ion-battery-rules-9.7464316" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Housing:</strong> Canadian home sales and listings have slowed this winter, leaving many buyers and sellers waiting (<a href="https://globalnews.ca/news/12203326/canada-toronto-housing-real-estate-winter/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/canada-us-auto-parts-tariffs-35-percent-2027/">Canada Auto Tariffs: We Buy $1.41 in U.S. Auto Parts for Every $1 We Sell There</a>.</li>
</ul>
`
  },
  {
    title: "Canada Auto Tariffs: We Buy $1.41 in U.S. Auto Parts for Every $1 We Sell There",
    slug: "canada-us-auto-parts-tariffs-35-percent-2027",
    date: "January 1, 2027",
    category: "News",
    readTime: "7 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2027-01-01.webp",
    chartType: 'bar',
    chartTitle: "Canada's trade in motor vehicle engines and auto parts with the United States, 2025 ($ billions)",
    chartData: [
      { name: "Exports to U.S.", value: 22.08 },
      { name: "Imports from U.S.", value: 31.08 },
    ],
    excerpt: "Trump signed a proclamation to set 35% tariffs on Canadian passenger vehicles and core auto parts, but neither that rate nor the threatened 50% rate began on Jan. 1. In 2025, Canada imported $31.08 billion in engines and auto parts from the U.S. and exported $22.08 billion there.",
    content: `
<p><strong>TL;DR:</strong> U.S. President Donald Trump signed a proclamation on Dec. 31 to raise tariffs on Canadian passenger vehicles to 35% and tariff Canadian core automobile parts at 35%, including parts covered by the Canada-United States-Mexico Agreement (CUSMA). The threatened 50% rate did not begin on Jan. 1, and the 35% rate has no start date yet. Statistics Canada data show Canada imported <strong>$31.08 billion</strong> in engines and auto parts from the U.S. in 2025, compared with <strong>$22.08 billion</strong> exported there. That makes broader retaliation costly for Canadian factories and businesses too.</p>

<h2 id="trump-35-percent-auto-tariffs-parts-trade-2027">What happened to the Jan. 1 auto tariff deadline</h2>
<p>The 50% U.S. tariff that Trump had threatened for Jan. 1 did not take effect overnight. Instead, he signed a proclamation on New Year's Eve setting a lower, but still higher, rate: 35%. A major change concerns auto parts. Under the proclamation, Canadian core automobile parts will face the tariff even if they qualify under CUSMA.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/0EVRv1OpRbA" title="Can Canada Fight Back on Auto Tariffs?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<p>For Canadian parts plants, that puts their largest market at risk. For Canadian buyers and drivers, any Canadian counter-tariff could raise the cost of imported vehicles and parts. Ottawa said it was reviewing the U.S. decision and had not announced a new retaliatory measure.</p>
<ul>
<li><strong>Vehicles:</strong> The tariff on Canadian passenger vehicles rises from 25% to 35%. Vehicles that qualify under CUSMA continue to pay only on their non-U.S. content (<a href="https://www.whitehouse.gov/presidential-actions/2026/12/strengthening-actions-taken-to-adjust-imports-of-automobiles-and-their-parts-into-the-united-states/" target="_blank" rel="noopener">White House proclamation</a>).</li>
<li><strong>Parts:</strong> Core automobile parts from Canada will be tariffed at 35%. CUSMA-qualifying parts can deduct U.S. content, but importers must declare that content to U.S. Customs and Border Protection when the goods enter the country. <a href="https://nationalpost.com/news/trump-to-raise-tariffs-on-canadian-autos-parts/" target="_blank" rel="noopener">National Post</a> reported that extending the tariff to previously exempt parts could be a logistical headache.</li>
<li><strong>Not included:</strong> CBC News reported that the increase does not cover heavy-duty trucks.</li>
<li><strong>Timing:</strong> The new tariffs take effect within one week after the U.S. Commerce Department publishes a notice in the Federal Register. CBC reported that no such notice had been published. A senior Canadian government source told Radio-Canada the change was expected "likely in two weeks."</li>
<li><strong>Canada's response:</strong> Prime Minister Mark Carney called the move "entirely unjustified" and said Canada would take appropriate action if the tariffs are implemented.</li>
<li><strong>Ontario's call:</strong> Ontario Premier Doug Ford said Canada needs to fight back with a 35% tariff on U.S. vehicles (<a href="https://www.cbc.ca/news/world/white-house-plans-tariffs-hike-on-canadian-automobiles-parts-to-35-9.7478575" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Room for a deal:</strong> Trump said on Thursday that the U.S. would "probably" make a deal with Canada. The White House also asked Commerce Secretary Howard Lutnick to develop incentives for new or expanded U.S. auto plants.</li>
</ul>

<h2>What 35% means on a shipment</h2>
<p>The business importing the goods pays the tariff. It can absorb that cost, negotiate with suppliers or pass it on to customers.</p>
<p>Consider a hypothetical Canadian-made vehicle imported into the U.S. with a value of $40,000, of which $10,000 is U.S. content. If it qualifies under CUSMA, the tariff applies to the remaining $30,000. These figures are an illustration, not an average price.</p>
<table>
<thead><tr><th>Illustrative tariff on $30,000 of non-U.S. content</th><th>Duty paid by importer</th></tr></thead>
<tbody>
<tr><td>Current 25%</td><td>$7,500</td></tr>
<tr><td>Planned 35%</td><td>$10,500</td></tr>
<tr><td>Previously threatened 50%</td><td>$15,000</td></tr>
</tbody>
</table>

<p>The planned increase would add $3,000 in duty on that vehicle. A CUSMA-qualifying part that previously entered duty-free would see a larger jump. A hypothetical $1,000 of non-U.S. content would go from no auto tariff to $350.</p>

<h2>Canada depends on the U.S. to buy its auto parts</h2>
<p>Our <a href="/blog/canada-us-auto-tariffs-exports-by-province-2026/">Dec. 31 post</a> looked at overall auto exports by province. Today's analysis separates parts from finished vehicles and looks at trade in both directions.</p>
<p>Statistics Canada's <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017201" target="_blank" rel="noopener">annual trade table 12-10-0172-01</a>, released Nov. 4, 2026, provides a breakdown of auto trade by product and trading partner for 2025. That year, the United States received $22.08 billion of Canada's $24.44 billion in exports of motor vehicle engines and motor vehicle parts. That is <strong>90.3%</strong>, or about 9 in every 10 dollars.</p>
<p>Mexico was a distant second at $1.57 billion. Canada exported only $2.37 billion of these parts to all countries outside the U.S. combined. Replacing the U.S. market quickly would be difficult.</p>

<h2>Canada buys even more auto parts from the U.S.</h2>
<p>The same table shows more of this trade coming north. In 2025, Canada imported $31.08 billion in engines and auto parts from the U.S. That is $9.00 billion more than it exported to the U.S., or <strong>$1.41 imported for every $1 exported</strong>.</p>
<table>
<thead><tr><th>Canada-U.S. auto trade, 2025</th><th>Exports to U.S.</th><th>Imports from U.S.</th><th>Difference</th></tr></thead>
<tbody>
<tr><td>Motor vehicle engines and motor vehicle parts</td><td>$22.08 billion</td><td>$31.08 billion</td><td>Canada imported $9.00 billion more</td></tr>
<tr><td>Passenger cars and light trucks</td><td>$42.60 billion</td><td>$31.97 billion</td><td>Canada exported $10.62 billion more</td></tr>
<tr><td>Tires</td><td>$2.74 billion</td><td>$1.94 billion</td><td>Canada exported $0.81 billion more</td></tr>
<tr><td>Medium and heavy trucks, buses, and other motor vehicles</td><td>$6.07 billion</td><td>$12.53 billion</td><td>Canada imported $6.45 billion more</td></tr>
<tr><td>All motor vehicles and parts</td><td>$73.49 billion</td><td>$77.52 billion</td><td>Canada imported $4.03 billion more</td></tr>
</tbody>
</table>

<p>Canada exported more passenger cars and light trucks to the U.S. than it imported from there in 2025. For engines and parts, the balance runs the other way. Across all motor vehicles and parts, Canada imported more from the U.S. than it exported.</p>
<p>This complicates decisions about retaliation. Ontario's premier called for a 35% tariff on U.S. vehicles, not necessarily on all auto parts. If Canada also put counter-tariffs on engines and parts, those duties would apply to a larger flow of goods than the parts Canada sends south. The White House cited Canada's retaliatory tariffs on the American automotive industry as its reason for the new proclamation.</p>
<p>Canadian manufacturers use imported engines and components to assemble vehicles. Higher costs on those inputs can make Canadian-built vehicles more expensive, and drivers could pay more if replacement parts become costlier. How much reaches consumers would depend on which products Ottawa chooses and whether it grants exemptions.</p>
<table>
<thead><tr><th>Engines and auto parts, year</th><th>Exports to U.S.</th><th>Imports from U.S.</th><th>U.S. share of all Canadian exports</th></tr></thead>
<tbody>
<tr><td>2019</td><td>$18.42 billion</td><td>$29.43 billion</td><td>88.9%</td></tr>
<tr><td>2024</td><td>$22.00 billion</td><td>$30.52 billion</td><td>90.2%</td></tr>
<tr><td>2025</td><td>$22.08 billion</td><td>$31.08 billion</td><td>90.3%</td></tr>
</tbody>
</table>

<p>The imbalance is not new. Canada imported more engines and auto parts from the U.S. than it exported there in 2019, 2024 and 2025. Between 2024 and 2025, exports of these parts to the U.S. were nearly flat (+0.4%), while imports rose 1.8%.</p>

<h2>The latest data: parts trade grew in 2026</h2>
<p>The more recent monthly <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210016301" target="_blank" rel="noopener">Statistics Canada table 12-10-0163-01</a> tracks engines and auto parts for all countries combined. From January to October 2026, Canada exported $21.96 billion of these goods and imported $40.89 billion. In the same months of 2024, exports were $20.79 billion and imports were $38.68 billion.</p>
<p>Parts makers entered the new year with growing export values, unlike the makers of finished passenger cars and light trucks, whose exports fell. The new U.S. plan puts this relatively resilient part of the industry under pressure.</p>

<h2>Canada's auto imports are shifting away from the U.S.</h2>
<p>For all motor vehicles and parts, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017501" target="_blank" rel="noopener">Statistics Canada table 12-10-0175-01</a> provides 2026 data by country. Canada's imports from the U.S. fell between January to October 2024 and the same period of 2026, while imports from other countries rose.</p>
<table>
<thead><tr><th>Canadian imports of motor vehicles and parts, January to October</th><th>2024</th><th>2025</th><th>2026</th><th>Change, 2024 to 2026</th></tr></thead>
<tbody>
<tr><td>United States</td><td>$70.30 billion</td><td>$67.54 billion</td><td>$63.39 billion</td><td>−9.8%</td></tr>
<tr><td>Mexico</td><td>$17.80 billion</td><td>$19.92 billion</td><td>$21.89 billion</td><td>+23.0%</td></tr>
<tr><td>Japan</td><td>$8.79 billion</td><td>$8.80 billion</td><td>$11.54 billion</td><td>+31.2%</td></tr>
<tr><td>South Korea</td><td>$6.98 billion</td><td>$7.68 billion</td><td>$8.90 billion</td><td>+27.5%</td></tr>
<tr><td>All countries except U.S.</td><td>$50.94 billion</td><td>$52.91 billion</td><td>$61.20 billion</td><td>+20.2%</td></tr>
<tr><td>All countries</td><td>$121.24 billion</td><td>$120.45 billion</td><td>$124.59 billion</td><td>+2.8%</td></tr>
</tbody>
</table>

<p>The U.S. share of Canada's motor vehicle and parts imports dropped from <strong>58.0%</strong> in January to October 2024 to <strong>50.9%</strong> in the same months of 2026. Imports from Mexico, Japan and South Korea all increased.</p>
<p>Canada therefore has a more varied set of alternative suppliers than it has alternative customers for its own auto parts. Still, the U.S. remained the largest single source.</p>

<h2>What to watch next</h2>
<p>The first signal will be a Federal Register notice from the Commerce Department, which would start the one-week countdown. Other developments to watch are a trade deal that delays or cancels the increase and Ottawa's response. The details of any Canadian counter-tariffs will determine whether the cost lands mainly on imported U.S. vehicles or also on the parts Canadian factories and repair shops use.</p>
<p>All trade values are in Canadian dollars and are not adjusted for inflation. The Statistics Canada categories do not exactly match the list of goods in the U.S. proclamation and do not separate U.S. content from other content, so they cannot be used to calculate the actual tariff bill. Changes in trade may also reflect demand, production shifts and currency movements.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.whitehouse.gov/presidential-actions/2026/12/strengthening-actions-taken-to-adjust-imports-of-automobiles-and-their-parts-into-the-united-states/" target="_blank" rel="noopener">White House — Strengthening Actions Taken to Adjust Imports of Automobiles and Their Parts into the United States (Dec. 31, 2026)</a></li>
<li><a href="https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-takes-action-to-bolster-the-american-automobile-sector-by-increasing-tariffs-on-canadian-passenger-vehicles-and-core-automobile-parts/" target="_blank" rel="noopener">White House fact sheet — Tariffs on Canadian passenger vehicles and core automobile parts (Dec. 31, 2026)</a></li>
<li><a href="https://www.cbc.ca/news/world/white-house-plans-tariffs-hike-on-canadian-automobiles-parts-to-35-9.7478575" target="_blank" rel="noopener">CBC News — White House plans tariffs hike on Canadian automobiles, parts to 35% (Dec. 31, 2026)</a></li>
<li><a href="https://nationalpost.com/news/trump-to-raise-tariffs-on-canadian-autos-parts/" target="_blank" rel="noopener">National Post — Trump to raise tariffs on Canadian autos, parts to 35% (Dec. 31, 2026)</a></li>
<li><a href="https://www.ctvnews.ca/world/trumps-tariffs/article/trump-to-hit-canada-with-35-per-cent-tariff-on-vehicles-auto-parts/" target="_blank" rel="noopener">CTV News — Trump to hit Canada with 35 per cent tariff on vehicles, auto parts (Dec. 31, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017201" target="_blank" rel="noopener">Statistics Canada — Table 12-10-0172-01: Canadian international merchandise trade by principal trading partner, and by product section and group, customs-based, annual</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210016301" target="_blank" rel="noopener">Statistics Canada — Table 12-10-0163-01: International merchandise trade by commodity, monthly</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017501" target="_blank" rel="noopener">Statistics Canada — Table 12-10-0175-01: International merchandise trade by province, commodity, and Principal Trading Partners</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Copper tariff starts today:</strong> A 15% U.S. tariff on refined copper imports takes effect Jan. 1 and is set to rise to 30% on Jan. 1, 2028. Canada is one of the largest suppliers of refined copper to the U.S. (<a href="https://www.cbc.ca/news/business/trump-us-copper-tariff-9.7477981" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Tax changes in 2027:</strong> The personal income tax filing and payment deadline is set to become May 15 for everyone starting with the 2027 tax year, meaning the change first applies in 2028. This coming tax season keeps the existing deadlines (<a href="https://www.cbc.ca/news/politics/tax-changes-new-2027-9.7467125" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Alberta cyberattack:</strong> Alberta's technology minister said attackers used the province's wildfire system to breach personal data (<a href="https://www.theglobeandmail.com/canada/alberta/article-alberta-wildfire-cyberattack-data-breach-nate-glubish/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/canada-us-auto-tariffs-exports-by-province-2026/">Canada Auto Tariffs: U.S.-Bound Auto Exports Already Down 12.3% Ahead of Jan. 1 Deadline</a>.</li>
</ul>
`
  },
  {
    title: "Canada Auto Tariffs: U.S.-Bound Auto Exports Already Down 12.3% Ahead of Jan. 1 Deadline",
    slug: "canada-us-auto-tariffs-exports-by-province-2026",
    date: "December 31, 2026",
    category: "News",
    readTime: "7 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-31.webp",
    chartType: 'bar',
    chartTitle: "Domestic exports of motor vehicles and parts to the United States, January to October ($ billions)",
    chartData: [
      { name: "2024", value: 63.13 },
      { name: "2025", value: 60.93 },
      { name: "2026", value: 55.36 },
    ],
    excerpt: "Today is the last day before U.S. President Donald Trump's threatened Jan. 1 increase in tariffs on Canadian vehicles and auto parts to 50%. Statistics Canada data show domestic auto exports to the U.S. were already down 12.3% in January to October 2026 compared with the same months of 2024.",
    content: `
<p><strong>TL;DR:</strong> Today is the last day before U.S. President Donald Trump's threatened increase in tariffs on Canadian vehicles and auto parts, from 25% to 50%, which he said would take effect Jan. 1 if no trade deal is reached. As of Thursday morning, Canadian outlets reported that no formal order imposing the increase had been signed. The auto sector is already shipping less south: Statistics Canada data show domestic exports of motor vehicles and parts to the U.S. were <strong>$55.36 billion</strong> from January to October 2026, down <strong>12.3%</strong> from the same months of 2024, before the current trade war.</p>

<h2 id="trump-auto-tariff-deadline-statcan-exports-2026">What is happening with the Jan. 1 tariff deadline</h2>
<p>Tomorrow, the United States could double its tariff on Canadian-made vehicles and auto parts. That puts factory jobs, especially in Ontario, and the businesses that supply those plants at risk. The production chain also runs in both directions: parts can cross the border up to eight times before they end up in a finished vehicle, Flavio Volpe of the Automotive Parts Manufacturers' Association told <a href="https://www.ctvnews.ca/world/trumps-tariffs/article/canadas-auto-industry-cautiously-optimistic-as-trumps-tariff-increase-looms/" target="_blank" rel="noopener">CTV News</a>.</p>
<ul>
<li><strong>The threat:</strong> Trump announced in late August, after talks on an interim trade agreement collapsed, that tariffs on Canadian vehicles and auto parts would rise from 25% to 50% effective Jan. 1, <a href="https://nationalpost.com/news/canada/canadian-auto-sector-hopes-for-off-ramp-from-trumps-50-tariff/" target="_blank" rel="noopener">National Post reported</a>.</li>
<li><strong>Not yet enacted:</strong> As of this morning's reports, Trump had not signed an executive order or proclamation implementing the increase, and the White House did not respond to CTV News' request for comment.</li>
<li><strong>Talks continue:</strong> A spokesperson for Canada-U.S. Trade Minister Dominic LeBlanc said Wednesday that Canada is working to secure the best outcome for workers and businesses. Any arrangement, the spokesperson said, must lower tariffs, support Canadian workers and protect Canada's sovereignty.</li>
<li><strong>What Canada wants:</strong> Canada is seeking relief from U.S. Section 232 tariffs on steel, aluminum and autos. Prime Minister Mark Carney has also said he will not accept an agreement without the removal of Section 338 tariffs on more than $27 billion worth of Canadian goods.</li>
<li><strong>The stakes for factories:</strong> Volpe said a 50% tariff on auto parts would shut the industry down on both sides of the border within a week. He estimated that about $100 million worth of auto parts cross the border in either direction each day.</li>
<li><strong>Industry hopes to avoid the increase:</strong> Brian Kingston, president of the Canadian Vehicle Manufacturers' Association, said he is confident a mutually beneficial deal can be reached. Ontario Premier Doug Ford said Wednesday he had not heard any update.</li>
<li><strong>Not every vehicle pays the full headline rate:</strong> National Post reported that exemptions for U.S. content under CUSMA bring the current effective tariff on most Canadian auto products to around 12.5%.</li>
</ul>

<h2>The data: auto exports are already falling</h2>
<p>Statistics Canada's <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017501" target="_blank" rel="noopener">international merchandise trade by province and commodity (table 12-10-0175-01)</a>, released Dec. 8, 2026, shows domestic exports of motor vehicles and parts. Domestic exports are goods made in Canada, so they leave out imported goods that Canada re-exports.</p>
<p>The latest data run through October 2026. To compare like with like, the figures below cover January to October of each year. Values are in Canadian dollars, not adjusted for inflation.</p>

<table>
<thead><tr><th>January to October</th><th>Auto exports to U.S.</th><th>Auto exports to all countries</th><th>U.S. share</th></tr></thead>
<tbody>
<tr><td>2024</td><td>$63.13B</td><td>$67.13B</td><td>94.0%</td></tr>
<tr><td>2025</td><td>$60.93B</td><td>$65.16B</td><td>93.5%</td></tr>
<tr><td><strong>2026</strong></td><td>$55.36B</td><td>$60.35B</td><td>91.7%</td></tr>
</tbody>
</table>

<ul>
<li><strong>Two consecutive declines:</strong> Domestic auto exports to the U.S. fell from $63.13 billion in January to October 2024 to $60.93 billion in 2025 and $55.36 billion in 2026. That is $7.76 billion less than in 2024, and a drop of 9.1% from last year alone.</li>
<li><strong>Autos diverged from other exports:</strong> Canada's total domestic goods exports to the U.S. were $453.77 billion in January to October 2026, almost the same as $453.98 billion in 2024. Motor vehicles and parts went from 13.9% to 12.2% of those exports.</li>
<li><strong>Other markets are still small:</strong> Domestic auto exports to countries other than the U.S. rose 24.4%, from $4.01 billion to $4.98 billion, between January to October 2024 and the same period in 2026. That gain of $0.98 billion replaced only a fraction of the $7.76 billion decline in exports to the U.S.</li>
<li><strong>Imports from the U.S. fell too:</strong> Canada imported $63.39 billion in motor vehicles and parts from the U.S. in January to October 2026, down 9.8% from $70.30 billion in 2024.</li>
</ul>

<h3>Where the exports come from</h3>
<p>Domestic exports of motor vehicles and parts to the United States, January to October:</p>
<table>
<thead><tr><th>Province</th><th>2024</th><th>2025</th><th>2026</th><th>Change, 2024 to 2026</th></tr></thead>
<tbody>
<tr><td><a href="/location/ontario/">Ontario</a></td><td>$54.33B</td><td>$52.67B</td><td>$49.24B</td><td>-9.4%</td></tr>
<tr><td><a href="/location/quebec/">Quebec</a></td><td>$5.31B</td><td>$4.36B</td><td>$2.75B</td><td>-48.2%</td></tr>
<tr><td><a href="/location/nova-scotia/">Nova Scotia</a></td><td>$1.26B</td><td>$1.30B</td><td>$1.32B</td><td>+4.6%</td></tr>
<tr><td><a href="/location/manitoba/">Manitoba</a></td><td>$1.04B</td><td>$1.27B</td><td>$917M</td><td>-11.6%</td></tr>
<tr><td>Alberta</td><td>$464M</td><td>$569M</td><td>$626M</td><td>+34.7%</td></tr>
<tr><td>British Columbia</td><td>$477M</td><td>$563M</td><td>$350M</td><td>-26.7%</td></tr>
<tr><td>Saskatchewan</td><td>$172M</td><td>$163M</td><td>$127M</td><td>-26.3%</td></tr>
<tr><td>Prince Edward Island</td><td>$13M</td><td>$9.7M</td><td>$15M</td><td>+10.1%</td></tr>
<tr><td>New Brunswick</td><td>$49M</td><td>$27M</td><td>$14M</td><td>-70.6%</td></tr>
<tr><td>Newfoundland and Labrador</td><td>$0.4M</td><td>$0.3M</td><td>$0.7M</td><td>n/a</td></tr>
</tbody>
</table>
<p>The percentage change for Newfoundland and Labrador is omitted because its exports were under $10 million.</p>

<ul>
<li><strong>Ontario carries almost all of it:</strong> Ontario accounted for $49.24 billion, or 88.9%, of domestic auto exports to the U.S. in January to October 2026. Its exports fell $5.09 billion, or 9.4%, from 2024, the largest dollar decline of any province.</li>
<li><strong>Quebec has the steepest drop among larger exporters:</strong> Quebec's auto exports to the U.S. fell 48.2%, from $5.31 billion to $2.75 billion. Quebec alone accounts for 33% of the national dollar decline.</li>
<li><strong>Manitoba is down too:</strong> Manitoba fell from $1.04 billion to $917 million, or 11.6%.</li>
<li><strong>A few provinces grew:</strong> Alberta, Nova Scotia and Prince Edward Island exported more than in 2024, all from much smaller starting points.</li>
</ul>

<h3>Finished vehicles fell, while parts held up</h3>
<p>A separate Statistics Canada table, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210016301" target="_blank" rel="noopener">12-10-0163-01</a>, breaks exports to all countries into more detail. It includes re-exports, so its totals differ from the domestic export figures above.</p>
<table>
<thead><tr><th>Exports to all countries, January to October</th><th>2024</th><th>2025</th><th>2026</th><th>Change, 2024 to 2026</th></tr></thead>
<tbody>
<tr><td>Passenger cars and light trucks</td><td>$42.97B</td><td>$39.82B</td><td>$35.59B</td><td>-17.2%</td></tr>
<tr><td>Medium and heavy trucks, buses, and other motor vehicles</td><td>$4.68B</td><td>$5.56B</td><td>$3.52B</td><td>-24.9%</td></tr>
<tr><td>Tires; motor vehicle engines and motor vehicle parts</td><td>$23.08B</td><td>$23.24B</td><td>$24.42B</td><td>+5.8%</td></tr>
</tbody>
</table>

<h3>Parts makers have fewer workers than in 2024</h3>
<p><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410020101" target="_blank" rel="noopener">Payroll employment data from Statistics Canada (table 14-10-0201-01)</a>, released Dec. 23, 2026, show 101,000 people working in motor vehicle manufacturing and motor vehicle parts manufacturing in October 2026. That is 4,220 fewer than in October 2024 (-4.0%). These are unadjusted payroll counts, so the comparison uses the same month of each year. The latest figures may be revised.</p>
<table>
<thead><tr><th>Region</th><th>Industry</th><th>Oct. 2024</th><th>Oct. 2025</th><th>Oct. 2026</th><th>Change, 2024 to 2026</th></tr></thead>
<tbody>
<tr><td>Canada</td><td>Motor vehicle manufacturing</td><td>35,941</td><td>36,035</td><td>36,005</td><td>+64</td></tr>
<tr><td>Canada</td><td>Motor vehicle parts manufacturing</td><td>69,279</td><td>65,550</td><td>64,995</td><td>-4,284</td></tr>
<tr><td>Ontario</td><td>Motor vehicle manufacturing</td><td>28,810</td><td>29,522</td><td>29,521</td><td>+711</td></tr>
<tr><td>Ontario</td><td>Motor vehicle parts manufacturing</td><td>62,241</td><td>58,776</td><td>58,730</td><td>-3,511</td></tr>
<tr><td>Quebec</td><td>Motor vehicle manufacturing</td><td>5,053</td><td>4,304</td><td>4,460</td><td>-593</td></tr>
<tr><td>Quebec</td><td>Motor vehicle parts manufacturing</td><td>4,623</td><td>4,515</td><td>4,121</td><td>-502</td></tr>
</tbody>
</table>
<p>Nationally, the decline is concentrated in parts manufacturing, which had 4,284 fewer employees in October 2026 than in October 2024. Motor vehicle manufacturing employment was 36,005, compared with 35,941. In Ontario, vehicle manufacturing and parts manufacturing together employed 88,251 people in October 2026, or 87.4% of the national total for those two industries.</p>

<h2>Why it matters</h2>
<p>Canada enters the deadline with its auto exports still heavily dependent on one buyer. Even after two years of decline, 91.7% of domestic exports of motor vehicles and parts went to the United States in the first ten months of 2026. By comparison, 67.9% of all Canadian domestic goods exports went to the U.S.</p>
<p>For workers, the main risk is lost shifts or plant shutdowns if the higher tariff takes effect. Volpe warned that Canada would likely retaliate, which would raise costs on trade in both directions. For households, higher trade costs can feed into the price of vehicles and repairs, although the size of any increase would depend on which goods are ultimately covered.</p>
<p>The trade and employment data alone do not show how much of the change was caused by tariffs; demand, model changes and currency movements can also affect these figures. What to watch next is whether Washington publishes a formal order, announces a delay or reaches a deal with Canada. That will determine whether the Jan. 1 deadline changes anything for Canadian plants.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://nationalpost.com/news/canada/canadian-auto-sector-hopes-for-off-ramp-from-trumps-50-tariff/" target="_blank" rel="noopener">National Post — Canadian auto sector hopes for off-ramp from Trump's 50% tariff (Dec. 31, 2026)</a></li>
<li><a href="https://www.ctvnews.ca/world/trumps-tariffs/article/canadas-auto-industry-cautiously-optimistic-as-trumps-tariff-increase-looms/" target="_blank" rel="noopener">CTV News — Canada's auto industry cautiously optimistic as Trump's tariff increase looms (Dec. 31, 2026)</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-morning-update-the-state-of-trade/" target="_blank" rel="noopener">The Globe and Mail — Morning Update: The state of trade (Dec. 31, 2026)</a></li>
<li><a href="https://toronto.citynews.ca/2026/12/31/from-trade-tensions-to-trade-war-how-the-canada-u-s-relationship-blew-up-in-2026/" target="_blank" rel="noopener">The Canadian Press via CityNews — From trade tensions to trade war: How the Canada-U.S. relationship blew up in 2026 (Dec. 31, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210017501" target="_blank" rel="noopener">Statistics Canada — Table 12-10-0175-01: International merchandise trade by province, commodity, and Principal Trading Partners</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210016301" target="_blank" rel="noopener">Statistics Canada — Table 12-10-0163-01: International merchandise trade by commodity, monthly</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410020101" target="_blank" rel="noopener">Statistics Canada — Table 14-10-0201-01: Employment by industry, monthly, unadjusted for seasonality</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Tax changes coming in 2027:</strong> Federal income tax brackets are increasing by 2.6% for 2027, and Finance Canada is taking public feedback until Jan. 29 on proposed tax measures in Budget 2026 (<a href="https://globalnews.ca/news/12210044/tax-changes-2027-canada/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>The weaker loonie changes stock market returns:</strong> As of Dec. 30, the S&amp;P/TSX composite was up about 11.6% this year, ahead of the S&amp;P 500's 7.2%. In Canadian dollars, however, the S&amp;P 500 returned approximately 12.6% (<a href="https://www.cbc.ca/news/business/2027-tsx-versus-us-stocks-9.7477454" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Canadians name U.S. tensions the top story of 2026:</strong> In a new Ipsos poll, 37% chose the collapse of Canada-U.S. trade talks and military relations as the year's top news story in Canada (<a href="https://globalnews.ca/news/12201176/top-news-stories-canada-ipsos-poll/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>Canada again declines to back U.S. strikes on Cuba:</strong> Foreign Affairs Minister Anita Anand told U.S. Secretary of State Marco Rubio that Canada wants Cuba to become a more open, pluralistic and democratic society (<a href="https://www.theglobeandmail.com/canada/article-morning-update-the-state-of-trade/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
<li><strong>Unsafe ice warnings in northern Ontario:</strong> Fire officials and police are warning people to stay off lakes, ponds and waterways after warmer weather (<a href="https://www.cbc.ca/news/canada/sudbury/ice-conditions-northern-ontario-9.7477516" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Cybersecurity incident at Quebec's cannabis retailer:</strong> The SQDC suspended its website and online ordering after a cybersecurity incident at an outside technology provider (<a href="https://www.cbc.ca/news/canada/montreal/cannabis-sqdc-website-9.7477520" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/canada-life-satisfaction-nova-scotia-ranks-last-2026/">Canada Life Satisfaction: Nova Scotia Ranks Last, but Young Adults Took the Biggest Hit Since 2015</a>.</li>
</ul>
`
  },
  {
    title: "Canada Life Satisfaction: Nova Scotia Ranks Last, but Young Adults Took the Biggest Hit Since 2015",
    slug: "canada-life-satisfaction-nova-scotia-ranks-last-2026",
    date: "December 30, 2026",
    category: "News",
    readTime: "5 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-30.webp",
    chartType: 'bar',
    chartTitle: "Adults satisfied or very satisfied with life, Canada (%)",
    chartData: [
      { name: "2015", value: 92.8 },
      { name: "2019", value: 93.0 },
      { name: "2021", value: 92.0 },
      { name: "2022", value: 86.9 },
      { name: "2023", value: 85.0 },
      { name: "2024", value: 83.6 },
      { name: "2025", value: 83.7 },
    ],
    excerpt: "Nova Scotia now reports the lowest life satisfaction of any province, CBC News reported Wednesday. Statistics Canada data show the decline is national: 83.7% of Canadian adults said they were satisfied or very satisfied with life in 2025, down from 92.8% in 2015, and adults aged 18 to 34 fell the furthest.",
    content: `
<p><strong>TL;DR:</strong> Nova Scotians are less likely than residents of any other province to say they are satisfied with their lives, <a href="https://www.cbc.ca/news/canada/nova-scotia/nova-scotians-report-the-lowest-life-satisfaction-among-all-provinces-why-9.7475633" target="_blank" rel="noopener">CBC News</a> reported Wednesday, citing the 2025 Canadian Community Health Survey. Only <strong>80.7%</strong> of Nova Scotia adults said they were satisfied or very satisfied, compared with <strong>83.7%</strong> nationally. But Statistics Canada's data show this is not just a Nova Scotia story: the national rate has dropped about <strong>9 points since 2015</strong>, every province is lower, and adults aged 18 to 34 went from the most satisfied age group to among the least.</p>

<h2 id="canada-life-satisfaction-nova-scotia-lowest-statcan-2025">What the new report says</h2>
<ul>
<li><strong>Nova Scotia ranks last:</strong> In the 2025 survey, 80.7% of Nova Scotians aged 18 and older said they were satisfied or very satisfied with their lives, below the national average of 83.7% and below every other province, according to CBC News.</li>
<li><strong>A steep drop:</strong> The Nova Scotia rate was 91.8% in 2015, and the national rate was 92.8%.</li>
<li><strong>Stress is high too:</strong> 23% of Nova Scotians said most days were "quite a bit or extremely stressful," second only to Alberta at 25.5%. Nova Scotians also reported the lowest perceived physical and mental health in the country, CBC reported.</li>
<li><strong>No single cause:</strong> Taylor Hill, director of the Socio-Ecological Well-Being Research Lab at the University of Dundee and an adjunct professor at Dalhousie University, told CBC her earlier research in Nova Scotia found mental health, neighbourhood environment, having enough time, sense of community, physical health and financial security were most linked to well-being. Worries about affording groceries or heating bills can spill into mental health, she said.</li>
<li><strong>Young people are the alarm:</strong> Danny Graham of Engage Nova Scotia called falling life satisfaction among young people a "five-bell alarm." His organization ran a 300-question quality of life survey in 2026, with results expected early in 2027.</li>
</ul>

<h2>The data: the decline is national</h2>
<p>Statistics Canada's <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310090501" target="_blank" rel="noopener">health indicator statistics (table 13-10-0905-01)</a>, released Oct. 20, 2026, track the share of adults who say they are satisfied or very satisfied with life. The rate held between 92% and 93% from 2015 to 2021, then fell 5.1 points in a single year and has not recovered.</p>

<table>
<thead><tr><th>Year</th><th>Canada</th><th>Nova Scotia</th></tr></thead>
<tbody>
<tr><td>2015</td><td>92.8%</td><td>91.8%</td></tr>
<tr><td>2019</td><td>93.0%</td><td>91.7%</td></tr>
<tr><td>2021</td><td>92.0%</td><td>92.0%</td></tr>
<tr><td>2022</td><td>86.9%</td><td>85.1%</td></tr>
<tr><td>2023</td><td>85.0%</td><td>80.8%</td></tr>
<tr><td>2024</td><td>83.6%</td><td>82.3%</td></tr>
<tr><td><strong>2025</strong></td><td><strong>83.7%</strong></td><td><strong>80.7%</strong></td></tr>
</tbody>
</table>

<h3>Every province, 2025</h3>
<table>
<thead><tr><th>Province</th><th>2025</th><th>2015</th><th>Change (points)</th></tr></thead>
<tbody>
<tr><td><a href="/location/quebec/">Quebec</a></td><td>88.5%</td><td>93.3%</td><td>-4.8</td></tr>
<tr><td>Newfoundland and Labrador</td><td>86.1%</td><td>90.1%</td><td>-4.0</td></tr>
<tr><td>New Brunswick</td><td>85.9%</td><td>89.5%</td><td>-3.6</td></tr>
<tr><td>Prince Edward Island</td><td>85.0%</td><td>93.8%</td><td>-8.8</td></tr>
<tr><td>Manitoba</td><td>84.8%</td><td>92.0%</td><td>-7.2</td></tr>
<tr><td>Saskatchewan</td><td>84.0%</td><td>92.0%</td><td>-8.0</td></tr>
<tr><td>British Columbia</td><td>83.2%</td><td>92.6%</td><td>-9.4</td></tr>
<tr><td>Alberta</td><td>82.5%</td><td>93.4%</td><td>-10.9</td></tr>
<tr><td><a href="/location/ontario/">Ontario</a></td><td>81.5%</td><td>93.0%</td><td>-11.5</td></tr>
<tr><td>Nova Scotia</td><td>80.7%</td><td>91.8%</td><td>-11.1</td></tr>
</tbody>
</table>

<ul>
<li><strong>Ontario is close behind:</strong> At 81.5%, Ontario is second-lowest and has the largest drop of any province since 2015, 11.5 points. Alberta fell 10.9 points.</li>
<li><strong>Quebec holds up best:</strong> Quebec is the highest province at 88.5%, the only one above 87%.</li>
<li><strong>The generation flip:</strong> In 2015, adults aged 18 to 34 were the most satisfied age group nationally, at 95.9%. By 2025 they were at 82.0%, down <strong>13.9 points</strong>. Adults 35 to 49 fell 10.4 points, to 83.0%, and those 50 to 64 fell 8.9 points, to 82.2%. Seniors 65 and older barely moved, from 89.7% to 88.2%, and are now the most satisfied group.</li>
<li><strong>Men and women:</strong> 84.3% of men and 83.2% of women said they were satisfied in 2025, down from 93.0% and 92.6% in 2015.</li>
<li><strong>In people, not percentages:</strong> Statistics Canada estimates 27.5 million adults were satisfied or very satisfied in 2025. Working back from the rates, that leaves roughly <strong>5.4 million adults</strong> who did not say so, compared with roughly 2 million in 2015. These are CDI calculations from the published rate and count, so treat them as approximate.</li>
<li><strong>Stress did not rise as much:</strong> Nationally, 22.5% of adults said most days were quite a bit or extremely stressful in 2025, almost the same as 22.2% in 2015. Nova Scotia's rate rose from 18.3% to 23.0% and Alberta's from 20.7% to 25.5% over the same period.</li>
<li><strong>Read with care:</strong> These are survey estimates with confidence intervals, so differences of a point or so between provinces may not be statistically meaningful. "Not satisfied or very satisfied" also does not mean "dissatisfied"; it includes people who answered neutrally.</li>
</ul>

<h2>Why it matters</h2>
<p>Life satisfaction is one of the few measures that tries to capture how people feel about their lives overall, not just their income or health. The national drop since 2021 lines up with the period of high inflation, rising interest rates and housing costs, though the survey itself does not say why people answered as they did, and the experts CBC spoke with said the causes are hard to untangle. The fact that young adults fell the furthest while seniors held steady points to pressures that hit people early in their working and renting lives harder. For Nova Scotia, the numbers are a warning, but they are also part of a national pattern rather than an outlier.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/canada/nova-scotia/nova-scotians-report-the-lowest-life-satisfaction-among-all-provinces-why-9.7475633" target="_blank" rel="noopener">CBC News — Nova Scotians report the lowest life satisfaction among all provinces. Why? (Dec. 30, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310090501" target="_blank" rel="noopener">Statistics Canada — Table 13-10-0905-01: Health indicator statistics, annual estimates</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Ottawa urges Canadians in Cuba to leave if they can:</strong> Global Affairs Canada says about 1,632 Canadians are registered in Cuba and its ability to provide consular help is extremely limited after this week's U.S. air strikes (<a href="https://www.theglobeandmail.com/canada/article-canadians-in-cuba-united-states-strikes/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
<li><strong>Public service office attendance:</strong> Starting in January, deputy ministers must report on and personally attest to their departments' compliance with the four-day in-office rule (<a href="https://nationalpost.com/news/canadian-politics/federal-public-servants-office-attendance/" target="_blank" rel="noopener">National Post</a>).</li>
<li><strong>Alberta's regulated online gambling:</strong> Private online casinos and sportsbooks have reported $318 million in revenue since the market launched in July, with about 592,000 registered accounts (<a href="https://ca.news.yahoo.com/news-today-ai-stock-caution-092320246.html" target="_blank" rel="noopener">The Canadian Press</a>).</li>
<li><strong>Quebec storm outages persist:</strong> Power outages continued Wednesday morning in parts of Quebec after the season's first major snowstorm (<a href="https://www.theglobeandmail.com/canada/article-quebec-weather-snowstorm-power-outages/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
<li><strong>Nurse killed at Ottawa mental health centre:</strong> A woman died after a stabbing at the Royal Ottawa, police said (<a href="https://www.cbc.ca/news/canada/ottawa/nurse-hospital-police-9.7476586" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/canada-permanent-residents-662000-planned-2027-2026/">Canada Permanent Residents: 662,000 Planned for 2027 — Far Above Any Year Since 1946, but Some Applicants Still Wait</a>.</li>
</ul>
`
  },
  {
    title: "Canada Permanent Residents: 662,000 Planned for 2027 — Far Above Any Year Since 1946, but Some Applicants Still Wait",
    slug: "canada-permanent-residents-662000-planned-2027-2026",
    date: "December 29, 2026",
    category: "News",
    readTime: "5 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-29.webp",
    chartType: 'bar',
    chartTitle: "Immigrants to Canada by year, and planned 2027 admissions",
    chartData: [
      { name: "2022", value: 437612 },
      { name: "2023", value: 471817 },
      { name: "2024", value: 483654 },
      { name: "2025", value: 393781 },
      { name: "2027 plan", value: 662000 },
    ],
    excerpt: "Ottawa plans to admit around 662,000 permanent residents in 2027 through its regular target and one-time measures, while some applicants remain in limbo. Statistics Canada data show that total would be about 68% higher than in 2025 and above every full year since 1946.",
    content: `
<p><strong>TL;DR:</strong> The federal government plans to admit around <strong>662,000 permanent residents in 2027</strong>, beginning Friday, by adding one-time measures to clear its application backlog to the regular target of 380,000, <a href="https://www.ctvnews.ca/canada/article/with-immigration-surge-coming-some-permanent-resident-applicants-are-still-in-limbo/" target="_blank" rel="noopener">The Canadian Press</a> reported Tuesday. Many of these people already live in Canada, but other applicants say they are still waiting years for a decision. Statistics Canada data show the 2027 total would be about <strong>68%</strong> higher than the 393,781 immigrants recorded in 2025 and well above the highest full year in its series going back to 1946.</p>

<h2 id="canada-2027-permanent-residents-662000-statcan-record">What Ottawa plans for 2027</h2>
<ul>
<li><strong>Regular target:</strong> The <a href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/immigration-system/levels/supplementary-immigration-levels-2027-2029.html" target="_blank" rel="noopener">2027-2029 Immigration Levels Plan</a>, published in November, sets permanent resident admissions at <strong>380,000</strong> for each of the next three years. The Canadian Press reports that about half of these admissions are expected to be people already working or studying in Canada.</li>
<li><strong>A new time-limited measure:</strong> Immigration, Refugees and Citizenship Canada (IRCC) says an additional measure will help <strong>up to 200,000 people</strong> already living in Canada become permanent residents. It is split evenly between up to 100,000 workers, selected with provinces and territories, and up to 100,000 humanitarian cases. The Canadian Press describes this measure as upwards of 200,000.</li>
<li><strong>Who is in the humanitarian group:</strong> It includes about 32,000 people on the Hong Kong permanent residence pathway and nearly 19,000 from the Ukraine Family Reunification Pathway, according to The Canadian Press.</li>
<li><strong>More one-time admissions:</strong> About 77,000 additional permanent residents are expected in 2027 through two earlier one-time measures, one for protected persons and one for workers. Those measures were announced in Budget 2025 and cover 2026 and 2027.</li>
<li><strong>The total:</strong> The Canadian Press puts the combined 2027 figure at around <strong>662,000</strong>.</li>
<li><strong>The government's argument:</strong> Because the new time-limited measure covers people already in Canada, <a href="https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/11/building-a-stronger-canada-through-a-well-managed-predictable-immigration-system.html" target="_blank" rel="noopener">IRCC says</a> it will make the immigration system more efficient without increasing pressure on services and infrastructure. The department's backgrounder also says permanent resident admissions are to stay below 1% of Canada's population <strong>beyond 2027</strong>.</li>
</ul>

<h2>Who could still be left waiting</h2>
<ul>
<li><strong>A 10-year wait:</strong> Roksolana Kryshtanovych came to Toronto after fleeing Ukraine in 2022. She applied on humanitarian and compassionate grounds and told The Canadian Press she learned the waiting period in that stream is 10 years. Her application is not part of the Ukrainian family reunification pathway. She lost her marketing job earlier this year and says she will need to renew her work permit at the end of March.</li>
<li><strong>Biometrics delays:</strong> She has waited more than a year for IRCC to send her a letter asking for fingerprints and other biometric information. The government's target for that step is one to two months.</li>
<li><strong>Few regular humanitarian admissions:</strong> About 5,000 new permanent residents are admitted each year on humanitarian and compassionate grounds.</li>
<li><strong>Ukrainians outside the special pathway:</strong> About 150,000 people who came through the Canada-Ukraine authorization for emergency travel now live in Canada. Immigration Deputy Minister Ted Gallivan told a parliamentary committee in November that those outside the family reunification stream need to use the regular process.</li>
<li><strong>Economic applicants are stuck too:</strong> Weifeng Ye, who moved to <a href="/location/saskatoon/">Saskatoon</a> in 2022 and applied for permanent residence in July 2024, said his file was sent for a security screen in January 2025 and nothing has happened since. He said the delay cost him the chance to buy a second business and means his daughter will have to pay international tuition.</li>
<li><strong>Security screening:</strong> A December report from the National Security and Intelligence Review Agency found that the Canadian Security Intelligence Service does not have enough staff to handle all immigration screening files in a timely manner, and recommended a plan to address the backlog.</li>
</ul>

<h2>The data: 2027 would exceed every year since 1946</h2>
<p>Statistics Canada's <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710004001" target="_blank" rel="noopener">international migration estimates (table 17-10-0040-01)</a>, updated Dec. 16, count immigrants who have been granted the right to live in Canada permanently. The table below compares calendar-year totals with the 2027 plan.</p>

<table>
<thead><tr><th>Year</th><th>Immigrants / permanent residents</th></tr></thead>
<tbody>
<tr><td>2019</td><td>341,174</td></tr>
<tr><td>2020</td><td>184,594</td></tr>
<tr><td>2021</td><td>406,046</td></tr>
<tr><td>2022</td><td>437,612</td></tr>
<tr><td>2023</td><td>471,817</td></tr>
<tr><td>2024</td><td>483,654</td></tr>
<tr><td>2025</td><td>393,781</td></tr>
<tr><td>2027 regular target</td><td>380,000</td></tr>
<tr><td><strong>2027 planned total, including one-time measures</strong></td><td><strong>about 662,000</strong></td></tr>
</tbody>
</table>

<ul>
<li><strong>Well above 2025:</strong> About 662,000 would be <strong>68.1%</strong> more than the 393,781 immigrants recorded in 2025.</li>
<li><strong>Above the 2024 peak:</strong> The highest full calendar year in this Statistics Canada series, which starts in 1946, was 2024, with 483,654 immigrants. The 2027 total would be <strong>36.9%</strong> higher than that.</li>
<li><strong>The regular target alone is not an increase:</strong> At 380,000, the regular target is 3.5% below 2025. The one-time measures account for roughly <strong>282,000</strong> admissions, or about <strong>42%</strong> of the combined 2027 total.</li>
<li><strong>2026 so far:</strong> Statistics Canada recorded 310,179 immigrants from January through September 2026, almost exactly the same as the 310,726 in the same nine months of 2025. Figures for April through September 2026 are preliminary.</li>
<li><strong>Where immigrants settled in 2025:</strong> <a href="/location/ontario/">Ontario</a> received 169,703 (43.1%), followed by <a href="/location/quebec/">Quebec</a> with 60,132 (15.3%), Alberta with 51,619 and British Columbia with 50,673.</li>
<li><strong>Comparing the sources:</strong> The 2027 figure is a reported plan, not a completed count. Statistics Canada notes that its demographic estimates and IRCC's data are not fully comparable because of differences in methods.</li>
</ul>

<h2>How large is the waiting pool?</h2>
<p>Immigration department data cited by The Canadian Press show the following permanent residency applications:</p>
<table>
<thead><tr><th>Stream</th><th>Applications</th></tr></thead>
<tbody>
<tr><td>Protected persons (as of Oct. 31, 2026)</td><td>more than 286,000</td></tr>
<tr><td>Economic</td><td>nearly 236,000</td></tr>
<tr><td>Family</td><td>almost 167,000</td></tr>
</tbody>
</table>
<p>Protected persons make up the largest of these three groups. Over the next three years, IRCC plans for the economic category to account for 64.4% of admissions under its regular targets.</p>

<h2>Why it matters</h2>
<p>For people waiting on permanent residence, the difference between being included in a one-time measure and being left out can affect their jobs, their ability to renew permits and what their children pay for school. Employers also face uncertainty when a worker's status is unresolved. The headline numbers can look contradictory: Ottawa describes its regular immigration target as stable at 380,000, while the additional measures push the expected 2027 total far above recent years. Many of those additional admissions change the status of people already living here, so the total should not be read as the number of new arrivals.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ctvnews.ca/canada/article/with-immigration-surge-coming-some-permanent-resident-applicants-are-still-in-limbo/" target="_blank" rel="noopener">The Canadian Press via CTV News — With immigration surge coming, some permanent resident applicants are still in limbo (Dec. 29, 2026)</a></li>
<li><a href="https://www.pentictonherald.ca/news/national_news/article_38769df8-8eb7-5155-adec-a914f67590de.html" target="_blank" rel="noopener">The Canadian Press — In the news today: immigration limbo, Scott Moe on 2027, Schultz hat trick at juniors (Dec. 29, 2026)</a></li>
<li><a href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/immigration-system/levels/supplementary-immigration-levels-2027-2029.html" target="_blank" rel="noopener">Immigration, Refugees and Citizenship Canada — Supplementary Information for the 2027-2029 Immigration Levels Plan</a></li>
<li><a href="https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/11/building-a-stronger-canada-through-a-well-managed-predictable-immigration-system.html" target="_blank" rel="noopener">Immigration, Refugees and Citizenship Canada — Building a stronger Canada through a well-managed, predictable immigration system</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710004001" target="_blank" rel="noopener">Statistics Canada — Table 17-10-0040-01: Estimates of the components of international migration, quarterly</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Three days until the threatened U.S. tariff increase:</strong> President Donald Trump has threatened to double U.S. tariffs on Canadian vehicles, auto parts and steel to 50% on Jan. 1 (<a href="https://www.cbc.ca/news/world/analysis-trump-auto-tariffs-doubling-canada-us-manufacturing-9.7474854" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Bank of Canada governor signals further rate hikes are unlikely:</strong> Tiff Macklem told Global News it is a fair assessment that further increases in 2027 are unlikely. The key interest rate is 2.75%, and the next decision is Jan. 28 (<a href="https://globalnews.ca/news/12208495/bank-of-canada-no-more-interest-hikes-tiff-macklem/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>Winter storm cuts power in Quebec:</strong> About 90,000 Quebec homes were without electricity Tuesday morning, and the storm affected Montreal's REM transit line (<a href="https://ici.radio-canada.ca/article/info/2310031/tempete-neige-hivernale-pannes-courant-electricite" target="_blank" rel="noopener">Radio-Canada</a>).</li>
<li><strong>Canadian Blood Services asks for walk-in donors:</strong> The agency took its appointment booking systems offline after a Dec. 21 cybersecurity incident and is urging eligible donors to walk in this week (<a href="https://www.cbc.ca/news/canada/nova-scotia/canadian-blood-services-walk-in-donors-cybersecurity-9.7475905" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>CRA crackdown in trucking:</strong> The Canada Revenue Agency has issued $129 million in reassessments and levied almost $22 million in penalties and interest on trucking businesses (<a href="https://www.theglobeandmail.com/canada/article-cra-revenue-surge-crackdown-trucking-companies-self-employed-drivers/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/u-s-strikes-cuba-ottawa-tells-canadians-2026/">U.S. Strikes Cuba and Ottawa Tells Canadians There to Shelter in Place — Canadian Visits to Cuba Had Already Fallen 44%</a>.</li>
</ul>
`
  },
  {
    title: "U.S. Strikes Cuba and Ottawa Tells Canadians There to Shelter in Place — Canadian Visits to Cuba Had Already Fallen 44%",
    slug: "u-s-strikes-cuba-ottawa-tells-canadians-2026",
    date: "December 28, 2026",
    category: "News",
    readTime: "5 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-28.webp",
    chartType: 'bar',
    chartTitle: "Visits to Cuba by Canadian residents, first quarter (thousands)",
    chartData: [
      { name: "Q1 2024", value: 394 },
      { name: "Q1 2025", value: 225 },
      { name: "Q1 2026", value: 127 },
    ],
    excerpt: "President Donald Trump says the U.S. launched a 'precision strike' on Cuba, and Global Affairs Canada updated its travel advice at 5:22 a.m. ET to tell Canadians in Cuba to shelter in place until further notice. Statistics Canada data show Canadian visits to Cuba had already dropped sharply: 127,000 in the first quarter of 2026, down 44% from a year earlier and 68% from the first quarter of 2024.",
    content: `
<p><strong>TL;DR:</strong> President Donald Trump said early Monday that the United States launched a <strong>"precision strike"</strong> on Cuba, which he said destroyed a Cuban military facility and a naval shipyard in the <strong>Port of Havana</strong>. Cuban President Miguel Díaz-Canel said one person was injured. At <strong>5:22 a.m. ET</strong>, Global Affairs Canada updated its Cuba travel advice: the situation "could escalate quickly," and Canadians in Cuba should <strong>shelter in place until further notice</strong>. The strike leads Canadian morning headlines. Statistics Canada data show the Canadian travel link to Cuba had already shrunk: Canadian residents made <strong>127,000 visits</strong> to Cuba in the first quarter of 2026, down <strong>44%</strong> from a year earlier. All Canadian airlines have suspended service to Cuba.</p>

<h2 id="us-strike-cuba-canadians-shelter-in-place-statcan-visits">What happened in Havana</h2>
<ul>
<li><strong>The strike:</strong> In a social media post early Monday, Trump said the U.S. military and U.S. Southern Command launched a "precision strike against Cuba to eliminate its offensive drone and missile program." He said a Cuban military facility and naval shipyard in the Port of Havana were "destroyed" (<a href="https://www.cbc.ca/news/world/trump-us-cuba-9.7475509" target="_blank" rel="noopener">CBC News / The Associated Press</a>).</li>
<li><strong>The claim is disputed:</strong> The AP noted it was not clear whether Cuba has such a drone and missile program, and U.S. military officials have not publicly highlighted any military threat from Cuba during Trump's time in office.</li>
<li><strong>Cuba's account:</strong> Díaz-Canel said one person was injured and infrastructure was damaged, calling the attack "limited but completely unjustified." Cuba's Foreign Ministry called it a flagrant violation of international law and the UN Charter, saying "Cuba poses no threat whatsoever to the United States or any other country."</li>
<li><strong>The backdrop:</strong> Tensions escalated in 2026 after the Trump administration cut off Cuba's fuel supply, pushing the island into a deep economic crisis. The AP described Monday's attack as the most direct confrontation between the U.S. and Cuba since the failed Bay of Pigs invasion more than six decades ago.</li>
<li><strong>Reaction:</strong> U.S. lawmakers from both parties questioned military action without authorization from Congress. China said the attack "threatens peace and security in Latin America and the Caribbean," and Brazil called for an "immediate cessation of hostilities."</li>
</ul>

<h2>What Ottawa is telling Canadians</h2>
<ul>
<li><strong>Shelter in place:</strong> Canada's <a href="https://travel.gc.ca/destinations/cuba" target="_blank" rel="noopener">travel advice for Cuba</a> was updated at 5:22 a.m. ET on Dec. 28 to add information on the military strike in the Port of Havana. It says: "The current situation in Cuba is tense and could escalate quickly. If you are in Cuba, shelter in place until further notice and monitor developments closely through local and international media."</li>
<li><strong>Risk level unchanged:</strong> The advisory remains <strong>"Avoid non-essential travel"</strong> because of worsening shortages of fuel, electricity, food, water and medicine. Ottawa says its ability to provide consular services through the Embassy of Canada in Havana may become limited if the situation deteriorates.</li>
<li><strong>No Canadian airline service:</strong> The advisory says all Canadian airlines have suspended service to Cuba until further notice. Commercial flights remain available through international airlines, but "they may become limited on short notice."</li>
<li><strong>Sunday's statement:</strong> On Dec. 27, Foreign Affairs Minister Anita Anand <a href="https://www.canada.ca/en/global-affairs/news/2026/12/statement-by-the-minister-of-foreign-affairs-on-the-situation-in-cuba.html" target="_blank" rel="noopener">called on all parties</a> to pursue a diplomatic resolution that respects international law, and urged Canadians to avoid all non-essential travel to Cuba. She said Canada has committed $13.5 million in development and humanitarian assistance for Cubans since February 2026.</li>
<li><strong>Former envoy weighs in:</strong> Former UN ambassador Bob Rae urged the Carney government to work with allies to convince the U.S. to end its blockade and refrain from military intervention (<a href="https://ca.news.yahoo.com/news-today-u-strikes-cuba-091500627.html" target="_blank" rel="noopener">The Canadian Press</a>).</li>
</ul>

<h2>The data: Canadian visits to Cuba were already falling fast</h2>
<p>Statistics Canada's <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2410008101" target="_blank" rel="noopener">National Travel Survey (table 24-10-0081-01)</a> counts visits to Cuba by Canadian residents. The first quarter is Cuba's peak season for Canadian travellers, which makes the year-over-year comparison clean.</p>

<table>
<thead><tr><th>Canadian-resident visits to Cuba</th><th>Visits</th></tr></thead>
<tbody>
<tr><td>First quarter 2024</td><td>394,000</td></tr>
<tr><td>First quarter 2025</td><td>225,000</td></tr>
<tr><td><strong>First quarter 2026</strong></td><td><strong>127,000</strong></td></tr>
<tr><td>Full year 2019</td><td>1,101,000</td></tr>
<tr><td>Full year 2024</td><td>781,000</td></tr>
<tr><td>Full year 2025</td><td>706,000</td></tr>
</tbody>
</table>

<ul>
<li><strong>Down 44% in a year:</strong> First-quarter visits fell from 225,000 in 2025 to 127,000 in 2026, a drop of <strong>43.6%</strong>. Compared with the first quarter of 2024 (394,000), visits are down <strong>67.8%</strong>.</li>
<li><strong>Well below pre-pandemic levels:</strong> Canadian residents made about <strong>1.10 million</strong> visits to Cuba in 2019, compared with <strong>706,000</strong> in 2025.</li>
<li><strong>Quebec and Ontario dominate:</strong> Of the 706,000 visits in 2025, <strong>425,000</strong> originated in Quebec and <strong>193,000</strong> in Ontario. In the first quarter of 2026, Quebec accounted for 57,000 visits and Ontario for 56,000. Some provincial figures carry higher sampling variability, and several smaller provinces are suppressed by Statistics Canada.</li>
<li><strong>Spending:</strong> Canadian residents spent <strong>$157.4 million</strong> on visits to Cuba in the first quarter of 2026, about <strong>$1,242 per visit</strong>.</li>
<li><strong>Data limits:</strong> The survey's latest published quarter for Cuba is the first quarter of 2026; the second-quarter 2026 estimate is too unreliable to publish. The figures count visits, not unique people.</li>
</ul>

<h2>Why it matters</h2>
<p>For Canadians, the immediate issue is safety and getting reliable information. Ottawa is telling Canadians already in Cuba to shelter in place, and it continues to advise against non-essential travel. With no Canadian airline flying to Cuba, anyone who needs to leave depends on international carriers whose flights Ottawa warns could be limited on short notice. The travel data show how much the relationship had already changed: the winter flow of Canadian visitors to Cuba is roughly a third of what it was two winters ago. Canadians with family, friends or travel plans tied to Cuba should rely on the official travel advice page and the Registration of Canadians Abroad service for updates.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/world/trump-us-cuba-9.7475509" target="_blank" rel="noopener">CBC News / The Associated Press — Trump says the U.S. has carried out a 'precision strike' on Cuba (Dec. 28, 2026)</a></li>
<li><a href="https://travel.gc.ca/destinations/cuba" target="_blank" rel="noopener">Government of Canada — Cuba travel advice (updated Dec. 28, 2026, 5:22 a.m. ET)</a></li>
<li><a href="https://www.canada.ca/en/global-affairs/news/2026/12/statement-by-the-minister-of-foreign-affairs-on-the-situation-in-cuba.html" target="_blank" rel="noopener">Global Affairs Canada — Statement by the Minister of Foreign Affairs on the Situation in Cuba (Dec. 27, 2026)</a></li>
<li><a href="https://ca.news.yahoo.com/news-today-u-strikes-cuba-091500627.html" target="_blank" rel="noopener">The Canadian Press — In the news today: U.S. strikes on Cuba, Quebec snow warning, rebuilding the NDP (Dec. 28, 2026)</a></li>
<li><a href="https://www.reuters.com/world/americas/trump-says-us-military-launched-precision-strike-against-cuba-2026-12-28/" target="_blank" rel="noopener">Reuters — Trump says US hit military targets in Cuba (Dec. 28, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2410008101" target="_blank" rel="noopener">Statistics Canada — Table 24-10-0081-01: Visits, nights and expenditures for Canadian residents travelling abroad by country of visit and province of trip origin</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Three in five Canadians oppose the Stellantis deal:</strong> A Nanos Research survey for CTV News found three in five Canadians oppose the deal that would give Stellantis up to $477 million over three years to keep its idle Brampton plant; just 6% support it outright (<a href="https://www.ctvnews.ca/politics/article/majority-of-canadians-oppose-477m-government-stellantis-deal-nanos/" target="_blank" rel="noopener">CTV News</a>).</li>
<li><strong>U.S. auto sector dreads the Jan. 1 tariff threat:</strong> U.S. analysts warn that doubling U.S. duties on Canadian vehicles, parts and steel to 50% on New Year's Day could be "catastrophic" for manufacturers on both sides of the border, though no executive order has been issued (<a href="https://www.cbc.ca/news/world/analysis-trump-auto-tariffs-doubling-canada-us-manufacturing-9.7474854" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Snow and ice pellets for much of Quebec:</strong> Environment Canada is warning of snow, ice pellets and strong winds across much of Quebec through Tuesday evening, while parts of Nova Scotia and New Brunswick brace for more wet and windy weather (<a href="https://ca.news.yahoo.com/news-today-u-strikes-cuba-091500627.html" target="_blank" rel="noopener">The Canadian Press</a>).</li>
<li><strong>UniUni receivership strands holiday packages:</strong> Last-mile delivery company UniUni left packages stranded during the holiday rush after being placed into receivership (<a href="https://www.theglobeandmail.com/canada/article-delivery-uniuni-leaves-packages-stranded-holiday-rush-receivership/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
<li><strong>Health Canada reviewing plasma donation oversight:</strong> The Globe and Mail reports Health Canada is reviewing oversight of plasma donation following donor deaths (<a href="https://www.theglobeandmail.com/canada/article-health-canada-reviewing-plasma-donation-oversight-following-donor/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
<li><strong>One in five GTA residents expect holiday debt to follow them into 2027:</strong> An Angus Reid survey for Your Neighbourhood Credit Union suggests one in five GTA residents expect to carry debt from holiday spending into the new year (<a href="https://www.ctvnews.ca/toronto/article/one-in-five-gta-residents-plan-to-carry-holiday-debt-into-2027/" target="_blank" rel="noopener">CTV News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/rogers-breach-exposed-names-bank-details-privacy-2026/">Rogers breach exposed names, not bank details — but privacy watchdog data shows breaches reached 20.3 million Canadians</a>.</li>
</ul>
`
  },
  {
    title: "Rogers Breach Exposed Names, Not Bank Details — But Privacy Watchdog Data Shows Breaches Reached 20.3 Million Canadians",
    slug: "rogers-breach-exposed-names-bank-details-privacy-2026",
    date: "December 27, 2026",
    category: "News",
    readTime: "5 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-27.webp",
    chartType: 'bar',
    chartTitle: "How unauthorized access happened in business breaches reported to the Privacy Commissioner, 2025-26 (% of unauthorized-access breaches)",
    chartData: [
      { name: "Cybersecurity incident", value: 68 },
      { name: "Social engineering", value: 13 },
      { name: "Employee misuse of access", value: 8 },
    ],
    excerpt: "Rogers says a third party may have accessed the names, addresses, emails, phone numbers and account numbers of some internet and TV customers in Ontario, New Brunswick and Newfoundland and Labrador — but no financial information or passwords. The Privacy Commissioner of Canada's latest annual report shows business breach reports affected 20.3 million Canadians in 2025-26, and experts warn that 'limited' data is exactly what scammers use to sound legitimate.",
    content: `
<p><strong>TL;DR:</strong> Rogers is warning some of its internet and television customers in <strong>Ontario, New Brunswick and Newfoundland and Labrador</strong> that a third party may have accessed their <strong>names, addresses, email addresses, phone numbers and Rogers account numbers</strong>. The company says no financial information, credit card numbers, dates of birth or passwords were involved, and it has not said how many customers are affected. The breach led CTV National News heading into Sunday and was trending on Google in Canada. The bigger picture comes from the <strong>Office of the Privacy Commissioner of Canada</strong>: businesses filed <strong>696 breach reports</strong> affecting <strong>20.3 million Canadians</strong> in 2025-26, and <strong>unauthorized access</strong> was behind <strong>78%</strong> of business breaches. Even without bank details, exposed contact and account information can make phishing calls, texts and emails far more convincing.</p>

<h2 id="rogers-customer-data-breach-opc-20m-canadians">What Rogers has disclosed</h2>
<ul>
<li><strong>Who may be affected:</strong> Rogers says it identified a cybersecurity incident that may affect some of its internet and TV customers in Ontario, New Brunswick and Newfoundland and Labrador. A third party gained unauthorized access to an internal system used by employees serving customers in those provinces (<a href="https://www.cbc.ca/news/canada/rogers-data-cybersecurity-9.7474997" target="_blank" rel="noopener">CBC News / The Canadian Press</a>).</li>
<li><strong>What may have been accessed:</strong> Names, addresses, emails, phone numbers and account numbers, according to Rogers spokesperson Sarah Schmidt. The breach did <strong>not</strong> include financial information such as credit card numbers, dates of birth or passwords (<a href="https://www.theglobeandmail.com/canada/article-rogers-reports-cybersecurity-incident/" target="_blank" rel="noopener">The Globe and Mail / CP</a>).</li>
<li><strong>Timing:</strong> Rogers says it identified the incident on <strong>Dec. 20</strong> through "proactive monitoring," secured the platform and began an investigation, and has engaged law enforcement. Customers began receiving notification emails on Saturday, Dec. 26, six days later. Rogers says its investigation "is ongoing to assess impacts and next steps."</li>
<li><strong>What Rogers hasn't said:</strong> The company has not disclosed how many customers are affected, how the intruder got in, or how long the third party had access.</li>
<li><strong>Why "limited" data still matters:</strong> Technology analyst Carmi Levy, who received the Rogers email himself, told <a href="https://www.ctvnews.ca/sci-tech/article/rogers-warns-customers-of-cyberattack-what-could-hackers-do-with-your-account-number/" target="_blank" rel="noopener">CTV News</a> that names, addresses, emails and account numbers are "enough" for criminals to customize messages — for example, calling to offer "a better deal" while knowing just enough about you to sound like they are from Rogers. Rogers says it never contacts customers to ask for passwords or login codes.</li>
<li><strong>Part of a wider wave:</strong> CTV News notes the Rogers incident is the latest in a string of breaches, including Bell Canada in mid-November (now under investigation by the privacy commissioner), Flair Airlines, Indigo and Ikea Canada, and Canadian Blood Services, which suspended online bookings after detecting a cybersecurity incident. HelloFresh said Friday that unauthorized actors used artificial intelligence to access some customer information. In March 2026, Rogers and its subsidiary Fido were also affected by a data breach (<a href="https://www.theglobeandmail.com/business/article-rogers-freedom-mobile-data-breaches-telecom-quebecor/" target="_blank" rel="noopener">The Globe and Mail</a>).</li>
</ul>

<h2>What the privacy watchdog's breach ledger shows</h2>
<p>The <a href="https://www.priv.gc.ca/en/opc-actions-and-decisions/ar_index/202526/ar_202526/" target="_blank" rel="noopener">Office of the Privacy Commissioner of Canada's 2025-2026 annual report</a> (tabled June 4, 2026) puts individual breach notices in national context. In the fiscal year ended March 31, 2026, the office received <strong>696 breach reports from businesses affecting 20,328,495 Canadians</strong>, plus 451 reports from federal government institutions affecting 48,159 Canadians. Because affected people are counted breach by breach, the same person can be counted more than once.</p>

<table>
<thead><tr><th>Privacy Commissioner breach reports, 2025-26</th><th>Figure</th></tr></thead>
<tbody>
<tr><td>Breach reports from businesses (PIPEDA)</td><td>696</td></tr>
<tr><td><strong>Canadians affected by business breaches</strong></td><td><strong>20,328,495</strong></td></tr>
<tr><td>Business breaches caused by unauthorized access</td><td>78%</td></tr>
<tr><td>— of those, cybersecurity incidents</td><td>68%</td></tr>
<tr><td>— of those, social engineering attacks</td><td>13%</td></tr>
<tr><td>— of those, employees misusing access</td><td>8%</td></tr>
<tr><td>Business breach reports from the financial sector</td><td>24%</td></tr>
<tr><td>Business breaches assessed as likely a real risk of significant harm</td><td>58%</td></tr>
</tbody>
</table>

<ul>
<li><strong>Hacking is the main route in:</strong> Unauthorized access accounted for <strong>78%</strong> of business breaches reported to the commissioner, and more than two-thirds of those (<strong>68%</strong>) were the result of a cybersecurity incident.</li>
<li><strong>Social engineering is the next risk:</strong> <strong>13%</strong> of unauthorized-access breaches came from social engineering — tricking people into handing over access — which is precisely the follow-on risk experts flag after a contact-details breach.</li>
<li><strong>Counts cover only federally reported breaches:</strong> Breaches at provincially regulated bodies and organizations covered by Alberta, B.C. or Quebec private-sector privacy laws are reported to provincial regulators, so the federal tally is not the whole picture.</li>
</ul>

<h2>The fraud backdrop: most fraud never reaches police</h2>
<ul>
<li><strong>Fraud remains well above pre-pandemic levels:</strong> <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260722/dq260722a-eng.htm" target="_blank" rel="noopener">Statistics Canada's police-reported crime statistics for 2025</a> show the rate of total fraud (general fraud, identity theft and identity fraud) fell 4% to <strong>492 incidents per 100,000 population</strong> — but that was still <strong>61% higher than in 2015</strong>. StatCan notes that many frauds go unreported to police.</li>
<li><strong>Only about 1 in 10 victims report:</strong> According to StatCan's <a href="https://www.statcan.gc.ca/o1/en/plus/7905-how-much-fraud-affecting-canadians-and-canadian-businesses" target="_blank" rel="noopener">summary of fraud data</a>, the 2019 General Social Survey found just <strong>11%</strong> of fraud victims reported the most serious fraud they experienced to police.</li>
<li><strong>Identity fraud tops the reports:</strong> The <a href="https://antifraudcentre-centreantifraude.ca/features-vedette/2026/02/top-fraud-2025-fraudes-plus-courantes-eng.htm" target="_blank" rel="noopener">Canadian Anti-Fraud Centre</a> received more than <strong>112,000 fraud reports</strong> involving more than <strong>$704 million</strong> in reported losses in 2025. <strong>Identity fraud</strong> was the most frequently reported type, with <strong>8,403 reports</strong>.</li>
<li><strong>Businesses see the same pattern:</strong> StatCan's <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261021/dq261021b-eng.htm" target="_blank" rel="noopener">Canadian Survey of Cyber Security and Cybercrime</a> found about one in six (16%) Canadian businesses were hit by cyber security incidents in 2025, and scams and fraud were a method of attack for <strong>55%</strong> of those impacted.</li>
</ul>

<h2>Why it matters</h2>
<p>For affected customers, the immediate financial exposure appears limited: Rogers says no banking or credit card information was taken. The practical risk is what comes next — calls, texts or emails that use a real name, address and account number to pose as Rogers or another trusted company, especially over a holiday stretch when many companies are running lean. With business breaches reported to the federal privacy watchdog touching 20.3 million Canadians in a single year, the safest habit is to treat any unexpected contact asking for passwords, login codes or payment details as suspicious, and to contact the company directly through its official channels.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/canada/rogers-data-cybersecurity-9.7474997" target="_blank" rel="noopener">CBC News / The Canadian Press — Rogers warns customer data may have been accessed in cybersecurity incident (Dec. 26, 2026)</a></li>
<li><a href="https://www.ctvnews.ca/sci-tech/article/rogers-warns-customers-of-cyberattack-what-could-hackers-do-with-your-account-number/" target="_blank" rel="noopener">CTV News — Rogers warns customers of cyberattack. What could hackers do with your account number? (Dec. 26, 2026)</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-rogers-reports-cybersecurity-incident/" target="_blank" rel="noopener">The Globe and Mail / CP — Rogers reports cybersecurity incident, warns customer data may have been accessed</a></li>
<li><a href="https://globalnews.ca/news/12207217/rogers-cyberattack-customer-data/" target="_blank" rel="noopener">Global News — Rogers says customer data may have been accessed in cyberattack</a></li>
<li><a href="https://www.theglobeandmail.com/business/article-rogers-freedom-mobile-data-breaches-telecom-quebecor/" target="_blank" rel="noopener">The Globe and Mail — Rogers and Freedom Mobile say they suffered data breaches in recent weeks (March 27, 2026)</a></li>
<li><a href="https://www.priv.gc.ca/en/opc-actions-and-decisions/ar_index/202526/ar_202526/" target="_blank" rel="noopener">Office of the Privacy Commissioner of Canada — 2025-2026 Annual Report to Parliament</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260722/dq260722a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily — Police-reported crime statistics in Canada, 2025</a></li>
<li><a href="https://www.statcan.gc.ca/o1/en/plus/7905-how-much-fraud-affecting-canadians-and-canadian-businesses" target="_blank" rel="noopener">Statistics Canada — How much is fraud affecting Canadians and Canadian businesses?</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261021/dq261021b-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily — Impact of cybercrime on Canadian businesses, 2025</a></li>
<li><a href="https://antifraudcentre-centreantifraude.ca/features-vedette/2026/02/top-fraud-2025-fraudes-plus-courantes-eng.htm" target="_blank" rel="noopener">Canadian Anti-Fraud Centre — Top 10 frauds in 2025</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Boxing Day appears to be losing some momentum:</strong> Shoppers at Toronto's Eaton Centre and West Edmonton Mall said discounts were weaker than in past years, though retail analyst Bruce Winder said the day is still among the busiest shopping days of the fourth quarter (<a href="https://www.theglobeandmail.com/canada/article-canada-boxing-day-momentum-consumers/" target="_blank" rel="noopener">The Globe and Mail / CP</a>).</li>
<li><strong>EV rebate claims top $460 million, but sales still lag:</strong> Canadians claimed $460 million in federal EV rebates through November, while EVs accounted for 11% of new car sales in 2026 to date (<a href="https://www.cbc.ca/news/politics/canadians-claim-ev-rebates-november-9.7474995" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>B.C. windstorm cuts power and cancels ferries:</strong> Thousands were without power and ferries were cancelled after a windstorm hit the B.C. coast over the Boxing Day weekend (<a href="https://www.cbc.ca/news/canada/british-columbia/bc-boxing-day-weather-9.7475024" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>HelloFresh says hackers used AI to access customer data:</strong> The meal-kit company said names, mailing and billing addresses, email addresses, phone numbers and order information may have been accessed (<a href="https://www.cbc.ca/news/canada/rogers-data-cybersecurity-9.7474997" target="_blank" rel="noopener">CBC News / CP</a>).</li>
<li><strong>Trade-deal sentiment ahead of Jan. 1 tariffs:</strong> A Global News / Ipsos poll released Saturday found 55% of Canadians want Ottawa to delay a new U.S. trade deal until Donald Trump leaves office, days before U.S. tariffs on Canadian autos and steel are slated to rise to 50% on Jan. 1, 2027 (<a href="https://globalnews.ca/news/12198550/canada-us-trade-deal-ipsos-poll/" target="_blank" rel="noopener">Global News</a>).</li>
</ul>
`
  },
  {
    title: "55% of Canadians Want to Wait Out Trump on a U.S. Trade Deal — StatCan Data Shows Why Waiting Isn't Free",
    slug: "55-canadians-want-wait-trump-u-s-2026",
    date: "December 26, 2026",
    category: "News",
    readTime: "5 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-26.webp",
    chartType: 'bar',
    chartTitle: "U.S. share of Canadian goods exports (% of total exports, StatCan Table 12-10-0011-01)",
    chartData: [
      { name: "2024 avg", value: 75.7 },
      { name: "2025 avg", value: 71.5 },
      { name: "2026 YTD", value: 68.3 },
      { name: "Oct. 2026", value: 67.5 },
    ],
    excerpt: "A new Global News / Ipsos poll released Saturday shows 55% of Canadians think Ottawa should wait until Donald Trump leaves office before negotiating a new U.S. trade deal — just six days before 50% U.S. tariffs on Canadian autos and steel are slated to hit on Jan. 1, 2027. Statistics Canada's latest merchandise trade data shows Canada is diversifying fast, but still relies on the U.S. for 67.5% of goods exports and its entire global trade surplus.",
    content: `
<p><strong>TL;DR:</strong> An exclusive <strong>Global News / Ipsos</strong> poll released Saturday morning shows <strong>55% of Canadians</strong> believe Canada should wait until President Donald Trump leaves office before negotiating a new U.S. trade deal, while only <strong>36%</strong> are confident Prime Minister Mark Carney will succeed in striking one. The poll lands six days before <strong>Jan. 1, 2027</strong>, when U.S. tariffs on Canadian cars, trucks, auto parts and steel are slated to double to <strong>50%</strong>. Our check of <strong>Statistics Canada's</strong> latest merchandise trade data (October 2026, released Dec. 8) shows the real tension behind that mood: Canada has meaningfully reduced its U.S. export share from <strong>75.7%</strong> in 2024 to <strong>67.5%</strong> in October 2026 — yet the United States still bought <strong>$52.26 billion</strong> of Canadian goods in a single month and generated a <strong>+$10.32 billion</strong> surplus that carried a <strong>−$5.78 billion</strong> deficit with the rest of the world.</p>

<h2 id="canadians-delay-us-trade-deal-until-trump-gone-statcan-check">What the Global News / Ipsos poll says</h2>
<ul>
<li><strong>Majority favours waiting:</strong> According to the <a href="https://globalnews.ca/news/12198550/canada-us-trade-deal-ipsos-poll/" target="_blank" rel="noopener">Global News / Ipsos poll</a> (fielded Dec. 11–14, 2026, n=1,000 Canadian adults, ±3.8 percentage points 19 times out of 20), <strong>55%</strong> agree Canada should delay making a new U.S. trade deal until Trump has left office (24% strongly agree, 31% somewhat agree), up two points from 53% in November. Just <strong>17%</strong> disagree, while <strong>28%</strong> are neutral (<a href="https://www.ipsos.com/sites/default/files/ct/news/documents/2026-12/Ipsos_MEDIARELEASE_CanadaUSTradeDeal_Dec24.pdf" target="_blank" rel="noopener">Ipsos Media Release</a>).</li>
<li><strong>Low confidence in a 2027 breakthrough:</strong> Only <strong>36%</strong> agree that Prime Minister Mark Carney will succeed in making a new trade deal with Trump and the U.S. (down from 39% in November), while <strong>26%</strong> disagree and <strong>38%</strong> are neutral. Looking specifically at 2027, <strong>53%</strong> are pessimistic and <strong>47%</strong> are optimistic.</li>
<li><strong>Skepticism on the terms:</strong> Even if Ottawa lands a deal in 2027, <strong>60%</strong> say it is unlikely to be the most favourable trade deal the U.S. has struck with any other country (40% say likely).</li>
<li><strong>Split on CUSMA compromises:</strong> Asked about renewing the Canada-U.S. free trade agreement, <strong>39%</strong> say Canada should try to make a deal even if compromises are required, <strong>29%</strong> say Ottawa should walk away even if that means higher costs and job losses, and <strong>31%</strong> aren't sure (<a href="https://www.ipsos.com/en-ca/half-canadians-favour-delaying-trade-deal-until-trumps-departure" target="_blank" rel="noopener">Ipsos Canada</a>).</li>
<li><strong>The Jan. 1 clock:</strong> Bilateral trade talks stalled in August, and on <strong>Jan. 1, 2027</strong>, U.S. tariffs on Canadian cars, trucks, auto parts and steel are scheduled to rise to <strong>50%</strong>, alongside higher rates on products such as furniture and cabinets. Ipsos Canada chairman Darrell Bricker told Global News most Canadians aren't feeling the full tariff pinch yet — but warned that could shift if the broader January hikes take effect.</li>
</ul>

<h2>What the StatCan trade ledger shows underneath</h2>
<p>Waiting out a U.S. presidency sounds easier when diversification is visibly working — and Statistics Canada's <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261208/dq261208a-eng.htm" target="_blank" rel="noopener">October 2026 international merchandise trade release</a> (Table 12-10-0011-01, balance-of-payments basis, seasonally adjusted) confirms that Canada has shifted a real slice of its exports away from the American market over the past two years.</p>
<p>The share of Canadian goods exports going to countries <em>other than</em> the United States climbed from an average of <strong>24.3%</strong> in 2024 to <strong>28.5%</strong> in 2025, averaged <strong>31.7%</strong> across the first ten months of 2026, and reached <strong>32.5%</strong> in October 2026 (up from 29.8% in September). Put the other way around, the U.S. share of Canadian goods exports has fallen <strong>8.2 percentage points</strong>, from <strong>75.7%</strong> in 2024 to <strong>67.5%</strong> in October 2026.</p>
<p>But the dollar table in <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261208/t001a-eng.htm" target="_blank" rel="noopener">StatCan Table 1</a> shows why "just wait two more years" still carries steep economic risk:</p>

<table>
<thead><tr><th>Trading partner (Oct. 2026, $M)</th><th>Exports</th><th>Imports</th><th>Trade balance</th><th>YoY export change</th></tr></thead>
<tbody>
<tr><td><strong>United States</strong></td><td><strong>52,257</strong></td><td><strong>41,938</strong></td><td><strong>+10,319</strong></td><td><strong>+17.9%</strong></td></tr>
<tr><td>United Kingdom</td><td>6,033</td><td>843</td><td>+5,190</td><td>+2.1%</td></tr>
<tr><td>China</td><td>4,153</td><td>6,232</td><td>−2,079</td><td>+19.9%</td></tr>
<tr><td>Japan</td><td>1,163</td><td>1,776</td><td>−613</td><td>−5.3%</td></tr>
<tr><td>Netherlands</td><td>1,150</td><td>1,030</td><td>+120</td><td>−10.9%</td></tr>
<tr><td>Mexico</td><td>1,033</td><td>3,277</td><td>−2,244</td><td>+25.9%</td></tr>
<tr><td>Germany</td><td>625</td><td>1,831</td><td>−1,206</td><td>+1.5%</td></tr>
<tr><td>South Korea</td><td>536</td><td>1,697</td><td>−1,161</td><td>+6.0%</td></tr>
<tr><td><em>All non-U.S. countries combined</em></td><td><em>25,132</em></td><td><em>30,907</em></td><td><em>−5,775</em></td><td><em>+17.0%</em></td></tr>
<tr><td><strong>Total world merchandise trade</strong></td><td><strong>77,389</strong></td><td><strong>72,845</strong></td><td><strong>+4,544</strong></td><td><strong>+17.6%</strong></td></tr>
</tbody>
</table>

<ul>
<li><strong>No other buyer comes close:</strong> Even after falling 5.4% from September, Canada's October goods exports to the U.S. (<strong>$52.26 billion</strong>) were <strong>8.7 times</strong> larger than shipments to its No. 2 destination, the United Kingdom ($6.03B, boosted heavily by unwrought gold), and <strong>12.6 times</strong> larger than exports to China ($4.15B).</li>
<li><strong>The U.S. carries Canada's entire trade surplus:</strong> Canada's <strong>+$10.32 billion</strong> merchandise surplus with the United States in October more than offset a <strong>−$5.78 billion</strong> deficit with the rest of the world combined (including deficits of −$2.24B with Mexico, −$2.08B with China, −$1.21B with Germany and −$1.16B with South Korea), leaving a net global goods surplus of <strong>+$4.54 billion</strong>.</li>
<li><strong>The exact sectors on the Jan. 1 tariff list are already strained:</strong> In <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261208/t002a-eng.htm" target="_blank" rel="noopener">StatCan Table 2</a> (Table 12-10-0163-01), <strong>motor vehicles and parts</strong> accounted for <strong>$7.55 billion</strong> in October exports (9.8% of total goods exports) and was one of only two major product sections to decline year-over-year (<strong>−2.2%</strong>), while imports reached $11.76 billion (a −$4.21B monthly sector deficit). <strong>Metal and non-metallic mineral products</strong> — which includes steel, aluminum and gold — was Canada's second-largest export category at <strong>$13.80 billion</strong> (17.8% of exports), trailing only energy products at $20.73 billion.</li>
</ul>

<h2>Why it matters</h2>
<p>Public patience for a "bad deal" is thin, and the Ipsos numbers make clear that a majority of Canadians would rather stall than lock in unfavourable terms. But Statistics Canada's monthly trade ledger shows that diversification — while real and accelerating — has mostly been powered by gold shipments to the U.K. and Hong Kong and energy exports, not by replacing integrated North American auto and steel supply chains. If the 50% U.S. tariffs take effect on Jan. 1, the gap between voter patience and factory-floor exposure will be tested almost immediately.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://globalnews.ca/news/12198550/canada-us-trade-deal-ipsos-poll/" target="_blank" rel="noopener">Global News — 55% Canadians want delay in U.S. trade deal until Trump's gone: poll (Dec. 26, 2026)</a></li>
<li><a href="https://www.ipsos.com/en-ca/half-canadians-favour-delaying-trade-deal-until-trumps-departure" target="_blank" rel="noopener">Ipsos Canada — Half of Canadians Favour Delaying Trade Deal Until Trump's Departure</a> (<a href="https://www.ipsos.com/sites/default/files/ct/news/documents/2026-12/Ipsos_MEDIARELEASE_CanadaUSTradeDeal_Dec24.pdf" target="_blank" rel="noopener">Media Release PDF</a>)</li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261208/dq261208a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily — Canadian international merchandise trade, October 2026 (released Dec. 8, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261208/t001a-eng.htm" target="_blank" rel="noopener">Statistics Canada — Table 1 (12-10-0011-01): 10 principal trading partners, October 2026</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261208/t002a-eng.htm" target="_blank" rel="noopener">Statistics Canada — Table 2 (12-10-0163-01): Merchandise trade by NAPCS product section, October 2026</a></li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Indigenous Services Minister vows shift away from the Indian Act:</strong> In a year-end interview with <a href="https://www.cbc.ca/news/politics/indigenous-services-minister-mandy-gull-masty-2026-9.7462982" target="_blank" rel="noopener">CBC News</a>, Minister Mandy Gull-Masty said she plans to introduce Jordan's Principle reforms and a bill recognizing First Nations jurisdiction over membership and status in 2027, following a turbulent year of stalled legislation.</li>
<li><strong>Christmas Day storms knock out power across the Maritimes:</strong> Thousands of households across three Eastern provinces woke up without electricity on Christmas morning as high winds, heavy rain, snow and freezing rain swept across much of Canada (<a href="https://globalnews.ca/news/12206782/christmas-day-weather-2026/" target="_blank" rel="noopener">Global News / CP</a>).</li>
<li><strong>Advocate urges Canada to pilot German disaster-volunteer model:</strong> Civil Protection Youth Canada founder Eva Cohen is urging Ottawa to test a structured citizen volunteer corps modelled on Germany's civil-protection network to improve disaster readiness (<a href="https://globalnews.ca/news/12206839/canada-crisis-response-volunteer/" target="_blank" rel="noopener">Global News / CP</a>).</li>
<li><strong>Saskatchewan Premier Scott Moe rules out an early election:</strong> Despite the Saskatchewan Party beginning candidate nominations nearly two years ahead of the next scheduled vote, Moe said in a year-end interview that his government intends to serve its full four-year mandate (<a href="https://globalnews.ca/news/12202810/moe-says-no-early-election-planned-as-sask-party-starts-lining-up-candidates/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>King Charles highlights shared humanity amid rapid tech change:</strong> In his annual Christmas address, King Charles III reflected on compassion and community during a period of rapid scientific and technological change (<a href="https://globalnews.ca/news/12204644/kings-christmas-message-focuses-on-shared-humanity-amid-scientific-change/" target="_blank" rel="noopener">Global News</a>).</li>
</ul>
`
  },
  {
    title: "Federal Deficit Shrinks 40% to $11.0B Through October — but Ottawa's Interest-Bearing Debt Rose $83.4B to $2.08T in Seven Months",
    slug: "federal-deficit-shrinks-40-11-0b-2026",
    date: "December 25, 2026",
    category: "News",
    readTime: "5 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-25.webp",
    chartType: 'bar',
    chartTitle: "Federal budgetary deficit: first 7 months vs. full fiscal year ($ billions, Finance Canada Fiscal Monitor — October 2026)",
    chartData: [
      { name: "Apr–Oct 2025-26", value: 18.4 },
      { name: "Apr–Oct 2026-27", value: 11.0 },
      { name: "Full year 2025-26", value: 39.3 },
      { name: "2026-27 Budget 2026", value: 62.3 },
    ],
    excerpt: "Finance Canada's October Fiscal Monitor shows the federal deficit fell to $11.0B for April–October 2026, down about 40% from $18.4B a year earlier. Our check of the same report's balance sheet shows a different picture underneath: Ottawa's interest-bearing debt rose $83.4B to $2.08T in seven months, public debt charges climbed 9.5%, and the $11.0B is just 17.6% of the $62.3B deficit Budget 2026 projects for the full year.",
    content: `
<p><strong>TL;DR:</strong> <strong>Finance Canada</strong> reported on Thursday that the federal government ran a budgetary deficit of <strong>$11.0 billion</strong> from April to October 2026, down from <strong>$18.4 billion</strong> in the same seven months last year — a drop of about <strong>40%</strong>. October alone posted a <strong>$471 million</strong> deficit, versus <strong>$2.28 billion</strong> in October 2025. Revenues grew faster than spending. But our check of the same report's balance sheet shows the debt kept climbing: <strong>total interest-bearing debt rose $83.4 billion to $2.08 trillion</strong> between March 31 and Oct. 31, 2026, and <strong>public debt charges rose 9.5%</strong>. And the seven-month deficit is only <strong>17.6%</strong> of the <strong>$62.3 billion</strong> shortfall Budget 2026 projects for the full fiscal year.</p>

<h2 id="federal-deficit-11b-october-fiscal-monitor-debt-2t">What the October Fiscal Monitor says</h2>
<ul>
<li><strong>Seven-month deficit down 40%:</strong> <a href="https://www.canada.ca/en/department-finance/services/publications/fiscal-monitor/2026/10.html" target="_blank" rel="noopener">The Fiscal Monitor — October 2026</a> puts the April–October budgetary deficit at <strong>$10,970 million</strong>, compared with <strong>$18,369 million</strong> a year earlier — <strong>$7.4 billion</strong> smaller. <a href="https://globalnews.ca/news/12206210/budget-deficit-october-2026/" target="_blank" rel="noopener">Global News</a> (Canadian Press/Reuters) and <a href="https://www.morningstar.com/news/dow-jones/202612242469/canada-budget-deficit-narrows-in-october-to-c471-million" target="_blank" rel="noopener">Dow Jones</a> both reported the roughly 40% drop on Thursday afternoon.</li>
<li><strong>October alone:</strong> The monthly deficit was <strong>$471 million</strong>, compared with <strong>$2,278 million</strong> in October 2025 — nearly 80% narrower.</li>
<li><strong>Revenues outpaced expenses:</strong> Year-to-date revenues rose <strong>$18.1 billion (+6.5%)</strong> to <strong>$297.9 billion</strong>. Program expenses rose <strong>$10.8 billion (+4.1%)</strong> to <strong>$274.1 billion</strong>.</li>
<li><strong>Before accounting adjustments:</strong> Excluding net actuarial gains and losses on pensions, the seven-month deficit was <strong>$11.2 billion</strong>, versus <strong>$15.5 billion</strong> a year earlier.</li>
</ul>

<h2>The breakdown: where the money came from and went</h2>
<table>
<thead><tr><th>April–October ($ millions)</th><th>2025-26</th><th>2026-27</th><th>Change</th></tr></thead>
<tbody>
<tr><td>Personal income tax</td><td>125,939</td><td>135,857</td><td><strong>+7.9%</strong></td></tr>
<tr><td>Corporate income tax</td><td>52,563</td><td>52,821</td><td>+0.5%</td></tr>
<tr><td>Non-resident income tax</td><td>7,519</td><td>8,648</td><td>+15.0%</td></tr>
<tr><td>Goods and Services Tax</td><td>32,964</td><td>35,263</td><td>+7.0%</td></tr>
<tr><td>Customs import duties</td><td>7,198</td><td>5,530</td><td><strong>−23.2%</strong></td></tr>
<tr><td>Energy taxes</td><td>3,305</td><td>1,248</td><td>−62.2%</td></tr>
<tr><td>Employment Insurance premiums</td><td>18,495</td><td>19,347</td><td>+4.6%</td></tr>
<tr><td>Other revenues</td><td>27,499</td><td>34,851</td><td>+26.7%</td></tr>
<tr><td><strong>Total revenues</strong></td><td><strong>279,769</strong></td><td><strong>297,904</strong></td><td><strong>+6.5%</strong></td></tr>
<tr><td>Major transfers to persons (OAS, EI, children's benefits)</td><td>80,301</td><td>84,403</td><td>+5.1%</td></tr>
<tr><td>Major transfers to provinces, territories and municipalities</td><td>62,303</td><td>63,318</td><td>+1.6%</td></tr>
<tr><td>Direct program expenses</td><td>117,956</td><td>125,940</td><td>+6.8%</td></tr>
<tr><td>Program expenses (excl. net actuarial losses/gains)</td><td>263,283</td><td>274,107</td><td>+4.1%</td></tr>
<tr><td>Public debt charges</td><td>31,950</td><td>34,977</td><td><strong>+9.5%</strong></td></tr>
<tr><td><strong>Budgetary deficit</strong></td><td><strong>18,369</strong></td><td><strong>10,970</strong></td><td><strong>−40.3%</strong></td></tr>
</tbody>
</table>
<p>Personal income tax did most of the lifting, rising <strong>$9.9 billion</strong> on higher wages, salaries and employment. Customs import duties fell <strong>$1.7 billion</strong> over the seven months, even though they jumped <strong>55.9%</strong> in October alone. On the spending side, Old Age Security rose <strong>5.8%</strong> to <strong>$50.3 billion</strong>, and direct program expenses rose <strong>6.8%</strong>.</p>

<h2>Did lower interest rates cut Ottawa's debt costs? No.</h2>
<p>Public debt charges rose <strong>$3.0 billion (+9.5%)</strong> to <strong>$35.0 billion</strong> over the seven months, and <strong>10.4%</strong> in October alone. Finance Canada says the increase mainly reflects <em>"an increased stock of marketable bonds with higher average effective interest rates,"</em> plus higher interest on pension obligations and inflation adjustments on Real Return Bonds. Lower short-term interest rates on treasury bills only <em>"partly tempered"</em> the rise. In other words, cheaper short-term borrowing did not stop debt-servicing costs from growing.</p>

<h2>The data overlay: a smaller deficit, a bigger debt</h2>
<ul>
<li><strong>1. Interest-bearing debt up $83.4B in seven months:</strong> The Fiscal Monitor's balance sheet shows total interest-bearing debt at <strong>$2,076,818 million ($2.08 trillion)</strong> on <strong>Oct. 31, 2026</strong>, up from <strong>$1,993,369 million</strong> on <strong>March 31, 2026</strong> — an increase of <strong>$83,449 million</strong>. Marketable bonds alone rose <strong>$67.4 billion</strong> and treasury bills <strong>$15.9 billion</strong>.</li>
<li><strong>2. The accumulated deficit rose only $9.2B:</strong> Federal debt (the accumulated deficit) went from <strong>$1,306,114 million</strong> to <strong>$1,315,325 million</strong>, up <strong>$9,211 million</strong>. The gap exists because borrowing also funds items outside the deficit. Loans, investments and advances rose <strong>$42.7 billion</strong>, and non-budgetary transactions required <strong>$74.5 billion</strong> of cash. The government's financial requirement for April–October was <strong>$85.5 billion</strong> — far larger than the $11.0 billion budgetary deficit.</li>
<li><strong>3. Seven months is not the full year:</strong> The same Fiscal Monitor lists Budget 2026's projected 2026-27 budgetary deficit at <strong>$62,267 million ($62.3 billion)</strong>. The $11.0 billion booked so far is <strong>17.6%</strong> of that. Last year, the April–October deficit of $18.4 billion was 46.7% of the <strong>$39.3 billion</strong> final 2025-26 deficit.</li>
<li><strong>4. Deficits are back-loaded:</strong> Finance Canada notes that <em>"a large share of government spending is typically reported in the March Fiscal Monitor."</em> In 2025-26, March alone posted a <strong>$29.7 billion</strong> deficit, and November through March added <strong>$36.9 billion</strong> to the year-to-date shortfall. Year-end adjustments then lowered the annual result. So a smaller seven-month deficit does not guarantee a smaller full-year deficit.</li>
<li><strong>5. Per Canadian:</strong> Using <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216a-eng.htm" target="_blank" rel="noopener">Statistics Canada's</a> population estimate of <strong>41,859,936</strong> on Oct. 1, 2026, the seven-month deficit works out to about <strong>$262 per Canadian</strong>, versus about <strong>$439</strong> a year earlier. The $62.3 billion full-year projection is about <strong>$1,488 per Canadian</strong>. Interest-bearing debt equals about <strong>$49,614 per Canadian</strong>, and the accumulated deficit about <strong>$31,422</strong>.</li>
</ul>

<h2>What to watch next</h2>
<p>The November Fiscal Monitor will show whether the improvement held through the holiday season. The bigger test comes with the March figures, when much of the year's spending is typically recorded, and with the final 2026-27 results in the Public Accounts. Watch public debt charges too: they are growing faster than both revenues and program spending.</p>

<h2>Also today</h2>
<ul>
<li><strong>Canadian Blood Services responds to cybersecurity incident:</strong> Canadian Blood Services said it is responding to a cybersecurity incident and has shut down access to certain systems, but donor centres remain open, appointments are proceeding, and it has no evidence that any information has been misused (<a href="https://www.cbc.ca/news/canada/ottawa/canadian-blood-services-cybersecurity-incident-9.7473953" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Messy Christmas weather across parts of Canada:</strong> Heavy rain, strong winds and snow squalls hit parts of the country over Christmas, with flooding concerns in Ottawa, snow on the Coquihalla and Sea-to-Sky highways, and possible power outages in P.E.I., while storms disrupted more than 1,000 flights in the U.S. (<a href="https://www.cbc.ca/news/canada/christmas-weather-canada-us-9.7474197" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Air Canada plane clips Auckland-bound flight at YVR:</strong> An Air New Zealand flight from Vancouver to Auckland was cancelled after an Air Canada jet pushing back from its gate made wingtip contact with it on Wednesday; no injuries were reported (<a href="https://www.cbc.ca/news/canada/british-columbia/vancouver-flight-to-new-zealand-cancelled-following-contact-made-9.7474094" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Health Canada warns about contaminated online peptides:</strong> Health Canada warned consumers not to use unauthorized injectable peptides sold online after lab tests found bacteria or fungus, including <strong>1,618 units</strong> seized in Edmonton linked to TGM Pure Peptides, and confirmed it opened a compliance case into a London, Ont., peptide store after denying claims that it had raided the shop (<a href="https://recalls-rappels.canada.ca/en/alert-recall/health-canada-warns-about-contaminated-unauthorized-injectable-drugs-seized-tgm-pure" target="_blank" rel="noopener">Health Canada</a>; <a href="https://www.cbc.ca/news/canada/london/london-peptide-store-health-canada-9.7474384" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Flu and COVID-19 rising together over the holidays:</strong> Experts told Global News that influenza and COVID-19 are rising at the same time and starting to peak across Canada, while new <a href="https://globalnews.ca/news/12206348/long-covid-guidelines-cmaj/" target="_blank" rel="noopener">CMAJ guidelines</a> on preventing long COVID recommend masking, vaccination and indoor ventilation to prevent infection (<a href="https://globalnews.ca/news/12206158/flu-covid-risks-holidays-2026/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>HelloFresh says AI cyberattack accessed some customer data:</strong> HelloFresh said unauthorized actors used AI-powered methods to access some customer information, possibly including names, contact details, addresses and order information (<a href="https://globalnews.ca/news/12205710/hellofresh-ai-security-incident-customer-info/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>Carney's Christmas message stresses unity:</strong> In his Christmas Day message, Prime Minister Mark Carney said Canadians know they are <em>"stronger together,"</em> highlighting compassion and community after a year marked by the trade war with the United States (<a href="https://www.cbc.ca/news/canada/carney-christmas-message-9.7474801" target="_blank" rel="noopener">CBC News</a>).</li>
</ul>
`
  },
  {
    title: "Bank of Canada Confirms Holiday Cash-Withdrawal Surge as Notes in Circulation Hit a Record $127.5B — While 78% of Canadians Keep Zero Emergency Cash at Home",
    slug: "bank-canada-confirms-holiday-cash-withdrawal-surge-2026",
    date: "December 24, 2026",
    category: "News",
    readTime: "4 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-24.webp",
    chartType: 'bar',
    chartTitle: "Bank of Canada notes in circulation, mid-December 2019–2026 ($ billions, weekly B2 series V36625)",
    chartData: [
      { name: "Dec 2019", value: 91.5 },
      { name: "Dec 2020", value: 105.2 },
      { name: "Dec 2021", value: 113.0 },
      { name: "Dec 2022", value: 116.9 },
      { name: "Dec 2023", value: 117.3 },
      { name: "Dec 2024", value: 119.9 },
      { name: "Dec 2025", value: 122.8 },
      { name: "Dec 2026", value: 127.5 },
    ],
    excerpt: "The Bank of Canada confirmed Wednesday that physical cash withdrawals have climbed 'over and above regular holiday demand' after Ottawa's 72-hour cyberattack checklist — leaving some TD and Desjardins branches temporarily short on bills. Our check of Bank of Canada data shows why branches were caught off guard: notes in circulation were already at a record $127.5B, Christmas week normally adds $1.0B–$1.6B in seven days, and 78% of Canadians keep zero emergency cash at home.",
    content: `
<p><strong>TL;DR:</strong> The <strong>Bank of Canada</strong> acknowledged on Wednesday evening that demand for physical cash has surged <em>"over and above regular holiday demand"</em> after Ottawa advised Canadians on Dec. 15 to keep <strong>72 hours of cash on hand</strong> — specifically small bills — in case AI-fuelled cyberattacks disrupt digital payments. Some bank branches and ATMs (including <strong>TD</strong> and <strong>Desjardins</strong> locations) temporarily ran low on cash or imposed withdrawal limits, especially on <strong>$5 and $10 bills</strong>. Our check of two primary Bank of Canada datasets shows why a routine preparedness tip created branch bottlenecks right before Christmas: physical notes in circulation were already at an <strong>all-time record $127.51 billion</strong> on Dec. 16, the final week before Christmas normally pulls an extra <strong>$1.0 billion to $1.6 billion</strong> out of the system on its own, and <strong>78% of Canadians keep zero emergency cash at home</strong>.</p>

<h2 id="boc-cash-withdrawal-rush-record-notes">What happened at Canadian banks this week</h2>
<ul>
<li><strong>The central bank's confirmation:</strong> In a statement reported by <a href="https://globalnews.ca/news/12205141/canada-bank-withdrawal-advice/" target="_blank" rel="noopener">Global News</a> on Wednesday night, the Bank of Canada confirmed withdrawals are running above seasonal norms and said it is working with financial institutions to deliver more bills — emphasizing it <em>"has adequate cash on hand to meet this increased demand."</em></li>
<li><strong>Branch and ATM bottlenecks:</strong> <a href="https://www.cbc.ca/news/canada/canadian-bank-cash-shortages-9.7473491" target="_blank" rel="noopener">CBC News</a> and Global News reported temporary cash shortages, withdrawal limits, and missing $5 and $10 bills at some branches and ATMs, including Desjardins locations in Quebec on Sunday and Monday evenings and a TD branch in Fraserville, Ont., before restocking resumed.</li>
<li><strong>The two-step messaging spark:</strong> Ottawa published its "digital disruptions" checklist on <strong>Dec. 15 at 11 a.m. ET</strong> — giving major banks only a few hours' notice in an embargoed morning briefing, according to a Finance official cited by Global News. Days later, the <strong>Canada Deposit Insurance Corporation (CDIC)</strong> posted that deposit insurance does not cover losses from cyberattacks or fraud, sparking confusion until CDIC apologized and Finance Minister François-Philippe Champagne reiterated that Ottawa stands behind Canadian deposits.</li>
<li><strong>Illiquidity vs. insolvency:</strong> University of Waterloo finance professor James Thompson and C.D. Howe Institute fellow Don Drummond both told CBC and Global News there is <strong>no solvency risk</strong> to Canada's banks. Branches simply stock tills and ATMs for normal daily demand — so a sudden spike takes up to 24 hours to restock from central vaults.</li>
</ul>

<h2>The data overlay: why this week was a perfect cash-supply pinch</h2>
<p>Wire coverage notes that Canadians use less cash than they used to — but two official Bank of Canada datasets put exact numbers on why Ottawa's Dec. 15 checklist hit branches so hard during Christmas week:</p>
<ul>
<li><strong>1. Record cash already in circulation ($127.51B):</strong> According to the Bank of Canada's weekly balance sheet (<a href="https://www.bankofcanada.ca/rates/banking-and-financial-statistics/bank-of-canada-assets-and-liabilities-weekly-formerly-b2/" target="_blank" rel="noopener">Series V36625, Notes in Circulation</a>), total Canadian bank notes circulating reached an all-time high of <strong>$127,508 million ($127.51B)</strong> as of Wednesday, <strong>Dec. 16, 2026</strong> — up <strong>+$591 million (+0.47%)</strong> in a single week (ahead of the +$475M gain in the comparable week of 2025), up <strong>+$4.74 billion (+3.86%)</strong> year-over-year, and <strong>+43.4%</strong> above the 2019 annual average ($88.94B). Crucially, that Dec. 16 snapshot captured just <em>one day</em> after Ottawa's Dec. 15 announcement; next week's Dec. 23 balance sheet will reflect the full rush.</li>
<li><strong>2. The single biggest cash week of the year (+$1.0B to +$1.6B):</strong> Looking back across every December from 2019 through 2025 in Series V36625, the final seven days before Christmas consistently produce the year's sharpest cash surge — adding <strong>+$1.58 billion</strong> in Dec. 2025, <strong>+$1.17B</strong> in 2024, <strong>+$1.01B</strong> in 2023, <strong>+$1.07B</strong> in 2022, <strong>+$1.22B</strong> in 2021, <strong>+$1.25B</strong> in 2020, and <strong>+$1.56B</strong> in 2019. Layering an unexpected federal preparedness prompt onto that peak week strained branch delivery schedules.</li>
<li><strong>3. 78% of Canadians keep zero emergency cash at home:</strong> In the Bank of Canada's <a href="https://www.bankofcanada.ca/2026/08/staff-analytical-paper-2026-36/" target="_blank" rel="noopener">2025 Methods-of-Payment Survey Report</a> (Staff Analytical Paper 2026-36, released August 2026), only <strong>22% of Canadian adults</strong> reported keeping "other cash holdings" outside their wallet (such as at home or in a car) — less than half the <strong>53%</strong> who did in 2009. Among the 22% who hold home cash, the median stash is <strong>$200</strong>.</li>
<li><strong>4. Thin wallets and shrinking small-bill supply:</strong> The same BoC survey found <strong>24% of Canadians carry $0 cash</strong> in their wallet (down from 95% holding cash in 2009 to 76% in 2025), and among those who do carry cash, the <strong>median wallet holds just $70</strong> (mean $141). Point-of-sale cash use fell again in 2025 to <strong>18% of transaction volume</strong> and <strong>10% of transaction value</strong>, while contactless cards topped 60%. Meanwhile, the Bank of Canada notes that <strong>small denominations ($5 and $10 bills) have been declining in circulation</strong> as larger bills ($50s and $100s) grew — explaining why $5s and $10s vanished first when customers asked for small bills.</li>
</ul>

<h2>What to watch next</h2>
<p>The Bank of Canada's next weekly balance sheet release (covering Wednesday, <strong>Dec. 23, 2026</strong>) will show for the first time how much the cyberattack-preparedness rush pushed weekly bank note issuance above the typical <strong>+$1.2B to +$1.6B</strong> Christmas spike. For everyday Canadians, experts' advice remains practical: call ahead before withdrawing large sums or specific small denominations, and keep a modest emergency buffer on hand without mistaking a temporarily empty ATM for a bank failure.</p>

<h2>Also today</h2>
<ul>
<li><strong>IKEA Canada warns of third-party data breach:</strong> IKEA Canada notified customers that unauthorized actors accessed and downloaded personal information from <strong>Yopto</strong>, an external vendor managing product ratings and reviews on its Canadian and international websites (<a href="https://www.ctvnews.ca/sci-tech/article/ikea-canada-warns-customers-of-data-breach-involving-product-reviews/" target="_blank" rel="noopener">CTV News</a>).</li>
<li><strong>October GDP rebounds +0.2%:</strong> Following yesterday's preview, <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261223/dq261223a-eng.htm" target="_blank" rel="noopener">Statistics Canada</a> reported real GDP by industry rose <strong>0.2%</strong> in October — matching its advance estimate — as goods-producing industries jumped <strong>1.2%</strong> (led by mining, quarrying, and oil and gas extraction at +3.2%) while services slipped <strong>0.2%</strong>.</li>
<li><strong>Cohere completes Aleph Alpha merger:</strong> Toronto-based AI firm <a href="https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination" target="_blank" rel="noopener">Cohere</a> finalized its business combination with German sovereign-AI company Aleph Alpha after receiving regulatory approvals.</li>
<li><strong>Cowichan Nation proposes private-sale terms in Richmond land dispute:</strong> Quw'utsun Nation chiefs asked the B.C. Court of Appeal to reject the province's stay request over 325 hectares in South Richmond while offering not to enforce Aboriginal title on private land during the appeal if sales are made to B.C. or Canada at fair market value (<a href="https://globalnews.ca/news/12204920/cowichan-nation-limit-private-property-sales-richmond-land-dispute/" target="_blank" rel="noopener">Global News</a>).</li>
</ul>
`
  },
  {
    title: "Canada's October GDP Drops at 8:30 ET After September's Worst Slide Since 2022 — Even a +0.2% Rebound Barely Clears Q3",
    slug: "canadas-october-gdp-drops-8-30-et-2026",
    date: "December 23, 2026",
    category: "News",
    readTime: "4 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-23.webp",
    chartType: 'bar',
    chartTitle: "Canada monthly real GDP by industry, 2026 (% month-over-month, chained 2017 dollars SAAR)",
    chartData: [
      { name: "Jan", value: 0.03 },
      { name: "Feb", value: 0.19 },
      { name: "Mar", value: -0.12 },
      { name: "Apr", value: 0.64 },
      { name: "May", value: 0.41 },
      { name: "Jun", value: 0.47 },
      { name: "Jul", value: 0.00 },
      { name: "Aug", value: 0.03 },
      { name: "Sep", value: -0.28 },
    ],
    excerpt: "Statistics Canada releases October 2026 GDP by industry (plus the November advance estimate) at 8:30 a.m. ET today, two weeks after the Bank of Canada hiked its policy rate to 2.75%. Our check of StatCan's monthly GDP series shows why the handoff into Q4 is tight: after a +1.53% spring burst, growth stalled in July and August before September's -0.3% drop left output 0.18% below its Q3 average.",
    content: `
<p><strong>TL;DR:</strong> Statistics Canada releases <strong>October 2026 GDP by industry</strong> — along with its preliminary November estimate and October payroll employment and job-vacancy figures — at <strong>8:30 a.m. ET today</strong>. It is the first hard read on fourth-quarter growth since the <a href="https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/" target="_blank" rel="noopener">Bank of Canada raised its policy rate to 2.75% on Dec. 9</a>. StatCan's advance estimate points to a <strong>+0.2%</strong> October rebound after September's <strong>−0.3%</strong> drop — the steepest monthly contraction since December 2022. Our check of StatCan's monthly GDP table shows even a +0.2% bounce only puts output <strong>0.02% above the Q3 average</strong>, while RBC Economics' <strong>+0.1%</strong> call would still leave October <strong>0.08% below Q3</strong>.</p>

<h2 id="gdp-october-2026-preview">What is releasing at 8:30 a.m. ET</h2>
<ul>
<li><strong>The headline number:</strong> Official October 2026 real GDP by industry (chained 2017 dollars, seasonally adjusted at annual rates) plus StatCan's early <strong>November 2026</strong> advance indicator.</li>
<li><strong>The starting line:</strong> In <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130b-eng.htm" target="_blank" rel="noopener">September 2026</a>, real GDP fell <strong>0.3%</strong> (−0.28% unrounded), pulled down by a <strong>1.0%</strong> drop in goods-producing industries — oil sands upgrading maintenance (−5.7%), petroleum refineries (−4.4%), wood products (−4.5%), motor vehicles (−4.3%) and machinery (−3.1%) amid U.S. tariffs — while services were essentially flat for a third straight month.</li>
<li><strong>Expectations:</strong> StatCan's <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130b-eng.htm" target="_blank" rel="noopener">preliminary October estimate</a> called for <strong>+0.2%</strong> growth on rebounds in oil and gas extraction and manufacturing, partly offset by weaker wholesale and retail trade (<a href="https://www.cbc.ca/news/business/armstrong-gdp-economy-canada-9.7467688" target="_blank" rel="noopener">CBC News</a>). <a href="https://www.actionforex.com/contributors/fundamental-analysis/664661-canadian-economy-stabilizes-in-october-but-q4-momentum-looks-soft/" target="_blank" rel="noopener">RBC Economics</a> expects a softer <strong>+0.1%</strong>, noting real manufacturing sales rose 1.1% and Alberta oil recovered, but wholesale volumes fell 1.5% (motor vehicles and parts −4.7%, machinery −3.1%) and retail volumes dropped 1.3%.</li>
<li><strong>Why it matters for rates and wallets:</strong> The Bank of Canada hiked 25 basis points in both October and December to reach <strong>2.75%</strong> after Q2 (+4.1% annualized) and Q3 (+2.2%) growth surprised to the upside. RBC warns a soft October print creates early downside risk to both its 1.0% Q4 forecast and the Bank of Canada's 0.8% Q4 projection.</li>
</ul>

<h2>Our data check: the Q2 surge hit a wall in July</h2>
<table>
<thead><tr><th>2026 monthly real GDP (all industries)</th><th>Level ($M, 2017 SAAR)</th><th>Monthly change</th><th>Gap vs. Q3 average ($2,387,545M)</th></tr></thead>
<tbody>
<tr><td>March 2026 (end of Q1)</td><td>$2,353,326</td><td>−0.12%</td><td>−1.43%</td></tr>
<tr><td>April 2026</td><td>$2,368,453</td><td><strong>+0.64%</strong></td><td>−0.80%</td></tr>
<tr><td>May 2026</td><td>$2,378,052</td><td><strong>+0.41%</strong></td><td>−0.40%</td></tr>
<tr><td>June 2026 (end of Q2)</td><td>$2,389,284</td><td><strong>+0.47%</strong></td><td>+0.07%</td></tr>
<tr><td>July 2026</td><td>$2,389,336</td><td>+0.00%</td><td>+0.07%</td></tr>
<tr><td>August 2026 (2026 peak)</td><td>$2,390,036</td><td>+0.03%</td><td>+0.10%</td></tr>
<tr><td><strong>September 2026 (actual)</strong></td><td><strong>$2,383,264</strong></td><td><strong>−0.28% (−0.3%)</strong></td><td><strong>−0.18%</strong></td></tr>
<tr><td><em>October if +0.1% (RBC forecast)</em></td><td><em>$2,385,647</em></td><td><em>+0.10%</em></td><td><em>−0.08%</em></td></tr>
<tr><td><em>October if +0.2% (StatCan advance)</em></td><td><em>$2,388,031</em></td><td><em>+0.20%</em></td><td><em>+0.02%</em></td></tr>
</tbody>
</table>
<p><em>Source: Statistics Canada, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3610043401" target="_blank" rel="noopener">table 36-10-0434-01</a>, monthly GDP at basic prices (chained 2017 dollars, SAAR). Percentage changes, Q3 average and October scenario levels are CDI calculations.</em></p>

<ul>
<li><strong>All of 2026's gain came in one quarter:</strong> Between March and June, real GDP jumped <strong>$36.0 billion</strong> (+1.53%) in three consecutive strong months. Since June, monthly output has gone nowhere — flat in July (+0.00%), barely up in August (+0.03%), and down in September (−0.28%).</li>
<li><strong>A tight Q4 handoff:</strong> Because September finished <strong>$4.28 billion</strong> (−0.18%) below the Q3 average, October needs a +0.2% rebound just to get back to flat against Q3 (+0.02%). Anything softer puts pressure on November and December to carry Q4.</li>
<li><strong>Services carried the economy while manufacturing stalled:</strong> From December 2024 to September 2026, <strong>services-producing industries grew +2.82%</strong> ($1,746.8B to $1,796.0B), more than double <strong>goods-producing industries (+1.37%)</strong>. Over that same tariff-era stretch, <strong>manufacturing is down −0.40%</strong> ($204.4B to $203.6B), while <strong>oil and gas extraction is down −2.84% year-over-year</strong> after four straight monthly declines into September.</li>
<li><strong>What to watch at 8:30 a.m.:</strong> Whether oil sands and manufacturing rebound cleanly enough to offset weak wholesale and retail volumes — and whether the November advance estimate shows Q4 regaining momentum or stalling out.</li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Pentagon bars Canada from two exercises:</strong> The U.S. excluded Canada from two low-level military exercises following Pentagon criticism of Ottawa's defence spending; Canada's operations commander said the impact was minimal and Defence Minister David McGuinty called Washington's threats political rhetoric (<a href="https://www.cbc.ca/news/politics/canada-us-military-exercises-pentagon-ban-9.7472232" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Cyberattacks hit Blood Services and Alberta:</strong> Canadian Blood Services shut down an online system after a cybersecurity breach, while Alberta government portals and digital systems went offline in the wake of a cyberattack that may affect about 350,000 Albertans (<a href="https://www.theglobeandmail.com/canada/article-canadian-blood-services-cybersecurity-breach/" target="_blank" rel="noopener">Globe and Mail</a>, <a href="https://www.cbc.ca/news/canada/calgary/alberta-cyberattack-credit-monitoring-data-9.7468879" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Holiday winter storms:</strong> Winter storms across Canada — including a daily December snowfall record in Calgary and special weather statements across southern Ontario and Ottawa — are threatening pre-Christmas travel (<a href="https://www.theglobeandmail.com/" target="_blank" rel="noopener">Globe and Mail</a>, <a href="https://globalnews.ca/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>Food banks become permanent:</strong> The Globe and Mail examined how food banks, once meant as a stopgap, have become a permanent institution in Canada after usage more than doubled since 2019 (<a href="https://www.theglobeandmail.com/" target="_blank" rel="noopener">Globe and Mail</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/airport-workers-protest-privatization-canadas-four-2026/">Airport workers protest privatization at Canada's four biggest airports — those four handled 70.7% of Canada's air passengers in 2025</a>.</li>
</ul>
<p><em>This post is for information only and is not financial or business advice.</em></p>
`,
  },
  {
    title: "Airport Workers Protest Privatization at Canada's Four Biggest Airports — Those Four Handled 70.7% of Canada's Air Passengers in 2025",
    slug: "airport-workers-protest-privatization-canadas-four-2026",
    date: "December 22, 2026",
    category: "News",
    readTime: "4 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-22.webp",
    chartType: 'bar',
    chartTitle: "Share of passengers enplaned and deplaned in Canada at Pearson, Vancouver, Montreal-Trudeau and Calgary (%, 2015–2025)",
    chartData: [
      { name: "2015", value: 66.5 },
      { name: "2016", value: 67.4 },
      { name: "2017", value: 68.1 },
      { name: "2018", value: 68.2 },
      { name: "2019", value: 68.6 },
      { name: "2020", value: 66.2 },
      { name: "2021", value: 65.4 },
      { name: "2022", value: 70.0 },
      { name: "2023", value: 70.7 },
      { name: "2024", value: 70.9 },
      { name: "2025", value: 70.7 },
    ],
    excerpt: "Airport workers rallied at Toronto Pearson, Montreal-Trudeau, Calgary and Vancouver against Ottawa's plan to lease operations of the four largest airports to private investors for 40 to 50 years. Our data check of StatCan's airport figures: those four airports handled 112.3 million passengers in 2025, 70.7% of all passengers enplaned and deplaned in Canada.",
    content: `
<p><strong>TL;DR:</strong> Airport workers, unions and community groups protested at four of Canada's busiest airports on Monday — Toronto Pearson, Montreal-Trudeau, Calgary and Vancouver — against the federal plan to hand long-term control of airport operations to private investors, <a href="https://www.cbc.ca/news/canada/montreal/federal-privatization-plan-canadian-airports-protests-9.7470593" target="_blank" rel="noopener">CBC News and The Canadian Press reported</a>. Our check of Statistics Canada's airport data: those four airports handled <strong>112.3 million</strong> passengers enplaned and deplaned in 2025, or <strong>70.7%</strong> of the 158.9 million recorded across Canada.</p>

<h2 id="airport-privatization-protests-four-airports-71-percent">What happened</h2>
<ul>
<li><strong>A day of action at four airports:</strong> Unifor, Canada's largest private-sector union, said airport workers and community organizations demonstrated at Pearson, Montreal-Trudeau, Calgary and Vancouver. "We need to make sure that the travelling public … knows what their federal government is proposing," said Tammy Moore, chairperson of the union's aviation council. She said the rallies aimed to raise awareness and did not disrupt flights or travellers (CBC News).</li>
<li><strong>The plan:</strong> Prime Minister Mark Carney said earlier this year that he wants private investors to manage the four largest airports for lease periods of 40 to 50 years, while oversight and ownership would remain with the federal government. In September he said private investment would "unlock their true value," bringing Ottawa tens of billions of dollars that could be reinvested in regional airports and infrastructure.</li>
<li><strong>Moving ahead:</strong> Measures in the Liberals' budget implementation act, <a href="https://www.cbc.ca/news/politics/airport-privatization-oversight-measures-9.7463854" target="_blank" rel="noopener">reported by The Canadian Press on Dec. 16</a>, would let the government direct airport authorities "to do or refrain from doing anything" necessary for the transition to a private investment model.</li>
<li><strong>The current model:</strong> Commercial airports in Canada are owned by the government and run by not-for-profit authorities that lease them. Those authorities paid <strong>$556 million</strong> in rent to Ottawa last year, according to the Canadian Airports Council, as cited by CBC.</li>
</ul>

<h2>What it could mean for travellers and workers</h2>
<ul>
<li><strong>Costs:</strong> Moore argued privatization will drive up travel prices: "The investors are in it to make money," she said, suggesting airports might charge airlines more to land and take off, offer more expensive food or look for cheaper labour. A Canadian Labour Congress report estimated airports would need to generate 15 to 20% more revenue to provide competitive returns for private investors (CBC News).</li>
<li><strong>Jobs and regional flights:</strong> The union also warned of possible job losses and cuts to flights between smaller, regional airports.</li>
<li><strong>The other side:</strong> Carney has said part of the money raised could reduce traveller expenses at regional hubs. An Australian commission cited by CBC found passengers there saw increased costs after privatization, but most major airports kept "good" ratings in passenger surveys.</li>
</ul>

<h2>Our data check: how much of Canada's air traffic runs through the four airports</h2>
<table>
<thead><tr><th>Passengers enplaned and deplaned, 2025</th><th>Passengers</th><th>Share of Canada</th><th>Change vs. 2019</th><th>Domestic</th><th>To/from U.S.</th><th>Other international</th></tr></thead>
<tbody>
<tr><td><strong>Toronto Pearson</strong></td><td>45,998,881</td><td><strong>28.9%</strong></td><td>−6.5%</td><td>35.7%</td><td>24.9%</td><td>39.3%</td></tr>
<tr><td><strong>Vancouver</strong></td><td>26,013,167</td><td>16.4%</td><td>+1.1%</td><td>49.3%</td><td>23.3%</td><td>27.4%</td></tr>
<tr><td><strong>Montreal-Trudeau</strong></td><td>21,531,258</td><td>13.5%</td><td>+10.0%</td><td>29.6%</td><td>21.3%</td><td>49.0%</td></tr>
<tr><td><strong>Calgary</strong></td><td>18,803,183</td><td>11.8%</td><td>+9.3%</td><td>67.0%</td><td>19.5%</td><td>13.5%</td></tr>
<tr><td><strong>Four airports combined</strong></td><td><strong>112,346,489</strong></td><td><strong>70.7%</strong></td><td>+0.6%</td><td>43.0%</td><td>23.0%</td><td>34.1%</td></tr>
<tr><td>All other Canadian airports</td><td>46,565,412</td><td>29.3%</td><td>−8.9%</td><td>—</td><td>—</td><td>—</td></tr>
<tr><td><strong>Canada</strong></td><td>158,911,901</td><td>100%</td><td>−2.4%</td><td>55.6%</td><td>18.5%</td><td>25.9%</td></tr>
</tbody>
</table>
<p><em>Source: Statistics Canada, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2310025301" target="_blank" rel="noopener">table 23-10-0253-01</a>, airport activity. Shares and percentage changes are CDI calculations. Passengers are counted each time they board or leave a plane, so a connecting passenger can be counted more than once.</em></p>

<ul>
<li><strong>Seven in ten passengers:</strong> The four airports slated for private concessions handled <strong>70.7%</strong> of all passengers enplaned and deplaned in Canada in 2025. Their share was 68.6% in 2019 and has stayed around 70% to 71% since 2022, so the decision covers the bulk of Canadian air travel.</li>
<li><strong>Pearson is the biggest piece:</strong> Toronto Pearson alone accounted for <strong>28.9%</strong> of national passenger traffic, but it is also the only one of the four still below its pre-pandemic level, at <strong>6.5%</strong> under 2019. Montreal-Trudeau (+10.0%) and Calgary (+9.3%) are well above 2019, and Vancouver is 1.1% above.</li>
<li><strong>Four different airports:</strong> The route mix varies widely. Calgary's traffic is <strong>67.0%</strong> domestic, while Montreal-Trudeau's is <strong>49.0%</strong> international flights outside the U.S. Any change in fees or airline charges would land differently depending on who flies through each airport.</li>
<li><strong>Caveat:</strong> Passenger counts show how many travellers pass through these airports, not what privatization would do to fares or fees. StatCan's figures are for 2025, the latest full year available.</li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Cyberattack preparedness:</strong> CBC answered readers' questions about preparing for a cyberattack after Ottawa advised Canadians to make a plan, while Conservative Leader Pierre Poilievre said the Liberals' messaging "caused more panic and fear" (<a href="https://www.cbc.ca/news" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>C-39 becomes law:</strong> The Building Canada Strong Act received royal assent despite opposition from First Nations leaders, who pledged to keep fighting it (<a href="https://www.cbc.ca/news" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Black Hawk deal cleared:</strong> The U.S. Congress cleared a Black Hawk helicopter sale to Canada, a package Global News valued at $1.8 billion, after a trade-war delay (<a href="https://globalnews.ca/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>Coming Wednesday:</strong> Statistics Canada releases October GDP by industry on Dec. 23.</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/no-snow-no-lifts-ontario-ski-hills-2026/">No snow, no lifts: Ontario ski hills sit idle before Christmas</a>.</li>
</ul>
<p><em>This post is for information only and is not financial or business advice.</em></p>
`,
  },
  {
    title: "No Snow, No Lifts: Ontario Ski Hills Sit Idle Before Christmas — Last Poor-Snow Season, Ontario Ski Revenue Fell 7.7%",
    slug: "no-snow-no-lifts-ontario-ski-hills-2026",
    date: "December 21, 2026",
    category: "News",
    readTime: "4 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-21.webp",
    chartType: 'bar',
    chartTitle: "Operating revenue of skiing facilities ($ millions): Canada and Ontario, 2019–2025",
    chartData: [
      { name: "Canada 2023", value: 1511.7 },
      { name: "Canada 2024", value: 1460.3 },
      { name: "Canada 2025", value: 1645.2 },
      { name: "Ontario 2023", value: 179.8 },
      { name: "Ontario 2024", value: 166.0 },
      { name: "Ontario 2025", value: 198.6 },
    ],
    excerpt: "Days before Christmas, Mount St. Louis Moonstone north of Barrie still hasn't opened and its staff of almost 600 haven't been paid, after the second-warmest fall on record. Our data check of StatCan's ski-industry figures: the last poor-snow season cut Ontario ski-facility revenue 7.7%, more than double the 3.4% national drop.",
    content: `
<p><strong>TL;DR:</strong> A warm, snowless start to winter has left ski hills in Ontario idle days before Christmas. At Mount St. Louis Moonstone near Coldwater, north of Barrie, all 12 lifts sat idle on Sunday and the resort has yet to welcome its first skiers of a season that usually starts in late November or early December, <a href="https://www.ctvnews.ca/climate-and-environment/article/a-tough-christmas-for-workers-at-an-ontario-ski-resort-all-12-lifts-sit-idle/" target="_blank" rel="noopener">CTV News reported Sunday night</a>. Our check of Statistics Canada's ski-industry data: the last season with poor snow conditions (2023/24) cut Ontario ski-facility revenue by <strong>7.7%</strong>, more than double the <strong>3.4%</strong> national decline.</p>

<h2 id="warm-december-ski-resorts-idle">What happened</h2>
<ul>
<li><strong>Mud instead of snow:</strong> General manager Robert Huter dug his boot into a patch of snow on Sunday and kicked up mud: "It's half grass, a little bit of mud mixed in it." He said the resort would normally have 2,500 to 3,000 people on the property this close to Christmas, with at least half the terrain open (CTV News).</li>
<li><strong>The second-warmest fall on record:</strong> Environment and Climate Change Canada climatologist David Phillips compared this fall's temperatures with nearly 80 years of national records: "It turned out to be the second-warmest fall on record, so nature didn't get the email" (CTV News).</li>
<li><strong>A mild winter ahead:</strong> Environment Canada expects above-normal temperatures from December through February across much of the country, partly because of a very strong El Niño. "Winter is not cancelled," Phillips said, "but the problem is it'll be short-lived."</li>
<li><strong>Snowmaking is the stopgap:</strong> Mount St. Louis Moonstone ran 250 snow guns over 36 hours and hopes to open on Boxing Day or Dec. 27. In Haliburton, Winterdance Dogsled Tours refunded about $10,000 of business in one week and says December bookings are down about 50% from the same time in the last two years.</li>
</ul>

<h2>What it means for workers and winter businesses</h2>
<ul>
<li><strong>Unpaid seasonal staff:</strong> "We have a staff of almost 600 people, so those people have not been earning any paycheques," Huter told CTV. "And so that's going to make a tough Christmas for them."</li>
<li><strong>The holidays carry the season:</strong> "Christmas represents a large portion of the year, and if we don't have Christmas, we put ourselves in a bit of a hole," Huter said.</li>
<li><strong>Beyond the slopes:</strong> Ice-fishing operators on Lake Simcoe are also waiting for ice; one Innisfil outfitter is taking bookings for early February. A Toronto retail analyst told CTV that ski resorts plus winter clothing and equipment sales add up to a market of "over $5 billion," and that some retailers have already marked down coats and boots.</li>
</ul>

<h2>Our data check: what a poor-snow season did last time</h2>
<table>
<thead><tr><th>Skiing facilities, operating revenue</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
<tbody>
<tr><td><strong>Canada</strong></td><td>$1,302.5M</td><td>$1,511.7M</td><td>$1,460.3M (<strong>−3.4%</strong>)</td><td>$1,645.2M (+12.7%)</td></tr>
<tr><td><strong>Ontario</strong></td><td>$165.6M</td><td>$179.8M</td><td>$166.0M (<strong>−7.7%</strong>)</td><td>$198.6M (+19.6%)</td></tr>
<tr><td>Quebec</td><td>$376.7M</td><td>$426.7M</td><td>$407.1M (−4.6%)</td><td>$466.3M (+14.5%)</td></tr>
<tr><td>British Columbia</td><td>$508.3M</td><td>$580.1M</td><td>$562.1M (−3.1%)</td><td>$616.3M (+9.6%)</td></tr>
<tr><td>Alberta</td><td>$218.3M</td><td>$282.5M</td><td>$282.0M (−0.2%)</td><td>$315.3M (+11.8%)</td></tr>
</tbody>
</table>
<p><em>Source: Statistics Canada, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2110005701" target="_blank" rel="noopener">table 21-10-0057-01</a>, skiing facilities (NAICS 713920). Percentage changes are CDI calculations.</em></p>

<ul>
<li><strong>Ontario fell hardest:</strong> StatCan says the 2023/24 ski season saw Canadian operators post lower revenues "amid poor snow conditions." In the 2024 data, national ski-facility revenue fell <strong>$51.4 million (−3.4%)</strong>, while Ontario's fell <strong>$13.8 million (−7.7%)</strong> — more than double the national rate. Skier visits fell to 17.9 million that season, according to the Canadian Ski Council figures cited by StatCan.</li>
<li><strong>The rebound was strong, too:</strong> With skier visits recovering to 19.5 million in 2024/25, revenue rose <strong>12.7%</strong> nationally to <strong>$1.6 billion</strong> in 2025 and <strong>19.6%</strong> in Ontario to <strong>$198.6 million</strong>. Ontario accounted for 12.1% of national ski-facility revenue in 2025.</li>
<li><strong>Wages are a big slice:</strong> Salaries, wages, commissions and benefits at Canadian ski facilities totalled <strong>$606.9 million</strong> in 2025, or <strong>36.9%</strong> of operating revenue (35.3% in Ontario). When lifts don't run, labour is one of the costs operators can hold back — which is why seasonal staff feel a late start first.</li>
<li><strong>Caveat:</strong> StatCan's figures are annual and cover facilities' whole fiscal picture, so a single year's change reflects more than snow (prices, visits and pandemic closures in 2020–2021 also matter). They show how sensitive the industry has been to a poor season, not a forecast for 2026/27.</li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Newfoundland storm:</strong> A winter storm knocked out power to more than <strong>3,000 customers</strong> near Gander and closed schools in central and western Newfoundland, with 40 to 70 cm of snow forecast for central Newfoundland and gusts up to 140 km/h on parts of the southern Avalon (<a href="https://www.cbc.ca/news/canada/newfoundland-labrador/winter-storm-knocks-out-power-and-closes-schools-in-central-and-western-newfoundland-9.7469928" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Temporary residents and removals:</strong> Advocates say the Canada Border Services Agency is pursuing out-of-status temporary residents more aggressively as Ottawa works toward its goal of cutting temporary residents to 5% of the population by the end of 2027; temporary residents were 6.5% of the population, and nearly 1.94 million study, work and visitor permits are slated to expire by the end of 2026 (<a href="https://www.thestar.com/news/canada/temporary-residents-in-canada-without-status-surprised-by-unusually-aggressive-removal-efforts/article_6a16fc6f-ddc1-48e3-b0ff-87742ed4120a.html" target="_blank" rel="noopener">Toronto Star</a>).</li>
<li><strong>Keystone XL claim dismissed:</strong> An international tribunal dismissed Alberta's claim for at least <strong>$1.6 billion</strong> over the cancelled Keystone XL pipeline, and Alberta must pay the U.S. State Department <strong>US$1.6 million</strong> in legal fees (<a href="https://www.cbc.ca/news/canada/calgary/bakx-kxl-alberta-icsid-keystone-xl-nafta-9.7469859" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/asking-rents-fell-4-1-across-canada-2026/">Asking rents fell 4.1% across Canada — but tenants are paying 5.6% more</a>.</li>
</ul>
<p><em>This post is for information only and is not financial or business advice.</em></p>
`,
  },
  {
    title: "Asking Rents Fell 4.1% Across Canada — but Tenants Are Paying 5.6% More. Here's Why",
    slug: "asking-rents-fell-4-1-across-canada-2026",
    date: "December 20, 2026",
    category: "News",
    readTime: "4 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-20.webp",
    chartType: 'bar',
    chartTitle: "Asking vs. paid rent for a 2-bedroom apartment, all CMAs ($ per month, Q3 of each year)",
    chartData: [
      { name: "Asking Q3 2023", value: 2210 },
      { name: "Paid Q3 2023", value: 1370 },
      { name: "Asking Q3 2025", value: 2220 },
      { name: "Paid Q3 2025", value: 1620 },
      { name: "Asking Q3 2026", value: 2130 },
      { name: "Paid Q3 2026", value: 1710 },
    ],
    excerpt: "Statistics Canada says the average asking rent for a vacant two-bedroom fell 4.1% to $2,130 in Q3 2026, while the average rent tenants actually paid rose 5.6% to $1,710. Our data check of the full StatCan series: the gap between the two is now $420 a month, the smallest since 2019 — less than half its $860 peak.",
    content: `
<p><strong>TL;DR:</strong> Rents in Canada are moving in two directions at once. In the third quarter of 2026, the average <strong>asking rent</strong> for a two-bedroom apartment across Canada's census metropolitan areas fell <strong>4.1% to $2,130</strong> a month — but the average <strong>paid rent</strong> (what current tenants actually pay) rose <strong>5.6% to $1,710</strong>, according to Statistics Canada's Quarterly Rent Statistics (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216c-eng.htm" target="_blank" rel="noopener">The Daily, Dec. 16</a>), a split <a href="https://www.ctvnews.ca/business/real-estate/article/asking-rents-are-falling-across-canada-but-tenants-are-paying-more-heres-why/" target="_blank" rel="noopener">CTV News explained Saturday night</a>. Our check of the full StatCan table: the gap between asking and paid rent is now <strong>$420 a month</strong>, the smallest in the series going back to 2019 and less than half its <strong>$860</strong> peak in late 2023.</p>

<h2 id="asking-rents-down-tenants-pay-more">What happened</h2>
<ul>
<li><strong>Listings got cheaper:</strong> Average asking rent for a two-bedroom fell or was unchanged year over year in <strong>31 of 40 CMAs</strong> and rose in 9. The biggest drops were in Kelowna (-9.7%), Calgary (-8.0%), Sherbrooke (-5.7%), Abbotsford–Mission (-5.3%) and Montréal (-5.2%).</li>
<li><strong>Tenants paid more anyway:</strong> Average paid rent for a two-bedroom rose in <strong>all 17 CMAs</strong> where StatCan could release city-level paid-rent data, led by Montréal (+11.3%), Saguenay (+9.5%), London (+8.2%), Regina (+8.2%) and Kingston (+7.2%).</li>
<li><strong>Why both can be true:</strong> Asking rent is the advertised price of vacant units on listing platforms; paid rent is what existing tenants pay under leases signed months or years ago. Rent-control caps (Ontario's 2026 guideline is 2.1%, per CTV) and turnover mean long-time tenants are slowly catching up to a market that peaked in 2023.</li>
<li><strong>Why listings are falling:</strong> CMHC says government financing and municipal incentives spurred rental construction, with new apartments arriving just as population growth slowed, while unsold condos in Toronto and Vancouver are being listed for rent (CTV News).</li>
</ul>

<h2>Our data check: the asking–paid gap is the smallest since 2019</h2>
<table>
<thead><tr><th>Period (two-bedroom apartments, all CMAs)</th><th>Asking rent</th><th>Paid rent</th><th>Gap (asking − paid)</th></tr></thead>
<tbody>
<tr><td>Q3 2019</td><td>$1,630</td><td>$1,120</td><td>$510 (45.5%)</td></tr>
<tr><td>Q3 2022</td><td>$2,020</td><td>$1,270</td><td>$750 (59.1%)</td></tr>
<tr><td>Q3 2023</td><td>$2,210</td><td>$1,370</td><td>$840 (61.3%)</td></tr>
<tr><td>Q4 2023 (peak gap)</td><td>$2,250</td><td>$1,390</td><td><strong>$860 (61.9%)</strong></td></tr>
<tr><td>Q3 2025</td><td>$2,220</td><td>$1,620</td><td>$600 (37.0%)</td></tr>
<tr><td><strong>Q3 2026</strong></td><td><strong>$2,130</strong></td><td><strong>$1,710</strong></td><td><strong>$420 (24.6%)</strong></td></tr>
</tbody>
</table>
<p><em>Source: Statistics Canada, Quarterly Rent Statistics, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=4610009201" target="_blank" rel="noopener">table 46-10-0092-01</a> (experimental estimates, produced with CMHC). Gap percentages are CDI calculations.</em></p>

<ul>
<li><strong>Asking rents peaked, paid rents never stopped climbing:</strong> Average asking rent hit a series high of <strong>$2,250</strong> in Q4 2023 and has since slipped to $2,130. Paid rent rose in every quarter of the series, from $1,120 in Q3 2019 to $1,710 today — so the gap closed from both ends.</li>
<li><strong>Two cities have flipped:</strong> In <strong>Calgary</strong>, existing tenants now pay an average of <strong>$1,900</strong> for a two-bedroom while new listings ask <strong>$1,850</strong>; in <strong>Regina</strong>, paid rent (<strong>$1,580</strong>) is also above asking rent (<strong>$1,470</strong>). A year ago, asking rent was 11.0% above paid rent in Calgary.</li>
<li><strong>The biggest gaps are narrowing fastest in some cities:</strong> In Montréal, asking rent was 55.6% higher than paid rent a year ago and is now 32.6% higher. In London, the gap shrank from 34.7% to 18.2%.</li>
<li><strong>Not everywhere is cooling:</strong> Asking rents jumped <strong>18.6%</strong> in St. John's and <strong>14.4%</strong> in Saint John, the two largest increases among CMAs.</li>
</ul>

<h2>What it means for renters</h2>
<ul>
<li><strong>Movers have leverage they didn't have in 2023:</strong> With more supply and softer listings, some landlords are cutting asking rents or offering incentives such as two months' free rent, realtors told CTV.</li>
<li><strong>Staying put doesn't guarantee a deal:</strong> Paid rents are still rising, so tenants who signed at the 2023–2024 peak may be paying close to — or more than — what comparable units now list for. StatCan cautions that asking and paid rents can also differ because of unit age, location and what the rent includes.</li>
<li><strong>Watch the trend, not one quarter:</strong> StatCan's Quarterly Rent Statistics are experimental and subject to revision, and some 2025 asking-rent estimates were modelled because of missing data from one provider.</li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Alberta cyberattack estimate:</strong> The Alberta government says about <strong>350,000 people</strong> may be affected by the cyberattack on provincial systems revealed Dec. 16, and will offer credit monitoring; exposed data may include names, birthdates, addresses, health-care and social insurance numbers (<a href="https://www.cbc.ca/news/canada/calgary/alberta-cyberattack-credit-monitoring-data-9.7468879" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Carney defends Stellantis funding:</strong> In a year-end CTV interview, the prime minister defended <strong>$423 million</strong> in federal funding for Stellantis as a response to an "external shock" from U.S. tariffs, saying "there are not guarantees in the economy" (<a href="https://www.ctvnews.ca/politics/article/analysis-what-will-this-trade-war-cost-canadians/" target="_blank" rel="noopener">CTV News</a>). He also insisted Canadians support the Building Canada Strong Act (Bill C-39), pointing to byelection wins.</li>
<li><strong>Neurological disease burden:</strong> UBC research finds neurological diseases account for about <strong>1 in 6 deaths</strong> in Canada, with Parkinson's prevalence rising from an estimated 19,800 in 1990 to 98,400 in 2023 (<a href="https://www.ctvnews.ca/health/article/neurological-diseases-the-cause-of-around-1-in-6-deaths-in-canada-research/" target="_blank" rel="noopener">CTV News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/air-transat-warns-may-survive-12-months-2026/">Air Transat's parent warns it may not survive 12 months after a $358M loss — even as planes stayed 85% full</a>.</li>
</ul>
<p><em>This post is for information only and is not financial or housing advice.</em></p>
`,
  },
  {
    title: "Air Transat Warns It May Not Survive 12 Months After $358M Loss — Even as Planes Stayed 85% Full",
    slug: "air-transat-warns-may-survive-12-months-2026",
    date: "December 19, 2026",
    category: "News",
    readTime: "4 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-19.webp",
    chartType: 'bar',
    chartTitle: "Transat A.T. FY2026 financial shock ($ millions CAD, year ended Oct. 31, 2026)",
    chartData: [
      { name: "Jet Fuel Bill", value: 829 },
      { name: "Fed Loans Drawn", value: 400 },
      { name: "Free Cash Outflow", value: 362 },
      { name: "Net Loss", value: 358 },
      { name: "Fuel EBITDA Hit", value: 275 },
      { name: "Cash Left", value: 149 },
    ],
    excerpt: "Transat A.T. just issued a formal going-concern warning after posting a $357.9M annual loss and burning through $400M in federal emergency loans. Our data check shows demand wasn't the problem — revenue rose 2% and planes flew 84.8% full — it was an $829M jet fuel bill (+40%) that broke the math.",
    content: `
<p><strong>TL;DR:</strong> <strong>Transat A.T. Inc.</strong>, the Montreal-based parent of <strong>Air Transat</strong>, warned in year-end filings that there is "significant doubt" about its ability to continue as a going concern over the next 12 months after posting a <strong>$357.9 million</strong> annual net loss. The surprise in the numbers: planes weren't empty. Revenue rose <strong>2% to $3.48 billion</strong> and load factor held at <strong>84.8%</strong> — but an <strong>$829 million</strong> jet fuel bill (+40% year-over-year) wiped out operating profit and left just <strong>$149.4 million</strong> in cash after drawing every dollar of <strong>$400 million</strong> in federal emergency loans.</p>

<h2 id="air-transat-going-concern-358m-loss">What happened</h2>
<ul>
<li><strong>Formal survival warning:</strong> In its fiscal 2026 year-end filings (year ended Oct. 31, 2026), Transat A.T. (TSX: TRZ) disclosed that "a material uncertainty exists that may cast significant doubt about the Corporation's ability to continue as a going concern over the next twelve months" (<a href="https://www.cbc.ca/news/canada/montreal/transat-fuel-costs-9.7465717" target="_blank" rel="noopener">CBC News</a>, <a href="https://canadianaviationnews.ca/transat-a-t-inc-reports-results-for-the-fourth-quarter-of-fiscal-2026/" target="_blank" rel="noopener">Transat Q4 release</a>).</li>
<li><strong>Biggest loss since 2021:</strong> Transat lost <strong>$142.8 million</strong> in Q4 alone (vs. $12.5 million a year earlier) and <strong>$357.9 million</strong> ($8.75/share) for fiscal 2026 — compared with $241.9 million in net income in fiscal 2025, which had been boosted by a one-time $345.3 million debt-extinguishment gain.</li>
<li><strong>Federal lifelines maxed out:</strong> Transat has now fully drawn <strong>$400 million</strong> in federal emergency financing obtained over the past five months — <strong>$150 million</strong> under the Liquidity for Airline Sector Resilience Facility (LASR) and <strong>$250 million</strong> via the Canada Enterprise Emergency Funding Corporation (CEEFC/LEEFF).</li>
<li><strong>Buyout &amp; financing hunt:</strong> Management hired external financial advisors to solicit financing and strategic proposals, is in talks with federal and provincial governments, and saw TRZ shares drop 15% to <strong>$1.40</strong> — below any level seen during the pandemic.</li>
</ul>

<h2>Our data check: full planes, broken fuel math</h2>
<table>
<thead><tr><th>Metric (Fiscal Year Ended Oct. 31)</th><th>FY2025</th><th>FY2026</th><th>Change / Context</th></tr></thead>
<tbody>
<tr><td>Total revenue</td><td>$3,398.5M</td><td><strong>$3,480.3M</strong></td><td>+2.4% (despite -$146M Cuba suspension)</td></tr>
<tr><td>Traffic / Load factor</td><td>84.8%</td><td><strong>84.8%</strong> (88.0% Q4)</td><td>Traffic +4%, capacity +4%</td></tr>
<tr><td>Adjusted EBITDA</td><td>+$271.0M</td><td><strong>-$45.0M</strong></td><td><strong>-$316.0M swing</strong></td></tr>
<tr><td>Net income / (loss)</td><td>+$241.9M*</td><td><strong>-$357.9M</strong></td><td>Worst year since 2021</td></tr>
<tr><td>Free cash flow</td><td>-$45.0M</td><td><strong>-$361.9M</strong></td><td>-$365.8M in Q4 alone</td></tr>
<tr><td>Aircraft fuel spend</td><td>~$592M</td><td><strong>&gt;$829M</strong></td><td><strong>+40% YoY</strong> (~$275M EBITDA hit)</td></tr>
<tr><td>Federal emergency loans drawn</td><td>—</td><td><strong>$400.0M</strong></td><td>$150M LASR + $250M LEEFF (100% drawn)</td></tr>
<tr><td>Cash &amp; cash equivalents (Oct. 31)</td><td>—</td><td><strong>$149.4M</strong></td><td>Net debt rose from $1.6B to <strong>$1.8B</strong></td></tr>
</tbody>
</table>
<p><em>*FY2025 net income included a one-time $345.3M gain on long-term debt extinguishment. Sources: Transat A.T. Inc. Q4/FY2026 financial release (CNW, Dec. 17, 2026), CBC News, FlightGlobal.</em></p>

<ul>
<li><strong>The core contradiction:</strong> Canadians didn't stop flying Air Transat — Q4 load factor actually hit <strong>88.0%</strong> (+1 percentage point YoY). The problem was pricing power. With jet fuel surging from the Iran war energy crisis, Transat was only able to pass through roughly <strong>25%</strong> of the higher fuel cost to leisure travellers (<a href="https://www.flightglobal.com/airlines/2026/12/air-transat-warns-of-going-concern-risk-as-it-explores-strategic-alternatives/" target="_blank" rel="noopener">FlightGlobal</a>).</li>
<li><strong>Compounding hits:</strong> On top of the ~$275 million fuel drag, Transat lost <strong>$146 million</strong> in annual revenue from suspending Cuba flights since Feb. 9, 2026, while absorbing higher pilot wages and ongoing Pratt &amp; Whitney GTF engine groundings.</li>
<li><strong>Industry-wide squeeze:</strong> The fuel shock is rippling across Canadian aviation. <strong>WestJet</strong> announced it will cut <strong>4.5% of flights</strong> between Jan. 11 and Apr. 24, 2027, citing high fuel costs and federal loans to rivals (<a href="https://openjaw.com/newsroom/airline/2026/12/18/transat-casts-doubt-on-its-future-amid-unprecedented-crisis/" target="_blank" rel="noopener">Open Jaw</a>).</li>
</ul>

<h2>What it means for holiday travellers &amp; taxpayers</h2>
<ul>
<li><strong>Flights are operating normally right now:</strong> A going-concern note is a 12-month accounting warning, not a bankruptcy filing or grounding. Air Transat is flying its holiday schedule as normal, and CFO Jean-François Pruneau noted no debt repayments are immediately due.</li>
<li><strong>Know your booking protections:</strong> If you booked an upcoming winter trip on a credit card, card chargeback rights protect against undelivered services if a carrier ceases operations. Travellers who booked through registered travel agencies in <strong>Quebec (FICAV / OPC)</strong>, <strong>Ontario (TICO)</strong>, or <strong>B.C. (Consumer Protection BC)</strong> have an additional provincial compensation-fund backstop.</li>
<li><strong>Taxpayer exposure is already high:</strong> With $400 million in fresh 2026 federal emergency loans already fully drawn — on top of $1.8 billion in total net debt — any further government lifeline will face sharp scrutiny from both taxpayers and rival airlines.</li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>StatCan Retail Trade (Oct. 2026):</strong> Released Friday morning, Canadian retail sales fell <strong>1.0% to $74.4 billion</strong> (-1.3% in volume terms), dropping in <strong>9 of 10 provinces</strong> (only P.E.I. rose, +0.5%) and 7 of 9 subsectors, led by motor vehicle dealers (-2.5%) and e-commerce (-2.0%). The sole big gainer? <strong>Gasoline stations and fuel vendors (+1.1%)</strong> — up for a third straight month as higher fuel prices squeeze household budgets. StatCan's advance estimate points to another <strong>-0.2%</strong> dip in November (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261218/dq261218a-eng.htm" target="_blank" rel="noopener">Statistics Canada</a>).</li>
<li><strong>Bank of Canada payment-outage warning:</strong> Governor Tiff Macklem warned Friday that AI-assisted cyberattacks could take electronic payment systems offline for days and urged Canadians to "be prepared" with some cash on hand (<a href="https://globalnews.ca/news/12198880/tiff-macklem-canada-banking-system-cyberattack-risk/" target="_blank" rel="noopener">Global News</a>) — echoing Ottawa's emergency cash checklist we broke down <a href="/blog/ottawa-says-keep-emergency-cash-cyberattack-theres-2026/">on Dec. 17</a>.</li>
<li><strong>Porter Airlines averts holiday strike:</strong> Porter and its 920 pilots (ALPA) reached a tentative contract agreement ahead of the walkout deadline, keeping 288 daily flights running over the holidays (<a href="https://www.cbc.ca/news/canada/porter-pilots-deal-no-strike-9.7465034" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>TTC leadership shakeup:</strong> Toronto Transit Commission CEO Mandeep Lali was ousted Friday following a special board meeting (<a href="https://globalnews.ca/news/12198352/mandeep-lali-ttc-ceo-special-board-meeting/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/cpp-oas-arrive-early-dec-22-2026/">CPP &amp; OAS arrive early on Dec. 22 — leaving a 36-day wait to Jan. 27 (and what the 2027 raise actually pays)</a>.</li>
</ul>
<p><em>This post is for information only and is not financial or travel advice.</em></p>
`,
  },
  {
    title: "CPP & OAS Arrive Early on Dec. 22 — Leaving a 36-Day Wait to Jan. 27 (and What the 2027 Raise Actually Pays)",
    slug: "cpp-oas-arrive-early-dec-22-2026",
    date: "December 18, 2026",
    category: "News",
    readTime: "4 min read",
    author: "Andrew",
    heroImage: "/images/blog/canadian-news-roundup-2026-12-18.webp",
    chartType: 'bar',
    chartTitle: "Days between consecutive CPP & OAS payment dates, Feb 2026 – Jan 2027 (Service Canada calendar)",
    chartData: [
      { name: "Feb", value: 28 },
      { name: "Mar", value: 30 },
      { name: "Apr", value: 32 },
      { name: "May", value: 29 },
      { name: "Jun", value: 30 },
      { name: "Jul", value: 33 },
      { name: "Aug", value: 29 },
      { name: "Sep", value: 29 },
      { name: "Oct", value: 33 },
      { name: "Nov", value: 29 },
      { name: "Dec", value: 26 },
      { name: "Jan '27", value: 36 },
    ],
    excerpt: "The final 2026 Canada Pension Plan and Old Age Security payments land early on Tuesday, Dec. 22 — creating a 36-day stretch until Jan. 27, 2027. Our data check breaks down the calendar gap, the $649/month divide between average and maximum CPP, and what January's +2.7% CPP and +0.4% OAS raises mean in real dollars.",
    content: `
<p><strong>TL;DR:</strong> Canada's final 2026 <strong>CPP and OAS</strong> deposits arrive early on <strong>Tuesday, December 22</strong> — just 26 days after November's payout, but <strong>36 days</strong> before the next deposit on <strong>January 27, 2027</strong>. When that January payment arrives, existing CPP benefits rise <strong>2.7%</strong> and OAS rises <strong>0.4%</strong>. For a typical 65-to-74 retiree collecting the average CPP ($858.34) plus full OAS ($762.50), the combined January boost works out to roughly <strong>$26 a month</strong>.</p>

<h2 id="cpp-oas-december-payout-36-day-gap">What happened</h2>
<ul>
<li><strong>Early holiday payout:</strong> Service Canada's <a href="https://www.canada.ca/en/services/benefits/calendar.html" target="_blank" rel="noopener">official benefits calendar</a> sets the final 2026 Canada Pension Plan (CPP) and Old Age Security (OAS) payment date for <strong>Tuesday, Dec. 22, 2026</strong> — the earliest monthly deposit of the year (<a href="https://www.ctvnews.ca/canada/article/what-to-know-about-the-last-canada-pension-plan-payment-of-2026/" target="_blank" rel="noopener">CTV News</a>, <a href="https://globalnews.ca/news/12193064/cpp-oas-payments-december/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>2027 indexation kicks in January:</strong> On its <a href="https://www.canada.ca/en/services/benefits/publicpensions/cpp/receive-benefits/consumer-price-index.html" target="_blank" rel="noopener">CPI adjustment page</a>, Service Canada confirms that existing CPP benefits paid in 2026 will increase by <strong>2.7%</strong> for 2027 (up from 2.0% in 2026).</li>
<li><strong>OAS quarterly adjustment:</strong> On its <a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html" target="_blank" rel="noopener">OAS payment amounts page</a>, Service Canada confirms OAS benefits will rise <strong>0.4%</strong> for the January-to-March 2027 quarter (bringing the 12-month OAS increase from January 2026 to January 2027 to 3.1%).</li>
<li><strong>Search surge:</strong> "Canada Pension Plan" is one of Canada's top breakout searches on Google Trends this morning as millions of retirees check deposit timing and 2027 increases.</li>
</ul>

<h2>Our data check: the 36-day gap and the $649 headline divide</h2>
<table>
<thead><tr><th>Measure</th><th>2026 Amount</th><th>Est. Jan. 2027 Change</th><th>Source</th></tr></thead>
<tbody>
<tr><td>CPP retirement max (age 65, Jan. 2026)</td><td><strong>$1,507.65/mo</strong></td><td>+$40.71/mo (+2.7% on existing)</td><td>Service Canada; CDI calc</td></tr>
<tr><td>CPP retirement average (new at 65, July 2026)</td><td><strong>$858.34/mo</strong></td><td>+$23.18/mo (to ~$881.52)</td><td>Service Canada; CDI calc</td></tr>
<tr><td>OAS max (ages 65–74, Oct.–Dec. 2026)</td><td><strong>$762.50/mo</strong></td><td>+$3.05/mo (+0.4%, to ~$765.55)</td><td>Service Canada; CDI calc</td></tr>
<tr><td>OAS max (ages 75+, Oct.–Dec. 2026)</td><td><strong>$838.75/mo</strong></td><td>+$3.36/mo (+0.4%, to ~$842.11)</td><td>Service Canada; CDI calc</td></tr>
<tr><td>GIS max (single, Oct.–Dec. 2026)</td><td><strong>$1,138.90/mo</strong></td><td>Indexed quarterly (+0.4% Q1)</td><td>Service Canada</td></tr>
</tbody>
</table>
<ul>
<li><strong>The holiday cash-flow whiplash is real.</strong> Across 2026, most CPP and OAS payments fall 29 to 33 days apart. Because December's deposit moves up to Dec. 22, it arrives just <strong>26 days</strong> after Nov. 26 — the shortest gap of the year — and is followed by a <strong>36-day stretch</strong> until Jan. 27, 2027. That is 10 full days longer than the previous cycle.</li>
<li><strong>Most retirees collect far less than the headline maximum.</strong> Coverage often leads with the <strong>$1,507.65/month</strong> CPP maximum at age 65. Official Service Canada data shows the average monthly retirement pension for new age-65 beneficiaries (as of July 2026) is <strong>$858.34</strong> — just <strong>56.9% of the maximum</strong>, a gap of <strong>$649.31/month</strong> ($7,792 a year).</li>
<li><strong>What the 2027 raise looks like for a typical wallet.</strong> A 65-to-74 senior receiving the average CPP ($858.34) plus full OAS ($762.50) collects <strong>$1,620.84/month</strong> ($19,450/year) in December. Applying January's +2.7% CPP adjustment and +0.4% OAS adjustment adds roughly <strong>$26.23/month</strong> (about <strong>$315/year</strong>). For someone at the maximum CPP plus full age 65–74 OAS ($2,270.15/month), the combined boost is about <strong>$43.76/month</strong>.</li>
</ul>
<p>Source: Service Canada Benefits Payment Calendar (2026–2027); <a href="https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html" target="_blank" rel="noopener">CPP Monthly Payment Amounts</a>; <a href="https://www.canada.ca/en/services/benefits/publicpensions/cpp/receive-benefits/consumer-price-index.html" target="_blank" rel="noopener">CPP CPI Adjustments</a>; <a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html" target="_blank" rel="noopener">OAS Payment Amounts</a>. Dollar estimates for January 2027 are CDI calculations applying official indexation rates to 2026 figures; Service Canada publishes exact 2027 new-claimant maximums in January.</p>

<h2>Why it matters for your wallet</h2>
<ul>
<li><strong>Budget Dec. 22 to last five weeks.</strong> Holiday spending hits right as the Dec. 22 deposit arrives, but rent, groceries and winter utility bills still have to stretch all the way to <strong>Jan. 27, 2027</strong>.</li>
<li><strong>Check your own number, not the headline max.</strong> Your actual CPP depends on how many years you contributed near the yearly maximum pensionable earnings (YMPE — $74,600 in 2026, rising to $76,700 in 2027) and the age you started collecting. You can view your exact 2027 rate in My Service Canada Account.</li>
<li><strong>Watch the OAS clawback threshold.</strong> For 2025 net world income (which drives the current July 2026–June 2027 recovery tax period), the OAS recovery threshold starts at <strong>$93,454</strong>.</li>
</ul>

<h2>Also today</h2>
<ul>
<li><strong>Alberta cyberattack update:</strong> Alberta officials confirmed hackers stole roughly 500 GB of data, exposing Albertans' health-care numbers, SINs and addresses (<a href="https://www.cbc.ca/news/canada/calgary/alberta-cyberattack-health-care-numbers-sins-9.7466321" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Tariff warning:</strong> U.S. Ambassador Pete Hoekstra said Canada should take President Trump's Jan. 1 50% auto tariff threat "very seriously," while noting it could be delayed if trade talks progress (<a href="https://www.cbc.ca/news/politics/hoekstra-carney-trump-tariffs-january-threat-9.7465697" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Lawful access bill &amp; ethics fine:</strong> The federal government's lawful access bill (Bill C-22) received royal assent (<a href="https://www.cbc.ca/news/politics/bill-c-22-lawful-access-privacy-surveillance-court-9.7466004" target="_blank" rel="noopener">CBC News</a>), and PM Mark Carney admitted a disclosure error after a $100 fine over his friendship with Telesat's CEO (<a href="https://www.ctvnews.ca/politics/article/pm-carney-says-telesat-ethics-breach-was-his-mistake/" target="_blank" rel="noopener">CTV News</a>).</li>
<li><strong>Yesterday's post:</strong> <a href="/blog/ottawa-says-keep-emergency-cash-cyberattack-theres-2026/">Ottawa says keep emergency cash for a cyberattack: $3,032 in bank notes per Canadian vs. $141 in the average wallet</a>.</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
  },

 {
 title: "Ottawa Says Keep Emergency Cash for a Cyberattack. There's $3,032 in Bank Notes per Canadian, but the Average Wallet Holds $141",
 slug: "ottawa-says-keep-emergency-cash-cyberattack-theres-2026",
 date: "December 17, 2026",
 category: "News",
 readTime: "4 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-17.webp",
 chartType: 'bar',
 chartTitle: "Bank notes in circulation in Canada, second Wednesday of December, $ billions (Statistics Canada Table 10-10-0136-01)",
 chartData: [
 { name: "2019", value: 90.5 },
 { name: "2020", value: 104.9 },
 { name: "2021", value: 112.4 },
 { name: "2022", value: 116.9 },
 { name: "2023", value: 117.3 },
 { name: "2024", value: 119.0 },
 { name: "2025", value: 122.3 },
 { name: "2026", value: 126.9 },
 ],
 excerpt: "Ottawa's new digital disruption checklist tells Canadians to keep a small amount of emergency cash in small bills. Alberta's government was hit by a cyberattack the next day. Our data check: there is about $3,032 in Bank of Canada notes in circulation for every Canadian, but the average person carries just $141, and about one in four carries none.",
 content: `
<p><strong>TL;DR:</strong> Ottawa is telling Canadians to keep some emergency cash in small bills in case a cyberattack knocks out banking or payments. The next day, Alberta's government said hackers got into its systems. Here is the odd part. There is about <strong>$3,032 in bank notes</strong> in circulation for every person in Canada. But the average Canadian carries just <strong>$141</strong>, and about <strong>one in four</strong> carries no cash at all.</p>

<h2 id="emergency-cash-cyberattack">What happened</h2>
<ul>
<li>On Tuesday, the Canadian Centre for Cyber Security published a <a href="https://www.cyber.gc.ca/en/guidance/digital-disruption-checklist" target="_blank" rel="noopener">digital disruption checklist</a> for households. It says to keep more than one way to pay (debit, credit and cash), keep "a small amount of emergency cash in small bills," and print recent statements and account information. It refers to being ready for at least 72 hours.</li>
<li>The checklist does not name a dollar amount. Experts quoted by Global News suggest $50 to $100 in small bills for a family; others say a few hundred dollars (<a href="https://globalnews.ca/news/12194926/canada-cyberattacks-cash-on-hand/" target="_blank" rel="noopener">Global News</a>).</li>
<li>Prime Minister Mark Carney said at the G20 that cyberattacks have likely "gone up tenfold in the last few months." Bank of Canada Governor Tiff Macklem also said to "keep some cash on hand" (<a href="https://www.cbc.ca/news/business/canada-bank-account-safety-9.7464941" target="_blank" rel="noopener">CBC News</a>).</li>
<li>On Wednesday, Alberta's government said a cyberattack hit its IT systems and some personal information was accessed (<a href="https://www.cbc.ca/news/canada/calgary/alberta-cyberattack-readiness-9.7464254" target="_blank" rel="noopener">CBC News</a>). Will-planning company Willful and retailer Indigo have also reported breaches this week, and Loblaw faces proposed class actions over a data breach (<a href="https://www.cbc.ca/news/business/willful-cyberattack-data-breach-9.7464819" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Canada's big banks have not reported any serious breaches. Experts say there is no reason to pull out your savings (<a href="https://www.cbc.ca/news/business/canada-bank-account-safety-9.7464941" target="_blank" rel="noopener">CBC News</a>).</li>
</ul>

<h2>Our data check: lots of cash exists, little of it is in wallets</h2>
<table>
<thead><tr><th>Measure</th><th>Number</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Bank of Canada notes in circulation (Dec. 9, 2026)</td><td><strong>$126.9 billion</strong></td><td>StatCan Table 10-10-0136-01</td></tr>
<tr><td>Per person (population 41,859,936 on Oct. 1)</td><td><strong>about $3,032</strong></td><td>CDI calculation; StatCan 17-10-0009-01</td></tr>
<tr><td>Average cash on hand per Canadian, 2025</td><td><strong>$141</strong></td><td>Bank of Canada Methods-of-Payment Survey</td></tr>
<tr><td>Share of Canadians holding any cash, 2025</td><td><strong>76%</strong> (95% in 2009)</td><td>Bank of Canada</td></tr>
<tr><td>Cash share of in-store purchases, 2025</td><td><strong>about 18%</strong> by count, 10% by value</td><td>Bank of Canada</td></tr>
</tbody>
</table>
<ul>
<li><strong>Cash keeps growing even as we use it less.</strong> Notes in circulation rose 3.8% in the past year, from $122.3 billion to $126.9 billion. Yet cash use at the till fell to about 18% of purchases in 2025, from above 20% in recent years (<a href="https://www.bankofcanada.ca/banknotes/bank-notes-research-reports/methods-of-payment-survey/" target="_blank" rel="noopener">Bank of Canada</a>).</li>
<li><strong>The average wallet already beats the expert advice.</strong> $141 is more than the $50 to $100 some experts suggest. The catch: the average hides the 24% of Canadians who carry nothing.</li>
<li><strong>Canadians have done this before.</strong> The last time a crisis hit, people reached for cash. Notes in circulation jumped <strong>$14.4 billion (+15.9%)</strong> between December 2019 and December 2020. That is the biggest one-year jump since at least 1981. Since 2022, yearly increases have ranged from $0.4 billion to $4.6 billion.</li>
</ul>
<p>Source: Statistics Canada, Table 10-10-0136-01 (Bank of Canada, assets and liabilities, Wednesdays), second Wednesday of December each year; Table 17-10-0009-01; Bank of Canada 2025 Methods-of-Payment Survey. Per-person and year-over-year figures are CDI calculations.</p>

<h2>Why it matters for your wallet</h2>
<ul>
<li><strong>Small bills matter more than the total.</strong> During an outage, stores may not have change. Experts suggest fives and tens.</li>
<li><strong>Think 72 hours, not your whole savings.</strong> The checklist is about getting through a short disruption, like the 2022 Rogers outage that knocked out Interac payments. Your bank deposits are still the safest place for savings.</li>
<li><strong>Watch the weekly cash data.</strong> StatCan publishes notes in circulation every week. If Canadians start pulling cash after this week's warnings, it will show up there first, like it did in 2020.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>Porter Airlines and its pilots reached a tentative deal Wednesday night, averting a holiday strike (<a href="https://www.cbc.ca/news/canada/porter-pilots-deal-no-strike-9.7465034" target="_blank" rel="noopener">CBC News</a>).</li>
<li>B.C.'s deficit is now forecast above $14 billion in the fall update; the finance minister says it will take years to fix (<a href="https://www.cbc.ca/news/canada/british-columbia/bc-deficit-14b-finance-minister-9.7464515" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Canada's population grew just 0.1% in the third quarter, to 41,859,936 on Oct. 1, the second-slowest third quarter on record (<a href="https://www.cbc.ca/news/business/canada-population-growth-second-slowest-9.7464244" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Yesterday's post: <a href="/blog/canadas-population-last-years-drop-turned-growth-2026/">Last year's population 'drop' turned out to be growth</a>.</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
 },
 {
 title: "Canada's Population: Last Year's 'Drop' Turned Out to Be Growth. Today's Number Lands at 8:30",
 slug: "canadas-population-last-years-drop-turned-growth-2026",
 date: "December 16, 2026",
 category: "News",
 readTime: "4 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-16.webp",
 chartType: 'bar',
 chartTitle: "Canada's population growth, July 1 to October 1 (third quarter), by year (Statistics Canada Table 17-10-0009-01, revised estimates)",
 chartData: [
 { name: "Q3 2023", value: 416404 },
 { name: "Q3 2024", value: 210503 },
 { name: "Q3 2025 (first estimate)", value: -76068 },
 { name: "Q3 2025 (revised)", value: 114941 },
 ],
 excerpt: "Statistics Canada releases its population estimate for October 1 at 8:30 a.m. ET. A year ago, the first estimate said Canada lost 76,068 people in the third quarter. The revised data now shows a gain of 114,941. Here is what to watch today, and why the first number is not always the final word.",
 content: `
<p><strong>TL;DR:</strong> At 8:30 a.m. ET today, Statistics Canada tells us how many people lived in Canada on October 1. The big question: did the country shrink again? Keep one thing in mind. A year ago, the first estimate said Canada <strong>lost 76,068 people</strong> from July to October 2025. StatCan's revised numbers now say the population <strong>grew by 114,941</strong> in that same quarter. That is a swing of about <strong>191,000 people</strong>.</p>

<h2 id="population-q3-2026-preview">What is coming at 8:30</h2>
<ul>
<li>Statistics Canada publishes <em>Canada's population estimates, third quarter 2026</em> today, covering July 1 to October 1 (<a href="https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm" target="_blank" rel="noopener">StatCan release schedule</a>). The same release usually updates the number of non-permanent residents, such as international students and temporary workers.</li>
<li>The last estimate put Canada at <strong>41,798,407</strong> people on July 1, 2026, up 80,343 (+0.2%) in the second quarter. The number of non-permanent residents fell by 18,875 to 2,779,774 (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923b-eng.htm" target="_blank" rel="noopener">Statistics Canada</a>).</li>
<li>Ottawa has been cutting temporary resident numbers, and that has been the main force slowing growth. Last December, StatCan said the third-quarter drop in 2025 was "mainly driven" by 176,479 fewer non-permanent residents (<a href="https://www.cbc.ca/news/politics/canada-population-falls-9.7019359" target="_blank" rel="noopener">CBC News</a>).</li>
</ul>

<h2>Our data check: the first number can be way off</h2>
<p>StatCan revises its estimates every September as late permit and tax data come in. We compared the first estimates with the revised series in Table 17-10-0009-01.</p>
<table>
<thead><tr><th>Quarter</th><th>First estimate</th><th>Revised estimate</th></tr></thead>
<tbody>
<tr><td>Q3 2025 (Jul. to Oct.)</td><td>-76,068</td><td><strong>+114,941</strong></td></tr>
<tr><td>Q1 2026 (Jan. to Apr.)</td><td>-55,025</td><td><strong>+1,366</strong></td></tr>
<tr><td>Q4 2025 (Oct. to Jan.)</td><td>n/a</td><td><strong>-7,225</strong></td></tr>
<tr><td>Q2 2026 (Apr. to Jul.)</td><td>+80,343</td><td>first estimate, not yet revised</td></tr>
</tbody>
</table>
<p>Source: Statistics Canada, The Daily (Dec. 17, 2025; June 17, 2026; Sept. 23, 2026) and Table 17-10-0009-01 (revised series); CDI calculation of quarterly change.</p>
<ul>
<li><strong>Two "shrinking" quarters mostly vanished.</strong> On today's revised data, only one quarter (fall 2025, -7,225) shows a dip, and it is tiny.</li>
<li><strong>Growth has still slowed sharply.</strong> The third quarter is usually the busiest, as students arrive. Revised growth in that quarter fell from <strong>416,404</strong> in 2023 to <strong>210,503</strong> in 2024 and <strong>114,941</strong> in 2025.</li>
<li><strong>Year over year:</strong> Canada added 189,425 people (+0.5%) between July 2025 and July 2026, down from 1,139,889 (+2.8%) two years earlier.</li>
</ul>

<h2>Why it matters for your wallet</h2>
<ul>
<li><strong>Rents and housing.</strong> Slower growth means fewer new households chasing rentals. StatCan also publishes its quarterly rent statistics for the third quarter at 8:30 today.</li>
<li><strong>The economy.</strong> Fewer new workers and shoppers can drag on total GDP even when output per person holds up, which matters for the Bank of Canada's next move.</li>
<li><strong>Read today's number with care.</strong> If StatCan reports a drop, it may be revised later, as last year's was. The trend matters more than any one quarter.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>Prime Minister Mark Carney said Canada-U.S. trade talks have made no progress since November. Donald Trump said the U.S. will "probably" make a deal with Canada, but it must be "fair" (<a href="https://globalnews.ca/news/12194087/donald-trump-trade-deal-canada-mark-carney-no-progress/" target="_blank" rel="noopener">Global News</a>).</li>
<li>Porter Airlines pilots could strike as early as Thursday evening; the union says talks are "making progress" (<a href="https://www.cbc.ca/news/business/porter-airlines-strike-9.7462351" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Indigo says some customers' personal information was accessed in a recent cyberattack (<a href="https://globalnews.ca/news/12194112/indigo-cyberattack/" target="_blank" rel="noopener">Global News</a>).</li>
<li>Yesterday's post: <a href="/blog/canadas-average-home-19000-cheaper-monthly-payment-2026/">Home prices are down, but the monthly payment is up</a>.</li>
</ul>
<p><em>This post is for information only and is not financial advice. We will update it after the 8:30 a.m. ET release.</em></p>
`,
 },
 {
 title: "Canada's Average Home Is $19,000 Cheaper. The Monthly Payment Is Higher.",
 slug: "canadas-average-home-19000-cheaper-monthly-payment-2026",
 date: "December 15, 2026",
 category: "News",
 readTime: "4 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-15.webp",
 chartType: 'bar',
 chartTitle: "Monthly mortgage payment on Canada's average-priced home ($, 20% down, 25-year amortization; CREA average price, Bank of Canada prime rate, CDI calculation)",
 chartData: [
 { name: "Nov 2025 (~$681K, 4.45%)", value: 3001 },
 { name: "Nov 2026 at 4.45%", value: 2917 },
 { name: "After Oct. hike, 4.70%", value: 2991 },
 { name: "After Dec. hike, 4.95%", value: 3066 },
 ],
 excerpt: "Canadian home sales fell 4.4% in November, the first full month after the Bank of Canada started raising rates again, CREA says. The average price slipped 2.8% to $662,124, about $19,000 less than a year ago. Our math: two rate hikes mean the monthly payment on that cheaper home is still about $65 higher than last year's.",
 content: `
<p><strong>TL;DR:</strong> Home sales across Canada fell <strong>4.4%</strong> from October to November, the Canadian Real Estate Association (CREA) said this morning. The average price dipped <strong>2.8%</strong> from a year ago to <strong>$662,124</strong>. That sounds like good news for buyers. But two Bank of Canada rate hikes changed the math. By our calculation, the monthly payment on that average home is about <strong>$65 higher</strong> than on last year's pricier one.</p>

<h2 id="crea-november-home-sales">What happened</h2>
<ul>
<li>MLS home sales fell 4.4% month over month in November, back to the levels seen in the first four months of the year. Actual (not seasonally adjusted) sales were <strong>8.3%</strong> below November 2025 (<a href="https://www.crea.ca/media-hub/news/canadian-home-sales-and-prices-soften-in-november/" target="_blank" rel="noopener">CREA</a>).</li>
<li>The MLS Home Price Index fell 0.5% in the month and is down <strong>2.9%</strong> from a year ago. The national average sale price was $662,124, down 2.8% (CREA).</li>
<li>The drop was steeper in some cities: sales were down 16.6% year over year in Montreal and 12.4% in Calgary, and rose slightly in Winnipeg and Halifax (<a href="https://www.cbc.ca/news/business/crea-november-2026-sales-slide-9.7461618" target="_blank" rel="noopener">CBC News</a>).</li>
<li>CREA's senior economist Shaun Cathcart called the slowdown "hardly a surprise" after the Bank of Canada "kicked off yet another tightening cycle at the end of October." The Bank raised its rate to 2.5% on Oct. 28, its first hike since 2023, and to 2.75% last week.</li>
</ul>

<h2>Buyers have more choice</h2>
<ul>
<li>About <strong>180,000</strong> homes were listed for sale at the end of November, up 3.7% from a year earlier and close to the long-term average of about 179,000 for this time of year (CREA).</li>
<li>That works out to <strong>5.3 months of inventory</strong>, a level CREA says has not really been seen since 2018-2019. Below 3.6 months is a seller's market. Above 6.4 is a buyer's market.</li>
<li>The sales-to-new-listings ratio eased to 47.1% from 48.6%, still within the 45% to 65% range CREA calls balanced.</li>
</ul>

<h2>Our data check: cheaper home, bigger payment</h2>
<p>Lower prices only help if borrowing costs do not eat the savings. We ran the numbers on the average-priced home using CREA's average price and the prime rate published by the <a href="https://www.bankofcanada.ca/rates/banking-and-financial-statistics/" target="_blank" rel="noopener">Bank of Canada</a>. Prime was 4.45% a year ago and through October, then 4.70% after the October hike. Banks set prime 2.2 points above the Bank's rate, so last week's hike to 2.75% puts it at 4.95%.</p>
<table>
<thead><tr><th>Scenario</th><th>Price</th><th>Mortgage (20% down)</th><th>Rate</th><th>Monthly payment</th></tr></thead>
<tbody>
<tr><td>November 2025</td><td>~$681,000</td><td>~$545,000</td><td>4.45%</td><td>~$3,001</td></tr>
<tr><td>November 2026, old rate</td><td>$662,124</td><td>$529,699</td><td>4.45%</td><td>$2,917</td></tr>
<tr><td>After October hike</td><td>$662,124</td><td>$529,699</td><td>4.70%</td><td>$2,991</td></tr>
<tr><td><strong>After December hike</strong></td><td><strong>$662,124</strong></td><td><strong>$529,699</strong></td><td><strong>4.95%</strong></td><td><strong>$3,066</strong></td></tr>
</tbody>
</table>
<p>Source: CREA (November 2026 average price; November 2025 price implied by the 2.8% drop), Bank of Canada prime rate (series V80691311); CDI calculation. Assumes a 25-year amortization and a rate equal to prime, compounded semi-annually. Many variable mortgages are priced below prime, so treat these as illustrations, not quotes.</p>
<ul>
<li><strong>The price drop saved about $84 a month.</strong> At last year's rate, the cheaper home would cost $2,917 instead of about $3,001.</li>
<li><strong>Each hike took back about $74 a month.</strong> Two hikes add about $149, more than wiping out the savings.</li>
<li><strong>Net result: about $65 a month more</strong>, or close to $800 a year, for a home that costs about $19,000 less.</li>
</ul>

<h2>Why it matters for your wallet</h2>
<ul>
<li><strong>The rate story may be turning.</strong> Yesterday, Statistics Canada said November inflation fell to <strong>2.4%</strong>, below the 2.6% economists expected. BMO says the case for more hikes is "fading fast," and TD sees the Bank holding in 2027 (<a href="https://www.cbc.ca/news/business/cpi-inflation-november-9.7460429" target="_blank" rel="noopener">CBC News</a>). See the details on our <a href="/data/cpi/">CPI tracker</a>.</li>
<li><strong>If rates stop rising, the math flips.</strong> With more listings and softer prices, a pause would let price declines show up in payments. CREA expects this round of hikes to be "moderate and brief."</li>
<li><strong>Renewals feel it most.</strong> CREA flags first-time buyers and people renewing mortgages as the most nervous. Anyone on a variable rate has already absorbed both hikes.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>Porter Airlines pilots filed a 72-hour strike notice Monday evening, so a strike could start as soon as Thursday evening. Porter says talks continue and it does not expect disruptions (<a href="https://www.cbc.ca/news/canada/porter-airlines-strike-notice-9.7461805" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Yesterday's post: <a href="/blog/november-inflation-lands-8-30-m-economists-2026/">November inflation preview</a>. The actual result came in at 2.4%.</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
 },
 {
 title: "November Inflation Lands at 8:30 a.m. Economists See 2.6%. That Needs Prices to Fall About 0.4% in One Month.",
 slug: "november-inflation-lands-8-30-m-economists-2026",
 date: "December 14, 2026",
 category: "News",
 readTime: "4 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-14.webp",
 chartType: 'bar',
 chartTitle: "Consumer prices, 12-month change, Canada, November 2025 to October 2026 (%, all items; Statistics Canada Table 18-10-0004-01, CDI calculation)",
 chartData: [
 { name: "Nov 2025", value: 2.2 },
 { name: "Dec", value: 2.4 },
 { name: "Jan 2026", value: 2.3 },
 { name: "Feb", value: 1.8 },
 { name: "Mar", value: 2.4 },
 { name: "Apr", value: 2.8 },
 { name: "May", value: 3.2 },
 { name: "Jun", value: 2.8 },
 { name: "Jul", value: 3.0 },
 { name: "Aug", value: 3.0 },
 { name: "Sep", value: 3.1 },
 { name: "Oct", value: 3.1 },
 ],
 excerpt: "Statistics Canada releases November inflation at 8:30 a.m. ET. Economists polled by Reuters expect 2.6%, down from 3.1%, on cheaper gasoline. Our math on the price index: if prices simply held steady, inflation would only dip to 3.0%. Hitting 2.6% means prices fell about 0.4% in a single month. This is a preview; we will update it after the release.",
 content: `
<p><strong>TL;DR:</strong> At 8:30 a.m. ET today, Statistics Canada releases the consumer price index for November. Economists polled by Reuters expect inflation of <strong>2.6%</strong>, down from 3.1% in October, mainly because gasoline got cheaper. Our data check: last November's prices barely moved, so there is little help from the math. If prices held steady in November, inflation would only slip to <strong>3.0%</strong>. To reach 2.6%, average prices would have to fall about <strong>0.4% in a single month</strong>. <em>This is a preview. We will update it after the release.</em></p>

<h2 id="november-cpi-preview">What lands today</h2>
<ul>
<li>Statistics Canada publishes November's consumer price index at 8:30 a.m. ET. Economists polled by Reuters expect an annual rate of <strong>2.6%</strong>, down from <strong>3.1%</strong> in October, according to LSEG Data &amp; Analytics (<a href="https://toronto.citynews.ca/2026/12/14/canadas-inflation-rate-expected-to-ease-in-november-amid-lower-gas-prices/" target="_blank" rel="noopener">The Canadian Press</a>).</li>
<li>The main reason is lower gasoline prices. Economists will watch whether higher energy costs are spreading to other prices, and whether grocery inflation kept slowing (The Canadian Press).</li>
<li>RBC expects 2.5%. It says gasoline and furnace oil prices fell about 10% to 15% from October to November, and it sees inflation excluding food and energy ticking up to 2.1% from 1.8% (<a href="https://www.rbc.com/en/economics/canadian-analysis/featured-analysis/insights/canadian-inflation-to-ease-in-november-as-energy-prices-drop/" target="_blank" rel="noopener">RBC Economics</a>).</li>
<li>This is the first inflation report since the Bank of Canada raised its key rate to <strong>2.75%</strong> last Wednesday, its second hike in a row. Governor Tiff Macklem said the rate is now in the "neutral zone" (<a href="https://www.cbc.ca/news/business/bank-of-canada-rates-2027-9.7455121" target="_blank" rel="noopener">CBC News</a>).</li>
</ul>

<h2>Our data check: what 2.6% would take</h2>
<p>Annual inflation compares this month's price index with the same month a year earlier. We ran the numbers on Statistics Canada's all-items index (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" target="_blank" rel="noopener">table 18-10-0004-01</a>, not seasonally adjusted, 2002=100). All figures below are CDI calculations from the published index.</p>
<ul>
<li><strong>Last year gives little help.</strong> The index went from 165.3 in October 2025 to 165.4 in November 2025, nearly flat. So the drop in inflation has to come from prices actually falling this November, not from an easy comparison.</li>
<li><strong>No change = 3.0%.</strong> If the index stayed at October's 170.4, annual inflation would be <strong>3.0%</strong>.</li>
<li><strong>2.6% = a 0.4% monthly drop.</strong> The Reuters consensus implies an index of about 169.7, down about <strong>0.4%</strong> from October. RBC's 2.5% implies a drop of about 0.5%.</li>
<li><strong>That is a big one-month fall.</strong> In the past two years, the largest monthly declines were about 0.4%, in December 2024 and June 2026.</li>
</ul>
<table>
<thead><tr><th>If November inflation is…</th><th>Implied index (Oct. 2026: 170.4)</th><th>Implied change from October</th></tr></thead>
<tbody>
<tr><td>3.0% (prices unchanged)</td><td>170.4</td><td>0.0%</td></tr>
<tr><td>2.7%</td><td>169.9</td><td>-0.3%</td></tr>
<tr><td><strong>2.6% (Reuters consensus)</strong></td><td><strong>169.7</strong></td><td><strong>-0.4%</strong></td></tr>
<tr><td>2.5% (RBC)</td><td>169.5</td><td>-0.5%</td></tr>
</tbody>
</table>
<p>Source: Statistics Canada table 18-10-0004-01; CDI calculation. Index values are rounded to one decimal, as Statistics Canada publishes them.</p>

<h2>A year of inflation in one chart</h2>
<ul>
<li>Inflation started the year low: <strong>1.8%</strong> in February 2026, inside the Bank of Canada's 1% to 3% target range.</li>
<li>It peaked at <strong>3.2%</strong> in May and has stayed at or above 2.8% since, pushed up by energy costs.</li>
<li>A 2.6% reading would be the lowest since March (2.4%) and back inside the target range. See every province and city on our <a href="/data/cpi/">CPI tracker</a> and <a href="/inflation/">inflation hub</a>.</li>
</ul>

<h2>Why it matters for your wallet</h2>
<ul>
<li><strong>Borrowing costs.</strong> After two hikes, the Bank says further increases are not automatic. RBC still expects more hikes in the first half of 2027, while TD sees a hold (CBC News). A soft November number would support the hold camp.</li>
<li><strong>Fuel versus everything else.</strong> If the drop is all gasoline, it can reverse quickly. Watch the core measures the Bank tracks, which strip out volatile prices.</li>
<li><strong>Where you live.</strong> In October, inflation ranged from 2.1% in Toronto to 5.8% in Halifax (CDI calculation from the same table), so a national drop will not feel the same everywhere.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>Former prime minister Paul Martin, who balanced the federal budget as finance minister in the 1990s, has died at 88 (<a href="https://www.cbc.ca/news/politics/paul-martin-former-prime-minister-dead-88-years-old-9.7460070" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Yesterday's post: <a href="/blog/canada-india-trade-deal-cuts-tariffs-95-2026/">Canada-India trade deal cuts tariffs on 95% of trade</a>.</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
 },
 {
 title: "Canada-India Trade Deal Cuts Tariffs on 95% of Trade. India Buys Just 0.6% of Our Exports Today.",
 slug: "canada-india-trade-deal-cuts-tariffs-95-2026",
 date: "December 13, 2026",
 category: "News",
 readTime: "4 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-13.webp",
 chartType: 'bar',
 chartTitle: "Canada's goods exports to India, January to October, $ billions (Statistics Canada 12-10-0011-01, customs basis)",
 chartData: [
 { name: "2022", value: 4.11 },
 { name: "2023", value: 4.07 },
 { name: "2024", value: 4.43 },
 { name: "2025", value: 3.09 },
 { name: "2026", value: 4.27 },
 ],
 excerpt: "Canada and India have concluded talks on a free trade deal that cuts or removes tariffs on 95% of trade, with a $70 billion trade goal by 2030. Statistics Canada data show India took just 0.6% of Canada's goods exports this year, after a 26% drop in 2025.",
 content: `
<p><strong>TL;DR:</strong> Canada and India have finished negotiating a free trade deal. Prime Minister Mark Carney says it cuts or removes tariffs on <strong>95%</strong> of trade. The goal is <strong>$70 billion</strong> in two-way trade by 2030. Our data check: India bought just <strong>0.6%</strong> of Canada's goods exports so far this year. Canada ships that much to the U.S. in under three days.</p>

<h2 id="canada-india-cepa">What happened</h2>
<ul>
<li>On Saturday in Ottawa, Carney and Indian Prime Minister Narendra Modi announced the end of talks on the Canada-India Comprehensive Economic Partnership Agreement (CEPA). Talks only began on March 2, 2026, and took seven rounds (<a href="https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/india-inde/cepa-apeg/2026-12-12-joint-statement.aspx?lang=eng" target="_blank" rel="noopener">joint statement</a>).</li>
<li>Carney said tariffs on potash go from "over eight per cent to zero," and farm equipment makers get tariff-free access. Trade Minister Maninder Sidhu told CBC blueberry tariffs fall to "essentially zero" and seafood tariffs drop sharply (<a href="https://www.cbc.ca/news/politics/carney-canada-india-modi-bilateral-meeting-diplomatic-ties-9.7459282" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Supply management (dairy, poultry, eggs) is protected for Canada. India protects its agriculture and dairy. The deal still needs a legal review, a vote in Parliament and a signing, aimed for 2027 (<a href="https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/india-inde/cepa-apeg/2026-12-12-joint-statement.aspx?lang=eng" target="_blank" rel="noopener">joint statement</a>; <a href="https://www.cbc.ca/news/politics/carney-canada-india-modi-bilateral-meeting-diplomatic-ties-9.7459282" target="_blank" rel="noopener">CBC News</a>).</li>
<li>The two countries also signed deals on a joint security task force, defence co-operation, classified information and a letter of intent on migration. It is Modi's first official visit to Canada since 2015, after ties froze over the 2023 killing of Sikh separatist leader Hardeep Singh Nijjar (<a href="https://www.bbc.com/news/articles/cqp9deerlrgdo" target="_blank" rel="noopener">BBC News</a>).</li>
</ul>

<h2>Our data check: how big is India for Canada today?</h2>
<p>We pulled Statistics Canada's monthly trade figures by partner (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1210001101" target="_blank" rel="noopener">table 12-10-0011-01</a>, customs basis, not seasonally adjusted).</p>
<ul>
<li><strong>Small slice.</strong> From January to October 2026, Canada exported <strong>$4.27 billion</strong> in goods to India. That is <strong>0.6%</strong> of all goods exports ($717.34 billion). The U.S. took <strong>68.6%</strong> ($491.85 billion) and China <strong>5.3%</strong> (CDI calculation).</li>
<li><strong>Under three days.</strong> At this year's pace, Canada ships as much to the U.S. in about <strong>2.6 days</strong> as it shipped to India in 10 months (CDI calculation).</li>
<li><strong>The freeze cost us.</strong> Exports to India fell from $5.31 billion in 2024 to <strong>$3.91 billion</strong> in 2025, a <strong>26%</strong> drop. This year they are back up <strong>38%</strong> over the same months of 2025.</li>
<li><strong>We buy more than we sell.</strong> In 2025, Canada imported $9.71 billion in goods from India, leaving a goods trade gap of about <strong>$5.8 billion</strong>.</li>
<li><strong>The $70 billion goal is a stretch.</strong> Two-way goods trade was <strong>$13.6 billion</strong> in 2025. The 2030 target also counts services, which Statistics Canada reports separately. Ottawa says the target means "more than doubling" today's trade (<a href="https://www.canada.ca/en/global-affairs/news/2026/12/minister-sidhu-meets-with-indias-minister-of-commerce-and-industry-and-welcomes-conclusion-of-negotiations-on-canada-india-comprehensive-economic-p.html" target="_blank" rel="noopener">Global Affairs Canada</a>).</li>
</ul>

<h2>Why it matters</h2>
<ul>
<li><strong>Farmers and miners first.</strong> Potash, pulses, blueberries, seafood and farm machinery are named winners. Cheaper access to a market of nearly 1.5 billion people can lift prices and jobs in the Prairies and Atlantic Canada.</li>
<li><strong>Diversifying away from the U.S.</strong> Talks with Washington are stuck. Three senior Canadian sources told Global News a Canada-U.S. deal is unlikely at this weekend's G20 in Miami, with steel (50% U.S. tariff) and autos (25%) furthest apart (<a href="https://globalnews.ca/news/12190559/canada-us-unlikely-sign-trade-deal-g20/" target="_blank" rel="noopener">Global News</a>).</li>
<li><strong>The fine print is still missing.</strong> The text is not public yet. Watch for details on migration, which supply-managed products stay protected, and how fast tariffs phase out.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>Carney is in Miami for the AI-focused G20 summit. U.S. officials say a trade deal is not expected before early 2027 (<a href="https://globalnews.ca/news/12190559/canada-us-unlikely-sign-trade-deal-g20/" target="_blank" rel="noopener">Global News</a>).</li>
<li>Yesterday's post: <a href="/blog/29000-died-waitlists-count-cause-checked-against-2026/">"29,000 died on waitlists" is a count, not a cause</a>.</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
 },
 {
 title: "\"29,000 Died on Waitlists\" Is a Count, Not a Cause. We Checked It Against Every Death in Canada.",
 slug: "29000-died-waitlists-count-cause-checked-against-2026",
 date: "December 12, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-12.webp",
 chartType: 'bar',
 chartTitle: "Waitlist cancellations due to patient death per 100 deaths, fiscal 2025-26 (SecondStreet.org FOI data; Statistics Canada 17-10-0059-01; CDI calculation)",
 chartData: [
 { name: "Que.", value: 14.6 },
 { name: "P.E.I.", value: 11.0 },
 { name: "N.S.", value: 10.5 },
 { name: "B.C.", value: 10.0 },
 { name: "Ont.", value: 8.3 },
 { name: "Sask.", value: 3.9 },
 { name: "Man.", value: 3.0 },
 { name: "Alta.", value: 2.6 },
 { name: "N.B.", value: 1.0 },
 ],
 excerpt: "A think-tank figure says 29,468 Canadians died waiting for care last year, and it has been repeated in Parliament. Experts told CBC it can't show waits caused those deaths. Our check against Statistics Canada death counts finds the rate swings from 1 to nearly 15 per 100 deaths by province, which tracks what each health body counted.",
 content: `
<p><strong>TL;DR:</strong> A report says <strong>29,468</strong> Canadians died on health-care waitlists in 2025-26. Pierre Poilievre has repeated it in the House of Commons. Experts told CBC News on Friday the number can't show that waiting caused those deaths. Our data check: the count equals <strong>8.8%</strong> of all deaths in Canada that year. And by province it runs from <strong>1 to nearly 15 per 100 deaths</strong>. That spread says more about what each province counted than about its care.</p>

<h2 id="waitlist-deaths-data-check">What happened</h2>
<ul>
<li>On Nov. 25, Calgary think tank SecondStreet.org released its annual "Died on a Waiting List" report. It says at least 29,468 times in fiscal 2025-26 (April 2025 to March 2026), a surgery, scan or specialist appointment was cancelled because the patient had died (<a href="https://secondstreet.org/2026/11/25/died-on-a-waiting-list-2026-report/" target="_blank" rel="noopener">SecondStreet.org</a>).</li>
<li>That splits into 5,931 surgeries or procedures and 23,537 diagnostic scans or specialist appointments (<a href="https://secondstreet.org/wp-content/uploads/2026/11/Policy-Brief-Died-on-a-Waiting-List-Craig-WEB-final.pdf" target="_blank" rel="noopener">report, Table 1</a>).</li>
<li>On Dec. 11, CBC News asked experts to review it. They found the figure is mostly a count of cancelled bookings, not people. One person can hold several bookings. The report has no cause of death and no ages (<a href="https://www.cbc.ca/news/health/report-surgical-waitlist-deaths-misleading-9.7458180" target="_blank" rel="noopener">CBC News</a>).</li>
</ul>

<h2>Why the number is shaky</h2>
<ul>
<li><strong>No cause of death.</strong> Someone waiting a week for knee surgery who dies of a heart attack is counted.</li>
<li><strong>Not life-saving care.</strong> Cataract surgery made up 63% of New Brunswick's cases, CBC reports.</li>
<li><strong>Different rules by province.</strong> Four provinces counted only surgical waitlists. Several health bodies warned the data "should not be used" to link waits to deaths.</li>
<li><strong>One outlier drives the jump.</strong> The report's 17.5% rise in surgical waitlist deaths comes from one Quebec region, Laurentides, which added endoscopies. Without it, the other 21 regions fell 1.9%.</li>
</ul>
<p>SecondStreet.org's president Colin Craig told CBC the group wanted to examine patients dying while waiting. He said governments could clear up the doubt by tracking better data. The report itself warns that comparing provinces "can be misleading."</p>

<h2>Our data check: the count against every death in Canada</h2>
<p>We set the report's provincial totals against Statistics Canada's quarterly death estimates for the same 12 months (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710005901" target="_blank" rel="noopener">table 17-10-0059-01</a>).</p>
<ul>
<li><strong>Canada:</strong> 335,270 people died from April 2025 to March 2026. The 29,468 cases equal <strong>8.8 per 100 deaths</strong> (CDI calculation).</li>
<li><strong>Highest:</strong> Quebec at <strong>14.6</strong> per 100 deaths (11,548 cases, 79,100 deaths). Quebec sent only partial data, but seven of its regions counted specialist appointments. Most provinces did not.</li>
<li><strong>Lowest:</strong> New Brunswick at <strong>1.0</strong> (91 cases, 9,075 deaths), surgical waitlists only. Alberta is <strong>2.6</strong> and Manitoba <strong>3.0</strong>, both surgical only.</li>
<li><strong>Middle:</strong> P.E.I. 11.0, Nova Scotia 10.5, B.C. 10.0, Ontario 8.3, Saskatchewan 3.9. Newfoundland and Labrador refused to provide data.</li>
</ul>
<p>The pattern is plain. Provinces that counted scans and specialist visits sit near 10 or higher. Provinces that counted only surgery sit near 1 to 4. A 14-fold gap between Quebec and New Brunswick is a gap in record-keeping, not proof that Quebec patients die waiting 14 times as often.</p>
<p>One more caveat. Most people who die each year are older, and older people are more likely to be waiting for care. Without ages, no one can tell whether waitlist patients die faster than expected.</p>

<h2>Why it matters</h2>
<ul>
<li><strong>Waits are still real.</strong> CIHI data cited by CBC show 95% of patients got radiation therapy within the benchmark in 2025-26. For hip replacements it was 69%, and for knees 63%. About a third of joint patients wait too long.</li>
<li><strong>Bad numbers crowd out good ones.</strong> A figure repeated in Parliament can steer the health-care debate. CIHI told CBC it does not collect deaths among waiting patients.</li>
<li><strong>The fix is better data.</strong> Cause of death, age and one rule for every province would show whether waits are killing people. Right now, the data can't say.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>Porter Airlines pilots can legally strike from Monday, but as of Friday no 72-hour notice had been filed and both sides reported progress (<a href="https://globalnews.ca/news/12189336/porter-pilot-strike-potential-talks-continue/" target="_blank" rel="noopener">Global News</a>).</li>
<li>Yesterday's post: <a href="/blog/stellantis-keeps-empty-brampton-plant-taxpayers-pay-2026/">Stellantis keeps its Brampton plant with up to $159M a year in public money</a>.</li>
</ul>
<p><em>This post is for information only and is not medical or financial advice.</em></p>
`,
 },
 {
 title: "Stellantis Keeps Its Empty Brampton Plant. Taxpayers Pay Up to $159M a Year, About $72,000 Per Laid-Off Worker.",
 slug: "stellantis-keeps-empty-brampton-plant-taxpayers-pay-2026",
 date: "December 11, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-11.webp",
 chartType: 'bar',
 chartTitle: "Ontario motor vehicle assembly employment (NAICS 3361), annual average (Statistics Canada, table 14-10-0202-01)",
 chartData: [
 { name: "2018", value: 38120 },
 { name: "2019", value: 37658 },
 { name: "2020", value: 30195 },
 { name: "2021", value: 31335 },
 { name: "2022", value: 32211 },
 { name: "2023", value: 31563 },
 { name: "2024", value: 28815 },
 { name: "2025", value: 29024 },
 ],
 excerpt: "Stellantis will keep its idled Brampton, Ont., plant instead of selling it, under a three-year deal with Ottawa, Ontario and Unifor. Governments will pay up to $159 million a year. That works out to about $72,000 per laid-off worker per year, while Ontario's auto assembly jobs are down 24% since 2018.",
 content: `
<p><strong>TL;DR:</strong> The sale of Stellantis's idled Brampton, Ont., assembly plant is off. Under a three-year deal announced Friday, Stellantis keeps the plant, and Ottawa and Ontario will pay it up to <strong>$159 million a year</strong>, or up to <strong>$477 million</strong> over three years. No new vehicle has been assigned to the plant. Our data check: that money is about <strong>$72,000 per laid-off worker per year</strong>, roughly three-quarters of what a typical Ontario auto assembly worker earned in 2025. And Ontario's auto assembly workforce was already down <strong>24%</strong> from 2018.</p>

<h2 id="stellantis-brampton-deal">What happened</h2>
<ul>
<li>Stellantis, the federal government, the Ontario government and Unifor signed a three-year framework agreement. Stellantis keeps ownership of Brampton Assembly. The four parties will try to turn it into a multi-use industrial and auto park, with possible work in advanced manufacturing, electric vehicles, defence and vehicle recycling (<a href="https://www.stellantis.com/en/news/press-releases/2026/december/stellantis-canada-ontario-and-unifor-sign-three-year-agreement-to-chart-a-new-future-for-brampton-assembly" target="_blank" rel="noopener">Stellantis</a>; <a href="https://www.unifor.org/news/all-news/four-party-agreement-reached-maintain-stellantis-ownership-brampton-assembly-plant" target="_blank" rel="noopener">joint statement via Unifor</a>).</li>
<li>Ottawa and Ontario will provide up to $159 million a year to Stellantis for three years to support workers during the transition. Ottawa pays two-thirds and Ontario one-third. More federal money is possible (<a href="https://www.cbc.ca/news/canada/toronto/brampton-stellantis-plant-deal-ottawa-ontario-9.7456942" target="_blank" rel="noopener">CBC News</a>).</li>
<li>Unifor confirmed that the planned sale to armoured vehicle maker Roshel, announced Nov. 9, has been reversed.</li>
<li>The plant has been idle since December 2023. About 2,200 workers are on indefinite layoff. Retooling for the Jeep Compass stopped in early 2025 after U.S. tariffs, and Stellantis moved that production to Illinois (<a href="https://www.ctvnews.ca/business/autos/article/stellantis-agrees-to-reverse-sale-of-idled-ontario-assembly-plant-says-union/" target="_blank" rel="noopener">CTV News / The Canadian Press</a>).</li>
</ul>

<h2>Why Ottawa fought the sale</h2>
<p>Ottawa said a sale would break Stellantis's funding agreements. A senior federal source told CBC the government projected it would be owed <strong>$831 million</strong> if the sale went ahead. Stellantis had offered to repay <strong>$24 million</strong>, the amount it says it got for Brampton, and denied breaking the agreements.</p>
<p>Prime Minister Mark Carney had called the sale "unacceptable" and a "betrayal" of workers. Unifor president Lana Payne called the reversal "proof that fighting back makes a difference."</p>
<p>The deal does not put cars back on the line. As of Friday, no new vehicle program has been assigned to Brampton.</p>

<h2>Our data check: what $159 million a year buys</h2>
<p>We set the deal against Statistics Canada payroll data for Ontario motor vehicle assembly (NAICS 3361), from the Survey of Employment, Payrolls and Hours.</p>
<ul>
<li><strong>Per worker:</strong> $159 million a year spread over about 2,200 laid-off workers is about <strong>$72,000 per worker per year</strong> (CDI calculation). The money goes to Stellantis, not straight to workers, so treat this as a scale check, not a paycheque.</li>
<li><strong>Against real pay:</strong> Ontario auto assembly workers averaged <strong>$1,916.63 a week</strong> in 2025, including overtime (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410020401" target="_blank" rel="noopener">StatCan 14-10-0204-01</a>). That's about $99,700 a year. So the yearly support equals about <strong>73%</strong> of a full assembly salary for every laid-off worker (CDI calculation).</li>
<li><strong>Who pays:</strong> about $106 million a year from Ottawa and $53 million from Ontario, up to $477 million in total. That's about 57% of the $831 million Ottawa said it would be owed if the sale had gone ahead (CDI calculation).</li>
<li><strong>The bigger trend:</strong> Ontario had <strong>38,120</strong> people working in motor vehicle assembly in 2018. By 2025 it had <strong>29,024</strong>, about 9,100 fewer, a drop of <strong>24%</strong> (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410020201" target="_blank" rel="noopener">StatCan 14-10-0202-01</a>). The latest monthly reading, September 2026, was 29,770, not seasonally adjusted, and StatCan flags it as use with caution (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410020101" target="_blank" rel="noopener">14-10-0201-01</a>).</li>
</ul>
<p>Two caveats. The 2,200 laid-off Brampton workers are not on payroll, so they are not counted in these job numbers. And the "per worker" figure is our division of the headline total. The governments have not said how much of the money reaches workers directly. For local context, see our <a href="/location/brampton/">Brampton data page</a>.</p>

<h2>Why it matters</h2>
<ul>
<li><strong>For Brampton workers:</strong> the plant stays an auto site, and the money is meant to carry them through the transition. But no vehicle is coming yet, and the layoff is now three years old.</li>
<li><strong>For taxpayers:</strong> up to $477 million is committed to a plant with no product, on top of the funding already in dispute.</li>
<li><strong>For the auto sector:</strong> timing is tough. U.S. Ambassador Pete Hoekstra said this week there is a "high probability" U.S. tariffs on Canadian vehicles and parts rise from 25% to 50% on or early in January (<a href="https://www.ctvnews.ca/world/trumps-tariffs/article/high-probability-us-ambassador-says-increased-auto-tariffs-are-coming-in-january/" target="_blank" rel="noopener">CTV News</a>). Unifor says its next focus is protecting the third shift at Stellantis's Windsor Assembly plant.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>Bell and Telus said service was being restored after a cellular outage in Ontario and Manitoba.</li>
<li>Dollarama raised its full-year outlook after third-quarter sales rose 6.7%, with comparable store sales in Canada up 4.6% (<a href="https://www.newswire.ca/news-releases/dollarama-reports-fiscal-2027-third-quarter-results-869223501.html" target="_blank" rel="noopener">Dollarama</a>).</li>
<li>Yesterday's post: <a href="/blog/trump-wants-canadian-firms-u-s-government-2026/">the U.S. move to shut Canadian firms out of federal contracts</a>.</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
 },
 {
 title: "Trump Wants Canadian Firms Out of U.S. Government Contracts. The Slice He's Targeting Is Already Down 68%.",
 slug: "trump-wants-canadian-firms-u-s-government-2026",
 date: "December 10, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-10.webp",
 chartType: 'bar',
 chartTitle: "U.S. civilian (non-defence) federal contract dollars to Canada-based recipients, by U.S. fiscal year (US$ millions; USAspending.gov, CDI calculation)",
 chartData: [
 { name: "FY2021", value: 393 },
 { name: "FY2022", value: 695 },
 { name: "FY2023", value: 857 },
 { name: "FY2024", value: 560 },
 { name: "FY2025", value: 358 },
 { name: "FY2026", value: 274 },
 ],
 excerpt: "Washington filed a WTO notice to shut Canadian goods out of U.S. federal government buying. It's a real escalation in the trade war, but the civilian contracts it targets already fell 68% in three years, to US$274 million. Defence, the much bigger channel, isn't the target.",
 content: `
<p><strong>TL;DR:</strong> The Trump administration has filed a formal notice with the World Trade Organization to shut Canadian goods out of U.S. federal government buying. It is a real escalation, and it lands in the middle of the CUSMA review. Our data check: the part of the market the order targets, civilian (non-defence) agencies, is small and already shrinking. U.S. civilian contract dollars to Canada-based recipients fell from <strong>US$857 million</strong> in fiscal 2023 to <strong>US$274 million</strong> in fiscal 2026, a drop of <strong>68%</strong>. Most U.S. government money that flows to Canada is defence spending, and that is not what the order goes after.</p>

<h2 id="us-wto-procurement-canada-ban">What happened</h2>
<ul>
<li>This week the Office of the U.S. Trade Representative sent a formal notice to the WTO. It proposes changing what the U.S. covers under the Agreement on Government Procurement, the deal that opens public contracts to foreign suppliers (<a href="https://www.cbc.ca/news/politics/trump-block-procurement-canadian-goods-trade-war-9.7454798" target="_blank" rel="noopener">CBC News</a>).</li>
<li>The notice blames Canada's "Buy Canadian" policy. It says Canada's December 2025 move took away equal access to Canadian federal contracts for every country in the agreement, including the U.S.</li>
<li>It follows a September memorandum from President Donald Trump. That memo told staff to find Canadian-made goods in federal <em>civilian</em> purchasing and remove them.</li>
<li>Ottawa's Buy Canadian rules first applied to federal contracts worth $25 million or more, and were designed to reach contracts of $5 million or more by spring 2026 (<a href="https://thedeepdive.ca/washington-asks-the-wto-to-let-it-shut-canadian-firms-out-of-federal-procurement/" target="_blank" rel="noopener">The Deep Dive</a>).</li>
</ul>

<h2>It isn't a ban yet</h2>
<p>The notice is a proposal. Under the agreement's rules, other members have 45 days to object. If Canada objects, Washington can only go ahead after 150 days, about five months, and arbitration would delay it further. If the U.S. pushes ahead anyway, Canada can pull back similar access for American companies, but only for them (<a href="https://thedeepdive.ca/washington-asks-the-wto-to-let-it-shut-canadian-firms-out-of-federal-procurement/" target="_blank" rel="noopener">The Deep Dive</a>).</p>
<p>Former U.S. trade official Kellie Meiman Hock told CBC the filing is "significant" but not "determinative", calling it "a bargaining chip" in the CUSMA review. Canada-U.S. Trade Minister Dominic LeBlanc's office says Ottawa has seen the notice and is assessing what it means for Canadian businesses.</p>
<p>The timing matters. Prime Minister Mark Carney has talked about a possible "landing zone" with tariff relief. But U.S. Secretary of State Marco Rubio said Wednesday he doesn't expect a deal before 2027. The G20 summit in Miami opens Dec. 14.</p>

<h2>Our data check: how much U.S. government money reaches Canada?</h2>
<p>We pulled U.S. federal contract data from <a href="https://www.usaspending.gov/search" target="_blank" rel="noopener">USAspending.gov</a>, the U.S. Treasury's public spending database. We counted contract dollars awarded to recipients with an address in Canada, by U.S. fiscal year (October to September). Totals are in U.S. dollars.</p>
<ul>
<li><strong>Total:</strong> US$1.12 billion in fiscal 2021, a peak of US$1.85 billion in 2023, US$1.84 billion in 2025 and <strong>US$1.29 billion</strong> in fiscal 2026.</li>
<li><strong>Defence is most of it.</strong> The Department of Defense accounted for US$1.02 billion of fiscal 2026's total, or <strong>79%</strong> (CDI calculation). The biggest single recipient was the Canadian Commercial Corporation, the federal Crown corporation that handles Canadian sales to the U.S. military, at US$944 million.</li>
<li><strong>Civilian agencies, the order's target, are the small slice:</strong> US$274 million in fiscal 2026, down from US$857 million in 2023. The Department of Health and Human Services was the biggest civilian buyer, at US$124 million.</li>
<li><strong>In context:</strong> U.S. agencies spent US$823.5 billion on contracts in fiscal 2026. Canada-based recipients got about <strong>0.16%</strong> of it, or 16 cents of every US$100 (CDI calculation).</li>
</ul>
<p>Two caveats. First, this counts where the recipient is located, not where a product was made. Canadian-made goods resold by U.S. distributors don't show up here, and those are among the most exposed. That is one reason trade expert Eric Miller's estimate, about US$1.6 billion a year of Canadian products since 2021 (CBC), is higher than ours for some years. Second, U.S. defence contract data is published with a delay of up to 90 days, so the fiscal 2026 defence total may still rise.</p>

<h2>Why it matters</h2>
<ul>
<li><strong>For Canadian exporters:</strong> companies that sell goods to U.S. civilian agencies, directly or through American resellers, could be cut out. Private-sector sales to U.S. buyers are not affected.</li>
<li><strong>For the trade talks:</strong> the dollars are small next to the tariffs on autos, steel and lumber, but the move gives Washington one more lever in the CUSMA review.</li>
<li><strong>For Ottawa:</strong> Buy Canadian was meant to protect Canadian jobs. Washington is now using it to justify shutting Canadians out, which puts pressure on Ottawa to object at the WTO or trade it away in a deal.</li>
</ul>

<h2>Also today</h2>
<ul>
<li>The Bank of Canada raised its key rate by a quarter point to <strong>2.75%</strong> on Wednesday, its second straight hike, as expected. Our <a href="/blog/bank-canada-raises-rate-2-75-again-2026/">Dec. 9 post</a> has inflation by province.</li>
<li>The government released "North Star: Canada's Foreign Policy", its first foreign policy in more than 20 years, which aims to diversify ties beyond the U.S.</li>
<li>Indian Prime Minister Narendra Modi arrives for his first state visit to Canada in more than a decade.</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
 },
 {
 title: "Bank of Canada Raises Rate to 2.75% Again. Inflation Is 5.9% in Nova Scotia but 2.5% in Ontario.",
 slug: "bank-canada-raises-rate-2-75-again-2026",
 date: "December 9, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-09.webp",
 chartType: 'bar',
 chartTitle: "Consumer prices, October 2026 vs. October 2025, by province (%, all items; Statistics Canada Table 18-10-0004-01, CDI calculation)",
 chartData: [
 { name: "N.S.", value: 5.9 },
 { name: "P.E.I.", value: 5.2 },
 { name: "N.L.", value: 4.9 },
 { name: "N.B.", value: 4.8 },
 { name: "Man.", value: 4.2 },
 { name: "Sask.", value: 3.7 },
 { name: "Que.", value: 3.4 },
 { name: "Alta.", value: 3.3 },
 { name: "Canada", value: 3.1 },
 { name: "B.C.", value: 2.5 },
 { name: "Ont.", value: 2.5 },
 ],
 excerpt: "The Bank of Canada raised its policy rate by a quarter point to 2.75% on Dec. 9, its second straight hike, as economists and markets expected. One rate covers the whole country, but inflation does not: prices rose 5.9% in a year in Nova Scotia and 2.5% in Ontario. The Bank's next decision is Jan. 27, 2027.",
 content: `
<p><strong>TL;DR:</strong> The Bank of Canada raised its policy rate by a quarter point, from 2.5% to <strong>2.75%</strong>, on Dec. 9, its second straight hike and its last decision of 2026. That is what economists and markets expected. The reason is inflation, which hit 3.1% in October, above the Bank's 1% to 3% target range. Our data check: that national number hides a big gap. Prices rose <strong>5.9%</strong> in a year in Nova Scotia, but <strong>2.5%</strong> in Ontario and British Columbia.</p>

<h2 id="update-what-the-bank-decided">Update: what the Bank decided</h2>
<p>At 9:45 a.m. ET on Dec. 9, the Bank of Canada increased its target for the overnight rate by <strong>25 basis points to 2.75%</strong>, with the Bank Rate at 3% and the deposit rate at 2.70% (<a href="https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/" target="_blank" rel="noopener">Bank of Canada</a>). It was the quarter-point hike that markets and economists expected. A hold would have been the surprise, and it did not happen.</p>
<ul>
<li><strong>Why it hiked:</strong> "The economy has proven resilient while inflation is too high and cost pressures are still elevated," the Bank said. The increase "removes the monetary policy stimulus that the economy previously needed and reduces the risk that cost pressures spread broadly and become persistent inflation."</li>
<li><strong>What comes next:</strong> the Bank said the future path of the rate "will be guided by the implications of incoming economic data for the outlook for growth and inflation and our assessment of the risks." Its next scheduled rate announcement is <strong>Jan. 27, 2027</strong>, along with a new Monetary Policy Report.</li>
</ul>
<p><em>Updated Dec. 10, 2026 with the decision. This post was first published as a preview.</em></p>

<h2 id="bank-of-canada-december-rate-decision">What was expected going in</h2>
<ul>
<li>The Bank of Canada announced its decision at 9:45 a.m. ET on Dec. 9 (<a href="https://www.investing.com/news/economy-news/bank-of-canada-widely-expected-to-lift-rates-to-275-5075995" target="_blank" rel="noopener">Reuters</a>).</li>
<li>Before the decision, money markets were pricing in a nearly <strong>96%</strong> chance of a quarter-point hike, and most economists in a Reuters poll expected the rate to rise to 2.75%.</li>
<li>All six big Canadian banks forecast a hike, and most of the C.D. Howe Institute's Monetary Policy Council recommended one (<a href="https://www.cbc.ca/news/business/bank-of-canada-raising-interest-rates-9.6932058" target="_blank" rel="noopener">CBC News</a>).</li>
<li>The U.S. Federal Reserve was also due to announce its decision that day and was widely expected to raise its rate too (Reuters).</li>
</ul>

<h2>Why the Bank wanted to hike</h2>
<p>The Bank raised its policy rate to 2.5% on Oct. 28, its first increase in more than three years (<a href="https://www.bnnbloomberg.ca/business/economics/2026/12/09/bank-of-canada-set-for-final-interest-rate-decision-of-the-year/" target="_blank" rel="noopener">The Canadian Press</a>). Since then, the data has mostly backed a second move:</p>
<ul>
<li><strong>Inflation:</strong> 3.1% in October, mainly because of energy costs. Core measures that strip out volatile items like gasoline ranged from 1.8% to 2.5% (CBC News).</li>
<li><strong>Growth:</strong> the economy grew at a 2.2% annualized pace in the third quarter (Reuters).</li>
<li><strong>Jobs:</strong> employers added 24,000 jobs in November and the unemployment rate fell to 6.4% (CBC News).</li>
</ul>
<p>Governor Tiff Macklem has said businesses are likely to pass higher energy costs on to consumers. He has also admitted the Bank was "too slow" to react to the last inflation surge after the pandemic (CBC News). Economists say the Bank does not want a repeat of 2022 (Reuters).</p>
<p>The case against: core inflation is still near 2%, and the economy was already weakened by tariffs. Macklem himself has said the Bank does not want to "needlessly weaken the economy" (CBC News).</p>

<h2>The data: one rate, very different inflation</h2>
<p>The Bank sets one rate for the whole country. But prices are not rising at the same speed everywhere. Here is how much the consumer price index rose from October 2025 to October 2026:</p>
<table>
<thead><tr><th>Province</th><th>Prices, 12-month change</th></tr></thead>
<tbody>
<tr><td>Nova Scotia</td><td><strong>5.9%</strong></td></tr>
<tr><td>Prince Edward Island</td><td>5.2%</td></tr>
<tr><td>Newfoundland and Labrador</td><td>4.9%</td></tr>
<tr><td>New Brunswick</td><td>4.8%</td></tr>
<tr><td>Manitoba</td><td>4.2%</td></tr>
<tr><td>Saskatchewan</td><td>3.7%</td></tr>
<tr><td>Quebec</td><td>3.4%</td></tr>
<tr><td>Alberta</td><td>3.3%</td></tr>
<tr><td><strong>Canada</strong></td><td><strong>3.1%</strong></td></tr>
<tr><td>British Columbia</td><td>2.5%</td></tr>
<tr><td>Ontario</td><td><strong>2.5%</strong></td></tr>
</tbody>
</table>
<p>Source: Statistics Canada, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" target="_blank" rel="noopener">table 18-10-0004-01</a> (all-items CPI, not seasonally adjusted). The 12-month changes are our calculations from the published index. See every province and city on our <a href="/data/cpi/">CPI tracker</a> and <a href="/inflation/">inflation hub</a>.</p>
<ul>
<li><strong>All four Atlantic provinces are above 4.8%.</strong> That is well above the top of the Bank's 1% to 3% target range.</li>
<li><strong>Ontario and B.C. are at 2.5%</strong>, inside the target range. Together they are home to more than half of Canadians, which helps pull the national number down.</li>
<li>So a hike aimed at 3.1% national inflation lands on households in Halifax and Toronto at the same time, even though their price pressures are very different.</li>
</ul>

<h2>What a hike would mean for your wallet</h2>
<p>Variable-rate mortgages, home equity lines of credit and other loans tied to prime usually move when the Bank moves. Some quick math, using our own example rather than a bank quote:</p>
<ul>
<li>On a variable-rate mortgage with a 25-year amortization, a rate rising from 4.70% to 4.95% adds about <strong>$14 a month per $100,000</strong> borrowed. On $500,000, that is about <strong>$72 a month</strong> (CDI calculation).</li>
<li>Counting October's hike too, the two moves together add about <strong>$143 a month</strong> on $500,000 compared with the start of the fall (CDI calculation, 4.45% to 4.95%).</li>
<li>Savers get a small upside: rates on high-interest savings accounts and GICs tend to rise when the Bank hikes.</li>
</ul>
<p>The bigger picture: the Bank's rate climbed from 0.25% in early 2022 to 5% in July 2023, then was cut to 2.25% by October 2025 (<a href="https://www.bankofcanada.ca/rates/interest-rates/canadian-interest-rates/" target="_blank" rel="noopener">Bank of Canada</a>). The move to 2.75% puts it back where it was from March to September 2025.</p>

<h2>What we were watching at 9:45 a.m., and what happened</h2>
<ul>
<li><strong>The size of the move.</strong> A quarter point was the consensus, and a hold would have been a surprise. The Bank raised the rate by 25 basis points, the consensus outcome.</li>
<li><strong>Hints about 2027.</strong> Before the decision, 15 of 28 economists in the Reuters poll expected at least one more hike in the first half of next year, with the rate then broadly expected to hold at 3%. The Bank did not signal a direction. It said future decisions will be guided by what incoming data mean for growth and inflation, and by its assessment of the risks. Its next decision is Jan. 27, 2027.</li>
<li><strong>The energy story.</strong> The Bank said "lower energy prices have improved the near-term outlook for inflation," but "elevated producer and import price inflation are expected to put upward pressure on consumer prices in the months ahead."</li>
</ul>
<p><em>This post is for information only and is not financial advice.</em></p>
`,
 },
 {
 title: "Quebec Has 20+ Suspected Femicides This Year. Police Counted 19 Women and Girls Killed in All of 2025.",
 slug: "quebec-20-suspected-femicides-year-police-counted-2026",
 date: "December 6, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-06.webp",
 chartType: 'bar',
 chartTitle: "Women and girls homicide victims in Quebec, police-reported, all relationships (Statistics Canada Table 35-10-0156-01)",
 chartData: [
 { name: "2015", value: 19 },
 { name: "2016", value: 16 },
 { name: "2017", value: 29 },
 { name: "2018", value: 18 },
 { name: "2019", value: 21 },
 { name: "2020", value: 25 },
 { name: "2021", value: 31 },
 { name: "2022", value: 27 },
 { name: "2023", value: 40 },
 { name: "2024", value: 35 },
 { name: "2025", value: 19 },
 ],
 excerpt: "On Dec. 6, Quebec is setting up an emergency cabinet task force on femicide after more than 20 suspected femicides this year. Our data check: police recorded 19 women and girls killed in Quebec in all of 2025, by anyone. Nationally, 41% of women killed in 2025 were killed by a spouse or intimate partner, versus 5% of men.",
 content: `
<p><strong>Today is Dec. 6, Canada's National Day of Remembrance and Action on Violence Against Women.</strong> It marks the 1989 attack at Montreal's École Polytechnique, where 14 women were killed. This year, Quebec marks it with a new emergency task force on femicide. The province has recorded <strong>more than 20 suspected femicides</strong> since January.</p>
<p>Our data check puts that number in context. In all of 2025, police in Quebec recorded <strong>19 women and girls killed</strong>, by anyone, according to Statistics Canada. This year's suspected femicides alone already top that.</p>

<h2 id="quebec-femicide-task-force">What happened</h2>
<p>Quebec's new Parti Québécois government announced the task force in interviews on Dec. 4 (<a href="https://www.theglobeandmail.com/canada/article-quebec-launches-emergency-task-force-to-combat-femicide/" target="_blank" rel="noopener">The Canadian Press via the Globe and Mail, Dec. 5</a>).</p>
<ul>
<li><strong>Three ministers.</strong> Status of Women Minister Elsie Lefebvre leads it, with Justice Minister Marie-Claude Sarrazin and Domestic Security Minister Guy Jr Lapointe. They will meet every three months starting this winter. Front-line groups will be invited.</li>
<li><strong>No new money.</strong> The task force is being created without additional funding. Its job is co-ordination: tracking promises and adjusting measures faster.</li>
<li><strong>Promises already on the table.</strong> 70 to 80 more shelter spaces, more funding for community groups, a gradual bank of leave days for victims, prevention in schools and 800 more police officers.</li>
<li><strong>Tools.</strong> Lapointe wants wider use of electronic monitoring bracelets. He will also oversee the "Gabie Renaud law," which lets women get information about a partner's history of domestic violence.</li>
<li><strong>Federal backstop.</strong> Bill C-16, adopted in June 2026, makes coercive control in intimate relationships a criminal offence. It comes into force by 2028.</li>
<li><strong>The scale.</strong> Nearly 40% of Quebec women report at least one act of intimate-partner violence in their lifetime, according to the province's statistics institute. "The statistics are staggering," Lefebvre said.</li>
</ul>

<h2>The data check: what police counted</h2>
<p>Statistics Canada's Homicide Survey counts every police-reported homicide. The latest full year is 2025 (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260722/dq260722a-eng.htm" target="_blank" rel="noopener">The Daily, July 22, 2026</a>).</p>
<ul>
<li><strong>Quebec, 2025:</strong> 19 women and girls were homicide victims. That is a rate of 0.42 per 100,000, the lowest since 2016 (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510015601" target="_blank" rel="noopener">Table 35-10-0156-01</a>).</li>
<li><strong>Quebec, 2026 so far:</strong> more than 20 suspected femicides, by the government's count.</li>
<li><strong>Not a record.</strong> Police counted 40 women and girls killed in Quebec in 2023 and 35 in 2024. 2025 was a low year. 2026 is heading back up.</li>
<li><strong>Canada, 2025:</strong> 175 women and girls were killed, 67 fewer than in 2024. Men and boys were 74% of all victims. But women were far more likely to be killed by a partner: <strong>41% versus 5%</strong> for men.</li>
<li><strong>Partners, nationally:</strong> among solved homicides, 59 women were killed by a spouse or other intimate partner in 2025, down from 84 in 2024. The yearly count has ranged from 55 to 84 since 2014. For men, it was 16 in 2025 (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510011901" target="_blank" rel="noopener">Table 35-10-0119-01</a>).</li>
</ul>
<p><strong>Caveats.</strong> These are two different measures. "Suspected femicides" is a 2026 count that may include cases still under investigation. StatCan's figures are final police-reported homicides of all women and girls, whatever the motive or relationship. Femicide is a subset of that, so the comparison is conservative. Small yearly numbers also swing a lot.</p>

<h2>Why it matters</h2>
<p>Vigils today mark an attack from 37 years ago. The numbers are current. Most women killed in Canada are not killed by strangers: in 2025, police counted 25 women killed by strangers in solved cases, against 59 killed by a partner.</p>
<p>The test for Quebec's task force is whether co-ordination without new money changes outcomes. The province's own count suggests 2026 will finish well above 2025.</p>

<h2>What to watch</h2>
<ul>
<li>The task force's first meeting this winter, and whether funding follows in Quebec's next budget.</li>
<li>Statistics Canada's 2026 homicide data, due next summer, to confirm whether the rise shows up in police numbers.</li>
<li>Coercive-control charges once Bill C-16 takes effect.</li>
</ul>
<p>If you or someone you know is at risk, call 911 in an emergency. In Quebec, SOS violence conjugale is free and open 24/7 at 1-800-363-9010.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.theglobeandmail.com/canada/article-quebec-launches-emergency-task-force-to-combat-femicide/" target="_blank" rel="noopener">The Canadian Press via the Globe and Mail: Quebec launches emergency task force to combat femicide (Dec. 5, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260722/dq260722a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Police-reported crime statistics in Canada, 2025 (July 22, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510015601" target="_blank" rel="noopener">Statistics Canada Table 35-10-0156-01: Homicide victims by gender and Indigenous identity</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510011901" target="_blank" rel="noopener">Statistics Canada Table 35-10-0119-01: Victims of solved homicides by gender and accused-victim relationship</a></li>
<li><a href="https://www.cbc.ca/player/play/9.7448756" target="_blank" rel="noopener">CBC News: A Polytechnique survivor and her daughter, now a student there (Dec. 6, 2026)</a></li>
<li>See our <a href="/sources/">sources page</a> for how we use Statistics Canada data.</li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Calgary's 28 New LRT Trains Are Stuck in California Over a $49-Million Counter-Tariff. Who Pays?",
 slug: "calgarys-28-new-lrt-trains-stuck-california-2026",
 date: "December 5, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-05.webp",
 chartType: 'bar',
 chartTitle: "Tariff cost per Calgary household, by city estimate (CAD) (City of Calgary figures via Global News; 2021 Census households, CDI calculation)",
 chartData: [
 { name: "$49M train bill", value: 98 },
 { name: "$308M exposure (low)", value: 613 },
 { name: "$449M exposure (high)", value: 894 },
 ],
 excerpt: "Calgary Transit is holding 28 new light-rail trains at a Siemens plant in California to avoid a 25% Canadian counter-tariff worth about $49 million. The mayor wants Ottawa to exempt old contracts. Our data check: the city's full tariff-exposure estimate works out to $613 to $894 per Calgary household.",
 content: `
<p><strong>Calgary has 28 new light-rail trains it cannot bring home.</strong> They are sitting at a Siemens plant in Sacramento, California. Crossing the border would trigger Canada's 25% counter-tariff on U.S. goods, which city officials put at about <strong>$49 million</strong>. Mayor Jeromy Farkas asked Ottawa on Friday for an exemption.</p>
<p>The bigger number is the city's full tariff bill. In October, Calgary administration estimated its unmitigated tariff exposure at <strong>$308 million to $449 million</strong>. Our data check: that is about <strong>$613 to $894 for every Calgary household</strong>. The trains alone are about $98 per household.</p>

<h2 id="calgary-lrv-counter-tariff">What happened</h2>
<p>Calgary Transit told Global News on Thursday that the trains are held up by tariff risk (<a href="https://globalnews.ca/news/12177248/nearly-30-calgary-transit-trains-stuck-in-california-over-tariff-concerns/" target="_blank" rel="noopener">Global News, Dec. 3</a>).</p>
<ul>
<li><strong>28 trains, 25% tariff, about $49 million.</strong> The 28 are part of 40 light-rail vehicles bought in three lots at an average of $6.6 million to $7 million each. Twelve have arrived. The orders were placed at least four years ago.</li>
<li><strong>Delivery has slipped.</strong> The full order was due by March 2028. The latest schedule says June 2028.</li>
<li><strong>The old trains keep running.</strong> The new cars replace the last of the aging U2 fleet, some in service since the 1980s. An industry analyst told Global News Calgarians could pay "either way," through higher maintenance costs.</li>
<li><strong>The mayor wants an exemption.</strong> Farkas asked Ottawa to exempt city contracts signed before Sept. 8 and to set up a tariff relief fund for later ones. He said an October letter to Finance Minister François-Philippe Champagne went unanswered (<a href="https://globalnews.ca/news/12179487/calgary-counter-tariff-exemption-request/" target="_blank" rel="noopener">Global News, Dec. 4</a>).</li>
<li><strong>Ottawa points to a remission process.</strong> A Finance Canada spokesperson said municipalities can seek relief in "specific and exceptional circumstances," including pre-existing contractual obligations. Siemens is also working with the federal government on a waiver. No relief has been confirmed.</li>
<li><strong>Politics.</strong> Conservative trade critic Stephanie Kusie opposes exemptions. She says Ottawa should get a trade deal with the U.S. instead.</li>
</ul>

<h2>The data check: what the tariff bill means per household</h2>
<p>Coverage reports totals. We divided them by Calgary's 502,301 occupied private dwellings from the 2021 Census (see our <a href="/location/calgary/">Calgary data page</a>).</p>
<ul>
<li><strong>$49 million train bill:</strong> about <strong>$98 per household</strong> (about $37.50 per resident).</li>
<li><strong>$308 million low-end exposure:</strong> about <strong>$613 per household</strong>.</li>
<li><strong>$449 million high-end exposure:</strong> about <strong>$894 per household</strong>.</li>
<li><strong>Canadian retaliatory share only:</strong> the city says 65% of its exposure comes from Canadian counter-tariffs, with 35% from U.S. tariffs. Applied to the range, that is $200 million to $292 million, or about <strong>$399 to $581 per household</strong>.</li>
</ul>
<p>For scale, Calgary's median after-tax household income was $85,000 in the 2021 Census. The high-end estimate is about 1% of that.</p>
<p><strong>Caveats.</strong> These are the city's estimates of unmitigated exposure. The city's supply chain director told council it does not mean this is what the city will pay. Our division assumes the cost is spread evenly across households, and it uses 2021 household counts. Calgary has grown since. Costs could also land on riders, other budgets or senior governments instead of property taxes.</p>

<h2>Why it matters</h2>
<p>Counter-tariffs were designed to hit U.S. exporters. Here they hit a Canadian city for trains ordered before the trade war. Few firms build light-rail vehicles, so there is no easy Canadian substitute. Calgary's newer Green Line cars are separately being sourced from a manufacturer in Spain, not California.</p>
<p>The test is whether Ottawa uses its remission framework for municipal contracts. Other cities that buy from the same Sacramento plant could face the same question.</p>

<h2>What to watch</h2>
<ul>
<li>Whether Finance Canada grants a remission for the 28 trains, or answers Calgary's October letter.</li>
<li>Whether Calgary city council changes its four-year budget to cover tariff costs.</li>
<li>The Bank of Canada's rate decision on Wednesday, Dec. 9, the next big number for household budgets.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://globalnews.ca/news/12179487/calgary-counter-tariff-exemption-request/" target="_blank" rel="noopener">Global News: Calgary calls for exemptions from Canadian counter-tariffs amid cost concerns (Dec. 4, 2026)</a></li>
<li><a href="https://globalnews.ca/news/12177248/nearly-30-calgary-transit-trains-stuck-in-california-over-tariff-concerns/" target="_blank" rel="noopener">Global News: Nearly 30 Calgary Transit trains stuck in California over tariff concerns (Dec. 3, 2026)</a></li>
<li><a href="https://calgaryherald.com/news/city-delaying-lrt-procurement-from-u-s-due-to-49-million-tariff-costs/" target="_blank" rel="noopener">Calgary Herald: Calgary delays LRT vehicle order to avoid tariffs (Dec. 4, 2026)</a></li>
<li>Statistics Canada, 2021 Census of Population, via <a href="/location/calgary/">Canadian Data Insights: Calgary</a> (see our <a href="/sources/">sources page</a>)</li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Canada Added 24,000 Jobs in November. Youth Unemployment Is Still Stuck at 13.4%",
 slug: "canada-added-24000-jobs-november-youth-unemployment-2026",
 date: "December 4, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-04.webp",
 chartType: 'area',
 chartTitle: "Canada's unemployment rate, monthly, Nov. 2024 to Nov. 2026 (%, seasonally adjusted; Statistics Canada, Table 14-10-0287-01)",
 chartData: [
 { name: "Nov 24", value: 7.0 },
 { name: "Dec 24", value: 6.7 },
 { name: "Jan 25", value: 6.7 },
 { name: "Feb 25", value: 6.6 },
 { name: "Mar 25", value: 6.8 },
 { name: "Apr 25", value: 6.9 },
 { name: "May 25", value: 7.0 },
 { name: "Jun 25", value: 6.9 },
 { name: "Jul 25", value: 6.9 },
 { name: "Aug 25", value: 7.1 },
 { name: "Sep 25", value: 7.1 },
 { name: "Oct 25", value: 6.9 },
 { name: "Nov 25", value: 6.6 },
 { name: "Dec 25", value: 6.8 },
 { name: "Jan 26", value: 6.5 },
 { name: "Feb 26", value: 6.7 },
 { name: "Mar 26", value: 6.7 },
 { name: "Apr 26", value: 6.9 },
 { name: "May 26", value: 6.6 },
 { name: "Jun 26", value: 6.5 },
 { name: "Jul 26", value: 6.4 },
 { name: "Aug 26", value: 6.4 },
 { name: "Sep 26", value: 6.5 },
 { name: "Oct 26", value: 6.7 },
 { name: "Nov 26", value: 6.4 },
 ],
 excerpt: "Canada added 24,000 jobs in November and the unemployment rate fell to 6.4%, better than the 6.6% economists expected. But most of the drop came from 57,000 fewer people looking for work, and youth unemployment is still stuck at 13.4%, about two and a half times the rate for workers aged 25 to 54. It is the last big number before the Bank of Canada's Dec. 9 decision.",
 content: `
<p><strong>TL;DR:</strong> Canada added <strong>24,000</strong> jobs in November and the unemployment rate fell 0.3 points to <strong>6.4%</strong>, beating the 6.6% economists expected (Statistics Canada). Full-time jobs rose by 47,000. But most of the drop in the rate came from <strong>57,000 fewer people looking for work</strong>. Youth unemployment barely moved at <strong>13.4%</strong>, about 2.5 times the rate for workers aged 25 to 54. This is the last major number before the Bank of Canada's rate decision on Dec. 9. <em>Updated after the 8:30 a.m. ET release.</em></p>

<h2 id="november-jobs-youth-unemployment">November jobs: the headline improved, the youth gap did not</h2>
<p>Statistics Canada released the Labour Force Survey for November at 8:30 a.m. ET (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/nL3M-4AV0Y8" title="Why Canada&#x27;s Unemployment Drop Skipped Young Workers" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/6TE_ZU_c2_8" title="Is Canada&#x27;s Job Market Really Getting Better?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<ul>
<li><strong>Jobs:</strong> employment edged up by <strong>24,000</strong> (+0.1%), slightly ahead of the 20,000 gain in the Reuters poll and below RBC's 30,000. Full-time work rose by 47,000 while part-time fell by 23,000.</li>
<li><strong>Unemployment rate:</strong> down 0.3 points to <strong>6.4%</strong>, below the 6.6% consensus and back to where it was in July and August.</li>
<li><strong>Why the rate fell:</strong> mostly because <strong>57,000 fewer people</strong> searched for work (-3.8%). Participation slipped to 64.7%. The employment rate was unchanged at 60.5%.</li>
<li><strong>Wages:</strong> average hourly wages rose 2.4% from a year earlier, to $37.88 (not seasonally adjusted).</li>
<li><strong>Who gained:</strong> finance, insurance and real estate (+24,000), construction (+17,000) and utilities (+9,800). Information, culture and recreation lost 18,000 jobs and manufacturing lost 15,000.</li>
<li><strong>Where:</strong> Quebec (+16,000), British Columbia (+14,000), New Brunswick and P.E.I. gained. Ontario's unemployment rate is still 7.2%; Newfoundland and Labrador's is 9.1%.</li>
</ul>

<h2>The data: young workers are still stuck</h2>
<p>We pulled the seasonally adjusted figures from Statistics Canada's Labour Force Survey, including today's November numbers.</p>
<table>
<thead><tr><th></th><th>July 2026</th><th>October 2026</th><th>November 2026</th></tr></thead>
<tbody>
<tr><td>Employment, all ages (15+)</td><td>21,214,800</td><td>21,100,100</td><td>21,124,000</td></tr>
<tr><td>Employment, ages 15 to 24</td><td>2,742,900</td><td>2,665,300</td><td>2,670,400</td></tr>
<tr><td>Employment, ages 25 to 54</td><td>14,123,400</td><td>14,100,000</td><td>14,121,200</td></tr>
<tr><td>Unemployment rate, all ages</td><td>6.4%</td><td>6.7%</td><td><strong>6.4%</strong></td></tr>
<tr><td>Unemployment rate, ages 15 to 24</td><td>12.6%</td><td>13.7%</td><td><strong>13.4%</strong></td></tr>
<tr><td>Unemployment rate, ages 25 to 54</td><td>5.5%</td><td>5.6%</td><td>5.3%</td></tr>
</tbody>
</table>
<p>Source: Statistics Canada, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410028701" target="_blank" rel="noopener">table 14-10-0287-01</a> (seasonally adjusted estimates). Shares and ratios below are our calculations.</p>
<ul>
<li><strong>The overall rate is back to July. Youth is not.</strong> The headline rate is back at 6.4%. Youth unemployment is 13.4%, still well above the 12.6% of July. Core-aged men are at 5.4% and core-aged women at 5.2%.</li>
<li><strong>Young workers took most of the slump.</strong> Of the 114,700 jobs lost from July to October, <strong>77,600</strong> were held by people aged 15 to 24, about two-thirds. In November, youth employment rose by only about 5,000, so most of those jobs have not come back.</li>
<li><strong>A year of lost ground.</strong> Youth employment is down 91,000 from November 2025, and the youth employment rate fell 1.1 points to 54.1%. Statistics Canada notes youth unemployment has stayed above its pre-pandemic average of 10.8% since October 2023.</li>
<li><strong>The population is outrunning the jobs.</strong> Over 12 months, the population aged 15 and older grew by 200,000 while the number of people with jobs fell by 12,000.</li>
<li><strong>The public sector is shrinking.</strong> Public-sector employees fell by 27,000 in November and by 125,000 since May, mostly in public administration and education. Private-sector employees are up 178,000 since February.</li>
</ul>
<p>Monthly jobs data: <a href="/data/jobs/">Canadian Data Insights jobs page</a>.</p>

<h2>Why your wallet cares: the Dec. 9 rate decision</h2>
<p>The Bank of Canada raised its policy rate by a quarter point to 2.5% on Oct. 28, its first increase since July 2023 (<a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" target="_blank" rel="noopener">Bank of Canada</a>). The economy grew 0.5% in the third quarter, about 2.2% annualized, beating forecasts (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily</a>).</p>
<p>Before the release, RBC said a solid jobs print would support its call for another quarter-point hike on Dec. 9, and a soft one could weaken the case (<a href="https://www.rbc.com/en/economics/forward-guidance/canadas-gdp-jobs-data-to-test-case-for-december-rate-hike/" target="_blank" rel="noopener">RBC Economics</a>). November was a beat on both jobs and the rate, with full-time work leading. But the rate fell partly because fewer people were looking, and wage growth is modest at 2.4%.</p>
<ul>
<li><strong>If the Bank hikes</strong>, prime goes up, and so do payments on variable-rate mortgages, home equity lines of credit and other prime-linked loans.</li>
<li><strong>If you are young and job hunting</strong>, today's better headline does not show up in your numbers yet. More than one in eight young people in the labour force is still unemployed.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Labour Force Survey, November 2026</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410028701" target="_blank" rel="noopener">Statistics Canada: Table 14-10-0287-01, Labour force characteristics, monthly, seasonally adjusted</a></li>
<li><a href="https://ca.news.yahoo.com/news-today-bill-c-39-093137112.html" target="_blank" rel="noopener">The Canadian Press via Yahoo News Canada: In the news today (Dec. 4, 2026)</a></li>
<li><a href="https://www.rbc.com/en/economics/forward-guidance/canadas-gdp-jobs-data-to-test-case-for-december-rate-hike/" target="_blank" rel="noopener">RBC Economics: Canada's GDP, jobs data to test case for December rate hike</a></li>
<li><a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" target="_blank" rel="noopener">Bank of Canada: Bank of Canada raises the policy rate by 25 basis points to 2½% (Oct. 28, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Gross domestic product, income and expenditure, third quarter 2026</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Groceries Could Cost a Family Up to $602 More in 2027. StatCan Shows Prices Are Up 32% Since 2020",
 slug: "groceries-could-cost-family-602-2027-statcan-2026",
 date: "December 3, 2026",
 category: "News",
 readTime: "9 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-03.webp",
 chartType: 'bar',
 chartTitle: "Grocery price inflation, October vs. a year earlier (%) (Statistics Canada, CPI food purchased from stores, Table 18-10-0004-01)",
 chartData: [
 { name: "Oct 2021", value: 3.9 },
 { name: "Oct 2022", value: 11.0 },
 { name: "Oct 2023", value: 5.4 },
 { name: "Oct 2024", value: 2.7 },
 { name: "Oct 2025", value: 3.4 },
 { name: "Oct 2026", value: 2.0 },
 ],
 excerpt: "Canada's Food Price Report 2027 says a family of four could spend up to $17,826.50 on food next year, $602.83 more than in 2026. Statistics Canada data show grocery inflation has cooled to 2%, but prices are still up almost 32% since 2020.",
 content: `
<p><strong>TL;DR:</strong> Canada's Food Price Report 2027 came out this morning. It forecasts food prices rising 1.5% to 3.5% next year. At the top of that range, a family of four would spend up to <strong>$17,826.50</strong> on food, <strong>$602.83</strong> more than in 2026. That is about $50 a month. Statistics Canada data show grocery inflation has already cooled to 2.0%, below overall inflation. But grocery prices are still up <strong>31.9%</strong> since October 2020.</p>
<p><strong>Update, Dec. 3, 11:30 a.m. ET:</strong> Prime Minister Mark Carney says Canada will miss its 2030 climate target. <a href="#carney-net-zero-climate-targets">See what the emissions data show</a>.</p>

<h2 id="food-price-report-2027">What happened</h2>
<p>The 17th edition of Canada's Food Price Report was released Thursday. It is produced by the Agri-Food Analytics Lab at Dalhousie University with the University of Guelph and other universities (<a href="https://www.cp24.com/news/canada/2026/12/03/a-just-released-report-predicts-how-much-more-canadians-will-pay-for-groceries-in-2027/" target="_blank" rel="noopener">The Canadian Press</a>).</p>
<ul>
<li><strong>Prices up 1.5% to 3.5% in 2027.</strong> That is gentler than the 4% to 6% the report forecast for 2026. It says actual food inflation this year came in at 3.92%.</li>
<li><strong>Up to $602.83 more for a family of four.</strong> The reference family is two adults aged 31 to 50, a teenage boy and a girl aged 9 to 13. Their total food bill could reach $17,826.50 (<a href="https://nationalpost.com/modern-life/family-of-four-will-spend-600-more-on-food-2027-forecast/" target="_blank" rel="noopener">National Post</a>).</li>
<li><strong>Meat and vegetables lead.</strong> The report expects meat up 3% to 5%, vegetables up 2.5% to 4.5%, fruit and nuts and restaurants up 2% to 4%, dairy and eggs up 1% to 3%, and bakery up 0.5% to 2.5% (<a href="https://toronto.citynews.ca/wp-content/blogs.dir/sites/10/2026/12/02/2027_Food_Price_Report.pdf" target="_blank" rel="noopener">Canada's Food Price Report 2027</a>).</li>
<li><strong>Why prices keep rising.</strong> The authors point to energy costs from the war in Iran, which take six to nine months to reach grocery shelves. They also cite a near-record El Niño that threatens crops like corn, wheat, coffee and sugar, and a weaker loonie that makes imports cost more.</li>
<li><strong>Some relief on beef.</strong> Cattle herds are showing early signs of recovery, so beef may not rise as much. A full recovery will still take a couple of years.</li>
</ul>

<h2>Why it matters</h2>
<ul>
<li><strong>Every household pays it.</strong> Food is a weekly bill you cannot skip. At $17,826.50 a year, the reference family would spend about $343 a week on food.</li>
<li><strong>Slower is not cheaper.</strong> A lower rate means prices rise more slowly. It does not mean they come down. Co-author Sadaf Mollaei said prices have climbed about 33% in six years (<a href="https://www.cp24.com/news/canada/2026/12/03/a-just-released-report-predicts-how-much-more-canadians-will-pay-for-groceries-in-2027/" target="_blank" rel="noopener">The Canadian Press</a>).</li>
<li><strong>The range is wide.</strong> The $602.83 uses the top of the forecast. At the low end, 1.5%, the same family would pay about $258 more (CDI calculation from the report's figures).</li>
<li><strong>Lower-income families feel it most.</strong> An extra $50 a month takes a bigger bite out of a smaller budget.</li>
</ul>

<h2>The data: grocery inflation has cooled, the price level has not</h2>
<p>Statistics Canada's Consumer Price Index tracks food bought in stores, which excludes restaurants (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" target="_blank" rel="noopener">Table 18-10-0004-01</a>). The latest month is October 2026.</p>
<ul>
<li><strong>+2.0%</strong> from a year earlier. Overall inflation was <strong>+3.1%</strong>. Groceries are now rising more slowly than prices in general.</li>
<li>Grocery prices have <strong>fallen 1.3%</strong> since their June 2026 peak.</li>
<li>But they are <strong>up 31.9%</strong> since October 2020. Overall prices are up 23.9% over the same stretch.</li>
<li>The worst year was 2022, when grocery prices jumped <strong>11.0%</strong> year over year in October. See the chart above.</li>
</ul>

<h3>What got pricier and what got cheaper</h3>
<p>Statistics Canada's average retail prices for October, released Dec. 2, show big gaps between items (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810024501" target="_blank" rel="noopener">Table 18-10-0245-01</a>). National averages, October 2026 vs. October 2025:</p>
<ul>
<li><strong>Up:</strong> ground beef $15.83 to $16.96 a kilogram (+7.1%), whole chicken $7.40 to $8.58 a kilogram (+15.9%), tomatoes $4.64 to $5.26 a kilogram (+13.4%), bananas $1.67 to $1.89 a kilogram (+13.2%), grapes (+17.1%) and canned salmon (+23.5%).</li>
<li><strong>Flat:</strong> a dozen eggs $4.76 to $4.78, ground coffee (340 g) $9.30 to $9.32. Four litres of milk rose 2.9% to $7.03 and white bread rose 2.5% to $3.62.</li>
<li><strong>Down:</strong> beef top sirloin $28.57 to $26.11 a kilogram (-8.6%), bacon (500 g) $7.68 to $6.73 (-12.4%), strawberries (454 g) $5.17 to $4.46 (-13.7%) and margarine (907 g) $7.29 to $5.93 (-18.7%).</li>
</ul>
<p>Note: the report's forecast includes restaurant meals, while StatCan's grocery index does not. Average prices for fresh produce can swing a lot from month to month. Track the trend on our <a href="/inflation/groceries/">grocery inflation tracker</a> and <a href="/inflation/food/">food inflation page</a>.</p>

<h2>What you can do</h2>
<ul>
<li>Shop the price drops. Sirloin, bacon, strawberries and margarine are cheaper than a year ago. Ground beef and whole chicken are not.</li>
<li>Compare unit prices per kilogram or per 100 g, not package prices.</li>
<li>Plan meals around flyers and stock up on shelf-stable staples when they go on sale.</li>
<li>Expect the high end if energy prices stay high and the loonie stays weak.</li>
</ul>

<h2>What to watch</h2>
<ul>
<li>November CPI from Statistics Canada later this month, the next read on grocery inflation.</li>
<li>Friday's Labour Force Survey and the Bank of Canada's Dec. 9 rate decision.</li>
<li>Energy and diesel prices, which the report says show up at the grocery store six to nine months later.</li>
</ul>

<h2 id="carney-net-zero-climate-targets">Breaking: Carney says Canada will miss its 2030 climate target</h2>
<p>Prime Minister Mark Carney said Thursday that Canada will miss the 2030 climate target set under Justin Trudeau. That target was a cut of 40% to 45% below 2005 levels. Carney said Canada is on track for a cut of about a quarter instead (<a href="https://apnews.com/article/canada-climate-carney-miss-target-7bc733c2c8a9c164b88ea564fd0f3038" target="_blank" rel="noopener">AP</a>). It is the first time his government has publicly admitted the country is off track (<a href="https://www.cbc.ca/news/politics/carney-canada-climate-targets-9.7446239" target="_blank" rel="noopener">The Canadian Press via CBC</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/FI9eqeCfv_E" title="Why Carney Gave Up on Canada&#x27;s Climate Target" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/P7U6yEAYz5g" title="Can Canada Still Hit Its Emissions Target?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<ul>
<li><strong>A new plan.</strong> Carney launched a Net-Zero Action Agenda. It leans on investment and incentives instead of bans and penalties. He said Canada can't get there "by simply banning gas-powered cars or by raising costs for Canadian families and businesses."</li>
<li><strong>The "triple-double" by 2050.</strong> Double Canada's electricity supply. Double electricity's share of the energy we use, from about one-fifth to 40%. Double energy productivity. Ottawa says together these could cut emissions by up to two-thirds (<a href="https://www.pm.gc.ca/en/news/news-releases/2026/12/03/prime-minister-carney-launches-net-zero-action-agenda-cut-emissions" target="_blank" rel="noopener">Prime Minister's Office</a>).</li>
<li><strong>The money.</strong> Budget 2026 proposes more than $50 billion in new investment. Total federal spending on the clean power grid would top $115 billion by 2041-42.</li>
<li><strong>For households.</strong> A $2 billion National Heat Pump Rebate for up to 820,000 homes, and up to $5,000 toward a new electric vehicle in 2027.</li>
<li><strong>Goals become indicators.</strong> Instead of new targets, Ottawa will track year-over-year performance indicators. Canadians can comment on the plan until Jan. 15, 2027 (<a href="https://www.canada.ca/en/environment-climate-change/services/climate-change/net-zero-action.html" target="_blank" rel="noopener">Canada.ca</a>).</li>
</ul>

<h3>The data: how far off track Canada is</h3>
<p>Environment and Climate Change Canada's latest inventory covers emissions up to 2024 (<a href="https://www.canada.ca/en/environment-climate-change/services/environmental-indicators/greenhouse-gas-emissions.html" target="_blank" rel="noopener">Canadian Environmental Sustainability Indicators, National Inventory Report 1990-2024</a>).</p>
<ul>
<li><strong>763 megatonnes</strong> in 2005, the base year. <strong>685 megatonnes</strong> in 2024. That is a cut of 78 megatonnes, or <strong>10.3%</strong>, in 19 years.</li>
<li>A 40% cut means getting to about <strong>458 megatonnes</strong> by 2030. A 45% cut means about 420. "About a quarter" below 2005 works out to roughly <strong>572 megatonnes</strong>, about 114 megatonnes above the 40% line (CDI calculation).</li>
<li>To reach 40% from 2024, Canada would need to cut about <strong>227 megatonnes in six years</strong>, roughly 38 megatonnes a year. Since 2005 it has averaged about 4 megatonnes a year. That is about <strong>nine times faster</strong> than anything Canada has done (CDI calculation).</li>
<li><strong>Almost all the progress came from power plants.</strong> Electricity emissions fell from 115.9 to 49.6 megatonnes, a cut of 66 megatonnes (-57%). That is most of the national drop. Oil and gas rose 5% to 207.6 megatonnes. Transport fell just 3% to 151.4. That helps explain why the new plan bets on electricity.</li>
<li><strong>Per person, the drop is bigger.</strong> Emissions per Canadian fell from 23.7 tonnes in 2005 to 16.6 tonnes in 2024 (-30%), because the population grew.</li>
</ul>

<h3>Province by province</h3>
<p>Emissions in 2005 and 2024 (megatonnes of CO2 equivalent, ECCC), with 2024 emissions per person (CDI calculation using <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901" target="_blank" rel="noopener">Statistics Canada population, July 1, 2024</a>):</p>
<table>
<thead><tr><th>Province</th><th>2005</th><th>2024</th><th>Change</th><th>Tonnes per person, 2024</th></tr></thead>
<tbody>
<tr><td>Alberta</td><td>251.2</td><td>260.1</td><td>+3.5%</td><td>53.1</td></tr>
<tr><td>Ontario</td><td>203.4</td><td>157.8</td><td>-22.4%</td><td>9.8</td></tr>
<tr><td>Quebec</td><td>85.3</td><td>77.5</td><td>-9.1%</td><td>8.6</td></tr>
<tr><td>Saskatchewan</td><td>82.5</td><td>71.7</td><td>-13.1%</td><td>57.6</td></tr>
<tr><td>British Columbia</td><td>62.3</td><td>56.6</td><td>-9.1%</td><td>10.0</td></tr>
<tr><td>Manitoba</td><td>20.8</td><td>21.4</td><td>+2.9%</td><td>14.4</td></tr>
<tr><td>Nova Scotia</td><td>22.0</td><td>13.7</td><td>-37.7%</td><td>12.7</td></tr>
<tr><td>New Brunswick</td><td>20.0</td><td>12.8</td><td>-36.0%</td><td>14.9</td></tr>
<tr><td>Newfoundland and Labrador</td><td>10.7</td><td>8.6</td><td>-19.6%</td><td>15.8</td></tr>
<tr><td>Prince Edward Island</td><td>1.9</td><td>1.5</td><td>-21.1%</td><td>8.4</td></tr>
</tbody>
</table>
<ul>
<li><strong>Alberta is the only big emitter above its 2005 level.</strong> It produced 38% of Canada's emissions in 2024, mostly from oil and gas.</li>
<li><strong>Ontario made the biggest cut</strong>, 45.6 megatonnes (-22%), mainly by closing its coal-fired power plants. Nova Scotia and New Brunswick cut more than a third.</li>
<li><strong>Per person, the gap is huge.</strong> Saskatchewan (57.6 tonnes) and Alberta (53.1 tonnes) emit roughly five to seven times more per resident than Ontario (9.8) or Quebec (8.6).</li>
</ul>
<p>Note: national totals exclude land use, land-use change and forestry. The 572-megatonne figure illustrates "about a quarter" below 2005. It is not a government projection. The territories are small emitters and are left out of the table.</p>

<h3>What it means for you</h3>
<ul>
<li>Fewer rules that raise prices, more rebates. Watch for the heat pump rebate and the 2027 EV incentive if you plan to switch.</li>
<li>Ottawa says households switching from oil heating or electric baseboards to a heat pump could save an average of $1,400 a year.</li>
<li>The plan depends on building a lot more power, fast. Watch provincial utility plans and power bills.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cp24.com/news/canada/2026/12/03/a-just-released-report-predicts-how-much-more-canadians-will-pay-for-groceries-in-2027/" target="_blank" rel="noopener">The Canadian Press via CP24: A just-released report predicts how much more Canadians will pay for groceries in 2027 (Dec. 3, 2026)</a></li>
<li><a href="https://nationalpost.com/modern-life/family-of-four-will-spend-600-more-on-food-2027-forecast/" target="_blank" rel="noopener">National Post: Family of four will pay $600 more for food in 2027 (Dec. 3, 2026)</a></li>
<li><a href="https://toronto.citynews.ca/wp-content/blogs.dir/sites/10/2026/12/02/2027_Food_Price_Report.pdf" target="_blank" rel="noopener">Canada's Food Price Report 2027 (Agri-Food Analytics Lab, Dalhousie University, PDF)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" target="_blank" rel="noopener">Statistics Canada: Table 18-10-0004-01, Consumer Price Index, monthly, not seasonally adjusted</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810024501" target="_blank" rel="noopener">Statistics Canada: Table 18-10-0245-01, Monthly average retail prices for selected products</a></li>
<li><a href="https://www.pm.gc.ca/en/news/news-releases/2026/12/03/prime-minister-carney-launches-net-zero-action-agenda-cut-emissions" target="_blank" rel="noopener">Prime Minister of Canada: Prime Minister Carney launches Net-Zero Action Agenda (Dec. 3, 2026)</a></li>
<li><a href="https://www.cbc.ca/news/politics/carney-canada-climate-targets-9.7446239" target="_blank" rel="noopener">The Canadian Press via CBC News: Carney says Canada won't meet climate targets (Dec. 3, 2026)</a></li>
<li><a href="https://apnews.com/article/canada-climate-carney-miss-target-7bc733c2c8a9c164b88ea564fd0f3038" target="_blank" rel="noopener">AP: Carney concedes Canada will miss climate targets, shifts to investment-led plan (Dec. 3, 2026)</a></li>
<li><a href="https://www.canada.ca/en/environment-climate-change/services/climate-change/net-zero-action.html" target="_blank" rel="noopener">Government of Canada: Overview: Net-Zero Action</a></li>
<li><a href="https://www.canada.ca/en/environment-climate-change/services/environmental-indicators/greenhouse-gas-emissions.html" target="_blank" rel="noopener">Environment and Climate Change Canada: Canadian Environmental Sustainability Indicators, Greenhouse gas emissions (National Inventory Report 1990-2024)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901" target="_blank" rel="noopener">Statistics Canada: Table 17-10-0009-01, Population estimates, quarterly</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Canada Gets a D+ for Kids' Physical Activity. Only 19% of Teens Stay Within Screen-Time Limits",
 slug: "canada-gets-d-kids-physical-activity-only-2026",
 date: "December 2, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-02.webp",
 chartType: 'bar',
 chartTitle: "Share of kids within recommended recreational screen-time limits, by age, 2023 (%) (Statistics Canada, CHSCY, Tables 13-10-0947-01 and 13-10-0948-01)",
 chartData: [
 { name: "Ages 3 to 4", value: 55.5 },
 { name: "Ages 5 to 11", value: 68.6 },
 { name: "Ages 12 to 17", value: 19.0 },
 ],
 excerpt: "A new global report card gives Canada a D+ for getting kids moving, and a D- for active play. Statistics Canada's newest child health survey adds a sharper number: only 19% of teens say they stay within recommended screen-time limits.",
 content: `
<p><strong>TL;DR:</strong> Canada got a D+ for kids' physical activity in a new global report card released today. We rank seventh of 58 countries on organized sport, but get a D- for active play and a D for screen time. Statistics Canada's latest child health survey shows only 19% of teens stay within recommended screen-time limits. Parents are more stressed than before the pandemic, too.</p>

<h2 id="kids-activity-report-card">What happened</h2>
<p>The Active Healthy Kids Global Alliance released its Global Matrix 5.0 on Wednesday. The Ottawa-based research network graded physical activity for kids aged 5 to 17 in 67 countries and regions (<a href="https://www.activehealthykids.org/2026/12/02/the-global-matrix-5-0-is-here/" target="_blank" rel="noopener">Active Healthy Kids Global Alliance</a>).</p>
<ul>
<li><strong>Canada got a D+ overall.</strong> That was also the global average. A D+ means only 34% to 39% of kids meet the benchmarks. "That's a failing grade," said Mark Tremblay, the alliance's president (<a href="https://www.cbc.ca/news/health/canada-youth-physical-activity-report-card-9.7444002" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Middle of the pack.</strong> On overall physical activity, Canada placed 31st of 55 countries. Finland and South Africa tied for first with an A-. The United States placed 46th.</li>
<li><strong>Great at sport, bad at play.</strong> Canada placed seventh of 58 countries for organized sport. It got a B for government efforts and a B- for schools. But it got a D- for active play.</li>
<li><strong>Screens are a weak spot.</strong> Canada got a D on sedentary behaviour. Only about 27% to 33% of kids were estimated to stay under two hours of recreational screen time a day.</li>
<li><strong>Kids with disabilities fare worse.</strong> Canada got an F for their active play and a D+ overall. About 70% of grades for this group could not be assigned for lack of data.</li>
</ul>

<h2>Why it matters</h2>
<ul>
<li><strong>Health now and later.</strong> Staying active is linked to lower risk of chronic disease later in life and a stronger heart. Experts link heavy screen use to rising anxiety and depression in youth (<a href="https://www.cbc.ca/news/health/canada-youth-physical-activity-report-card-9.7444002" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>The cheap part is the weak part.</strong> Canada scores well on organized sport, which families pay for. It scores worst on free, everyday play: ball hockey on the street, biking, running around with friends.</li>
<li><strong>The target is simple.</strong> Canada recommends at least 60 minutes a day of moderate-to-vigorous activity for ages 5 to 17. CBC cites a 2025 Statistics Canada report finding four in five teens fall short.</li>
<li><strong>Why kids are less active.</strong> Experts point to screens, parents driving kids short distances they could walk or bike, and climate pressures like extreme heat and air pollution that keep kids indoors.</li>
</ul>

<h2>The data: the teen screen-time cliff</h2>
<p>Statistics Canada released its 2025 Canadian Health Survey on Children and Youth on Dec. 1 (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261201/dq261201a-eng.htm" target="_blank" rel="noopener">The Daily</a>). The latest screen-time figures are from 2023.</p>
<ul>
<li><strong>55.5%</strong> of kids aged 3 to 4 stayed within recommended recreational screen-time limits, as reported by parents.</li>
<li><strong>68.6%</strong> of kids aged 5 to 11 did (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310094701" target="_blank" rel="noopener">Table 13-10-0947-01</a>).</li>
<li><strong>Only 19.0%</strong> of youth aged 12 to 17 said they did. That is fewer than one in five (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310094801" target="_blank" rel="noopener">Table 13-10-0948-01</a>).</li>
</ul>
<p>Note: limits differ by age, and teens answer for themselves while parents answer for younger kids. So treat the teen drop as a signal, not an exact comparison.</p>

<h3>Teen mental health has not fully bounced back</h3>
<ul>
<li><strong>66.2%</strong> of teens rated their own mental health excellent or very good in 2019.</li>
<li>That fell to <strong>58.4%</strong> in 2023, then rose to <strong>62.0%</strong> in 2024 and <strong>62.7%</strong> in 2025. Still below 2019.</li>
<li>Teens who met sleep guidelines slipped from <strong>66.1%</strong> in 2019 to <strong>61.6%</strong> in 2023.</li>
<li>One bright spot: teens reporting high life stress fell from <strong>20.2%</strong> in 2019 to <strong>17.1%</strong> in 2025.</li>
</ul>

<h3>Parents are more stressed</h3>
<p>Among parents of kids aged 1 to 17, <strong>31.4%</strong> said their own life was quite a bit or extremely stressful in 2025. That was <strong>26.2%</strong> in 2019. Parents rated <strong>79.0%</strong> of kids' mental health as excellent or very good in 2025, down from <strong>83.2%</strong> in 2019 (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310094701" target="_blank" rel="noopener">Table 13-10-0947-01</a>).</p>
<p>Note: the survey covers the 10 provinces. It excludes First Nations reserves and some children in foster care. It does not measure the global report card's grades directly.</p>

<h2>What you can do</h2>
<ul>
<li>Aim for the 60 minutes. It can add up across the day: walking to school, recess, play after supper.</li>
<li>Swap some short car trips for walking or biking when it is safe.</li>
<li>Unstructured play counts and costs nothing. Parks, driveways and backyards all work.</li>
<li>For teens, set screen-free times, such as meals and the hour before bed.</li>
</ul>

<h2>What to watch</h2>
<ul>
<li>Whether Ottawa or the provinces respond with new active-play or school-sport funding.</li>
<li>StatCan's next release of combined 2024 and 2025 data, which will add the territories in 2027.</li>
<li>Better data on kids with disabilities. Most of their grades could not be assigned this time.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/health/canada-youth-physical-activity-report-card-9.7444002" target="_blank" rel="noopener">CBC News: When it comes to keeping kids active, Canada gets a D+, new global report card finds (Dec. 2, 2026)</a></li>
<li><a href="https://www.activehealthykids.org/2026/12/02/the-global-matrix-5-0-is-here/" target="_blank" rel="noopener">Active Healthy Kids Global Alliance: The Global Matrix 5.0 Is Here! (Dec. 2, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261201/dq261201a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Canadian Health Survey on Children and Youth, 2025 (Dec. 1, 2026)</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310094701" target="_blank" rel="noopener">Statistics Canada: Table 13-10-0947-01, Health indicator statistics for children and youth aged 1 to 17, parent reported</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310094801" target="_blank" rel="noopener">Statistics Canada: Table 13-10-0948-01, Health indicator statistics for youth aged 12 to 17, youth reported</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "AI-Assisted Hackers Got Into Ottawa's Networks. Only 11% of Canadian Businesses Use AI to Fight Back",
 slug: "ai-assisted-hackers-got-ottawas-networks-only-2026",
 date: "December 1, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-12-01.webp",
 chartType: 'bar',
 chartTitle: "Police-reported cybercrime incidents in Canada, selected police services (Statistics Canada Table 35-10-0001-01)",
 chartData: [
 { name: "2018", value: 33893 },
 { name: "2019", value: 48318 },
 { name: "2020", value: 65141 },
 { name: "2021", value: 71727 },
 { name: "2022", value: 80246 },
 { name: "2023", value: 98252 },
 { name: "2024", value: 96143 },
 { name: "2025", value: 90643 },
 ],
 excerpt: "The federal government says hackers apparently using AI-enabled tools have been inside its networks for weeks, and some public web services may go offline while it patches. Police-reported cybercrime in Canada is up about 2.7 times since 2018. Yet only 11% of Canadian businesses use AI-based tools to defend themselves.",
 content: `
<p><strong>TL;DR:</strong> Ottawa says attackers who appear to be using AI tools got into federal networks over the past several weeks. Some government web pages and services may go offline without much warning while security patches go in. One breach is confirmed: Global Affairs Canada's export-permit system. Police-reported cybercrime is up about 2.7 times since 2018, and only 11% of Canadian businesses use AI-based security tools.</p>

<h2 id="federal-ai-cyberattack">What happened</h2>
<p>Late Monday, the Government of Canada's Chief Information Officer said it had detected "unauthorized activity" in its networks over "the past several weeks." It said the activity "appears to be the result of malicious cyber threat actors using AI-enabled tools." Other organizations in Canada and around the world have seen similar incidents (<a href="https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html" target="_blank" rel="noopener">Treasury Board Secretariat</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/iAUOlEV9lf0" title="Could an AI Cyberattack Shut Canada's Government Sites?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/jEVfIws3-DM" title="Is Canada&#x27;s Cybercrime Count Way Too Low?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<ul>
<li><strong>Services may go dark.</strong> The government says it may take some public-facing web pages and services offline as a precaution while it applies security patches.</li>
<li><strong>You will be told if your data was hit.</strong> The department responsible will notify affected people and organizations "as quickly as possible."</li>
<li><strong>Little else is known.</strong> Ottawa did not name the attackers or the departments affected, or say whether information was stolen (<a href="https://www.cbc.ca/news/canada/federal-government-suspected-ai-cyberattack-9.7442795" target="_blank" rel="noopener">CBC News/Reuters</a>).</li>
</ul>
<p><strong>One breach is confirmed.</strong> Global Affairs Canada learned on Nov. 25 that its New Export Controls Online (NEXCOL) system had been breached. Businesses use it to apply for export and import permits. It was offline while fixes went in and was fully restored on Nov. 28. Foreign Affairs Minister Anita Anand said she had directed officials to contact the affected users (<a href="https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html" target="_blank" rel="noopener">Global Affairs Canada</a>).</p>
<p><strong>It is part of a wider wave.</strong> Reuters reports AI-driven hacking has surged in recent weeks. Security researchers call it "Black October." Websites in Canada went down after researchers used AI to find long-hidden flaws in the PHP programming language. In Britain, Prime Minister Andy Burnham said an AI-enabled attack forced some welfare and pensions services offline last week (<a href="https://www.cbc.ca/news/canada/federal-government-suspected-ai-cyberattack-9.7442795" target="_blank" rel="noopener">CBC News/Reuters</a>).</p>

<h2>Why it matters</h2>
<ul>
<li><strong>Your government services could be offline for a while.</strong> Taxes, benefits, passports and permits all run through federal websites. Ottawa has not said which ones could be paused, or for how long.</li>
<li><strong>Speed is the new threat.</strong> The Canadian Centre for Cyber Security says AI tools can link and repeat the steps of an attack across many targets at once. The flaws are often well known. AI just finds and uses them faster, "giving organizations less time to respond" (<a href="https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html" target="_blank" rel="noopener">Treasury Board Secretariat</a>).</li>
<li><strong>Breach news is scam bait.</strong> Fraud is already the biggest cybercrime police see (below). A headline about a government hack is an easy hook for fake "your account was affected" messages.</li>
</ul>

<h2>The data: cybercrime has nearly tripled</h2>
<p><strong>Police-reported cybercrime is up about 2.7 times since 2018.</strong> Police services counted 33,893 cybercrime incidents in 2018. That climbed every year to a peak of 98,252 in 2023. It eased to 96,143 in 2024 and 90,643 in 2025 (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510000101" target="_blank" rel="noopener">Statistics Canada, Table 35-10-0001-01</a>).</p>
<p><strong>Most of it is about money.</strong> In 2025, fraud (44,542), extortion (5,444), identity fraud (5,209) and identity theft (1,060) added up to 56,255 incidents, or 62% of all police-reported cybercrime (CDI calculation from the same table).</p>
<p><strong>These counts are a floor.</strong> They only include incidents reported to police. Only 11% of businesses hit by a cyber incident in 2025 reported it to police (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261021/dq261021b-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily</a>).</p>

<h3>The contradiction: attackers use AI, most defenders do not</h3>
<p>Statistics Canada's latest business cybercrime survey covers 2025. It found (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261021/dq261021b-eng.htm" target="_blank" rel="noopener">The Daily, Oct. 21, 2026</a>):</p>
<ul>
<li><strong>16%</strong> of Canadian businesses were hit by a cyber security incident, about one in six. That is the same as 2023 and down from 21% in 2019.</li>
<li><strong>23%</strong> of those hit said attackers exploited software, hardware or network flaws. That is the kind of weakness the Cyber Centre says AI now finds faster.</li>
<li><strong>Only 11%</strong> of businesses used AI-based cyber security tools. Among large businesses, it was 46%.</li>
<li><strong>34%</strong> had cyber risk insurance, up from 16% in 2021.</li>
<li>Businesses spent an average of <strong>$54,772</strong> on prevention.</li>
</ul>
<p>Note: the survey covers businesses with 10 or more employees and leaves out public administration. It does not measure federal government systems, and none of these figures measure this attack.</p>
<p><strong>Individuals feel it too.</strong> In 2022, 70% of Canadians aged 15 and older had a cyber security incident, such as spam, fraudulent content or malware. That was up from 58% in 2020 and 52% in 2018 (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/230720/dq230720b-eng.htm" target="_blank" rel="noopener">Statistics Canada, Canadian Internet Use Survey 2022</a>).</p>

<h2>What you can do</h2>
<ul>
<li>If a federal site you need is down, check back later. Ottawa says outages are precautions while patches go in.</li>
<li>Expect any notice to come from the department responsible. Be wary of texts or emails that say you were affected and ask you to click a link or share details.</li>
<li>Go to government sites by typing the address yourself, not through a link in a message.</li>
<li>If your business used NEXCOL, watch for contact from Global Affairs Canada.</li>
</ul>

<h2>What to watch</h2>
<ul>
<li>Which departments and services go offline, and for how long.</li>
<li>Whether Ottawa confirms that personal information was taken, and how many people get notices.</li>
<li>Whether the government names the attackers.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html" target="_blank" rel="noopener">Treasury Board of Canada Secretariat: Statement from the Office of the Chief Information Officer on cyber threat activity (Nov. 30, 2026)</a></li>
<li><a href="https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html" target="_blank" rel="noopener">Global Affairs Canada: Statement by Minister of Foreign Affairs on cyber security breach (Nov. 30, 2026)</a></li>
<li><a href="https://www.cbc.ca/news/canada/federal-government-suspected-ai-cyberattack-9.7442795" target="_blank" rel="noopener">CBC News (Reuters): Federal government says it has detected suspected AI-assisted cyberattack</a></li>
<li><a href="https://apnews.com/article/canada-ai-cyberattack-6414f4539cba0da4da2fa724f6e36a37" target="_blank" rel="noopener">The Associated Press: Canadian government detects suspected AI-assisted cyberattack</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510000101" target="_blank" rel="noopener">Statistics Canada: Table 35-10-0001-01, Police-reported cybercrime by cyber-related violation</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261021/dq261021b-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Impact of cybercrime on Canadian businesses, 2025</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/230720/dq230720b-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Canadian Internet Use Survey, 2022</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Canada's Economy Beat Forecasts in Q3. Output Per Person Finally Tops 2022",
 slug: "canadas-economy-beat-forecasts-q3-output-per-2026",
 date: "November 30, 2026",
 category: "News",
 readTime: "6 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-30.webp",
 chartType: 'bar',
 chartTitle: "Real GDP per person, chained 2017 dollars (CDI calculation from Statistics Canada tables 36-10-0104-01 and 17-10-0009-01; Q3 2026 is a CDI estimate)",
 chartData: [
 { name: "Q3 2022 (peak)", value: 60767 },
 { name: "Q4 2023 (low)", value: 59435 },
 { name: "Q4 2025", value: 60000 },
 { name: "Q1 2026", value: 60133 },
 { name: "Q2 2026", value: 60679 },
 { name: "Q3 2026 (est.)", value: 60951 },
 ],
 excerpt: "Real GDP grew 0.5% in the third quarter, about 2.2% annualized, beating the 1.3% early estimate and the 1.5% economists expected. By our estimate, real output per person is now above its 2022 peak for the first time. The catch: September shrank 0.3%, the worst month since December 2022, nine days before the Bank of Canada's next rate call.",
 content: `
<p><strong>TL;DR:</strong> Statistics Canada says real GDP grew 0.5% in the third quarter (July to September). That works out to about 2.2% annualized, well above the 1.3% early estimate and the 1.5% economists expected. By our estimate, real GDP per person is now about $60,950, roughly $180 above its 2022 peak, the first time it has topped that level in four years. The catch: the economy shrank 0.3% in September alone, its worst month since December 2022. The Bank of Canada decides on rates on Dec. 9.</p>
<p><em>Updated Nov. 30, 2026 after the 8:30 a.m. ET release. This post was first published as a preview.</em></p>

<h2 id="q3-gdp-output-per-person">The result: stronger than expected</h2>
<p>Real GDP rose 0.5% in the third quarter, led by spending inside Canada: investment in buildings and other structures, and household spending. Lower imports also added to growth, while businesses drawing down inventories and lower exports held it back (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/ANhwfJUpjfs" title="Is Canada's GDP Per Person Finally Back?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/arOMB-fJ0h4" title="Why Did Canada&#x27;s GDP Shrink in September?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<ul>
<li><strong>About 2.2% annualized</strong> (our calculation from StatCan's figures), against a 1.3% early estimate, a 1.5% Reuters consensus and the Bank of Canada's October estimate of about 2%.</li>
<li><strong>The spring was even stronger than thought.</strong> Second-quarter growth was revised up from 0.8% to 1.0%.</li>
<li><strong>Per person:</strong> StatCan says real GDP per capita rose 0.4% in the third quarter, after 1.0% in the second.</li>
</ul>

<h2>What drove it</h2>
<ul>
<li><strong>Buildings:</strong> government investment in non-residential buildings jumped 7.9%, led by hospitals and universities, mainly in Ontario and Quebec. Business investment in engineering structures rose 2.2%.</li>
<li><strong>Homes:</strong> investment in residential structures rose 2.5%, led by renovations (+4.5%). New construction was up 1.4%. Resale activity slowed to +1.2% from +6.6% in the spring.</li>
<li><strong>Households:</strong> spending rose 0.5%, led by new trucks, vans and SUVs (+4.6%). Per person, household spending rose only 0.3%, the slowest since the third quarter of 2025.</li>
<li><strong>Trade:</strong> imports fell 0.9% and exports fell 0.6%, with crude oil and bitumen down 2.6%, natural gas down 14.4% and passenger cars and light trucks down 7.4%.</li>
<li><strong>Machinery and equipment</strong> spending fell for the first time since the third quarter of 2025.</li>
</ul>

<h2>Your wallet: saving less, earning a little more</h2>
<ul>
<li>The household saving rate fell to 3.0% from 3.5%. Disposable income rose 0.3%, while household spending rose 1.1% before inflation.</li>
<li>Part of the income drag was lower government transfers after the one-time GST/HST credit top-up paid in the second quarter.</li>
<li>Compensation of employees rose 1.0%, helped by retroactive pay at Canada Post.</li>
<li>Prices for household spending rose 0.6% in the quarter.</li>
</ul>

<h2>The catch: September shrank</h2>
<p>Real GDP fell 0.3% in September, the largest monthly drop since December 2022, after a flat August (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130b-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily</a>).</p>
<ul>
<li>Goods-producing industries fell 1.0%, the biggest drop since January 2024. Services were flat for a third month.</li>
<li>Mining, quarrying and oil and gas fell 2.7%, as maintenance at several northern Alberta upgraders cut oil sands output 5.7%.</li>
<li>Manufacturing fell 0.9%. Machinery (-3.1%) and wood products (-4.5%) dropped as exports of machinery and forestry and building products, now hit by new U.S. tariffs, fell.</li>
<li>Rail transport fell 3.0%. Even fewer Toronto Blue Jays games pulled arts and entertainment down 1.6%.</li>
<li>StatCan's early read for October: +0.2%. The official October number comes Dec. 23.</li>
</ul>

<h2>The data: output per person is back above 2022</h2>
<p>Headline GDP measures the whole economy. Dividing it by population gives a rough sense of output per Canadian. In our preview this morning, real GDP per person was still about $321 below its 2022 peak. Today's revisions and the third-quarter number change that picture.</p>
<table>
<thead><tr><th>Quarter</th><th>Real GDP per person*</th></tr></thead>
<tbody>
<tr><td>Q3 2022 (previous peak)</td><td>$60,767</td></tr>
<tr><td>Q4 2023 (low since)</td><td>$59,435</td></tr>
<tr><td>Q4 2025</td><td>$60,000</td></tr>
<tr><td>Q1 2026</td><td>$60,133</td></tr>
<tr><td>Q2 2026 (revised)</td><td>$60,679</td></tr>
<tr><td>Q3 2026 (CDI estimate)</td><td><strong>$60,951</strong></td></tr>
</tbody>
</table>
<p>*CDI calculation: real GDP (chained 2017 dollars, seasonally adjusted at annual rates) divided by the average of start- and end-of-quarter population, using StatCan <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3610010401" target="_blank" rel="noopener">table 36-10-0104-01</a> (revised Nov. 30, 2026) and <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901" target="_blank" rel="noopener">table 17-10-0009-01</a>. The Q3 2026 figure is an estimate using the July 1, 2026 population (41,798,407), because the Oct. 1 estimate is not out yet. This is not an official StatCan series. As a cross-check, applying StatCan's own +0.4% per-capita growth to the revised second quarter gives about $60,920, also above the 2022 peak.</p>
<ul>
<li><strong>A milestone, barely.</strong> Output per person is about $180 (0.3%) above the third quarter of 2022, after 15 straight quarters below it.</li>
<li><strong>Revisions helped.</strong> StatCan revised data back to 2023. The second quarter of 2026 now comes out at $60,679 per person, not $60,446.</li>
<li><strong>Population growth has nearly stopped</strong> (up 0.46% in the year to July 1, 2026), so headline growth now shows up almost fully per person.</li>
</ul>
<p>(Population context: <a href="/location/canada/">Canada on Canadian Data Insights</a>.)</p>

<h2>Why it matters for the Dec. 9 rate decision</h2>
<p>On Oct. 28, the Bank of Canada raised its policy rate by a quarter point to 2.5%, its first increase since July 2023 (<a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" target="_blank" rel="noopener">Bank of Canada</a>). It said CPI inflation has been around 3% since April and expects about 3.5% by year-end.</p>
<p>A stronger third quarter backs the case for another hike, which would flow through to variable-rate mortgages, home equity lines of credit and other prime-linked borrowing. A weak September and new U.S. tariffs argue for caution. Friday's November jobs report (Dec. 4) is the last big number before the Bank decides.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Gross domestic product, income and expenditure, third quarter 2026</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130b-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Gross domestic product by industry, September 2026</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3610010401" target="_blank" rel="noopener">Statistics Canada: Table 36-10-0104-01, Gross domestic product, expenditure-based, quarterly</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901" target="_blank" rel="noopener">Statistics Canada: Table 17-10-0009-01, Population estimates, quarterly</a></li>
<li><a href="https://www.bnnbloomberg.ca/business/economics/2026/11/30/statistics-canada-set-to-report-september-third-quarter-gdp-results/" target="_blank" rel="noopener">The Canadian Press via BNN Bloomberg: Statistics Canada set to report September, third quarter GDP results</a></li>
<li><a href="https://www.rbc.com/en/economics/forward-guidance/canadas-gdp-jobs-data-to-test-case-for-december-rate-hike/" target="_blank" rel="noopener">RBC Economics: Canada's GDP, jobs data to test case for December rate hike</a></li>
<li><a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" target="_blank" rel="noopener">Bank of Canada: Bank of Canada raises the policy rate by 25 basis points to 2½% (Oct. 28, 2026)</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Maple Washing Fines Hit Loblaws and Walmart. $10,000 Is About 7 Seconds of Loblaw Grocery Sales",
 slug: "maple-washing-fines-hit-loblaws-walmart-10000-2026",
 date: "November 29, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-29.webp",
 chartType: 'bar',
 chartTitle: "CFIA country-of-origin food complaints and non-compliance findings (2026 = January to early October; CFIA data via The Globe and Mail)",
 chartData: [
 { name: "Complaints 2025", value: 288 },
 { name: "Complaints 2026", value: 441 },
 { name: "Non-compliance 2025", value: 75 },
 { name: "Non-compliance 2026", value: 130 },
 ],
 excerpt: "The Canadian Food Inspection Agency fined Loblaws, Walmart Canada and Pattison Food Group $10,000 each for labelling imported produce as Canadian. That is the standard penalty set in regulation. Spread over Loblaw's 2025 grocery sales, it works out to about seven seconds of sales, while complaints about fake 'Canadian' food are up more than 50 per cent this year.",
 content: `
<p><strong>TL;DR:</strong> Federal food inspectors fined three grocery giants $10,000 each for "maple washing": selling imported produce labelled as Canadian. Complaints are up more than 50% this year. But $10,000 is the standard penalty in the rules, not a special punishment. Spread over Loblaw's 2025 grocery sales, it equals about seven seconds of sales.</p>

<h2 id="maple-washing-fines-loblaws-walmart">What happened</h2>
<p>The Canadian Food Inspection Agency (CFIA) fined Loblaws, Pattison Food Group and Walmart Canada $10,000 each. The notices were issued on Oct. 22 after inspections at stores in Calgary earlier this year (<a href="https://cheknews.ca/cfia-hands-out-30k-in-fines-to-walmart-loblaws-pattison-for-misleading-product-of-canada-labels-1364101/" target="_blank" rel="noopener">CHEK News</a>).</p>
<ul>
<li><strong>Pattison (Save-On-Foods):</strong> inspected March 27 after a complaint about pickles. Inspectors also found wrong origin labels on peppers and tomatoes.</li>
<li><strong>Loblaw (Real Canadian Superstore):</strong> inspected April 1 after a complaint about tomatoes. Imported tomatoes, peppers, apples, eggplant, oranges and limes were also labelled Canadian.</li>
<li><strong>Walmart (Supercentre):</strong> inspected April 1 after a complaint about mandarins. At least nine products were mislabelled, including apples, watermelon, pears, peppers, cucumbers and onions.</li>
</ul>
<p>The CFIA says the extra errors found during inspection are why it issued fines instead of warnings (<a href="https://cheknews.ca/cfia-hands-out-30k-in-fines-to-walmart-loblaws-pattison-for-misleading-product-of-canada-labels-1364101/" target="_blank" rel="noopener">CHEK News</a>).</p>
<p>The grocers call it a mistake. "With thousands of products in our stores, maintaining accurate signage can be complex," Loblaw spokesperson Candace Beres told the Toronto Star. Pattison called it an "inadvertent error." Walmart did not respond to the Star (<a href="https://www.thestar.com/business/loblaws-walmart-and-pattison-food-group-fined-10-000-for-maple-washing-imported-food-as-canadian/article_f003f6c9-e25a-45f4-a768-f3e97a14ca90.html" target="_blank" rel="noopener">Toronto Star</a>).</p>

<h2>Why it matters</h2>
<ul>
<li><strong>You may be paying extra for an import.</strong> In a December 2025 BDC survey, 57% of Canadians said they were likely to pay more for Canadian-made products, by 23% on average (<a href="https://www.bdc.ca/en/articles-tools/blog/how-consumers-feel-about-buying-canadian" target="_blank" rel="noopener">BDC</a>). On a $5 item, that is $1.15 more. If the label is wrong, that premium buys a foreign product.</li>
<li><strong>Complaints are climbing.</strong> The Star reports 461 country-of-origin complaints to the CFIA this year as of Nov. 1, up 58% from 292 in 2025. Loblaw-owned companies had already been fined twice and warned twice earlier this year (<a href="https://www.thestar.com/business/loblaws-walmart-and-pattison-food-group-fined-10-000-for-maple-washing-imported-food-as-canadian/article_f003f6c9-e25a-45f4-a768-f3e97a14ca90.html" target="_blank" rel="noopener">Toronto Star</a>).</li>
<li><strong>The rules themselves are under pressure.</strong> Some food industry groups want "Product of Canada" rules loosened, saying there are not enough Canadian ingredients. The Globe and Mail's editorial board says that is the wrong fix (<a href="https://www.theglobeandmail.com/opinion/editorials/article-the-maple-leaf-shouldnt-be-a-grocers-fig-leaf/" target="_blank" rel="noopener">Globe and Mail editorial</a>).</li>
</ul>

<h2>The data: how big is $10,000?</h2>
<p><strong>It is the default, not a maximum.</strong> Under federal rules, misleading food labelling is classed as a "very serious" violation. For a business, the penalty for a very serious violation is set at $10,000 (<a href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2000-187/FullText.html" target="_blank" rel="noopener">Agriculture and Agri-Food Administrative Monetary Penalties Regulations</a>, s. 5 and Schedule 1). The CFIA can move it up or down by as much as 50%, based on history, intent and harm (<a href="https://inspection.canada.ca/en/about-cfia/acts-and-regulations/questions-and-answers-amendments-aaamp-regu" target="_blank" rel="noopener">CFIA</a>). The law itself allows up to $25,000 (<a href="https://laws-lois.justice.gc.ca/eng/acts/a-8.8/FullText.html" target="_blank" rel="noopener">AAAMP Act</a>, s. 4(2)).</p>
<p><strong>Against a grocer's sales, it is tiny.</strong> Loblaw Companies reported $45.2 billion in food retail sales in 2025, a 53-week year (<a href="https://www.loblaw.ca/en/loblaw-reports-adjusted-diluted-net-earnings-per-common-share-growth-of-109-in-the-fourt-quarter-on-a-12-week-comparable-basis/" target="_blank" rel="noopener">Loblaw 2025 results</a>). Spread evenly across the year, that is:</p>
<ul>
<li>about <strong>$122 million a day</strong></li>
<li>about <strong>$1,411 a second</strong></li>
<li>so a <strong>$10,000 fine is about 7 seconds</strong> of Loblaw grocery sales</li>
<li>all three fines together ($30,000) equal about <strong>21 seconds</strong> of Loblaw grocery sales</li>
</ul>
<p>Counting Shoppers Drug Mart too, Loblaw's total 2025 revenue was $63.9 billion. On that basis, $10,000 is about five seconds. (CDI calculation. Stores are not open 24 hours, so this is an average, not a cash-register count. The fine went to Loblaw's western division; the sales figures are national.)</p>
<p>There is another way to see it. Peter Chapman, a retail consultant and former Loblaw merchandising director, told the Star a store might need to sell more than $300,000 of goods to earn back a $10,000 fine. For one small store, that is two or three days of sales (<a href="https://www.thestar.com/business/loblaws-walmart-and-pattison-food-group-fined-10-000-for-maple-washing-imported-food-as-canadian/article_f003f6c9-e25a-45f4-a768-f3e97a14ca90.html" target="_blank" rel="noopener">Toronto Star</a>). For a national chain, it is seconds.</p>

<h3>The contradiction: more complaints, few fines</h3>
<p>A Globe and Mail analysis of CFIA data found 441 origin complaints from January to early October 2026. That is up 53% from 288 in all of 2025. The CFIA found about 130 cases of non-compliance this year, up 73% from 75 (<a href="https://www.theglobeandmail.com/business/article-business-brief-faux-canada/" target="_blank" rel="noopener">Globe and Mail</a>).</p>
<p>Of 675 origin complaints since November 2024, the CFIA found 205 had merit. As of the Globe's count, none of those 205 had led to a fine. Fines have come through on-site inspections instead; 12 companies received stiffer warnings or fines that way (<a href="https://www.theglobeandmail.com/investing/article-maple-washing-complaints-spiked-this-year-food-watchdog-says/" target="_blank" rel="noopener">Globe and Mail</a>). The Calgary fines also started with complaints, but the notices came on Oct. 22, after the Globe's count.</p>
<p>Note: counts differ by outlet and cut-off date. The Globe's figures run to early October; the Star's 461 and 292 run to Nov. 1.</p>

<h3>One fix on the table</h3>
<p>The Globe's editorial board suggests treating a fake "Canadian" label like a wrong price at the till. Under the price-scanning rule, a shopper can get up to $10 off when an item rings up higher than the shelf price. The editorial proposes an on-the-spot discount for mislabelled origin claims, with tougher penalties for repeat offenders (<a href="https://www.theglobeandmail.com/opinion/editorials/article-the-maple-leaf-shouldnt-be-a-grocers-fig-leaf/" target="_blank" rel="noopener">Globe and Mail editorial</a>).</p>

<h2>How to check a label</h2>
<p>The CFIA's definitions, as reported by <a href="https://cheknews.ca/cfia-hands-out-30k-in-fines-to-walmart-loblaws-pattison-for-misleading-product-of-canada-labels-1364101/" target="_blank" rel="noopener">CHEK News</a> and <a href="https://money.ca/news/maplewashing-complaints-canadian-food-labels" target="_blank" rel="noopener">Money.ca</a>:</p>
<ul>
<li><strong>"Product of Canada"</strong> means all or virtually all ingredients, processing and labour are Canadian.</li>
<li><strong>"Made in Canada"</strong> means the last substantial transformation happened here. It must say whether ingredients were imported.</li>
<li><strong>"100% Canadian"</strong> means every ingredient, plus processing and labour, is Canadian.</li>
<li>A maple leaf on a shelf sign is not proof. Imported fresh fruit and vegetables must be labelled with their country of origin, so check the package or bin label.</li>
<li>Report a wrong label to the CFIA. All three Calgary inspections started with a shopper complaint.</li>
</ul>

<h2>What to watch</h2>
<ul>
<li>Whether the CFIA uses its room to raise penalties above $10,000 for repeat offenders.</li>
<li>Whether Ottawa loosens or tightens "Product of Canada" rules, as industry and critics push in opposite directions.</li>
<li>New CFIA enforcement postings, which can lag inspections by months.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://cheknews.ca/cfia-hands-out-30k-in-fines-to-walmart-loblaws-pattison-for-misleading-product-of-canada-labels-1364101/" target="_blank" rel="noopener">CHEK News: CFIA hands out $30K in fines to Walmart, Loblaws, Pattison for misleading 'Product of Canada' labels</a></li>
<li><a href="https://www.thestar.com/business/loblaws-walmart-and-pattison-food-group-fined-10-000-for-maple-washing-imported-food-as-canadian/article_f003f6c9-e25a-45f4-a768-f3e97a14ca90.html" target="_blank" rel="noopener">Toronto Star: Loblaws, Walmart and Pattison Food Group fined $10,000 for 'maple washing' imported food as Canadian</a></li>
<li><a href="https://www.theglobeandmail.com/opinion/editorials/article-the-maple-leaf-shouldnt-be-a-grocers-fig-leaf/" target="_blank" rel="noopener">The Globe and Mail editorial: The Maple Leaf shouldn't be a grocer's fig leaf</a></li>
<li><a href="https://www.theglobeandmail.com/investing/article-maple-washing-complaints-spiked-this-year-food-watchdog-says/" target="_blank" rel="noopener">The Globe and Mail: 'Maple washing' violations spiked this year, as companies struggle to source in Canada</a></li>
<li><a href="https://www.theglobeandmail.com/business/article-business-brief-faux-canada/" target="_blank" rel="noopener">The Globe and Mail: Business Brief: Faux Canada</a></li>
<li><a href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2000-187/FullText.html" target="_blank" rel="noopener">Justice Laws: Agriculture and Agri-Food Administrative Monetary Penalties Regulations (SOR/2000-187)</a></li>
<li><a href="https://laws-lois.justice.gc.ca/eng/acts/a-8.8/FullText.html" target="_blank" rel="noopener">Justice Laws: Agriculture and Agri-Food Administrative Monetary Penalties Act</a></li>
<li><a href="https://inspection.canada.ca/en/about-cfia/acts-and-regulations/questions-and-answers-amendments-aaamp-regu" target="_blank" rel="noopener">CFIA: Questions and answers on AAAMP Regulations amendments</a></li>
<li><a href="https://www.loblaw.ca/en/loblaw-reports-adjusted-diluted-net-earnings-per-common-share-growth-of-109-in-the-fourt-quarter-on-a-12-week-comparable-basis/" target="_blank" rel="noopener">Loblaw Companies Limited: Fourth-quarter and full-year 2025 results</a></li>
<li><a href="https://www.bdc.ca/en/articles-tools/blog/how-consumers-feel-about-buying-canadian" target="_blank" rel="noopener">BDC: How consumers feel about buying Canadian</a></li>
<li><a href="https://money.ca/news/maplewashing-complaints-canadian-food-labels" target="_blank" rel="noopener">Money.ca: 'Maplewashing' complaints jump 53%</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Ottawa Will Miss Its Temporary Resident Target. Hitting 5% Means 690,000 Fewer People",
 slug: "ottawa-miss-temporary-resident-target-hitting-5-2026",
 date: "November 28, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-28.webp",
 chartType: 'bar',
 chartTitle: "Non-permanent residents as a share of population, July 1, 2026 (%, Statistics Canada)",
 chartData: [
 { name: "B.C.", value: 8.2 },
 { name: "Ont.", value: 7.7 },
 { name: "P.E.I.", value: 6.0 },
 { name: "Que.", value: 5.9 },
 { name: "Alta.", value: 5.5 },
 { name: "Man.", value: 5.3 },
 { name: "N.S.", value: 5.0 },
 { name: "N.B.", value: 4.6 },
 { name: "Sask.", value: 3.8 },
 { name: "N.L.", value: 3.0 },
 ],
 excerpt: "Immigration Minister Lena Metlege Diab says temporary residents will be about 5.5 per cent or less of Canada's population by the end of 2027, above Ottawa's 5 per cent target. Statistics Canada's own numbers show how big the gap is: hitting 5 per cent would take about 690,000 fewer temporary residents than on July 1, roughly three times the pace of last year's record drop.",
 content: `
<p><strong>TL;DR:</strong> Ottawa promised in 2024 to cut temporary residents to 5% of the population. This week, Immigration Minister Lena Metlege Diab said the share will be about 5.5% or less by the end of 2027. Statistics Canada's latest count puts it at 6.7%. At today's population, reaching 5% means about 690,000 fewer temporary residents. Last year's drop, the biggest on record, was 154,614.</p>

<h2 id="temporary-residents-miss-5-percent-target">What happened</h2>
<p>At the House of Commons immigration committee on Thursday, Nov. 26, Conservative MP Brad Redekopp asked for a current estimate of the temporary resident population. Diab said the government projects temporary residents will be "5.5 per cent or less" of the total population by the end of 2027 (<a href="https://www.cbc.ca/news/politics/temporary-immigration-targets-9.7437870" target="_blank" rel="noopener">CBC News / The Canadian Press</a>).</p>
<p>That is above the target. In March 2024, Ottawa said it would bring the share down to 5% (<a href="https://www.theglobeandmail.com/business/article-ottawa-temporary-residents-target-diab-november-27/" target="_blank" rel="noopener">Globe and Mail</a>).</p>
<p>Diab said she did not have an updated figure. She pointed to Statistics Canada's last estimate: 6.7% as of July 1. After the committee, she told reporters that "officials are working to get to that five per cent," but would not commit to a timeline. "We'll hear more as the time goes," she said (<a href="https://www.cbc.ca/news/politics/temporary-immigration-targets-9.7437870" target="_blank" rel="noopener">CBC News / The Canadian Press</a>).</p>

<h2>Why it matters</h2>
<ul>
<li><strong>Housing and rents.</strong> Temporary residents are students, workers and asylum claimants who mostly rent. How fast their numbers fall shapes rental demand, especially in Ontario and B.C.</li>
<li><strong>Jobs and business.</strong> Business groups, including the Canadian Chamber of Commerce and the Canadian Federation of Independent Business, have lobbied for more room to hire through the Temporary Foreign Worker Program (<a href="https://www.theglobeandmail.com/business/article-ottawa-temporary-residents-target-diab-november-27/" target="_blank" rel="noopener">Globe and Mail</a>).</li>
<li><strong>The political fight.</strong> The Conservatives are attacking a one-time measure to let 200,000 temporary residents already in Canada become permanent residents next year. That is on top of the 380,000 permanent residents the government projects to admit in 2027 (<a href="https://www.theglobeandmail.com/business/article-ottawa-temporary-residents-target-diab-november-27/" target="_blank" rel="noopener">Globe and Mail</a>).</li>
</ul>

<h2>The contradiction: fewer arrivals, slow decline</h2>
<p>New arrivals have dropped sharply. IRCC set a target of 370,000 temporary-resident arrivals for 2026. By the end of August, only 195,000 had arrived. "That's a pretty significant variance," Deputy Minister Ted Gallivan told MPs (<a href="https://www.theglobeandmail.com/business/article-ottawa-temporary-residents-target-diab-november-27/" target="_blank" rel="noopener">Globe and Mail</a>).</p>
<p>Yet the total is falling slowly. Delays in processing permanent-resident applications mean many people stay temporary residents longer, the Globe reports. Ottawa says it will hit 5% by clearing backlogs, so more temporary residents become permanent, while limiting new arrivals.</p>
<p>The plan still brings in new temporary residents: 370,000 a year from 2027 through 2029, split between 220,000 workers and 150,000 students (<a href="https://www.cbc.ca/news/politics/temporary-immigration-targets-9.7437870" target="_blank" rel="noopener">CBC News / The Canadian Press</a>).</p>

<h2>The data: what 5% actually takes</h2>
<p>Statistics Canada counted 2,779,774 non-permanent residents on July 1, 2026. That is 6.7% of a population of 41,798,407 (<a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710012101" target="_blank" rel="noopener">table 17-10-0121-01</a>; <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901" target="_blank" rel="noopener">table 17-10-0009-01</a>).</p>
<ul>
<li><strong>5% of today's population</strong> is about 2.09 million people. That is roughly <strong>690,000 fewer</strong> temporary residents than on July 1.</li>
<li><strong>5.5%</strong>, the minister's new estimate, is about 2.30 million. That is roughly <strong>481,000 fewer</strong>.</li>
<li><strong>Last year's drop</strong> (July 2025 to July 2026) was <strong>154,614</strong>. Statistics Canada says it was the largest annual decrease since comparable records began in 1971/1972 (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923a-eng.htm" target="_blank" rel="noopener">The Daily, Sept. 23</a>).</li>
</ul>
<p>From July 1, 2026 to the end of 2027 is 18 months. Hitting 5% in that window would take a decline of about 460,000 a year, roughly three times last year's record pace. Even 5.5% would need about 320,000 a year, about double. (Our math holds the population at its July 1 level. If the population grows, the 5% count rises a little.)</p>

<h3>Permits are falling. Asylum claims are not, mostly.</h3>
<ul>
<li>Study-permit-only holders fell to 399,133 on July 1, 2026, down 38% from 648,667 two years earlier.</li>
<li>All permit holders and their families fell by 187,438 in the year to July 1.</li>
<li>Asylum claimants, protected persons and related groups rose by 32,824 over the same year, to 530,090. They are now about 19% of all temporary residents, up from 168,239 in July 2021.</li>
<li>The second quarter of 2026 was the first quarter since early 2022 to record a drop in that group (-7,015), Statistics Canada says.</li>
</ul>
<p>Source: <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710012101" target="_blank" rel="noopener">Statistics Canada table 17-10-0121-01</a>.</p>

<h3>Where temporary residents live</h3>
<p>The national target hides big provincial gaps. On July 1, 2026, temporary residents were 8.2% of B.C.'s population and 7.7% of Ontario's. They were 3.8% in Saskatchewan and 3.0% in Newfoundland and Labrador. Ontario and B.C. together hold about 62% of all temporary residents in Canada (Statistics Canada tables 17-10-0121-01 and 17-10-0009-01; CDI calculation).</p>

<h3>A note on the numbers</h3>
<p>In September, Statistics Canada revised its temporary-resident estimates back to July 2021, adding late permit-extension records and new adjustments. The revised peak is 2,984,285 people, or 7.2%, on Oct. 1, 2024 (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923a-eng.htm" target="_blank" rel="noopener">The Daily</a>). Some reports still cite the earlier peak of about 7.4% and more than three million. Statistics Canada also cautions that its estimates are not directly comparable with IRCC's temporary-resident counts.</p>

<h2>What to watch</h2>
<ul>
<li>Statistics Canada's next quarterly estimate, for Oct. 1, 2026.</li>
<li>Whether Ottawa sets a firm date for the 5% target, or changes it.</li>
<li>Details of the one-time pathway for 200,000 temporary residents, and how fast IRCC clears permanent-resident backlogs.</li>
<li>Rents in Ontario and B.C., where temporary residents are most concentrated.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/politics/temporary-immigration-targets-9.7437870" target="_blank" rel="noopener">CBC News / The Canadian Press: Non-permanent population expected to exceed 2027 target, minister says</a></li>
<li><a href="https://www.theglobeandmail.com/business/article-ottawa-temporary-residents-target-diab-november-27/" target="_blank" rel="noopener">The Globe and Mail: Number of temporary residents in Canada set to exceed federal target by end of 2027</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710012101" target="_blank" rel="noopener">Statistics Canada: Table 17-10-0121-01, Estimates of the number of non-permanent residents by type, quarterly</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901" target="_blank" rel="noopener">Statistics Canada: Table 17-10-0009-01, Population estimates, quarterly</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily (Sept. 23, 2026): Canada's population estimates: Age and gender, 2026</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Supreme Court Upholds Bill 21. Quebec's Catholic Share Fell 21 Points in a Decade",
 slug: "supreme-court-upholds-bill-21-quebecs-catholic-2026",
 date: "November 27, 2026",
 category: "News",
 readTime: "8 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-27.webp",
 excerpt: "The Supreme Court of Canada has largely upheld Quebec's Bill 21, ruling that the province validly used the notwithstanding clause. The one exception: members of the National Assembly. Later Friday, the CRTC found that some device and SIM fees at Bell, Rogers and Telus violate the ban on charges for activating or changing plans, and ordered those fees stopped by Dec. 27.",
 content: `
<p><strong>TL;DR:</strong> The Supreme Court of Canada has largely upheld Bill 21, Quebec's 2019 law banning religious symbols for some public-sector workers. It ruled Quebec validly used the notwithstanding clause and dismissed all the appeals. The one part struck: the law cannot stop elected members of the National Assembly who wear religious face coverings from taking part in the legislature. The census adds context the legal debate often skips: Quebec's Catholic share fell from 74.7% to 53.8% in a decade, and about 87% of the province's Muslims live in Greater Montreal. Later Friday, the CRTC found that some device and SIM fees charged by Bell, Rogers and Telus violate the June 2026 ban on fees for activating or changing plans, and ordered those fees stopped by Dec. 27. See <a href="#crtc-telecom-fees-ruling">the CRTC ruling</a>. <em>Updated Nov. 27 after the 9:45 a.m. ET ruling, and again after the CRTC decision.</em></p>

<h2 id="bill-21-supreme-court-ruling">The ruling: Bill 21 stands</h2>
<p>The Supreme Court released its judgment at 9:45 a.m. ET on Nov. 27. It largely upheld Bill 21 and dismissed all the appeals (<a href="https://www.cbc.ca/news/politics/supreme-court-decison-bill-21-9.7437512" target="_blank" rel="noopener">CBC News</a>; <a href="https://montrealgazette.com/news/bill-21-supreme-court-live-reaction/" target="_blank" rel="noopener">Montreal Gazette</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/9_uuGagbSwo" title="Why Bill 21 Survived the Supreme Court" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/cshhHuyDNnQ" title="Who Lost the Bill 21 Case?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>"Bill 21 is rooted in Quebec's legitimate and historical commitment to ensuring the laicity of the state in a free and democratic society," Chief Justice Richard Wagner wrote (<a href="https://www.cbc.ca/news/politics/supreme-court-decison-bill-21-9.7437512" target="_blank" rel="noopener">CBC News</a>).</p>
<p>What the court decided:</p>
<ul>
<li><strong>The notwithstanding clause holds.</strong> Quebec validly invoked it in advance, so the religious-symbols ban stands. The court set no new conditions on how provinces use it (<a href="https://montrealgazette.com/news/bill-21-supreme-court-live-reaction/" target="_blank" rel="noopener">Montreal Gazette</a>; <a href="https://www.journaldequebec.com/2026/11/27/clause-derogatoire-jugee-essentielle--la-loi-21-sur-la-laicite-de-letat-est-valide-tranche-la-cour-supreme" target="_blank" rel="noopener">Le Journal de Québec</a>).</li>
<li><strong>One exception: elected members.</strong> The law infringes democratic rights under section 3 of the Charter. It cannot stop members of the National Assembly who wear face coverings for religious reasons from taking part in the legislature (<a href="https://www.cbc.ca/news/politics/supreme-court-decison-bill-21-9.7437512" target="_blank" rel="noopener">CBC News</a>; <a href="https://montrealgazette.com/news/bill-21-supreme-court-live-reaction/" target="_blank" rel="noopener">Montreal Gazette</a>).</li>
<li><strong>Gender equality and minority-language arguments rejected.</strong> The court rejected arguments under the guarantee of equality between men and women and under English-speaking Quebecers' education rights. English school boards are not exempted (<a href="https://montrealgazette.com/news/bill-21-supreme-court-live-reaction/" target="_blank" rel="noopener">Montreal Gazette</a>; <a href="https://www.journaldequebec.com/2026/11/27/clause-derogatoire-jugee-essentielle--la-loi-21-sur-la-laicite-de-letat-est-valide-tranche-la-cour-supreme" target="_blank" rel="noopener">Le Journal de Québec</a>).</li>
<li><strong>Courts can still declare a breach.</strong> Judges may declare that a law shielded by the clause would violate the Charter, without striking it down. The court declined to make that declaration about Bill 21 (<a href="https://montrealgazette.com/news/bill-21-supreme-court-live-reaction/" target="_blank" rel="noopener">Montreal Gazette</a>; <a href="https://www.theglobeandmail.com/canada/article-bill-21-supreme-court-ruling-reaction-quebec-secularism-live-updates/" target="_blank" rel="noopener">Globe and Mail</a>).</li>
</ul>
<p>The seven judges split on several key questions:</p>
<ul>
<li><strong>No limits on the clause: 4-3.</strong> A narrow majority found no extra conditions on using the notwithstanding clause in advance. Justices Karakatsanis, O'Bonsawin and Kasirer, for different reasons, would have set conditions (<a href="https://www.ledevoir.com/politique/canada/1028285/jugement-cour-supreme-canada-loi-21-laicite-etat-quebec-disposition-derogation" target="_blank" rel="noopener">Le Devoir</a>).</li>
<li><strong>Judicial declarations: 4-3.</strong> Chief Justice Wagner and Justices Côté and Rowe dissented on that point (<a href="https://www.ledevoir.com/politique/canada/1028285/jugement-cour-supreme-canada-loi-21-laicite-etat-quebec-disposition-derogation" target="_blank" rel="noopener">Le Devoir</a>; <a href="https://www.theglobeandmail.com/canada/article-bill-21-supreme-court-ruling-reaction-quebec-secularism-live-updates/" target="_blank" rel="noopener">Globe and Mail</a>).</li>
<li><strong>Gender equality: 4-3.</strong> Justice Martin, with Justices Karakatsanis and O'Bonsawin, found parts of the law breach section 28. Justices Karakatsanis and O'Bonsawin would also have exempted English schools (<a href="https://www.ledevoir.com/politique/canada/1028285/jugement-cour-supreme-canada-loi-21-laicite-etat-quebec-disposition-derogation" target="_blank" rel="noopener">Le Devoir</a>).</li>
<li><strong>Elected members: unanimous.</strong> All seven agreed Quebec cannot force members of the National Assembly to sit with their faces uncovered (<a href="https://www.ledevoir.com/politique/canada/1028285/jugement-cour-supreme-canada-loi-21-laicite-etat-quebec-disposition-derogation" target="_blank" rel="noopener">Le Devoir</a>).</li>
</ul>
<p>The Globe and Mail reports six of seven judges upheld the law on the notwithstanding clause (<a href="https://www.theglobeandmail.com/canada/article-bill-21-supreme-court-ruling-reaction-quebec-secularism-live-updates/" target="_blank" rel="noopener">Globe and Mail</a>). The judgment runs more than 500 pages (<a href="https://montrealgazette.com/news/bill-21-supreme-court-live-reaction/" target="_blank" rel="noopener">Montreal Gazette</a>; <a href="https://www.ledevoir.com/politique/canada/1028285/jugement-cour-supreme-canada-loi-21-laicite-etat-quebec-disposition-derogation" target="_blank" rel="noopener">Le Devoir</a>).</p>

<h2>How the ruling was released</h2>
<p>Journalists and lawyers sworn to confidentiality got a 90-minute look at the judgment first. CBC says it was the biggest lockup in the court's history. The ruling went public at 9:45 a.m. ET (<a href="https://www.cbc.ca/news/politics/supreme-court-decison-bill-21-9.7437512" target="_blank" rel="noopener">CBC News</a>).</p>
<p>The court heard six appeals over four days in March, one of the longest hearings in its history. A record 51 interveners took part, among 61 parties (<a href="https://www.theglobeandmail.com/canada/article-morning-update-the-stakes-in-bill-21/" target="_blank" rel="noopener">Globe and Mail</a>; <a href="https://globalnews.ca/news/12168107/supreme-court-quebec-bill-21-charter-ruling/" target="_blank" rel="noopener">Global News</a>).</p>

<h2>What Bill 21 does</h2>
<ul>
<li>It bars some public-sector workers in positions of authority from wearing religious symbols on the job. That includes public school teachers and principals, police officers and government lawyers.</li>
<li>Covered symbols include hijabs, kippahs, turbans, crucifixes and kirpans.</li>
<li>Workers hired before the bill was tabled are exempt, as long as they stay in the same job.</li>
<li>People giving and receiving some government services must have their faces uncovered.</li>
</ul>
<p>Quebec later extended the ban to everyone who works with children in public daycares and schools, including volunteers. Premier Paul St-Pierre Plamondon has vowed to defend the province's secularism laws and to extend the ban to schoolchildren (Global News).</p>

<h2>Why it matters outside Quebec</h2>
<p>Quebec shielded Bill 21 in advance with the Charter's notwithstanding clause, section 33. It lets a legislature override some Charter rights, including freedom of religion and equality rights, for five years at a time. The law also uses the Quebec Charter's version of the clause (CBC News).</p>
<p>Since 2019, Quebec, Ontario, Saskatchewan and Alberta have all used the clause to protect contested laws. Ottawa intervened in this case and asked the court to put limits on how provinces can use it (Global News).</p>
<p>The court was asked, among other things (CBC News):</p>
<ul>
<li>Is Bill 21 constitutionally valid?</li>
<li>Was the notwithstanding clause used properly, and does it have limits?</li>
<li>Can a court still declare that a shielded law violates Charter rights?</li>
<li>Does the law breach English-language education rights or equal rights for men and women?</li>
</ul>
<p>Lower courts mostly upheld the law. In 2021, Quebec Superior Court ruled it could not apply to members of the legislature and that it breached minority-language education rights. In 2024, the Quebec Court of Appeal kept most of that ruling but reversed the education-rights finding (CBC News).</p>

<h2>The data: a law about faith, in a province losing its religion</h2>
<p>Bill 21 is a law about religious symbols. The 2021 Census shows how fast Quebec's own relationship with religion has changed.</p>
<table>
<thead><tr><th>Religious affiliation, Quebec</th><th>Share of population</th><th>People (2021)</th></tr></thead>
<tbody>
<tr><td>Catholic, 2011</td><td>74.7%</td><td>n/a</td></tr>
<tr><td>Catholic, 2021</td><td><strong>53.8%</strong></td><td>4,472,555</td></tr>
<tr><td>No religion or secular perspectives, 2021</td><td>27.3%</td><td>2,267,715</td></tr>
<tr><td>Muslim, 2021</td><td>5.1%</td><td>421,710</td></tr>
<tr><td>Jewish, 2021</td><td>1.0%</td><td>84,535</td></tr>
<tr><td>Hindu, 2021</td><td>0.6%</td><td>47,390</td></tr>
<tr><td>Sikh, 2021</td><td>0.3%</td><td>23,345</td></tr>
</tbody>
</table>
<p>Sources: Statistics Canada, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810034201" target="_blank" rel="noopener">table 98-10-0342-01</a> (2021 Census, population in private households) and <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/221026/dq221026b-eng.htm" target="_blank" rel="noopener">The Daily, Oct. 26, 2022</a> (2011 comparison).</p>
<p>Three things stand out:</p>
<ul>
<li><strong>The Catholic majority is shrinking fast.</strong> Quebec is still the only province where more than half the population reports being Catholic, but that share fell about 21 points in 10 years.</li>
<li><strong>Fewer Quebecers report no religion than Canadians overall.</strong> It is 27.3% in Quebec, compared with 34.6% nationally.</li>
<li><strong>The minority faiths are concentrated in one region.</strong> Greater Montreal (the census metropolitan area) is home to 365,675 Muslims, 86.7% of Quebec's total, and 82,080 Jewish residents, 97.1% of the province's. Muslims make up 8.7% of Greater Montreal, versus 5.1% of Quebec and 4.9% of Canada.</li>
</ul>
<p>A caution: the census measures religious affiliation, not whether anyone wears a religious symbol. These numbers do not count how many workers the law affects.</p>
<p>The jobs at the centre of the case are big employers. In 2021, 340,885 people in Quebec worked in educational services, 7.7% of the province's workforce (<a href="/location/quebec/">Quebec on Canadian Data Insights</a>).</p>

<h2>What to watch</h2>
<ul>
<li>Whether challengers now ask lower courts for a declaration that Bill 21 breaches the Charter.</li>
<li>Reaction from Quebec, Ottawa and the provinces that have used the clause since 2019.</li>
<li>Bill 21's five-year notwithstanding clause renewal cycle, and Quebec's promise to extend the ban.</li>
</ul>


<h2 id="crtc-telecom-fees-ruling">The CRTC's telecom-fees ruling</h2>
<p>On Nov. 27, the Canadian Radio-television and Telecommunications Commission found that three fees charged by Bell Canada, Rogers and Telus are prohibited under the ban on charges for activating or changing cellphone or Internet plans. The ban, in Telecom Regulatory Policy CRTC 2026-43 and section 27.04 of the <em>Telecommunications Act</em>, took effect on June 12, 2026. The Commission has directed the three companies to stop charging the prohibited fees by Dec. 27, 2026 (<a href="https://crtc.gc.ca/eng/archive/2026/2026-307.htm" target="_blank" rel="noopener">Telecom Decision CRTC 2026-307</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/DBh5qfy_89M" title="Did Cell Prices Fall After the CRTC Ban?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/1oiCv0d2CEE" title="How Big Is a $40 Phone Fee?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<h3>What the Commission found</h3>
<p>The Commission launched a show-cause proceeding on June 30, 2026, after becoming aware that the three companies had introduced or were charging fees that might conflict with the ban. It received 72 interventions from individuals, service providers, accessibility groups and public interest groups.</p>
<p>It found these fees are prohibited:</p>
<ul>
<li><strong>Bell Canada's device handling charge:</strong> a $40 fee for all customers who buy a mobile device along with a wireless plan. The fee applies in store and online, and is not optional.</li>
<li><strong>Rogers' device setup charge:</strong> a $40 fee for all customers who buy a device along with a wireless plan through assisted retail and customer care channels. The Commission found the fee is charged regardless of whether the customer requested or received additional setup services.</li>
<li><strong>Telus's SIM and eSIM provisioning fee:</strong> a $15 fee for the purchase of all SIM cards and the provisioning of all eSIMs. The Commission found a SIM or eSIM is required to use the wireless service, so the fee is not an optional product charge.</li>
</ul>
<p>It also found these fees are not prohibited:</p>
<ul>
<li>Rogers' hardware shipping fee, which customers can avoid by choosing free in-store pickup. The Commission encouraged Rogers to consider whether shipping is truly optional for customers who cannot reasonably pick up in store, including people with accessibility needs and those in rural or remote areas.</li>
<li>SIM replacement fees charged by Rogers and Telus when a card is lost or damaged, because those fees are not tied to activating or changing a plan.</li>
<li>Fees Rogers charges for truly optional services that a customer explicitly chooses to purchase.</li>
</ul>
<p>The Commission is not issuing administrative monetary penalties on the fees in this decision. It said it is providing guidance on how the June rules apply, will keep monitoring fees, and is prepared to take further enforcement action if prohibited fees continue.</p>

<h3>What the companies say</h3>
<p>Rogers told CBC News it disagrees with the Commission's position on device set-up charges. "These charges help recover real costs, and we're pleased the CRTC's decision on the shipping charge and SIM replacement fee clearly reflect this," a spokesperson said. In a statement to Global News, spokesperson Zac Carreiro added that the setup charge "recovers costs associated with helping customers set-up their device as the CRTC noted," and that Rogers is considering next steps (<a href="https://www.cbc.ca/news/business/bell-rogers-telus-fees-9.7438448" target="_blank" rel="noopener">CBC News</a>; <a href="https://globalnews.ca/news/12169315/crtc-says-bell-telus-rogers-violated-ban-on-junk-fees/" target="_blank" rel="noopener">Global News</a>).</p>
<p>A Telus spokesperson told CBC News and Global News the company is reviewing the decision and considering next steps. "Every SIM card and eSIM comes with real costs associated with providing it to customers, and we believe those costs should be reflected in the price of the product, rather than requiring carriers to provide it free of charge," Telus's Martin Nguyen said (CBC News; Global News).</p>
<p>Bell told CBC News it is reviewing the regulator's decisions. In a statement to Global News about a related ruling on locked phones, spokesperson Ellen Murphy said Bell is reviewing both decisions.</p>

<h3>The data: what Canadians already spend on cell service</h3>
<p>The ruling is about one-time fees at the point of activating or changing a plan. Statistics Canada already tracks what households spend on cell service, and how plan prices have moved.</p>
<table>
<thead><tr><th>Measure</th><th>Value</th></tr></thead>
<tbody>
<tr><td>Average household spending on cell phone and pager services, 2023</td><td><strong>$1,494</strong> a year</td></tr>
<tr><td>Same category, 2021</td><td>$1,308 a year</td></tr>
<tr><td>Average household spending on Internet access, 2023</td><td>$1,040 a year</td></tr>
<tr><td>All communications spending, 2023</td><td>$3,425 a year</td></tr>
<tr><td>CPI cellular services index, October 2026 (2017=100)</td><td>48.4</td></tr>
<tr><td>October 2025</td><td>51.6</td></tr>
<tr><td>12-month change, October 2026</td><td><strong>-6.2%</strong></td></tr>
<tr><td>Month-over-month, October 2026</td><td>+0.6%</td></tr>
<tr><td>Index in June 2026, when the fee ban took effect</td><td>45.5</td></tr>
</tbody>
</table>
<p>Sources: Statistics Canada, <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110022201" target="_blank" rel="noopener">table 11-10-0222-01</a> (Survey of Household Spending, average expenditure per household, Canada) and <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" target="_blank" rel="noopener">table 18-10-0004-01</a> (Consumer Price Index, monthly, not seasonally adjusted, "Cellular services (2017=100)"). The 12-month and monthly rates are from <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm" target="_blank" rel="noopener">The Daily, Nov. 16, 2026</a>.</p>
<p>Two points stand out:</p>
<ul>
<li><strong>The year-over-year drop in cell prices is mostly a base-year effect.</strong> Statistics Canada notes that several wireless providers raised plan prices in October 2025, with the index up 8.2% that month. That increase has now left the 12-month comparison, which is why October 2026 shows a 6.2% decline even though the index itself rose 0.6% on the month.</li>
<li><strong>Since the June fee ban, the index has risen, not fallen.</strong> It went from 45.5 in June 2026 to 48.4 in October. A $40 device handling or setup fee is equal to about 2.7% of the $1,494 the average household spent on cell phone and pager services in 2023. A $15 SIM fee is about 1.0% of that annual total.</li>
</ul>
<p>The CPI measures advertised plan prices. It does not isolate these one-time device or SIM fees, so the index is context for household cell costs, not a direct measure of the charges the Commission reviewed.</p>

<h3>A related ruling on locked phones</h3>
<p>The same day, in a separate decision, the Commission found that Bell Canada failed to comply with the Wireless Code by providing cellphones locked for 60 days after purchase (<a href="https://crtc.gc.ca/eng/archive/2026/2026-308.htm" target="_blank" rel="noopener">Telecom Decision CRTC 2026-308</a>). It is of the preliminary view that an administrative monetary penalty of up to $10 million may be appropriate. That is not a fine already imposed: interested parties can comment by Jan. 15, 2027, and Bell can reply by Jan. 22. The fees decision, 2026-307, did not issue penalties. Bell has said it is reviewing both rulings and that it introduced the lock to address device-related crime (<a href="https://globalnews.ca/news/12169315/crtc-says-bell-telus-rogers-violated-ban-on-junk-fees/" target="_blank" rel="noopener">Global News</a>).</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/politics/supreme-court-decison-bill-21-9.7437512" target="_blank" rel="noopener">CBC News: Supreme Court of Canada rules Quebec's secularism law is constitutionally valid</a></li>
<li><a href="https://montrealgazette.com/news/bill-21-supreme-court-live-reaction/" target="_blank" rel="noopener">Montreal Gazette: Bill 21: Supreme Court upholds Quebec secularism law after 7-year legal battle</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-bill-21-supreme-court-ruling-reaction-quebec-secularism-live-updates/" target="_blank" rel="noopener">The Globe and Mail: Bill 21 live updates</a></li>
<li><a href="https://www.ledevoir.com/politique/canada/1028285/jugement-cour-supreme-canada-loi-21-laicite-etat-quebec-disposition-derogation" target="_blank" rel="noopener">Le Devoir: La Cour suprême valide la Loi sur la laïcité de l'État du Québec</a></li>
<li><a href="https://www.journaldequebec.com/2026/11/27/clause-derogatoire-jugee-essentielle--la-loi-21-sur-la-laicite-de-letat-est-valide-tranche-la-cour-supreme" target="_blank" rel="noopener">Le Journal de Québec: La Loi sur la laïcité est valide, tranche la Cour suprême</a></li>
<li><a href="https://www.scc-csc.ca/judgments-jugements/cb/2026/41231-p/" target="_blank" rel="noopener">Supreme Court of Canada: English Montreal School Board v. Quebec (Attorney General), case pre-brief</a></li>
<li><a href="https://globalnews.ca/news/12168107/supreme-court-quebec-bill-21-charter-ruling/" target="_blank" rel="noopener">Global News / The Canadian Press: Supreme Court set to rule on Quebec secularism law in landmark Charter case</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-morning-update-the-stakes-in-bill-21/" target="_blank" rel="noopener">The Globe and Mail: Morning Update, The stakes in Bill 21</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810034201" target="_blank" rel="noopener">Statistics Canada: Table 98-10-0342-01, Religion by visible minority and generation status (2021 Census)</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/221026/dq221026b-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: The Canadian census, a rich portrait of the country's religious and ethnocultural diversity</a></li>
<li><a href="https://crtc.gc.ca/eng/archive/2026/2026-307.htm" target="_blank" rel="noopener">Telecom Decision CRTC 2026-307: Compliance with the prohibition of fees that are a barrier to switching cellphone and Internet plans</a></li>
<li><a href="https://crtc.gc.ca/eng/archive/2026/2026-308.htm" target="_blank" rel="noopener">Telecom Decision CRTC 2026-308: Bell Canada – Failure to provide unlocked mobile devices and further process</a></li>
<li><a href="https://www.canada.ca/en/radio-television-telecommunications/news/2026/11/crtc-takes-action-to-eliminate-extra-cellphone-fees.html" target="_blank" rel="noopener">CRTC news release: CRTC takes action to eliminate extra cellphone fees</a></li>
<li><a href="https://www.cbc.ca/news/business/bell-rogers-telus-fees-9.7438448" target="_blank" rel="noopener">CBC News: CRTC orders Bell, Rogers, Telus to stop charging prohibited wireless fees by Dec. 27</a></li>
<li><a href="https://globalnews.ca/news/12169315/crtc-says-bell-telus-rogers-violated-ban-on-junk-fees/" target="_blank" rel="noopener">Global News / The Canadian Press: CRTC says Bell, Telus, Rogers violated ban on junk fees</a></li>
<li><a href="https://mobilesyrup.com/2026/11/27/crtc-bell-rogers-telus-junk-fee-rules/" target="_blank" rel="noopener">MobileSyrup: CRTC says Bell, Rogers, Telus violated junk fee rules</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" target="_blank" rel="noopener">Statistics Canada: Table 18-10-0004-01, Consumer Price Index, monthly, not seasonally adjusted</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm" target="_blank" rel="noopener">Statistics Canada, The Daily: Consumer Price Index, October 2026</a></li>
<li><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110022201" target="_blank" rel="noopener">Statistics Canada: Table 11-10-0222-01, Household spending, Canada, regions and provinces</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Montreal's 9.8% Tax Hike Is Triple Inflation. What It Really Costs Owners and Renters",
 slug: "montreals-9-8-tax-hike-triple-inflation-2026",
 date: "November 26, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-26.webp",
 excerpt: "Montreal's 2027 budget raises average residential property taxes 9.8%, about $515 per home and nearly double the city's previous 22-year high. The mayor broke her inflation promise, then apologized for a Kraft Dinner remark. Here is the three-year path, and what Quebec's rent formula actually passes on to renters.",
 content: `
<p><strong>TL;DR:</strong> Montreal's 2027 budget raises average residential property taxes by 9.8%, about $515 a year for the average home. That is roughly three times Canada's 3.1% inflation rate and nearly double the 5.3% hike of 2010, which had been the city's highest in 22 years. Mayor Soraya Martinez Ferrada promised to keep increases in line with inflation; she now says she takes "full responsibility." Then a "Kraft Dinner" remark turned the budget into a national affordability fight. For renters, the math is smaller than the headline: under Quebec's new rent formula, only the part of the tax hike above inflation is passed on.</p>

<h2 id="montreal-tax-hike-kraft-dinner">What happened</h2>
<p>On Tuesday, the City of Montreal tabled an $8-billion budget for 2027. Average property taxes rise 9.8% for residential buildings and 6.2% for non-residential buildings, combining city and borough decisions (<a href="https://montreal.ca/actualites/montreal-presente-son-budget-2027-et-son-pdi-2027-2036-122196" target="_blank" rel="noopener">Ville de Montréal</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/Lyx-6PcKhgc" title="Why Montreal&#39;s Tax Hike Is Triple Inflation" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/exdwfLkLRfY" title="Will Your Rent Pay for Montreal&#x27;s 9.8%?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>Most of the jump comes from a new infrastructure maintenance tax. It accounts for 5.1 percentage points of the 9.8%, or about $269 of the $515 average increase, and will raise $139 million in 2027. The city says paying for road and pipe maintenance in cash instead of borrowing will save $1 billion in interest over 10 years. It says one in three Montreal roads is in bad or very bad condition (<a href="https://www.cbc.ca/news/canada/montreal/montreal-municipal-budget-tabling-2027-9.7432894" target="_blank" rel="noopener">CBC News</a>).</p>
<p>"I take full responsibility for this difficult decision," Martinez Ferrada said. She called the increase "unprecedented." Opposition leader Ericka Alneus of Projet Montréal said the inflation promise "has been broken not once, not twice but three times. Ten per cent is major."</p>

<h2>The Kraft Dinner moment</h2>
<p>In an interview with Quatre95, the mayor compared the city's budget to a household's: "Let's be honest, maybe sometimes we'll eat a little more Kraft Dinner because we can't afford filet mignon." The backlash was fast. On Wednesday she called the comment "pretty tactless" and said the real choice is between new parks and filling potholes: "I'm going to choose filling potholes" (<a href="https://montrealgazette.com/news/local-politics/mayor-walks-back-kraft-dinner-comment-tax-hike/" target="_blank" rel="noopener">Montreal Gazette</a>; <a href="https://www.cbc.ca/news/canada/montreal/budget-martinez-ferrada-kraft-dinner-9.7435878" target="_blank" rel="noopener">CBC News</a>).</p>
<p>Food bank groups told Global News the analogy misses what many Montrealers already face. The NDG Depot says more people with jobs are asking for help (<a href="https://globalnews.ca/news/12166634/montreal-mayor-apologizes-kraft-dinner-tax-hike-backlash/" target="_blank" rel="noopener">Global News</a>).</p>

<h2>The data: three budgets, one promise</h2>
<table>
<thead><tr><th>Montreal budget</th><th>Average residential tax increase</th><th>Average home, per year</th></tr></thead>
<tbody>
<tr><td>2025 (Projet Montréal)</td><td>2.2%</td><td>n/a</td></tr>
<tr><td>2026 (Martinez Ferrada, 1st)</td><td>3.8%</td><td>about $188</td></tr>
<tr><td>2027 (Martinez Ferrada, 2nd)</td><td><strong>9.8%</strong></td><td><strong>about $515</strong></td></tr>
<tr><td>Previous high (2010)</td><td>5.3%</td><td>n/a</td></tr>
</tbody>
</table>
<p>Sources: <a href="https://www.ctvnews.ca/montreal/article/montreal-budget-municipal-taxes-are-going-up-by-38/" target="_blank" rel="noopener">CTV News</a> and <a href="https://www.ledevoir.com/economie/947379/montreal-hausse-taxes-residentielles-3-8-2026" target="_blank" rel="noopener">Le Devoir</a> (2025-26), CBC News (2027, 2010). Canada's consumer price index rose 3.1% in the year to October 2026 (Statistics Canada).</p>
<p>So in two budgets, the yearly increase on the average home has gone from about $188 to about $515. It isn't even across the island: Montréal-Nord homeowners face an average 11.5%, while Côte-des-Neiges–Notre-Dame-de-Grâce (8.2%) and Ville-Marie (8.7%) are lowest (CBC News).</p>
<p>For scale: the median household in the City of Montreal had $56,000 after tax in the 2021 Census, so $515 is a bit under 1% of that (<a href="/location/montreal/">Montreal on Canadian Data Insights</a>).</p>

<h2>What renters will actually pay</h2>
<p>About 63.6% of households in the City of Montreal rent (2021 Census, via <a href="https://censusmapper.ca/maps/3493" target="_blank" rel="noopener">CensusMapper</a>). Alneus warned landlords will pass the hike on. Quebec's new rent formula, in force since January 2026, limits how much:</p>
<ul>
<li>The base increase is capped at a moving average of inflation.</li>
<li>Only the part of a property tax hike <em>above</em> inflation is added, and it's split among the units.</li>
</ul>
<p>Radio-Canada ran the numbers for a $2,000-a-month unit in a $1-million duplex with a $6,700 tax bill. The rent would rise about $77 a month: $62 from the 3.1% inflation base, and only about $15 from the tax hike itself (<a href="https://ici.radio-canada.ca/article/info/2302724/augmentation-logement-tal-calcul-inflation" target="_blank" rel="noopener">Radio-Canada</a>). Insurance increases and major renovations can push it higher. The city is putting $4.5 million into a rent bank and $2.5 million into tenant-rights groups (Montreal Gazette; CBC News).</p>

<h2>Not just Montreal</h2>
<p>Aging roads and pipes are hitting other city budgets too. Calgary's draft 2027-2030 budget proposes a 15% municipal property tax increase next year, and council is looking for cuts (<a href="https://www.cbc.ca/news/canada/calgary/calgary-four-year-budget-9.7416298" target="_blank" rel="noopener">CBC News</a>).</p>

<h2>What to watch</h2>
<ul>
<li>The council vote to adopt the budget next month, and whether the rate is trimmed.</li>
<li>Projet Montréal's push for 12 interest-free tax instalments instead of two.</li>
<li>Rent-increase notices in early 2027, which will show how much landlords pass on.</li>
<li>Whether other Quebec cities follow with infrastructure taxes.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/canada/montreal/montreal-municipal-budget-tabling-2027-9.7432894" target="_blank" rel="noopener">CBC News: Montreal's 'unprecedented' tax hike key to tackling 'infrastructure crisis,' mayor says</a></li>
<li><a href="https://www.cbc.ca/news/canada/montreal/budget-martinez-ferrada-kraft-dinner-9.7435878" target="_blank" rel="noopener">CBC News: Montreal mayor walks back 'clumsy' Kraft Dinner comment after major tax hike</a></li>
<li><a href="https://montrealgazette.com/news/montreal-2027-budget-property-tax-hike/" target="_blank" rel="noopener">Montreal Gazette: Property tax hike will cost homeowners around $515 annually</a></li>
<li><a href="https://montrealgazette.com/news/local-politics/mayor-walks-back-kraft-dinner-comment-tax-hike/" target="_blank" rel="noopener">Montreal Gazette: Mayor walks back 'we'll eat a little more Kraft Dinner' comment</a></li>
<li><a href="https://globalnews.ca/news/12166634/montreal-mayor-apologizes-kraft-dinner-tax-hike-backlash/" target="_blank" rel="noopener">Global News: Montreal mayor apologizes for Kraft Dinner comment amid tax hike backlash</a></li>
<li><a href="https://montreal.ca/actualites/montreal-presente-son-budget-2027-et-son-pdi-2027-2036-122196" target="_blank" rel="noopener">Ville de Montréal: Budget 2027 et PDI 2027-2036 (French)</a></li>
<li><a href="https://ici.radio-canada.ca/article/info/2302724/augmentation-logement-tal-calcul-inflation" target="_blank" rel="noopener">Radio-Canada: How big property tax hikes will change your next rent (French)</a></li>
<li><a href="https://www.ctvnews.ca/montreal/article/montreal-budget-municipal-taxes-are-going-up-by-38/" target="_blank" rel="noopener">CTV News: Montreal budget 2026, taxes up 3.8%</a></li>
<li><a href="https://www.ledevoir.com/economie/947379/montreal-hausse-taxes-residentielles-3-8-2026" target="_blank" rel="noopener">Le Devoir: Montréal hausse les taxes résidentielles de 3,8% en 2026 (French)</a></li>
<li><a href="https://www.cbc.ca/news/canada/calgary/calgary-four-year-budget-9.7416298" target="_blank" rel="noopener">CBC News: Calgary council targeting lower tax hike after city presents 15% figure</a></li>
<li><a href="https://censusmapper.ca/maps/3493" target="_blank" rel="noopener">CensusMapper: Renter households (2021 Census)</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "The Pentagon Says Canada's Military Isn't Ready. Ottawa's Own Report Agrees",
 slug: "the-pentagon-says-canadas-military-isnt-ready-2026",
 date: "November 25, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-25.webp",
 excerpt: "The Pentagon now says it is ready to 'up the ante' on Canada. Defence Minister David McGuinty says Canada doesn't report to the United States. But the U.S. readiness numbers sit right next to National Defence's own: 42.3% of key aircraft fleets serviceable against an 85% target.",
 content: `
<p><strong>TL;DR:</strong> A senior Pentagon official said Tuesday the U.S. is "postured to up the ante" and may take "more significant mitigation measures" if Canada doesn't turn its defence pledges into North American defence. Defence Minister David McGuinty fired back: "We don't report to the United States." The awkward part for Ottawa: the Pentagon's readiness numbers are close to National Defence's own. In 2024-25, only 42.3% of the military's key aerospace fleets were serviceable, against an 85% target, and every readiness target was missed and pushed back to 2032.</p>

<h2 id="pentagon-readiness-canada-own-numbers">What happened</h2>
<p>On Tuesday, a senior U.S. Department of War official gave Canadian journalists a background briefing, approved for release. "We're postured to up the ante when we need to," the official said. "If Canada cannot credibly turn its defence spending pledges into investments important for North American defence, we'll have no choice but to start looking at more significant mitigation measures." The official didn't say what those measures would be (<a href="https://www.cbc.ca/news/politics/defence-canada-us-pentagon-spending-9.7434887" target="_blank" rel="noopener">CBC News</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/drPlHKQYAdc" title="Pentagon Slams Canada&#39;s Military. Ottawa&#39;s Data Agrees." style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/pMk_sqhKOSk" title="Did Canada Just Prove the Pentagon Right?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>The official also said "the gap between rhetoric and reality in Ottawa is the widest in all of NATO" and held up Germany as the model. The U.S. calls this a graduated approach. It started with the suspension of the Permanent Joint Board on Defense: "That sent a message but has not solved the problem."</p>
<p>It is the third shot in a week. First came a Washington Post report on a classified memo from U.S. Secretary of War Pete Hegseth restricting some contacts with Canadian counterparts. Then, on Monday, the Pentagon posted a "fact sheet" saying "Canada's defense shortfalls speak for themselves" and "Canada must get serious and focused" (<a href="https://www.cbc.ca/news/politics/pentagon-criticizes-canadian-military-readiness-9.7433335" target="_blank" rel="noopener">CBC News</a>; <a href="https://www.axios.com/2026/11/22/pentagon-canada-defense-restrictions-fact-sheet" target="_blank" rel="noopener">Axios</a>).</p>

<h2>Ottawa's answer</h2>
<p>"Canada's a sovereign nation. I'll be very direct: We don't report to the United States," McGuinty said going into cabinet on Tuesday. He said Canada has a path to defence spending equal to 4% of GDP by 2030 and that "we are on track." He said co-operation with the U.S., directly and through NATO and NORAD, has not changed, and that he can't "divine" the thinking behind the fact sheet (<a href="https://globalnews.ca/news/12164586/mcguinty-pentagon-canada-defence-spending-criticisms/" target="_blank" rel="noopener">Global News / The Canadian Press</a>).</p>

<h2>The data: the Pentagon's numbers vs. Ottawa's own</h2>
<p>The fact sheet says only 41.9% of the Royal Canadian Air Force fleet was serviceable in 2025-26, 53.9% of the navy's fleet, and that the army's operational readiness rate was 48%. It says just one of Canada's four Victoria-class submarines is seaworthy at any given time (<a href="https://www.axios.com/2026/11/22/pentagon-canada-defense-restrictions-fact-sheet" target="_blank" rel="noopener">Axios</a>).</p>
<p>Those numbers aren't far from what National Defence reported itself. Its <a href="https://www.canada.ca/en/department-national-defence/corporate/reports-publications/departmental-results-report/2024-25-index.html" target="_blank" rel="noopener">2024-25 Departmental Results Report</a> says:</p>
<table>
<thead><tr><th>Indicator (DND, 2024-25)</th><th>Result</th><th>Target</th></tr></thead>
<tbody>
<tr><td>Aerospace key fleets serviceable</td><td>42.3%</td><td>85% (revised to 70%)</td></tr>
<tr><td>Land key fleets serviceable</td><td>51%</td><td>70%</td></tr>
<tr><td>Maritime key fleets serviceable</td><td>59.6%</td><td>60%</td></tr>
<tr><td>Force elements ready for operations</td><td>61.3%</td><td>90%</td></tr>
<tr><td>Planned readiness for core concurrent missions</td><td>30%</td><td>90%</td></tr>
</tbody>
</table>
<p>Every target was missed, and the target dates were moved to March 2032. The aerospace number has gone sideways for three years: 43.88% in 2022-23, 48.9% in 2023-24, 42.3% in 2024-25. DND blames personnel shortages, supply chain problems, aging platforms, underfunding and obsolescence. It also notes that 100% serviceability across key fleets at once is "neither expected nor operationally feasible."</p>
<p>One caution: these are equipment serviceability measures, not the share of troops ready to fight. The Pentagon's and DND's figures cover different years, but they tell the same story.</p>

<h2>The money gap</h2>
<p>NATO reported in March that Canada had finally hit 2% of GDP on defence. Carney's government added more than $80 billion over five years. But allies agreed at The Hague last year to 5% of GDP by 2035: 3.5% for core defence plus 1.5% for security-related spending. Canada's Nov. 5 budget has core defence spending at 2.2% this fiscal year, then 2.6% for four years. The Pentagon says Ottawa is "deferring the largest increases needed to actualize NATO targets until after the 2029 federal election" (<a href="https://www.theglobeandmail.com/world/us-politics/article-pentagon-missive-canadian-defence-spending-target/" target="_blank" rel="noopener">The Globe and Mail</a>; <a href="https://www.cbc.ca/news/politics/pentagon-criticizes-canadian-military-readiness-9.7433335" target="_blank" rel="noopener">CBC News</a>).</p>

<h2>Is this really about readiness?</h2>
<p>Not entirely, say some experts. The fact sheet also takes aim at Ottawa's review of its plan to buy 88 U.S.-made F-35s. Former NATO ambassador Kerry Buck told CBC: "Maybe the U.S. complaints are about what our focus is and the fact that we're diversifying away from an overreliance on the U.S. military, including buying American." Carleton University's Steve Saideman was blunter: "This is about [U.S. Secretary of War] Pete Hegseth" (<a href="https://www.cbc.ca/news/politics/defence-canada-us-pentagon-spending-9.7434887" target="_blank" rel="noopener">CBC News</a>).</p>
<p>The takeaway: Ottawa is right that it doesn't report to Washington. But on readiness, the Pentagon is quoting numbers Canada published itself. The real test is whether those numbers move before 2032.</p>

<h2>What to watch</h2>
<ul>
<li>What "more significant mitigation measures" turn out to be, and whether they touch NORAD.</li>
<li>The F-35 review decision and the Saab early-warning aircraft talks.</li>
<li>Whether Ottawa sets out a funded path to 3.5% core spending by 2035.</li>
<li>National Defence's next results report, and whether fleet serviceability improves.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/politics/defence-canada-us-pentagon-spending-9.7434887" target="_blank" rel="noopener">CBC News: Pentagon prepared to 'up the ante' in defence dispute with Canada</a></li>
<li><a href="https://www.cbc.ca/news/politics/pentagon-criticizes-canadian-military-readiness-9.7433335" target="_blank" rel="noopener">CBC News: Pentagon takes fresh aim at Canada's military readiness, defence spending priorities</a></li>
<li><a href="https://globalnews.ca/news/12164586/mcguinty-pentagon-canada-defence-spending-criticisms/" target="_blank" rel="noopener">Global News / The Canadian Press: Can't explain thinking behind Pentagon's Canada 'fact sheet,' McGuinty says</a></li>
<li><a href="https://www.theglobeandmail.com/world/us-politics/article-pentagon-missive-canadian-defence-spending-target/" target="_blank" rel="noopener">The Globe and Mail: Pentagon claims Ottawa has no plan to meet defence spending target</a></li>
<li><a href="https://www.axios.com/2026/11/22/pentagon-canada-defense-restrictions-fact-sheet" target="_blank" rel="noopener">Axios: The Pentagon's case for Canada to "get serious" on defense</a></li>
<li><a href="https://toronto.citynews.ca/2026/11/23/pentagon-criticizes-canada-in-fact-sheet-after-hegseth-memo/" target="_blank" rel="noopener">CityNews / The Canadian Press: Pentagon criticizes Canada in 'fact sheet' after Hegseth memo</a></li>
<li><a href="https://www.canada.ca/en/department-national-defence/corporate/reports-publications/departmental-results-report/2024-25-index.html" target="_blank" rel="noopener">National Defence: 2024-25 Departmental Results Report</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Macklem Admits the Bank Was Too Slow. Mortgage Delinquencies Hit a 13-Year High",
 slug: "macklem-admits-bank-too-slow-mortgage-delinquencies-2026",
 date: "November 24, 2026",
 category: "News",
 readTime: "6 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-24.webp",
 excerpt: "In his first speech since announcing he will leave in June 2027, Bank of Canada Governor Tiff Macklem admitted the Bank was too slow on inflation and is reviving CPIX, a core gauge that excludes mortgage interest costs. Headline inflation is 3.1%, CPI-trim is 1.8%, and Equifax says 90-day mortgage delinquencies just hit a 13-year high.",
 content: `
<p><strong>TL;DR:</strong> In Toronto today, Governor Tiff Macklem said the Bank of Canada was "too slow" to see how persistent inflation was, and that its talk about core measures confused Canadians. Total CPI inflation will be "front and centre," and the Bank is bringing back an old core measure, CPIX, which excludes eight sets of items including gasoline, fruits and vegetables, and mortgage interest costs. He also warned a second round of the oil shock will add to inflation next year. Headline inflation is 3.1% and CPI-trim is 1.8%. The same morning, Equifax said the 90-day mortgage delinquency rate hit 0.32%, a 13-year high, up 31.1% in a year. The next rate decision is Dec. 9. <em>Updated 2:10 p.m. ET with the speech. Press conference remarks were not yet reported at the time of this update.</em></p>

<h2 id="macklem-speech-mortgage-stress">What Macklem said today</h2>
<p>Macklem spoke before the Economic Club of Canada at the Westin Harbour Castle in Toronto. His topic was "Canada's monetary policy framework: A trusted anchor in uncertain waters." The federal government and the Bank recently renewed that framework until 2031, keeping the 2% target for total CPI inflation with its 1% to 3% band (<a href="https://www.bankofcanada.ca/2026/11/keeping-inflation-low-and-stable-in-an-uncertain-world/" target="_blank" rel="noopener">Bank of Canada</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/ISi-A1YLdGM" title="Why Macklem Says the Bank Was Too Slow" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/_FPaXK7H4hU" title="Why Does Bank of Canada&#x27;s Gauge Skip Mortgages?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<ul>
<li><strong>An admission.</strong> Policymakers were "too slow to recognize the persistence of inflationary pressures and how broadly they were spreading through the economy," Macklem said. "For many Canadians, it was their first experience with high inflation. And they didn't like it. ... We heard a lot of anger" (<a href="https://www.bnnbloomberg.ca/business/economics/2026/11/24/macklem-admits-bank-of-canada-offered-mixed-messaging-on-core-inflation-in-past/" target="_blank" rel="noopener">The Canadian Press via BNN Bloomberg</a>).</li>
<li><strong>Mixed messages on core inflation.</strong> "We wanted to be transparent about where we saw inflation pressures and where we did not. But we weren't as clear as we hoped." He said Canadians found it confusing when the Bank discussed measures that strip out food and gasoline, "important parts of the family budget," and markets "sometimes felt that we were moving the inflation goalposts."</li>
<li><strong>CPIX is back.</strong> The Bank will put its focus back on CPIX, which excludes eight fixed sets of items, including gasoline, mortgage interest costs, and fruits and vegetables. It guided policy from 2001 to 2016. CPI-trim stays as the Bank's other core measure.</li>
<li><strong>Total CPI first.</strong> "Total CPI inflation is our target, and it will be front and centre in all our communications. ... [Indicators] are inputs to our analysis, not targets." The Bank also launched a new inflation dashboard showing the indicators it watches.</li>
<li><strong>The oil shock isn't over.</strong> "This second-round effect of the oil shock will add to inflation persistence," he said. "Historical lags and our own business surveys suggest more pass-through to the consumer in the year ahead." So far, businesses have largely absorbed higher production and transportation costs. He said the Bank is preparing for "larger and more frequent supply shocks" (<a href="https://www.cbc.ca/news/business/bank-canada-governor-tiff-macklem-speech-9.7433693" target="_blank" rel="noopener">CBC News</a>).</li>
</ul>
<p>Here is the twist for homeowners: the revived core gauge leaves out mortgage interest costs on the same day Equifax reported that mortgage arrears are the worst in its 13 years of tracking. The Bank still targets total CPI, which includes them.</p>

<p>It was his first scheduled speech since Nov. 16, when the Bank's board announced he will not seek a second term. His seven-year term ends on June 2, 2027. A search for the next governor is already under way, with the appointment expected by spring and the new term starting June 3, 2027. Macklem said then: "I remain fully committed to fulfilling my responsibilities and delivering for Canadians through the remainder of my term." (<a href="https://www.bankofcanada.ca/2026/11/bank-of-canada-governor-tiff-macklem-to-step-down-in-june-2027/" target="_blank" rel="noopener">Bank of Canada, Nov. 16</a>)</p>

<h2>The rate Macklem is defending</h2>
<p>On Oct. 28, the Bank raised its policy rate by a quarter point to 2.5% — the first increase since July 2023, after seven straight holds at 2.25%. Governing Council's line to watch today is this one: "There could be a need to increase the policy rate further, but given uncertainties, Governing Council agreed to proceed carefully." The next decision is Dec. 9, the last one of 2026 (<a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" target="_blank" rel="noopener">Bank of Canada, Oct. 28</a>).</p>
<p>In that same decision, the Bank said CPI inflation had been around 3% since April and was expected to rise to about 3.5% by year-end, average 3% in 2027, then ease to 2% by the middle of 2028. It also said the economy had more momentum than it expected in July: GDP grew 3.3% in the second quarter, early signs pointed to about 2% in the third, and unemployment had been around 6.5% for several months.</p>

<h2>The data overlay: a 3.1% headline, a 2% core, and a 13-year mortgage high</h2>
<p>October's official inflation numbers, released Nov. 16, show why the picture is split. Headline inflation was 3.1%, the same as September. Strip out energy and it was 2.0%. The Bank's preferred core measures were even calmer: CPI-trim at 1.8% and CPI-median at 2.0%. Gasoline, though, was still up 30.9% from a year earlier (<a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm" target="_blank" rel="noopener">Statistics Canada</a>; <a href="https://canadiandatainsights.com/inflation/" target="_blank" rel="noopener">Canadian Data Insights inflation page</a>).</p>
<table>
<thead><tr><th>Measure (October 2026, year over year)</th><th>Rate</th></tr></thead>
<tbody>
<tr><td>All-items CPI</td><td>3.1%</td></tr>
<tr><td>CPI excluding energy</td><td>2.0%</td></tr>
<tr><td>CPI excluding gasoline</td><td>2.2%</td></tr>
<tr><td>CPI-trim</td><td>1.8%</td></tr>
<tr><td>CPI-median</td><td>2.0%</td></tr>
<tr><td>CPI-common</td><td>2.5%</td></tr>
<tr><td>Gasoline</td><td>30.9%</td></tr>
<tr><td>Policy rate (since Oct. 28)</td><td>2.50%</td></tr>
</tbody>
</table>
<p>This morning, Equifax Canada added the household side of that rate hike. Its third-quarter credit report says the national 90-plus day mortgage delinquency rate — payments missed three months in a row — reached 0.32%. That is up 31.1% from a year earlier, the highest since Equifax started tracking the measure in 2013, and the 16th quarterly increase in a row. Ontario and British Columbia accounted for 91% of the annual growth in severely delinquent mortgage accounts. Equifax also said the dollar value of those delinquent mortgages is rising much faster than the number of accounts, a sign that larger mortgages are the ones falling behind (<a href="https://www.equifax.ca/about-equifax/newsroom/-/intlpress/rising-interest-rates-could-put-nearly-1-in-4-mortgage-holders-at-risk-of-added-financial-stress-as-mortgage-delinquencies-reach-13-year-high" target="_blank" rel="noopener">Equifax Canada</a>; <a href="https://globalnews.ca/news/12163932/mortgage-delinquencies-ontario-bc-equifax/" target="_blank" rel="noopener">The Canadian Press via Global News</a>).</p>
<p>Canada has 9.1 million mortgage holders. About 1.4 million of them have a variable-rate mortgage, and another 1.3 million carry a home-equity line of credit above $50,000. Equifax estimates that every quarter-point hike adds roughly $860 million a year in interest on variable-rate mortgages and $419 million on HELOCs. Those are the households that feel a Dec. 9 decision first.</p>
<p>The share of mortgages in severe arrears is still below 1%. Rebecca Oakes, Equifax Canada's vice-president of advanced analytics, said that if rates stay relatively flat, she would expect the pressure to ease by the middle of next year. Further hikes, she said, would "put additional pressure." Non-mortgage delinquency among people who already have a mortgage was up 9.8% year over year, while people without a mortgage improved by 3.4%. Total consumer debt reached $2.74 trillion in the quarter, up 4.68% from a year earlier.</p>

<h2>Why it matters for Canadians</h2>
<p>Macklem did not announce a rate decision today. He talked about the framework that is supposed to keep inflation at 2% — in a year when the headline rate has been stuck near 3% because of energy, core inflation is back around the target, and mortgage stress in Ontario and B.C. is the worst Equifax has recorded. His warning that a second round of the oil shock will add to inflation next year is the line variable-rate borrowers will hear before Dec. 9.</p>
<p>The takeaway: the Bank is promising to talk about the prices Canadians actually pay, and admitting it was too slow last time. That is progress. But the households already behind on their mortgages are concentrated in the two most expensive housing markets in the country, and that stress is already in the data.</p>

<h2>What to watch next</h2>
<ul>
<li>Press conference remarks from this afternoon, including anything on Dec. 9.</li>
<li>Statistics Canada's third-quarter GDP on Nov. 30 and the November Labour Force Survey on Dec. 4 (<a href="https://www.cbc.ca/news/business/bank-canada-governor-tiff-macklem-speech-9.7433693" target="_blank" rel="noopener">CBC News</a>).</li>
<li>The Dec. 9 rate decision, the last of 2026, and whether the Oct. 28 line that "there could be a need to increase the policy rate further" survives.</li>
<li>How the new dashboard and CPIX show up in the Bank's communications.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.bankofcanada.ca/2026/11/speech-tiff-macklem-governor-bank-canada-2026-11-24/" target="_blank" rel="noopener">Bank of Canada: Speech by Tiff Macklem, Nov. 24, 2026</a></li>
<li><a href="https://www.bankofcanada.ca/2026/11/keeping-inflation-low-and-stable-in-an-uncertain-world/" target="_blank" rel="noopener">Bank of Canada: Keeping inflation low and stable in an uncertain world (speech explainer)</a></li>
<li><a href="https://www.bnnbloomberg.ca/business/economics/2026/11/24/macklem-admits-bank-of-canada-offered-mixed-messaging-on-core-inflation-in-past/" target="_blank" rel="noopener">The Canadian Press via BNN Bloomberg: Macklem admits mixed messaging on core inflation</a></li>
<li><a href="https://www.cbc.ca/news/business/bank-canada-governor-tiff-macklem-speech-9.7433693" target="_blank" rel="noopener">CBC News: Bank of Canada expects 2nd round of oil-linked inflation in 2027</a></li>
<li><a href="https://www.bankofcanada.ca/2026/11/bank-of-canada-governor-tiff-macklem-to-step-down-in-june-2027/" target="_blank" rel="noopener">Bank of Canada: Governor Tiff Macklem to step down in June 2027</a></li>
<li><a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" target="_blank" rel="noopener">Bank of Canada: Oct. 28, 2026 rate decision</a></li>
<li><a href="https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/" target="_blank" rel="noopener">Bank of Canada: policy interest rate</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm" target="_blank" rel="noopener">Statistics Canada: Consumer Price Index, October 2026</a></li>
<li><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/261116/t004a-eng.htm" target="_blank" rel="noopener">Statistics Canada: CPI-trim, CPI-median and CPI-common, October 2026</a></li>
<li><a href="https://canadiandatainsights.com/inflation/" target="_blank" rel="noopener">Canadian Data Insights: Canadian inflation, October 2026</a></li>
<li><a href="https://www.equifax.ca/about-equifax/newsroom/-/intlpress/rising-interest-rates-could-put-nearly-1-in-4-mortgage-holders-at-risk-of-added-financial-stress-as-mortgage-delinquencies-reach-13-year-high" target="_blank" rel="noopener">Equifax Canada: Q3 2026 Market Pulse, Nov. 24</a></li>
<li><a href="https://globalnews.ca/news/12163932/mortgage-delinquencies-ontario-bc-equifax/" target="_blank" rel="noopener">Global News / The Canadian Press: Mortgage delinquency rate up 31% in Q3</a></li>
<li><a href="https://www.cbc.ca/news/business/tiff-macklem-step-down-9.7423501" target="_blank" rel="noopener">CBC News: Bank of Canada governor Tiff Macklem to step down in 2027</a></li>
</ul>
<p><em>For information only. Verify primary sources. Updated after the speech.</em></p>
`,
 },
 {
 title: "U.S. Says a Canada Trade Deal Is 'Fairly Close.' The Auto Tariff Decides It",
 slug: "u-s-says-canada-trade-deal-fairly-2026",
 date: "November 23, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-23.webp",
 excerpt: "Trump's trade chief Jamieson Greer says Washington and Ottawa are 'fairly close' to a deal, while slamming Canada's China moves. The sticking point is still the 25% U.S. tariff on Canadian cars, which Trump has threatened to double to 50% on Jan. 1. Here's what's on the table and what it means for Canadians.",
 content: `
<p><strong>TL;DR:</strong> U.S. Trade Representative Jamieson Greer said on Sunday, Nov. 22, that the U.S. and Canada are "fairly close on finding a landing zone" for a trade deal. It's the most upbeat signal from Washington since talks collapsed in August. But Greer also attacked Canada's new trade opening with China. And Canada's chief negotiator has told advisers that "multiple trade issues" remain, led by the 25% U.S. tariff on Canadian cars. If there's no deal, Trump has said that tariff doubles to 50% on Jan. 1, 2027, 39 days from today.</p>

<h2 id="greer-canada-trade-deal-close">What happened</h2>
<p>Greer spoke to Fox News on Sunday morning. "We've made a lot of progress. I think we're fairly close on finding a landing zone," he said (<a href="https://globalnews.ca/news/12161554/jamieson-greer-trade-deal-canada-positive/" target="_blank" rel="noopener">Global News</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/BNFUbUSzTnA" title="Is a Canada-U.S. Trade Deal Finally Close?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/nuk3gb3rsxY" title="The 50% Car Tariff Coming for Canada" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>He also tried to calm the mood. "The vast majority of goods going back and forth between Canada and the United States still are duty-free, still supporting a lot of jobs on both sides of the border," Greer said. "So it's a more positive story, I think, than people realize." (<a href="https://www.cbc.ca/news/world/u-s-trade-chief-canada-trade-talks-9.7432158" target="_blank" rel="noopener">The Canadian Press via CBC</a>)</p>

<h2>The catch: China</h2>
<p>Greer took aim at Canada's "rapprochement on trade with China." He cited Ottawa's decision to let up to 49,000 Chinese electric vehicles a year into Canada at a lower tariff, and to expand tariff relief for some Chinese steel and aluminum. Carney announced the EV quota in January, at a 6.1% tariff, down from 100% (<a href="https://vancouversun.com/news/world/united-states/the-us-and-canada-fairly-close-to-reaching-tariff-relief-deal-greer/wcm/e87e98c5-2e33-4f54-9d6a-cbfe7b1ded1d" target="_blank" rel="noopener">Vancouver Sun</a>).</p>
<p>"Our view is this: this goes a little bit backwards," Greer said. He called the gap "a philosophical difference": Canada leans toward open trade, while Washington wants to "manage North American trade in auto, steel and aluminum."</p>
<p>The White House's harder voices are louder. Trade adviser Peter Navarro blasted Carney's China outreach last week: "They are like a high school team taking on the New York Knicks. That doesn't end well for Canada." Carney's answer: "We'd like to do a deal. If the U.S. doesn't want to do a deal, we're busy." (<a href="https://www.cbc.ca/news/politics/canada-seeking-interim-trade-arrangment-9.7428540" target="_blank" rel="noopener">CBC News</a>)</p>

<h2>The real fight: autos</h2>
<p>Canada's chief trade negotiator, Janice Charette, told a federal advisory committee that "multiple trade issues" are still blocking a deal. The biggest is the 25% U.S. tariff on Canadian automobiles, according to sources in the meeting (<a href="https://globalnews.ca/news/12161554/jamieson-greer-trade-deal-canada-positive/" target="_blank" rel="noopener">Global News</a>).</p>
<p>Autos are also what blew up the last round. Here's how the numbers stack up:</p>
<table>
<thead><tr><th>U.S. tariff on Canadian cars and light trucks</th><th>Rate</th></tr></thead>
<tbody>
<tr><td>August draft deal (collapsed)</td><td>15%</td></tr>
<tr><td>Today</td><td>25%</td></tr>
<tr><td>Threatened from Jan. 1, 2027 (no deal)</td><td>50%</td></tr>
</tbody>
</table>
<p>The August draft would also have cut U.S. tariffs on Canadian steel and aluminum from 50% to 25% (<a href="https://www.reuters.com/business/autos-transportation/trump-says-he-will-raise-tariffs-all-cars-trucks-50-amid-canada-trade-spat-2026-08-24/" target="_blank" rel="noopener">Reuters</a>). It fell apart partly because the U.S. refused to extend relief to medium- and heavy-duty trucks, which Carney said would have hit the GM and Ford plants in Ontario (<a href="https://www.theglobeandmail.com/politics/article-us-canada-carney-trump-trade-talks-november-3/" target="_blank" rel="noopener">The Globe and Mail</a>).</p>
<p>Days later, Trump said tariffs on all Canadian cars, trucks, auto parts and steel would rise to 50% on Jan. 1, 2027 (<a href="https://www.cnbc.com/2026/08/24/trump-canada-auto-tariffs-trade-war.html" target="_blank" rel="noopener">CNBC</a>). Toyota and Honda build more than 75% of Canada's 1.2 million vehicles a year (2025) (<a href="https://www.reuters.com/business/autos-transportation/automakers-thought-canada-was-getting-trade-deal-then-tariffs-doubled-2026-08-26/" target="_blank" rel="noopener">Reuters</a>). A Honda executive called a 50% tariff "catastrophic for the entire industry" (<a href="https://www.cnbc.com/2026/10/27/honda-warns-50percent-canada-auto-tariffs-would-be-catastrophic.html" target="_blank" rel="noopener">CNBC</a>).</p>

<h2>What Ottawa is actually chasing</h2>
<ul>
<li><strong>An interim deal, not a final one.</strong> Trade Minister Dominic LeBlanc said Canada wants an interim arrangement with Washington by year-end. It would likely lower, not erase, the Section 232 tariffs on steel, aluminum, autos and lumber. "There is an element of those tariffs that are going to remain," he said (<a href="https://www.cbc.ca/news/politics/canada-seeking-interim-trade-arrangment-9.7428540" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>Kill the Section 338 tariffs.</strong> LeBlanc wants the 338 tariffs Trump imposed in September removed entirely.</li>
<li><strong>Unlock CUSMA.</strong> An interim deal could kick-start the formal review of the Canada-U.S.-Mexico Agreement.</li>
<li><strong>No hard deadline.</strong> "If it takes until January or February to get that deal, we'll do that work," LeBlanc said.</li>
</ul>
<p>Some U.S. pressure has already eased. On Nov. 3, Carney said Washington was "asking less and offering more, but we're not quite there," and that U.S. demands on French-language streaming rules and limits on Canada's other trade deals were "off the table" (<a href="https://www.cbc.ca/news/politics/carney-trump-trade-deal-progress-9.7407273" target="_blank" rel="noopener">CBC News</a>).</p>

<h2>Why it matters for Canadians</h2>
<p>Autos are the most exposed piece of Canada's economy, and they are concentrated in Ontario. A deal that lowers the 25% tariff would ease pressure on assembly plants, parts makers and the jobs around them. No deal by Jan. 1 means the threatened 50% rate. Steel, aluminum and lumber workers are also waiting on the same package.</p>
<p>Washington's politics are shifting too. Republicans lost both chambers in this month's midterms. Democratic Sen. Chris Coons told CBC: "Frankly, if you can get an interim deal, I'd take it," and let the new Democratic majority "legislate an even better deal" (<a href="https://www.cbc.ca/news/politics/us-canada-interim-deal-tariffs-senator-long-term-9.7430913" target="_blank" rel="noopener">CBC News</a>).</p>
<p>The takeaway: "fairly close" is not signed. Watch the auto tariff. If it doesn't come down, the deal isn't real, and Jan. 1 is the date that matters.</p>

<h2>What to watch</h2>
<ul>
<li>Whether an interim deal lands before Jan. 1, 2027, and what auto tariff rate it sets.</li>
<li>Whether Washington demands changes to Canada's Chinese EV quota or steel and aluminum relief.</li>
<li>The fate of the Section 338 tariffs.</li>
<li>The new U.S. Congress in January.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://globalnews.ca/news/12161554/jamieson-greer-trade-deal-canada-positive/" target="_blank" rel="noopener">Global News: 'We are close,' to deal with Canada, Trump's trade representative says</a></li>
<li><a href="https://www.cbc.ca/news/world/u-s-trade-chief-canada-trade-talks-9.7432158" target="_blank" rel="noopener">CBC News / The Canadian Press: U.S. trade chief sees progress in trade talks but faults Canada for Beijing-friendly moves</a></li>
<li><a href="https://vancouversun.com/news/world/united-states/the-us-and-canada-fairly-close-to-reaching-tariff-relief-deal-greer/wcm/e87e98c5-2e33-4f54-9d6a-cbfe7b1ded1d" target="_blank" rel="noopener">Vancouver Sun: The U.S. and Canada 'fairly close' to reaching tariff-relief deal, trade chief says</a></li>
<li><a href="https://www.cbc.ca/news/politics/canada-seeking-interim-trade-arrangment-9.7428540" target="_blank" rel="noopener">CBC News: Canada seeking interim arrangement with U.S. that could provide tariff relief</a></li>
<li><a href="https://www.cbc.ca/news/politics/us-canada-interim-deal-tariffs-senator-long-term-9.7430913" target="_blank" rel="noopener">CBC News: U.S. senator says Canada should make interim tariff agreement</a></li>
<li><a href="https://www.cbc.ca/news/politics/carney-trump-trade-deal-progress-9.7407273" target="_blank" rel="noopener">CBC News: Carney says U.S. 'asking less and offering more'</a></li>
<li><a href="https://www.theglobeandmail.com/politics/article-us-canada-carney-trump-trade-talks-november-3/" target="_blank" rel="noopener">The Globe and Mail: Carney credits U.S. with 'asking less' and 'offering more'</a></li>
<li><a href="https://www.reuters.com/business/autos-transportation/trump-says-he-will-raise-tariffs-all-cars-trucks-50-amid-canada-trade-spat-2026-08-24/" target="_blank" rel="noopener">Reuters: Trump threatens 50% tariffs on all cars and trucks from Canada</a></li>
<li><a href="https://www.reuters.com/business/autos-transportation/automakers-thought-canada-was-getting-trade-deal-then-tariffs-doubled-2026-08-26/" target="_blank" rel="noopener">Reuters: Automakers thought Canada was getting a trade deal. Then tariffs doubled.</a></li>
<li><a href="https://www.cnbc.com/2026/08/24/trump-canada-auto-tariffs-trade-war.html" target="_blank" rel="noopener">CNBC: Trump says Canada auto tariffs to hit 50%</a></li>
<li><a href="https://www.cnbc.com/2026/10/27/honda-warns-50percent-canada-auto-tariffs-would-be-catastrophic.html" target="_blank" rel="noopener">CNBC: Honda warns 50% Canada auto tariffs would be catastrophic</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Hegseth's Secret Memo on Canada: What the Pentagon Restricted, and What It Didn't",
 slug: "hegseths-secret-memo-canada-pentagon-restricted-2026",
 date: "November 22, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-22.webp",
 excerpt: "U.S. Defence Secretary Pete Hegseth signed a classified memo restricting military ties with Canada, and Ottawa says it learned about it from the Washington Post. A U.S. senator says it limits top-brass meetings and think-tank events, not NORAD or NATO. Here's what changed, what didn't, and why it matters for Canada.",
 content: `
<p><strong>TL;DR:</strong> The Washington Post reported late Friday, Nov. 20, that U.S. Defence Secretary Pete Hegseth circulated a classified memo last week putting new restrictions on military co-operation with Canada. Canada's top military leaders say they learned about it from the newspaper. On Saturday in Halifax, U.S. Sen. Mike Rounds confirmed the memo: it limits meetings between generals and admirals, and U.S. officials now need permission to attend Canadian think-tank or social events. The Pentagon says NORAD, NATO and intelligence sharing are not affected. The message, Rounds said, is pressure on defence spending.</p>

<h2 id="hegseth-memo-canada-defence-ties">What happened</h2>
<p>The Washington Post, citing U.S. officials, reported that Hegseth issued the guidance in a classified memo circulated last week. One official told the Post the restrictions would be seen as a "slap in the face" to Canadians. The Post said it had not reviewed the memo (<a href="https://www.washingtonpost.com/national-security/2026/11/20/secret-hegseth-memo-restricts-us-canada-defense-relationship/" target="_blank" rel="noopener">The Washington Post</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/YbvsRKZGtg0" title="Hegseth's Secret Memo on Canada: What Changed" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/U7TSObCKF84" title="The Pentagon Memo Ottawa Never Saw" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>Ottawa was caught off guard. Three military sources told The Globe and Mail that senior leaders of the Canadian Armed Forces were not aware of the memo and learned of it from the Post story. The government and military received no communication from Washington, formal or informal (<a href="https://www.theglobeandmail.com/world/us-politics/article-no-change-to-canada-us-defence-co-operation-military-sources-say-amid/" target="_blank" rel="noopener">The Globe and Mail</a>).</p>
<p>"It's the first time we heard of this — just yesterday," Defence Minister David McGuinty said at the Halifax International Security Forum. "It's clear there's some sort of document we haven't seen. I'm not aware of the contents of it." (<a href="https://www.cbc.ca/news/politics/canada-us-pentagon-restrictions-hegseth-9.7431302" target="_blank" rel="noopener">CBC News</a>)</p>

<h2>What the memo restricts, and what it doesn't</h2>
<p>Hours later, Republican Sen. Mike Rounds, who sits on the Senate armed services committee, confirmed the memo to reporters in Halifax and described its scope (<a href="https://lethbridgeherald.com/news/national-news/2026/11/21/u-s-senator-says-hegseth-memo-does-not-change-military-co-operation-with-canada/" target="_blank" rel="noopener">The Canadian Press</a>).</p>
<table>
<thead><tr><th>Restricted (per Sen. Rounds)</th><th>Not affected (per Pentagon and Rounds)</th><th>Still unclear</th></tr></thead>
<tbody>
<tr><td>General and flag officer meetings, limited to those that "advance [Department of War] objectives"</td><td>NORAD, the binational air and missile defence command</td><td>Bilateral military exercises</td></tr>
<tr><td>U.S. officials must request permission for Canadian think-tank events</td><td>NATO co-operation</td><td>Training and exchange programs</td></tr>
<tr><td>U.S. officials must request permission for social engagements</td><td>Defence intelligence sharing and Five Eyes</td><td>Joint defence planning</td></tr>
<tr><td></td><td>U.S. defence personnel already in Canada</td><td></td></tr>
</tbody>
</table>
<p>"And it is OK to attend any 9/11 events," Rounds added. He said the measures were drafted months ago but only signed recently, and that it was unfortunate they leaked. The intent, he said, was pressure: "Look, we really want you to bring up your defence spending." (CBC, CP)</p>
<p>The Pentagon's chief spokesperson, Sean Parnell, said: "This guidance does not impact defence intelligence co-operation, our binational NORAD command or our co-operation through NATO." He said the department is "taking steps to ensure its engagements with Canada advance tangible U.S. defence objectives." CBC notes that left open questions about exercises, training exchanges and defence planning.</p>

<h2>The backlash, including from Americans</h2>
<ul>
<li><strong>Sen. Chris Coons (Democrat):</strong> "This is a completely unnecessary insertion of a negative tone." He warned that Iran, North Korea, China and Russia are working more closely together (CBC).</li>
<li><strong>Sen. Tim Kaine (Democrat):</strong> "The tone is bad and it's unnecessary." He said the new Congress, after Democrats won both chambers in this month's midterms, will "change the tone dramatically" (CP).</li>
<li><strong>McGuinty:</strong> "business as usual." He said Canada and the U.S. still work "hand-in-glove," from drug interdiction in the Caribbean to integrated air and missile defence (CBC).</li>
</ul>

<h2>Not the first snub</h2>
<p>The memo fits a pattern. In May, the Trump administration suspended U.S. participation in the Permanent Joint Board on Defence, a Canada-U.S. advisory body founded in 1940. Pentagon policy chief Elbridge Colby linked that move to Prime Minister Mark Carney's January speech in Davos. U.S. officials have also criticized Canada's review of its commitment to buy 88 F-35 fighter jets (Globe). In September, the New York Times reported that FBI Director Kash Patel ordered a temporary halt to intelligence sharing with the RCMP; RCMP sources told the Globe they found no evidence sharing had stopped.</p>

<h2>Why it matters for Canada</h2>
<p>Practically, little changes today. NORAD still watches Canadian skies, and intelligence still flows. But the memo lands at a sensitive moment:</p>
<ul>
<li><strong>Trade talks:</strong> Ottawa and Washington are negotiating again. On Friday, President Donald Trump said his administration is "working on making a deal" (Globe).</li>
<li><strong>Defence dollars:</strong> Canada has hit NATO's 2% of GDP target and committed to 5% by 2035 (Globe, CBC). Carney has said it is not good for more than 70 cents of every defence equipment dollar to go to the United States (CBC).</li>
<li><strong>Buying elsewhere:</strong> McGuinty said in Halifax that Canada wants to "procure less from the United States" and build more at home in 10 core areas. Canada will also put an initial $100 million into the NATO Innovation Fund (<a href="https://breakingdefense.com/2026/11/canada-hasnt-seen-changes-to-defense-relationship-with-us-says-mcguinty/" target="_blank" rel="noopener">Breaking Defense</a>).</li>
</ul>
<p>The takeaway: Washington is using access as leverage. A memo that limits handshakes and dinners costs the U.S. little. But each snub gives Ottawa another reason to buy Canadian or European, and that shift is where the real money moves.</p>

<h2>What to watch</h2>
<ul>
<li>Whether Ottawa gets a copy or a briefing on the memo's contents. McGuinty said he has not yet contacted Hegseth (CBC).</li>
<li>Any change to joint exercises, training exchanges or officer postings.</li>
<li>The F-35 review decision and the next round of Canada-U.S. trade talks.</li>
<li>The new U.S. Congress in January.</li>
</ul>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/politics/canada-us-pentagon-restrictions-hegseth-9.7431302" target="_blank" rel="noopener">CBC News: Hegseth reportedly moves to restrict defence ties with Canada, but Ottawa sees no change</a></li>
<li><a href="https://www.theglobeandmail.com/world/us-politics/article-no-change-to-canada-us-defence-co-operation-military-sources-say-amid/" target="_blank" rel="noopener">The Globe and Mail: Ottawa unaware of reported Hegseth memo on restrictions to defence co-operation with Canada</a></li>
<li><a href="https://lethbridgeherald.com/news/national-news/2026/11/21/u-s-senator-says-hegseth-memo-does-not-change-military-co-operation-with-canada/" target="_blank" rel="noopener">The Canadian Press: U.S. senator says Hegseth memo does not change military co-operation with Canada</a></li>
<li><a href="https://breakingdefense.com/2026/11/canada-hasnt-seen-changes-to-defense-relationship-with-us-says-mcguinty/" target="_blank" rel="noopener">Breaking Defense: Despite Hegseth memo, Canada hasn't seen changes to defense relationship with US</a></li>
<li><a href="https://www.washingtonpost.com/national-security/2026/11/20/secret-hegseth-memo-restricts-us-canada-defense-relationship/" target="_blank" rel="noopener">The Washington Post: In secret memo, Hegseth restricts U.S.-Canada defense relationship</a></li>
</ul>
<p><em>For information only. Verify primary sources.</em></p>
`,
 },
 {
 title: "TSX Falls Into a Correction: What the AI Sell-Off Means for Your RRSP and TFSA",
 slug: "tsx-falls-correction-ai-sell-off-means-2026",
 date: "November 21, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-21.webp",
 excerpt: "Canada's main stock index fell 2.47% on Friday to 33,189.85, its seventh straight loss, and is now more than 10% below its August record: a correction. A tech rout after Anthropic's IPO fell flat dragged down Wall Street, gold and Canadian tech stocks. Here's the full scoreboard, why Canadian savers got hit, and the TFSA rule that makes panic-selling costly.",
 content: `
<p><strong>TL;DR:</strong> The S&amp;P/TSX composite index fell 838.88 points, or 2.47%, on Friday, Nov. 20, closing at 33,189.85. It was the index's seventh straight loss, and it is now more than 10% below its record high from late August. That's a technical correction. The Globe and Mail reports the TSX fell 8.1% over five days, its worst week since March 2020. The trigger: a tech and AI sell-off on Wall Street that also pushed the S&amp;P 500 and Dow into corrections and wiped out the Nasdaq's 2026 gain.</p>

<h2 id="tsx-correction-ai-selloff">What happened on Friday</h2>
<p>A sharp, tech-driven sell-off hit North American stocks on Friday. In Toronto, the S&amp;P/TSX composite closed down 2.47% at 33,189.85 (<a href="https://www.bnnbloomberg.ca/markets/2026/11/20/sptsx-composite-down-more-than-350-points-as-tech-and-base-metal-stocks-sink/" target="_blank" rel="noopener">The Canadian Press</a>). It's down 8.8% since Nov. 11 and has lost more than 10% since its record high in late August. A correction means a fall of 10% or more from the most recent peak (<a href="https://www.cbc.ca/news/business/anthropic-ipo-markets-today-9.7429534" target="_blank" rel="noopener">CBC News</a>).</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/RXETqtF3N0o" title="TSX Correction: What It Means for Your TFSA" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/eCvFj1dUjEo" title="Can a Stock Drop Cost You TFSA Room?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>It was the TSX's seventh drop in a row, its longest daily losing streak since October 2023, and it closed at its lowest level since April 6 (<a href="https://www.theglobeandmail.com/investing/markets/inside-the-market/market-news/article-us-futures-fall-after-sp-500-drops-for-six-straight-sessions-asia-set/" target="_blank" rel="noopener">The Globe and Mail/Reuters</a>). The Globe puts the five-day drop at 8.1%, the steepest weekly decline since March 2020. (CBC describes it as the steepest weekly drop since April 2025.)</p>

<h2>The scoreboard</h2>
<p>Here's the whole damage report in one place, compiled by Canadian Data Insights from Globe and Mail/Reuters, Canadian Press and CBC figures.</p>
<table>
<thead><tr><th>Market</th><th>Friday, Nov. 20</th><th>Close</th><th>Where it stands</th></tr></thead>
<tbody>
<tr><td>S&amp;P/TSX composite</td><td>-2.47%</td><td>33,189.85</td><td>Correction; 7 straight losses; -8.1% on the week</td></tr>
<tr><td>S&amp;P 500</td><td>-3.70%</td><td>6,910.42</td><td>Correction; 7 straight losses (longest since Feb. 2020)</td></tr>
<tr><td>Dow Jones</td><td>-1.93%</td><td>48,147.33</td><td>Correction</td></tr>
<tr><td>Nasdaq composite</td><td>-5.28%</td><td>22,617.73</td><td>2026 gain erased; biggest weekly drop since March 2020</td></tr>
</tbody>
</table>
<p>Inside the TSX, the pain was concentrated:</p>
<table>
<thead><tr><th>TSX sector / stock</th><th>Friday move</th></tr></thead>
<tbody>
<tr><td>Information technology</td><td>-6.1%</td></tr>
<tr><td>Celestica</td><td>-16.4%</td></tr>
<tr><td>Materials (incl. metal miners)</td><td>-5%</td></tr>
<tr><td>Financials</td><td>-2.5%</td></tr>
<tr><td>BCE, Telus, Quebecor</td><td>Among the biggest gainers (telecom consolidation news)</td></tr>
</tbody>
</table>
<p>Gold slid to a 14-month low (Globe/Reuters). The December gold contract fell US$170.10 to US$3,515.40 an ounce, and the loonie closed at 69.81 cents US (Canadian Press).</p>

<h2>Why AI dragged Canada down</h2>
<p>The spark came from New York. Anthropic, the company behind the Claude chatbot, debuted on the Nasdaq on Thursday and closed 17.1% above its US$83 offer price. On Friday it gave back much of that, falling about 9% (Globe/Reuters; CBC says 8.5%). Nvidia fell 13.8% after a Reuters report that U.S. regulators are probing its accounting practices (CBC). Wall Street's "fear gauge," the CBOE volatility index, closed at its highest level since the April 2025 "Liberation Day" tariffs.</p>
<p>"The AI trade has been wobbly for several weeks, but today has been particularly bloody. Investors are reassessing their positions after a long period of buying first and asking questions later," said Ali Jaffery, chief economist at KPMG Canada (Globe).</p>
<p>Canada got hit twice. Canadian tech fell with U.S. tech, and gold, a big part of the TSX's materials sector, did not act as a safe haven. "Gold is not acting like the hedge it should in this environment," said Sadiq Adatia of BMO Global Asset Management (Globe). Markets are also pricing a near-certain U.S. Federal Reserve rate hike in December (CME FedWatch via the Globe), which weighs on stocks and gold.</p>

<h2>What it means for your RRSP and TFSA</h2>
<p>If you own a TSX or U.S. index fund, your balance is lower than it was in late summer. On paper, a 10% correction takes about $5,000 off a $50,000 portfolio. That loss is locked in only if you sell. "Sentiment is always the more powerful force in the immediate space, whereas fundamentals tend to win out over time," said Bill Northey of US Bank Wealth Management (Globe).</p>
<p>One rule Canadians often miss: <strong>a loss inside a TFSA never comes back as contribution room.</strong> The Canada Revenue Agency calculates room as the year's dollar limit ($7,000 in 2026) plus unused room plus last year's withdrawals, minus this year's contributions (<a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html" target="_blank" rel="noopener">CRA</a>). Market losses aren't part of that formula.</p>
<table>
<thead><tr><th>If you...</th><th>Effect on TFSA room (CRA rules)</th></tr></thead>
<tbody>
<tr><td>Hold through the drop</td><td>No change. The loss is on paper.</td></tr>
<tr><td>Sell and withdraw after the drop</td><td>Only the amount you take out comes back, on Jan. 1 next year. Room tied to the drop is gone.</td></tr>
<tr><td>Withdraw and re-contribute this year</td><td>Only if you have unused room. Otherwise it's an over-contribution, taxed at 1% a month (<a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html" target="_blank" rel="noopener">CRA</a>).</td></tr>
</tbody>
</table>

<h2>What to watch next</h2>
<ul>
<li><strong>U.S. inflation and rates:</strong> next week's U.S. PCE inflation figures will guide the Fed's December decision (Globe).</li>
<li><strong>Nvidia:</strong> the reported regulatory probe into its accounting (CBC).</li>
<li><strong>Gold:</strong> at a 14-month low, a key swing factor for the TSX's materials sector.</li>
<li><strong>Bonds:</strong> investors bought bonds on Friday; the U.S. 10-year yield fell 14 basis points to 4.912%, with similar drops in Canadian yields (Globe).</li>
</ul>

<h2>Why it matters</h2>
<p>Canada's retirement savings are tied to these indexes, through RRSPs, TFSAs, workplace pensions and the funds behind them. A correction doesn't mean a crash, and nobody knows Monday's move. But the drop shows how far AI optimism had carried prices, and how quickly it can reverse. The cost of a correction is real on paper. Panic-selling inside a TFSA makes part of it permanent.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.theglobeandmail.com/investing/markets/inside-the-market/market-news/article-us-futures-fall-after-sp-500-drops-for-six-straight-sessions-asia-set/" target="_blank" rel="noopener">The Globe and Mail (Reuters): Stocks close sharply lower as tech rout deepens, with S&amp;P 500, Dow and TSX sliding into technical corrections</a></li>
<li><a href="https://www.cbc.ca/news/business/anthropic-ipo-markets-today-9.7429534" target="_blank" rel="noopener">CBC News: Nasdaq wipes out 2026 gains, TSX, Dow and S&amp;P 500 fall into correction territory</a></li>
<li><a href="https://www.bnnbloomberg.ca/markets/2026/11/20/sptsx-composite-down-more-than-350-points-as-tech-and-base-metal-stocks-sink/" target="_blank" rel="noopener">The Canadian Press via BNN Bloomberg: S&amp;P/TSX composite falls nearly 2.5% Friday</a></li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html" target="_blank" rel="noopener">Canada Revenue Agency: Calculate your TFSA contribution room</a></li>
<li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html" target="_blank" rel="noopener">Canada Revenue Agency: Withdrawing from a TFSA</a></li>
</ul>
<p><em>For education only. Not investment advice. Verify primary sources.</em></p>
`,
 },
 {
 title: "Stellantis Showdown: Joly Faces Stellantis CEO Today in Last Bid to Save the Brampton Plant",
 slug: "stellantis-showdown-joly-faces-stellantis-ceo-today-2026",
 date: "November 20, 2026",
 category: "News",
 readTime: "4 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-20.webp",
 excerpt: "Industry Minister Melanie Joly, Ontario and Unifor sit down with Stellantis global CEO Antonio Filosa in Toronto today in what could be the last chance to stop the sale of the idled Brampton Assembly Plant to Roshel. About 2,200 laid-off workers, hundreds of millions in taxpayer subsidies and a 30-day default notice are on the line. We will update this post with the outcome.",
 content: `
<p><strong>TL;DR:</strong> Today in Toronto, Industry Minister Melanie Joly, Ontario officials and the Unifor union meet Stellantis global CEO Antonio Filosa to try to stop the sale of the idled Brampton Assembly Plant to armoured-vehicle maker Roshel. About 2,200 workers have been on layoff pay since 2023. Ottawa says Stellantis owes "hundreds of millions" in subsidies; Stellantis has offered $24 million. <em>This is a preview. We will update it with the outcome, and our video goes up tonight.</em></p>

<h2 id="stellantis-brampton-showdown">The meeting that decides Brampton</h2>
<p>Stellantis says Filosa and Stellantis Canada president Trevor Longley will attend Friday's "working session" with the federal and Ontario governments and Unifor, and that it "remains committed to engaging constructively" about the sale (<a href="https://media.stellantisnorthamerica.com/newsrelease.do?id=28211&amp;mid=1" target="_blank" rel="noopener">Stellantis statement</a>). It is the second meeting in eight days. The first, with the head of Stellantis Canada, failed to change the company's mind (<a href="https://www.theglobeandmail.com/business/article-joly-stellantis-ceo-to-meet-friday-in-attempt-to-save-brampton-plant/" target="_blank" rel="noopener">The Globe and Mail</a>). Going in, <a href="https://www.ctvnews.ca/politics/article/hopes-dim-ahead-of-high-stakes-meeting-with-stellantis-to-avert-brampton-plant-sale/" target="_blank" rel="noopener">CTV News</a> reports that hopes are dim.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/MAQxfQYTVl0" title="Keep Brampton or Get Sued: Joly&#39;s Ultimatum" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/-pjHGFIppX0" title="Stellantis Offers $24M Back. Ottawa Wants More." style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<h2>What's at stake</h2>
<ul>
<li><strong>Jobs:</strong> The plant employed about 3,000 people when it closed for retooling in 2023. About 2,200 are still on layoff benefits, collecting as much as 70 per cent of wages, and the job pays about $45 an hour (Globe and Mail).</li>
<li><strong>Taxpayer money:</strong> In 2022 Ottawa said it would put up to $529 million into Stellantis's Brampton and Windsor plants. The company has received at least $220 million for those facilities. Stellantis says it will repay $24 million; Joly says it "is on the hook for hundreds of millions of dollars" (<a href="https://www.cbc.ca/news/politics/resolution-process-terminated-government-stellantis-brampton-plant-9.7419553" target="_blank" rel="noopener">CBC News</a>).</li>
<li><strong>The clock:</strong> On Nov. 12 Joly told Stellantis it is in default of the 2022 agreement and gave it 30 days to take corrective action, or Ottawa could seek to end the deal and recoup the subsidies. "Patience has its limits. To be frank, I'm fed up," she said (CBC News).</li>
<li><strong>The Jeep:</strong> Brampton was supposed to build the Jeep Compass. After U.S. tariffs, Stellantis moved it to Belvidere, Ill., a plant that is still idle and scheduled to reopen in 2028 to build the Jeep Cherokee (<a href="https://www.theglobeandmail.com/business/article-stellantis-workers-in-limbo-as-future-of-car-plant-is-determined/" target="_blank" rel="noopener">Globe and Mail</a>).</li>
</ul>

<h2>The offer on the table</h2>
<p>Joly says Ottawa will offer "an aggressive package" to keep the plant building cars, but only if Stellantis drops the sale. "We can't give money to a company that is actually going against its contractual obligations," she told CTV's Question Period (<a href="https://www.cp24.com/local/toronto/2026/11/16/simple-as-that-doug-ford-says-stellantis-must-hire-back-brampton-workers/" target="_blank" rel="noopener">CP24</a>). Ottawa and Ontario announced $2.5 billion in auto-sector aid on Oct. 21.</p>
<p>Queen's Park is more cautious. "We've given Stellantis absolutely nothing," Premier Doug Ford said, adding the province would talk only if Stellantis commits to employ 3,000 to 4,000 people. He would not confirm any provincial money (<a href="https://globalnews.ca/news/12153708/ford-holds-off-on-new-cash-for-stellantis-plant-contradicting-minister/" target="_blank" rel="noopener">Global News</a>).</p>

<h2>The fight</h2>
<p>Prime Minister Mark Carney called the sale "a betrayal of the workers, as it is a betrayal of the obligations to Canada and by extension to all Canadians." But he also admitted he had been told of "some aspects" of the deal before it was announced, and a source told CBC the government had been engaged on it since August (<a href="https://www.cbc.ca/news/politics/stellantis-carney-deal-plant-9.7418797" target="_blank" rel="noopener">CBC News</a>).</p>
<p>The contract itself may not be the hammer Ottawa wants. A 2023 provision says closing Brampton before 2035 is a violation unless Stellantis can show substantial evidence it took all reasonable efforts to find other work for the plant (<a href="https://www.cbc.ca/news/canada/windsor/stellantis-brampton-carney-federal-government-funding-deals-9.7417238" target="_blank" rel="noopener">CBC News</a>). Roshel says it will prioritize hiring laid-off workers, but it is not bound by Stellantis's promises to them (CP24).</p>
<p>For background on the sale itself and what Ontario's auto jobs look like, see our <a href="/blog/stellantis-sells-brampton-plant-ontarios-auto-2026/">Nov. 10 deep-dive on the Roshel deal</a>.</p>

<h2>Why it matters</h2>
<p>This is the clearest test yet of whether Ottawa can make an automaker keep its word under Trump's tariffs. If the talks fail, the fight moves toward court, hundreds of millions in public money is in dispute, and a 40-year car plant stops building cars. If they succeed, taxpayers will likely be asked to pay again. Either way, 2,200 families are waiting on today's answer.</p>

<h2>Update: the outcome</h2>
<p><em>Pending: still awaiting the result as of 2:15 p.m. ET. Here is what we know going in.</em></p>
<ul>
<li><strong>Joly's ultimatum:</strong> Hours before the meeting, Joly put it bluntly: "They need to protect the workers. If not, we'll get our money back." And: "If they go ahead and sell the plant, well then they will face legal recourses from the Government of Canada of hundreds of millions of dollars. And if they decide actually to protect their workers and not sell the plant, then we can work together" (<a href="https://toronto.citynews.ca/2026/11/20/stellantis-ontario-joly-unifor-latest/" target="_blank" rel="noopener">The Canadian Press via CityNews</a>).</li>
<li><strong>Who is in the room:</strong> Stellantis global CEO Antonio Filosa and Stellantis Canada CEO Trevor Longley, Premier Doug Ford, Economic Development Minister Vic Fedeli and Unifor national president Lana Payne. The meeting is behind closed doors, Roshel was not invited, and Joly's office says she will not speak to media afterward (The Canadian Press). Filosa is joining virtually, money.ca reports.</li>
<li><strong>The money gap:</strong> Stellantis still says it will repay only $24 million. Joly says the Brampton and Windsor funding contracts are linked, leaving the company "exposed for hundreds of millions of dollars" (The Canadian Press).</li>
<li><strong>The odds:</strong> Four sources told CTV News that Stellantis went into the meeting on the premise that the Roshel sale will proceed. The company says there has been "no change" (<a href="https://money.ca/news/economy/stellantis-brampton-plant-sale-ottawa-public-funds" target="_blank" rel="noopener">money.ca</a>). The sale is expected to close before the end of the year, and the 30-day default clock runs out around Dec. 12.</li>
</ul>
<p><em>We will replace this section with the outcome, with sources, once it is reported.</em></p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ctvnews.ca/politics/article/hopes-dim-ahead-of-high-stakes-meeting-with-stellantis-to-avert-brampton-plant-sale/" target="_blank" rel="noopener">CTV News: Hopes dim ahead of high-stakes meeting with Stellantis to avert Brampton plant sale</a></li>
<li><a href="https://www.theglobeandmail.com/business/article-stellantis-workers-in-limbo-as-future-of-car-plant-is-determined/" target="_blank" rel="noopener">The Globe and Mail: Stellantis workers left in limbo as car plant's future is determined</a></li>
<li><a href="https://www.theglobeandmail.com/business/article-joly-stellantis-ceo-to-meet-friday-in-attempt-to-save-brampton-plant/" target="_blank" rel="noopener">The Globe and Mail: Joly, Stellantis CEO to meet Friday in attempt to save Brampton plant</a></li>
<li><a href="https://www.cbc.ca/news/politics/resolution-process-terminated-government-stellantis-brampton-plant-9.7419553" target="_blank" rel="noopener">CBC News: Feds say Stellantis owes 'hundreds of millions' in subsidies, company offers $24M</a></li>
<li><a href="https://www.cbc.ca/news/politics/stellantis-carney-deal-plant-9.7418797" target="_blank" rel="noopener">CBC News: Carney aware of 'some aspects' of Stellantis auto plant sale</a></li>
<li><a href="https://www.cbc.ca/news/canada/windsor/stellantis-brampton-carney-federal-government-funding-deals-9.7417238" target="_blank" rel="noopener">CBC News: Did Stellantis violate its deals with the feds?</a></li>
<li><a href="https://www.cp24.com/local/toronto/2026/11/16/simple-as-that-doug-ford-says-stellantis-must-hire-back-brampton-workers/" target="_blank" rel="noopener">CP24: Doug Ford says Stellantis must hire back Brampton workers</a></li>
<li><a href="https://globalnews.ca/news/12153708/ford-holds-off-on-new-cash-for-stellantis-plant-contradicting-minister/" target="_blank" rel="noopener">Global News: Ford holds off on new cash for Stellantis plant</a></li>
<li><a href="https://media.stellantisnorthamerica.com/newsrelease.do?id=28211&amp;mid=1" target="_blank" rel="noopener">Stellantis: statement on the Nov. 20 discussion</a></li>
<li><a href="https://toronto.citynews.ca/2026/11/20/stellantis-ontario-joly-unifor-latest/" target="_blank" rel="noopener">The Canadian Press (CityNews): Joly, Stellantis officials set for latest showdown on Friday</a></li>
<li><a href="https://money.ca/news/economy/stellantis-brampton-plant-sale-ottawa-public-funds" target="_blank" rel="noopener">money.ca: Ottawa's last push to save Stellantis plant</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },

 {
 title: "Military Pauses Most Cadet Activities Until April to Save Money, as Ottawa Pours Billions Into Defence",
 slug: "military-pauses-cadet-activities-until-april-save-2026",
 date: "November 19, 2026",
 category: "News",
 readTime: "4 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-19.webp",
 excerpt: "Leaked emails show the Canadian Armed Forces has paused most cadet weekend training, competitions and regional activities until March 31, 2027, citing the fiscal environment. Weekly parade nights continue. It comes as National Defence must find $459 million in operating savings this year, even while Ottawa promises historic defence spending.",
 content: `
<p><strong>TL;DR:</strong> The Canadian Armed Forces has paused most cadet activities until the end of March: weekend training, competitions and regional events are off, and only weekly parade nights continue. The program had more than 61,000 young Canadians aged 12 to 18 last year. The reason is a $459-million operating cut National Defence must find this year, even as Ottawa pours tens of billions of new dollars into the military.</p>

<h2 id="cadet-program-cuts-defence-restraint">"All cadet activities are paused"</h2>
<p>Internal emails first reported by the <a href="https://ottawacitizen.com/public-service/defence-watch/canadian-military-pauses-cadet-training-funding-cuts" target="_blank" rel="noopener">Ottawa Citizen</a>, then obtained by <a href="https://www.cbc.ca/news/politics/defence-budget-cadets-cuts-training-9.7426967" target="_blank" rel="noopener">CBC News</a> and <a href="https://www.theglobeandmail.com/canada/article-military-suspends-most-cadet-activities-as-officials-move-to-cut/" target="_blank" rel="noopener">The Canadian Press</a>, spell it out.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/vArECy7jWQA" title="Canada&#39;s Military Pauses Cadets to Save Money" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/XZHL6vtn6qk" title="Billions for Defence. Cadets Cut Anyway." style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>"Due to the current fiscal environment, all cadet activities are paused for the remainder of the current fiscal year, ending 31 March 2027, with the exception of weekly parade nights, which may continue at this time," reads one email quoting Lt.-Col. Raphael MacKenzie, who commands Ontario's Regional Cadet Support Unit (Central).</p>
<ul>
<li>In <strong>Ontario</strong>, the restrictions took effect immediately.</li>
<li>In <strong>British Columbia</strong>, they take effect <strong>Nov. 21</strong>. Band, guard and marksmanship are among the activities paused in the Pacific region, <a href="https://cheknews.ca/ottawa-is-reviewing-cadet-and-junior-canadian-programs-including-those-on-vancouver-island-1362465/" target="_blank" rel="noopener">CHEK News reports</a>.</li>
<li>The Ottawa Citizen says all regions are receiving similar directives from the office of the vice-chief of the defence staff.</li>
</ul>
<p>The B.C. email, dated Nov. 16, did not sugarcoat it: "These are not measures that would be taken if the resources were available to sustain the program as planned."</p>

<h2>Who this hits</h2>
<p>The cadet program had more than 61,000 participants in the last fiscal year, according to National Defence's 2025-26 departmental results report. It serves youth aged 12 to 18 in sea, army and air cadet units across five regions: Atlantic, Eastern, Central, Northwest and Pacific. Cadets are not members of the military. The program is funded by the Canadian Forces and National Defence, with support from civilian organizations, and it costs families nothing. Astronauts Chris Hadfield, Marc Garneau and Jeremy Hansen all came through it.</p>
<p>Weekend exercises and competitions are what keep many teenagers in. "I don't know if the kids will necessarily be interested in doing all the hard work without the reward," former Cadet Instructor Cadre officer E. Patrick Shea told The Canadian Press. He warned the cuts could widen the gap between units in wealthier and poorer communities if fundraising lets some keep their activities: "It shouldn't matter whether you come from the poorest community in the country or the richest."</p>

<h2>Billions for defence, cuts for cadets</h2>
<p>National Defence says the Cadets and Junior Canadian Rangers budget actually rose this year, to about $265 million, including an extra $27 million announced earlier in 2026. But participation is up too, and the department says it is "reducing costs that do not directly support core activities and program delivery."</p>
<p>The bigger squeeze is department-wide. The Carney government has given National Defence tens of billions in new funding, aimed at priorities like combat equipment. At the same time, the department is still bound by operations and maintenance cuts announced by the Trudeau government in 2023 and enacted in the 2024 budget. According to the latest federal budget, DND must find <strong>$459 million</strong> in operating savings this fiscal year and <strong>another $459 million</strong> next year, CBC reports.</p>
<p>The cadets are not the only sign. Last week a reserve unit in southwestern Ontario limited paid participation in Remembrance Day events because of the restraint, CBC reported, and there are unconfirmed reports of full-time reservists having three-year contracts cancelled with under 30 days' notice. The budget's departmental plans had said: "No job losses are anticipated as a result of these reductions."</p>
<p>Meanwhile, the Parliamentary Budget Officer said this week the government could spend as much as $163.6 billion on the military by 2035.</p>

<h2>The fight</h2>
<p>"Mark Carney and the Liberals can't be talking out of both sides of their mouths, saying that they're investing in the armed forces and then cutting operations," Conservative defence critic James Bezan told CBC. Nanaimo-Ladysmith MP Tamara Kronis put it more bluntly to CHEK News: "If there isn't enough money for this, what on earth is this government spending its money on?"</p>
<p>National Defence says it is "too early to determine the full extent of any changes or their impacts," and that it must "align our spending with available resources while making every effort to protect the activities and experiences that matter most to the young people who participate."</p>

<h2>Why it matters</h2>
<p>This is a small line item in a huge defence budget, and that is the point. Ottawa is promising historic military spending, yet a fixed operating cut is landing on teenagers' weekend exercises, band practice and competitions for five months. If the government wants a bigger military, the cadet program is one of its oldest recruiting pipelines. Watch the B.C. town halls and whether Defence Minister David McGuinty's office reverses or funds the pause.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/politics/defence-budget-cadets-cuts-training-9.7426967" target="_blank" rel="noopener">CBC News: Cadets being told to stand down as Canada adds billions to defence</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-military-suspends-most-cadet-activities-as-officials-move-to-cut/" target="_blank" rel="noopener">The Globe and Mail / The Canadian Press: Military suspends most cadet activities as officials move to cut spending</a></li>
<li><a href="https://ottawacitizen.com/public-service/defence-watch/canadian-military-pauses-cadet-training-funding-cuts" target="_blank" rel="noopener">Ottawa Citizen: Military pauses some cadet training due to funding cuts</a></li>
<li><a href="https://cheknews.ca/ottawa-is-reviewing-cadet-and-junior-canadian-programs-including-those-on-vancouver-island-1362465/" target="_blank" rel="noopener">CHEK News: Ottawa is reviewing Cadet and Junior Canadian programs</a></li>
<li><a href="https://www.conservative.ca/liberal-defence-cuts-hurt-canadian-youth/" target="_blank" rel="noopener">Conservative Party of Canada: statement on cuts to Cadets and Junior Canadian Rangers</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },

 {
 title: "Budget Watchdog: Ottawa Spent 96% of Its Windfall, and Interest Is Now the Fastest-Growing Bill",
 slug: "budget-watchdog-ottawa-spent-96-windfall-interest-2026",
 date: "November 18, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-18.webp",
 chartType: 'bar',
 chartTitle: "Federal public debt charges per Canadian, Budget 2026 projection ($ per person, Parliamentary Budget Officer)",
 chartData: [
 { name: "2026-27", value: 1440 },
 { name: "2030-31", value: 2009 },
 ],
 excerpt: "Parliamentary Budget Officer Annette Ryan says the Carney government's Nov. 5 budget used 96 per cent of $158.3 billion in new fiscal room on new measures instead of cutting the deficit. Ottawa plans $764.7 billion in borrowing over five years, and federal interest costs per Canadian rise 40 per cent by 2030-31.",
 content: `
<p><strong>TL;DR:</strong> Canada's budget watchdog says Ottawa got a $158.3-billion windfall in new fiscal room and spent 96 per cent of it. Without the new measures, this year's deficit would have dropped to $43.8 billion. The budget projects $62.3 billion instead. Meanwhile, federal borrowing hits $764.7 billion over five years, and interest on the debt is now the fastest-growing thing Ottawa pays for: about $1,440 per Canadian this year, rising to $2,009 by 2030-31.</p>

<h2 id="pbo-budget-2026-fiscal-room">"Spends more, invests more and borrows more"</h2>
<p>Parliamentary Budget Officer Annette Ryan released four reports on Tuesday, Nov. 17, assessing Budget 2026, which Finance Minister François-Philippe Champagne tabled on Nov. 5. It is the second budget since Mark Carney became prime minister. Ryan then took questions at the House of Commons finance committee, <a href="https://www.theglobeandmail.com/politics/article-parliamentary-budget-officer-budget-2026-report/" target="_blank" rel="noopener">the Globe and Mail reports</a>.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/b_phYvHIx7c" title="Ottawa Spent 96% of Its Windfall" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/GyxNDosqztU" title="Ottawa&#x27;s Interest Bill Per Canadian" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>Her one-line verdict: "The government promised to spend less to invest more. This budget spends more, invests more and borrows more."</p>
<p>The numbers behind it, from <a href="https://www.pbo-dpb.ca/en/publications/NT-2627-018-S--pbo-assessment-budget-2026-economic-fiscal-track--evaluation-budget-2026-bdpb-profil-evolution-economique-financiere" target="_blank" rel="noopener">the PBO's economic and fiscal track assessment</a>:</p>
<ul>
<li>Compared with the spring economic update, the budget has <strong>$158.3 billion</strong> in new fiscal room over five years, mostly from higher revenues as energy prices lift nominal GDP growth to 5.6 per cent this year. Real growth is just 1.0 per cent.</li>
<li>New tax and spending measures total <strong>$151.5 billion</strong>, absorbing <strong>96 per cent</strong> of that room. Only $6.8 billion went to lowering the deficit.</li>
<li>Without new measures, the 2026-27 deficit would have fallen to <strong>$43.8 billion</strong>. The budget projects <strong>$62.3 billion</strong>, barely below the spring update's $65.3 billion.</li>
<li>Since the 2024 Fall Economic Statement, new measures total $324.8 billion, nearly twice the $176.7 billion in fiscal room created.</li>
</ul>

<h2>The interest bill</h2>
<p>Ryan's sharpest warning is about borrowing, not the deficit. Ottawa's financial requirement over the next five years is <strong>$764.7 billion</strong>, 2.6 times the $288.7 billion in total deficits. The gap is mostly loans and advances to Crown corporations, including Canada Mortgage Bond purchases, plus capital spending that is paid up front but expensed over time. Those loans don't count as deficit spending, but they still have to be borrowed.</p>
<p>"This budget forecasts three-quarters of a trillion dollars in new borrowing over five years. That's a significant increase to taxpayers' debt financing load, just as interest rates are starting to climb," Ryan said.</p>
<p>Public debt charges are the fastest-growing federal expense, rising more than 9 per cent a year to 2030-31, the Globe reports. The budget projects them at <strong>$85.5 billion</strong> in 2030-31, or 13.6 per cent of federal revenues, up from $60.2 billion this year. Per person, the PBO says, debt charges rise <strong>40 per cent</strong>, from $1,440 to $2,009, while federal debt per person rises 15 per cent, from $32,693 to $37,437. Interest is growing faster than the debt itself.</p>
<p>And that is the base case. The PBO estimates a sustained one-percentage-point rise in interest rates would add $5.1 billion to debt charges in the first year and $15.8 billion by the fourth.</p>

<h2>Ottawa's defence: it's investment</h2>
<p>The government says the money is going to growth. Of the $151.5 billion in new measures, the PBO classifies $89.5 billion as capital investment, led by the $36.1-billion Productivity Mega Deduction, and $62.0 billion as day-to-day operating spending. Finance spokesperson John Fragos told The Canadian Press that borrowing beyond the government's means is focused on future growth, <a href="https://thehub.ca/2026/11/18/carney-governments-three-spending-plans-total-331-6-billion-in-new-measures-budget-watchdog-finds/" target="_blank" rel="noopener">The Hub reports</a>.</p>
<p>The PBO also says current federal policy is sustainable over the long term, with debt-to-GDP declining. But that test leaves out Canada's pledge to spend 5 per cent of GDP on defence by 2035. If that is met, deficits and debt would be higher than projected. The Hub, citing the PBO, says the deficit anchor has only about $2 billion of room in 2027-28 and is missed in the budget's own downside scenario.</p>
<p>In Question Period, Conservative Leader Pierre Poilievre asked: "How could they spend so much to achieve so little?" Champagne replied: "Canadians know that confident countries invest in themselves."</p>

<h2>Why it matters</h2>
<p>Every dollar of interest buys nothing: no housing, no health care, no defence. Ottawa had a real chance to shrink the deficit this year and chose new measures instead. That may pay off if the Productivity Mega Deduction and capital spending lift growth. But the bill for borrowing $764.7 billion arrives first, it is growing faster than any other federal expense, and it gets bigger if interest rates keep rising.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.pbo-dpb.ca/en/publications/NT-2627-018-S--pbo-assessment-budget-2026-economic-fiscal-track--evaluation-budget-2026-bdpb-profil-evolution-economique-financiere" target="_blank" rel="noopener">Parliamentary Budget Officer: PBO Assessment of Budget 2026: Economic and Fiscal Track (Nov. 17, 2026)</a></li>
<li><a href="https://www.theglobeandmail.com/politics/article-parliamentary-budget-officer-budget-2026-report/" target="_blank" rel="noopener">The Globe and Mail: Public debt charges are Ottawa's fastest-growing expense, PBO says</a></li>
<li><a href="https://nationalpost.com/news/parliamentary-budget-officer-says-carneys-fiscal-cupboard-is-almost-bare/" target="_blank" rel="noopener">National Post: Parliamentary budget officer says Carney's fiscal cupboard is almost bare</a></li>
<li><a href="https://thehub.ca/2026/11/18/carney-governments-three-spending-plans-total-331-6-billion-in-new-measures-budget-watchdog-finds/" target="_blank" rel="noopener">The Hub / The Canadian Press: Carney government's three spending plans total $331.6 billion in new measures</a></li>
<li><a href="https://www.ipolitics.ca/2026/11/17/ottawas-spending-up-331-6-billion-under-carney-budget-watchdog-says/" target="_blank" rel="noopener">iPolitics / The Canadian Press: Ottawa's spending up $331.6 billion under Carney, budget watchdog says</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Carney and Xi Cut Tariffs on $400 Million in Pork and Seafood, but There's No Auto Plant Deal",
 slug: "carney-xi-cut-tariffs-400-million-pork-2026",
 date: "November 17, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-17.webp",
 chartType: 'bar',
 chartTitle: "Canadian exports covered by Tuesday's Chinese tariff relief ($ millions, 2024 trade values, Prime Minister's Office)",
 chartData: [
 { name: "Frozen pork cuts", value: 116 },
 { name: "Fish and seafood", value: 285 },
 ],
 excerpt: "Prime Minister Mark Carney and Chinese President Xi Jinping agreed in Shenzhen to lift 25 per cent Chinese tariffs on about $400 million a year of Canadian pork and seafood. Canada is widening remissions on Chinese steel and aluminum. What didn't come out of the meeting: a Chinese auto plant.",
 content: `
<p><strong>TL;DR:</strong> Prime Minister Mark Carney met Chinese President Xi Jinping in Shenzhen on Tuesday and came away with tariff relief for Canadian pork and seafood producers — about $400 million a year in exports, at 2024 trade values — not the Chinese auto investment he had put on the table a day earlier. In return, Canada is extending and widening remissions on Chinese steel and aluminum. The auto question is still tied to talks with Washington.</p>

<h2 id="carney-xi-shenzhen-tariff-deal">Pork and seafood, not a car plant</h2>
<p>Carney sat down with Xi mid-morning Tuesday at the Kylin Villa State Guesthouse in Shenzhen, at the start of the APEC summit. The meeting lasted about 25 minutes, <a href="https://www.theglobeandmail.com/politics/article-canada-china-trade-deal-1116/" target="_blank" rel="noopener">the Globe and Mail reports</a>.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/6WXlstI4JiM" title="Carney Got Pork, Not Car Plants" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/WxERBIf9Bh4" title="Pork Exports to China Nearly Halved" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>The two leaders agreed to expand a trade arrangement they had already extended earlier this month. China will provide additional tariff relief on approximately $400 million in Canadian exports, including $116 million in frozen pork cuts and $285 million in fish and seafood, <a href="https://www.pm.gc.ca/en/news/news-releases/2026/11/17/prime-minister-carney-advances-canadas-strategic-partnership-china" target="_blank" rel="noopener">the Prime Minister's Office said</a>. Those figures are based on 2024 trade values.</p>
<p>The seafood side covers certain frozen cold-water shrimp and prawns, including Pacific spot prawn; certain molluscs, including geoduck; sea cucumber; and Greenland halibut. <a href="https://www.cbc.ca/news/politics/canada-china-carney-xi-9.7424608" target="_blank" rel="noopener">CBC News, citing The Canadian Press</a>, says the expansion would remove a 25 per cent Chinese tariff on frozen pork cuts and frozen cold-water shrimp, with the other products also on the list. The Globe, citing the Canadian government, says the reductions take effect Jan. 1, 2027, and run to Dec. 31, 2028.</p>
<p>That builds on the two-year extension, announced earlier this month, of tariff relief for canola meal, peas, lobster and crab, until late 2028.</p>

<h2>What Canada gave, and what producers still want</h2>
<p>In exchange, Ottawa will extend by two years existing remissions on certain Chinese steel and aluminum products that were set to expire at the end of 2026, and expand that coverage to 32 more tariff items — 23 steel and nine aluminum — for which Canadian supply is insufficient or unavailable. Remission lets importers get refunds on the 25 per cent Canadian tariff. The leaders also agreed to open market access for Canadian fava beans, chickpeas and lentils, and to work toward a deal on pet food and wild aquatic products by the end of the year.</p>
<p>Chris White, president of the Beijing-based Canadian Meat Advocacy Office, said the levy relief removes about half the barriers facing Canadian pork. The 25 per cent Chinese tariff on offal — organ meats — stays in place. In 2024, before the tariffs, Canadian pork producers exported about $450 million of product to China. This year, the industry has estimated, exports might be $250 million, the Globe reports. Canadian Meat Council CEO Kyle Larkin, speaking in Shenzhen, said he hoped for a full return of market access.</p>

<h2>The auto file stays open</h2>
<p>A day earlier, in Phnom Penh, Carney had said Canada could turn to Chinese, European or Japanese automakers if trade talks with Donald Trump fail to protect an integrated North American auto industry. He called it "not leverage. But action, reaction," and said Chinese auto investment would be on the agenda with Xi.</p>
<p>It was discussed. The official <a href="https://www.pm.gc.ca/en/news/readouts/2026/11/17/prime-minister-carney-meets-president-peoples-republic-china-xi-jinping" target="_blank" rel="noopener">readout</a> says the leaders outlined opportunities in oil and gas, low-carbon technologies and electric vehicles. No factory was announced. Before the meeting, Carney said those auto talks still depend on the U.S. negotiations, and that "clear guardrails" keep China out of sensitive sectors such as critical minerals and artificial intelligence.</p>
<p>The January EV deal is still just a quota, not a plant. Canada cut its 100 per cent tariff on Chinese electric vehicles to 6.1 per cent for an initial 49,000 vehicles a year, a cap the Globe says will rise to about 70,000 by 2030. As of Sept. 30, only about 16,200 Chinese EVs had entered Canada under the quota, according to a Global Affairs Canada website cited by the Globe. Background from Carney's office, reported by CBC, put the number imported since March at 16,211, about half priced at $35,000 or less. Ottawa said Tuesday that a Chinese car maker had just started importing vehicles, expected at under $35,000, and did not name the company. The government had said it expected significant Chinese auto investment in Canada "within three years." The Globe reports nothing has materialized.</p>
<p>Washington is already bristling. After Carney's Monday comments, Trump trade adviser Peter Navarro posted on X: "Are u really threatening to play China off the U.S." He called it "offensive in the extreme" and said Canada should be "far more worried China is going to eat Canada alive." The Globe notes that widening remissions on Chinese steel and aluminum could also anger an administration that has accused Canada of being a back door for Chinese metals. In 2025, Canada sold more than $560 billion of goods to U.S. customers — still the market that dwarfs all others.</p>

<h2>A thaw, in careful steps</h2>
<p>The Prime Minister's Office says Canada has now restored market access for more than 90 per cent of trade previously subject to tariff action — nearly $7.5 billion in exports — and that over 90 per cent of Canada-China trade is now on reduced tariffs. Bilateral merchandise trade reached $125.6 billion in 2025, up 5.6 per cent from 2024. CBC, citing Canadian trade data, says exports to China have surged 40 per cent since Carney's January meeting with Xi in Beijing.</p>
<p>In opening remarks, Carney told Xi that Canada is on its way to boosting annual exports to China by 50 per cent, which the Globe says would mean about $50.2 billion a year from $33.4 billion last year. Xi said exchanges and co-operation have "fully resumed." Other announcements included a major Canadian trade mission to China in 2027, a Canada-China Year of e-Commerce in 2027, $850,000 in scholarships for 850 Canadian students, $8 million for a China environment council, and new Air Canada flights from Vancouver to Guangzhou starting in May 2027.</p>
<p>Before leaving Canada, Carney said he would raise foreign interference with Xi. A Chinese government spokesperson has denied any such activities. Parliamentary Secretary Kody Blois, travelling with the prime minister, told reporters in Shenzhen: "There are areas where we will disagree."</p>

<h2>Why it matters</h2>
<p>This was the meeting Carney previewed as a possible opening to Chinese automakers if Trump will not protect Canada's auto sector. What landed instead is help for pork and seafood exporters, more room for Chinese steel and aluminum, and no factory announcement for Ontario auto workers. That is a win for Prairie and coastal producers, a step in the thaw with Beijing, and a potential irritant in the talks with Washington. The auto question that hung over yesterday is still unanswered.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.pm.gc.ca/en/news/news-releases/2026/11/17/prime-minister-carney-advances-canadas-strategic-partnership-china" target="_blank" rel="noopener">Prime Minister of Canada: Carney advances Canada's strategic partnership with China (Nov. 17, 2026)</a></li>
<li><a href="https://www.pm.gc.ca/en/news/readouts/2026/11/17/prime-minister-carney-meets-president-peoples-republic-china-xi-jinping" target="_blank" rel="noopener">Prime Minister of Canada: Readout of Carney's meeting with Xi Jinping</a></li>
<li><a href="https://www.cbc.ca/news/politics/canada-china-carney-xi-9.7424608" target="_blank" rel="noopener">CBC News / The Canadian Press: Canada and China announce new trade measures on Carney's first day in Shenzhen</a></li>
<li><a href="https://www.theglobeandmail.com/politics/article-canada-china-trade-deal-1116/" target="_blank" rel="noopener">The Globe and Mail: China rolls back tariffs on Canadian pork, seafood in new trade deal with Ottawa</a></li>
<li><a href="https://globalnews.ca/news/12153994/carney-xi-meeting-apec-summit/" target="_blank" rel="noopener">Global News / The Canadian Press: Carney, Xi agree to ease trade restrictions</a></li>
<li><a href="https://www.ctvnews.ca/politics/article/carney-secures-china-trade-concessions-as-tensions-over-auto-investment-persist/" target="_blank" rel="noopener">CTV News: Carney secures China trade concessions as tensions over auto investment persist</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },

 {
 title: "Carney Says Canada Could Turn to Chinese Automakers if Trump Talks Fail, a Day Before He Meets Xi",
 slug: "carney-says-canada-could-turn-chinese-automakers-2026",
 date: "November 16, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-16.webp",
 chartType: 'bar',
 chartTitle: "Share of Canadians who would support a U.S. trade deal that keeps tariffs on Canadian goods (Nanos Research for CTV News, %)",
 chartData: [
 { name: "Aug. 2025", value: 41 },
 { name: "Oct.-Nov. 2026", value: 33.3 },
 ],
 excerpt: "Prime Minister Mark Carney says Canada could turn to Chinese, European or Japanese automakers if trade talks with Donald Trump fail to protect an integrated North American auto industry. 'It's not leverage. But action, reaction,' he said in Cambodia, a day before he meets Xi Jinping in Shenzhen.",
 content: `
<p><strong>TL;DR:</strong> Prime Minister Mark Carney said Monday that Canada could turn to Chinese automakers if trade talks with U.S. President Donald Trump fail to keep the North American auto industry integrated. He called it "not leverage. But action, reaction." He meets Chinese President Xi Jinping in Shenzhen on Tuesday, and Chinese investment in Canada's auto sector is on the agenda.</p>

<h2 id="carney-china-autos-trump-talks">"Canada is going to move forward either way"</h2>
<p>Speaking to reporters at the Francophonie Summit in Phnom Penh, Cambodia, Carney said Canada's auto workers belong in a North American market, but that market is shrinking because of Washington, <a href="https://www.cbc.ca/news/politics/canada-china-carney-auto-9.7423156" target="_blank" rel="noopener">CBC News reports, citing The Associated Press</a>.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/VKH6dbEQFoA" title="Carney Just Put China on the Table" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/3rWO7chCECk" title="&quot;Not Leverage&quot;: Carney&#x27;s China Car Warning" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>"We have the best auto workers in the world, and we want them fully deployed, full opportunity, in an integrated North American market," Carney said. "That market has become less integrated because of U.S. trade actions."</p>
<p>If talks don't settle that, he said, "there'll be other options, European options, Asian options," <a href="https://globalnews.ca/news/12152341/canada-auto-sector-europe-asia/" target="_blank" rel="noopener">The Canadian Press reports</a>, adding "of course – Chinese, Japanese," according to <a href="https://www.theglobeandmail.com/politics/article-carney-to-discuss-chinese-investment-in-canadas-auto-sector-with-xi/" target="_blank" rel="noopener">the Globe and Mail</a>.</p>
<p>Asked whether Chinese investment was a bargaining chip with Washington, he said: "It's not leverage. But action, reaction. If they're not fully utilized in a North American context, that provides other opportunities. Canada is going to move forward either way." He said the U.S. talks remain his priority.</p>

<h2>What's on the table with Xi</h2>
<p>Carney meets Xi on Tuesday in Shenzhen, at the start of the APEC summit, and said he plans to talk about Chinese investment in Canada's auto sector, the Globe reports. It builds on the deal the two leaders struck in January:</p>
<ul>
<li><strong>Chinese EVs:</strong> Canada cut its 100 per cent tariff on Chinese electric vehicles to 6.1 per cent, initially for up to 49,000 vehicles a year, with the cap rising over time.</li>
<li><strong>Farm exports:</strong> In return, China lowered tariffs on Canadian agricultural products, including canola. Chinese tariffs remain on others, including 25 per cent on pork, shrimp and geoduck clams.</li>
<li><strong>Factories, not "kit cars":</strong> Carney says any Chinese investment must mean real manufacturing in Canada, Canadian labour standards and supply chains that grow over time, including Canadian critical minerals. "It's not just about kit cars," he said.</li>
</ul>
<p>In January, Ottawa said it expected significant Chinese auto investment "within three years." In June, Industry Minister Mélanie Joly met BYD, Chery, Geely and Shanghai Launch Automotive Technology in China about possibly building EVs here, the Globe reports.</p>

<h2>The fight with Washington</h2>
<p>Canada is pushing Trump to scale back 25 per cent tariffs on Canadian-made autos, the Globe reports, and The Canadian Press says Washington has threatened tariffs of up to 50 per cent on Canadian autos by January. In Manila on Saturday, Carney drew his line: "This government will not settle for a deal with the United States that is not consistent with a viable Canadian auto sector," <a href="https://globalnews.ca/news/12151109/canada-us-trade-deal-conditions/" target="_blank" rel="noopener">Global News reports</a>. He said talks were making progress after a "long, substantive conversation" with Trump.</p>
<p>The U.S. charges a 100 per cent tariff on Chinese-made EVs, so a Chinese auto plant in Canada would put Ottawa further at odds with Washington. Ontario Premier Doug Ford has already warned that Chinese EVs could threaten Canadian jobs and access to the U.S. market. And the sector is raw: Ottawa recently threatened to sue Stellantis after it moved planned Jeep Compass production from Brampton, Ont., to Illinois and agreed to sell its idled Brampton plant.</p>

<h2>Where Canadians stand</h2>
<p>Canadians are hardening, too. A Nanos Research poll for CTV News found just 33.3 per cent would support a U.S. trade deal that keeps tariffs on Canadian goods, down from 41 per cent in August 2025 (1,058 adults, Oct. 31 to Nov. 2, margin of error plus or minus three points, 19 times out of 20), <a href="https://www.ctvnews.ca/politics/article/most-canadians-would-reject-a-trade-deal-that-includes-tariffs-nanos-survey-suggests/" target="_blank" rel="noopener">CTV News reports</a>.</p>

<h2>Why it matters</h2>
<p>Autos are the hardest issue in the Canada-U.S. talks and a pillar of Ontario's factory jobs. Carney is now saying out loud that if Washington won't keep the continental auto market intact, Canada will build cars with someone else, and he's saying it a day before sitting down with Xi. Watch Tuesday's meeting for any Chinese investment announcement, and watch Washington's reaction. Either one could decide where Canadian auto jobs land and what cars Canadians can buy.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/politics/canada-china-carney-auto-9.7423156" target="_blank" rel="noopener">CBC News / The Associated Press: Carney says Canada could turn to Chinese automakers if Trump trade talks fail (Nov. 16, 2026)</a></li>
<li><a href="https://globalnews.ca/news/12152341/canada-auto-sector-europe-asia/" target="_blank" rel="noopener">Global News / The Canadian Press: Canada exploring 'other options' with Europe, Asia to grow auto sector: Carney</a></li>
<li><a href="https://www.theglobeandmail.com/politics/article-carney-to-discuss-chinese-investment-in-canadas-auto-sector-with-xi/" target="_blank" rel="noopener">The Globe and Mail: China offers alternative for Canada's auto sector if U.S. no longer wants an integrated market, Carney says</a></li>
<li><a href="https://nationalpost.com/news/canada/canada-europe-asia-auto-partners-u-s-trade-deal/" target="_blank" rel="noopener">National Post / Bloomberg News: Canada has European, Asian options for auto partners if U.S. deal doesn't pan out: Carney</a></li>
<li><a href="https://globalnews.ca/news/12151109/canada-us-trade-deal-conditions/" target="_blank" rel="noopener">Global News / The Canadian Press: Canada-U.S. trade deal must include viable auto sector, Carney says</a></li>
<li><a href="https://www.ctvnews.ca/politics/article/most-canadians-would-reject-a-trade-deal-that-includes-tariffs-nanos-survey-suggests/" target="_blank" rel="noopener">CTV News: Most Canadians would reject a trade deal that includes tariffs, Nanos survey suggests</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },
 {
 title: "CFB Wainwright Fire: A Fifth Soldier Dies, and the Promised Inquiry Still Hasn't Been Convened",
 slug: "cfb-wainwright-fire-fifth-soldier-dies-promised-2026",
 date: "November 15, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-15.webp",
 chartType: 'bar',
 chartTitle: "CFB Wainwright fire (Oct. 17, 2026): soldiers' status as of Nov. 14, per the Canadian Armed Forces (CBC; Global News; CTV News)",
 chartData: [
 { name: "Died", value: 5 },
 { name: "Still in hospital", value: 24 },
 { name: "Released from hospital", value: 14 },
 ],
 excerpt: "Pte. William Douglas Dal Bianco died Friday in an Ontario hospital, the fifth soldier killed by the Oct. 17 fire at CFB Wainwright. Twenty-four soldiers are still in hospital. Four weeks on, the board of inquiry the military promised hasn't been convened, and the military hasn't explained why its own memo called the fire risk 'low' on a day the national system rated it 'extreme'.",
 content: `
<p><strong>TL;DR:</strong> A fifth soldier has died from the Oct. 17 fire at Canadian Forces Base Wainwright in Alberta. Pte. William Douglas Dal Bianco, of the 3rd Battalion, Princess Patricia's Canadian Light Infantry, died Friday in an Ontario hospital. The Canadian Armed Forces says 24 members are still in hospital and 14 have been released. The fire had burned for hours on a day the national fire-weather system rated "extreme". A military memo called the "fire index" "low". The board of inquiry the military promised has not been convened.</p>

<h2 id="wainwright-fifth-soldier-dies">The death toll rises to five</h2>
<p>The Department of National Defence announced Saturday that Pte. Dal Bianco died Friday from injuries he suffered in the fire, <a href="https://www.cbc.ca/news/canada/edmonton/fifth-soldier-dies-cfb-wainwright-fire-9.7422365" target="_blank" rel="noopener">CBC News reports</a>. He had been moved to Ontario for treatment closer to home.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/C43vAQutS5I" title="Wainwright Fire: Five Dead, No Board of Inquiry" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/IIItQreeS1A" title="Fire Risk Was &quot;Extreme.&quot; The Army Heard &quot;Low.&quot;" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>Four soldiers died in the fire's immediate aftermath: Sgt. Morgan Wong, 26, of Edmonton; Pte. Shaun Farrell, 23, of Prince Albert, Sask.; Pte. Aidan Goulding, 23, of North Vancouver; and Pte. Hayden Lykkemark, 19, of Langley, B.C. All were Edmonton-based members of 3 PPCLI, <a href="https://www.theglobeandmail.com/canada/article-fifth-soldier-dead-cfb-wainwright-fire-october/" target="_blank" rel="noopener">the Globe and Mail reports</a>. They were among troops training for deployment to Latvia with NATO.</p>
<p>"Private Dal Bianco and his fellow soldiers were training to defend Canada," Prime Minister Mark Carney said Saturday. "With their bright futures still before them, they chose to safeguard ours. That is service. Now, we serve them."</p>

<h2>24 soldiers still in hospital</h2>
<p>The CAF said Saturday that 24 members remain in hospital and 14 have been released, <a href="https://globalnews.ca/news/12151278/5-dead-cfb-wainwright/" target="_blank" rel="noopener">Global News reports</a>. Acute Care Alberta said 21 soldiers were being treated in the province as of Nov. 10, nine in critical condition. Earlier in the week, 15 of the Alberta patients were on ventilators, CBC reported.</p>
<p>Most of the injured suffered extreme burns that need multiple surgeries and long rehabilitation. Some have had more than half of their bodies burned, the Globe reports. Conservative Leader Pierre Poilievre said he was praying "for the 24 soldiers still fighting to recover in hospital."</p>

<h2>A fire that burned for hours</h2>
<p>About 350 troops from 3 PPCLI were on a routine training exercise when intense winds drove a nearby grass fire through the group. The fire then jumped the base fence and threatened rural areas and the town of Wainwright, Global News reports. Military officials have said it was burning in a permanent danger area that base firefighters couldn't reach.</p>
<p>The questions have not gone away:</p>
<ul>
<li><strong>It was known.</strong> The Canadian Forces Provost Marshal, Brig.-Gen. Vanessa Hanrahan, said the fire started hours earlier on the base's automatic grenade launcher range and was monitored continuously. Maj.-Gen. Wade Rutland said troops knew about it, roughly a kilometre away, for several hours, but it was "not originally assessed as a threat," <a href="https://www.theglobeandmail.com/canada/article-25-soldiers-still-hospitalized-weeks-after-cfb-wainwright-disaster/" target="_blank" rel="noopener">the Globe reports</a>.</li>
<li><strong>The risk was "extreme".</strong> The Canadian Wildland Fire Information System rated the Fire Weather Index at Wainwright "extreme" that day, and Environment Canada had warned of high winds. Internal communications obtained by the Globe show the military was told the "fire index" "was low." DND has not answered the Globe's questions about the gap.</li>
<li><strong>It wasn't unusual.</strong> Gen. Jennie Carignan, the Chief of the Defence Staff, told the Globe it is not uncommon for soldiers to train at Wainwright while grass fires burn.</li>
</ul>

<h2>Who's investigating, and what hasn't started</h2>
<p>Military police (the Canadian Forces National Investigation Service) and Alberta's chief medical examiner are investigating. The military also promised a board of inquiry into the fire and whether safety protocols were adequate. As of Saturday, that board <strong>has not been convened</strong>, the Globe reports. Rutland said last month that "Canadians and families are rightly asking how that assessment was reached." Four weeks and five deaths later, there's still no public answer.</p>
<p>The Globe calls it one of Canada's worst peacetime training tragedies on home soil, with dozens more injured than the 1988 Slesse Range disaster at CFB Chilliwack, which killed six military engineer trainees.</p>

<h2>What Ottawa has put on the table</h2>
<p>Budget 2026 proposes $28 million over two years for affected CAF members, families and communities: $25 million to DND, delivered through Canadian Forces Morale and Welfare Services, and $3 million in 2026-27 for the Wainwright Military Family Resources Centre, <a href="https://www.theglobeandmail.com/politics/article-ottawa-28-million-federal-budget-support-cfb-wainwright-fire-canadian/" target="_blank" rel="noopener">the Globe reports</a>.</p>
<p>Reservists were among the injured, and they face a gap. Retired Maj.-Gen. John Milne, a former director general of reserves and cadets, told The Canadian Press the daily pay formula works out to an earnings penalty of roughly 32 per cent for part-time reservists compared with regular force members, and injured reservists normally get lower-tier compensation and benefits during recovery, <a href="https://globalnews.ca/news/12151043/cfb-wainwright-reserve-pay-disparities/" target="_blank" rel="noopener">Global News reports</a>.</p>

<h2>Why it matters</h2>
<p>These were young Canadians training on Canadian soil, not in a war zone. Five are dead and 24 are still in hospital. The basic questions, why training went ahead near a fire that had burned for hours, on an "extreme" fire-weather day, after a memo said the risk was "low", belong to the board of inquiry. That board hasn't started. Until it does, the families are waiting, and so is every Canadian who sends a son or daughter to train.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/canada/edmonton/fifth-soldier-dies-cfb-wainwright-fire-9.7422365" target="_blank" rel="noopener">CBC News: Fifth soldier dead from injuries suffered in CFB Wainwright fire, officials say (Nov. 14, 2026)</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-fifth-soldier-dead-cfb-wainwright-fire-october/" target="_blank" rel="noopener">The Globe and Mail: Fifth soldier dies from injuries after October fire at CFB Wainwright (Nov. 14, 2026)</a></li>
<li><a href="https://globalnews.ca/news/12151278/5-dead-cfb-wainwright/" target="_blank" rel="noopener">Global News: Fifth Canadian soldier has died after fire in Wainwright, CAF says</a></li>
<li><a href="https://www.ctvnews.ca/edmonton/article/we-are-heartbroken-fifth-soldier-dies-following-cfb-wainwright-fire/" target="_blank" rel="noopener">CTV News Edmonton: 'We are heartbroken': Fifth soldier dies following CFB Wainwright fire</a></li>
<li><a href="https://www.theglobeandmail.com/canada/article-25-soldiers-still-hospitalized-weeks-after-cfb-wainwright-disaster/" target="_blank" rel="noopener">The Globe and Mail: 25 soldiers still hospitalized weeks after CFB Wainwright disaster</a></li>
<li><a href="https://www.theglobeandmail.com/politics/article-ottawa-28-million-federal-budget-support-cfb-wainwright-fire-canadian/" target="_blank" rel="noopener">The Globe and Mail: Budget 2026: Ottawa proposes $28-million to support those affected by CFB Wainwright fire</a></li>
<li><a href="https://globalnews.ca/news/12151043/cfb-wainwright-reserve-pay-disparities/" target="_blank" rel="noopener">Global News / The Canadian Press: CFB Wainwright tragedy casts spotlight on reservist pay disparities</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },
 {
 title: "FAA Ground Stop: Hundreds of Canadian Flights Cancelled, and Why You Get a Rebooking, Not a Cheque",
 slug: "faa-ground-stop-hundreds-canadian-flights-cancelled-2026",
 date: "November 14, 2026",
 category: "News",
 readTime: "6 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-14.webp",
 chartType: 'bar',
 chartTitle: "FAA ground stop, Nov. 13, 2026: flights cancelled at Canadian airports, as reported (Pearson 120+ U.S. plus 20 international; Montreal-Trudeau 40; Vancouver 8 of 22 U.S.-bound as of 5:45 p.m. PT) (CP24; CTV News; CBC News)",
 chartData: [
 { name: "Toronto Pearson", value: 140 },
 { name: "Montreal-Trudeau", value: 40 },
 { name: "Vancouver (by 5:45 p.m. PT)", value: 8 },
 ],
 excerpt: "A communications failure inside the U.S. air traffic control system grounded every flight in America for more than four hours on Friday, and Canada paid for it too: more than 120 U.S. flights plus 20 international flights cancelled at Pearson, 40 at Montreal-Trudeau, every lower-48 flight at Calgary, and Canadians stuck in the Caribbean. Pearson is in recovery mode this weekend. Here's what happened, and what Canada's passenger rules do (and don't) owe you.",
 content: `
<p><strong>TL;DR:</strong> At 3:53 p.m. ET Friday, the U.S. Federal Aviation Administration grounded every departing flight in the country after its regional air traffic control centres lost radar and radio contact intermittently. The order lasted until 8:15 p.m. ET. In Canada, Air Canada and Porter cancelled their remaining U.S. flights, Pearson lost more than 120 U.S. flights and 20 other international ones, Montreal-Trudeau cancelled 40, and Calgary cancelled everything to the lower 48. Pearson says it is in "recovery mode" today and tomorrow. Because the cause was an air traffic control order, Canada's Air Passenger Protection Regulations owe you a rebooking or a refund, not compensation.</p>

<h2 id="faa-ground-stop-canada">America hit pause, and Canada's departure boards went red</h2>
<p>U.S. Transportation Secretary Sean Duffy said the FAA began losing radar and communications at its 22 regional air traffic control centres at 3:36 p.m. ET. The ground stop came 17 minutes later. More than 3,500 planes were in the air heading to U.S. airports at the time, <a href="https://www.cbc.ca/news/world/livestory/faa-grounds-all-flights-united-states-air-traffic-control-live-updates-9.7421404" target="_blank" rel="noopener">CBC News reports</a>. By the time the FAA reopened the airspace at 8:15 p.m. ET, about 6,700 flights had been cancelled and 8,600 delayed, according to FlightAware.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/ZZSATN54DME" title="FAA Ground Stop: Why Canadians Get No Cheque" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/HBqDeZLBn1k" title="Stranded by the FAA? Find Your Own Hotel" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>It was only the second nationwide stop of all departures since the Sept. 11, 2001 attacks. The other was in January 2023, <a href="https://globalnews.ca/news/12150274/faa-usa-ground-stop-order/" target="_blank" rel="noopener">Global News reports</a>.</p>

<h2>Airport by airport: what Canada lost on Friday</h2>
<ul>
<li><strong>Toronto Pearson:</strong> more than 120 U.S. flights scheduled to depart and arrive were cancelled, plus 20 other international flights, <a href="https://www.cp24.com/local/toronto/2026/11/14/us-ground-stop-results-in-hundreds-of-cancelled-flights-at-torontos-two-airports/" target="_blank" rel="noopener">CP24 reports</a>.</li>
<li><strong>Toronto Billy Bishop:</strong> Air Canada and Porter cancelled all remaining Friday U.S. flights.</li>
<li><strong>Montreal-Trudeau:</strong> all U.S. flights suspended; 40 flights cancelled, 24 departures and 16 arrivals, <a href="https://www.ctvnews.ca/montreal/article/montreal-airport-suspends-all-flights-to-and-from-the-us-after-faa-ground-stop/" target="_blank" rel="noopener">CTV News Montreal reports</a>.</li>
<li><strong>Calgary:</strong> every Friday flight to "the lower 48 states" cancelled, Calgary Airports told CTV News.</li>
<li><strong>Vancouver:</strong> 8 of 22 U.S.-bound flights on the board cancelled and 7 delayed as of 5:45 p.m. PT, CBC reported from the terminal.</li>
<li><strong>Halifax:</strong> minimal impact, one Boston flight delayed. <strong>Saskatoon and Regina:</strong> unaffected, with no direct U.S. flights left on Friday's schedule.</li>
</ul>
<p>Air Canada cancelled all flights to and from the U.S. for the rest of Friday evening and warned that flights between Canada, the Caribbean and South America that cross U.S. airspace could be hit too. That is how a U.S. problem stranded Canadians in Sint Maarten, Barbados and Costa Rica. NAV Canada, which runs Canada's air navigation system, said its own systems were operating normally. It briefly added "traffic management measures" at Pearson, Montreal-Trudeau, Calgary and Vancouver to handle the backlog.</p>

<h2>Stranded: "find your own hotel"</h2>
<p>In Costa Rica, Porter told passengers on a cancelled flight to Toronto that the plane had to cross U.S. airspace and that they would have to find their own hotel and food, with travel possibly on Saturday, <a href="https://www.theglobeandmail.com/world/us-politics/article-us-grounds-departing-flights-air-traffic-control-communication-issues/" target="_blank" rel="noopener">the Globe and Mail reports</a>. A WestJet passenger in Barbados learned her flight home was cancelled while the plane was on the runway, <a href="https://www.ctvnews.ca/world/article/canadian-airports-warn-more-delays-expected-after-us-faa-lifts-ground-stop/" target="_blank" rel="noopener">CTV News reports</a>. Pearson says it will be in "recovery mode" today and tomorrow, with its emergency operations centre still activated, and more delays and cancellations are possible. Check your flight with your airline before you head to the airport.</p>

<h2>What Canadian rules owe you (and what they don't)</h2>
<p>This is the part that hits your wallet. Under Canada's <a href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2019-150/FullText.html" target="_blank" rel="noopener">Air Passenger Protection Regulations</a>, "instructions from air traffic control" are listed as a situation outside the airline's control (section 10). In that category, the airline must:</p>
<ul>
<li>keep you informed about the disruption;</li>
<li>for a cancellation, or a delay of three hours or more, give you a confirmed seat on its next available flight, or a partner's, that leaves within 48 hours of your original departure (section 18);</li>
<li>if it can't do that, give you the choice of a refund for the unused part of your ticket or another free reservation, including on another airline for large carriers.</li>
</ul>
<p>What's missing: compensation, and the outside-control section does not require meals or hotels. Nadja Dreff of credit rating agency Morningstar DBRS told the Globe that meals or hotel costs "may be offered by airlines in some cases but [are] not mandatory," and that extra expenses could be covered by travel insurance, depending on the policy. Keep your receipts and check your card or travel policy.</p>

<h2>Why it happened, and why it could happen again</h2>
<p>Duffy blamed "an incredibly old air traffic control system" that "got overloaded." U.S. Homeland Security Secretary Markwayne Mullin said there was no sign of a cyberattack and "no connection" to this week's Microsoft outage. Congress approved US$12.5 billion for an overhaul last year; Duffy has said another US$30 billion is needed and on Friday said he now wants US$50 billion. Asked whether it could happen again, he said: "I don't know that this exact scenario will happen," <a href="https://www.ctvnews.ca/world/article/federal-aviation-administration-says-airplane-departures-can-resume-following-us-ground-stop/" target="_blank" rel="noopener">AP reports</a>.</p>
<p>Ottawa offered help. Transport Minister Steven MacKinnon said Canada told the FAA it could let U.S.-bound aircraft land here if needed. California Gov. Gavin Newsom replied on X: "Thank you, Canada. Neighbors help neighbors." Ottawa also updated its U.S. travel advisory to warn of air travel disruptions.</p>

<h2>Why it matters</h2>
<p>Canada's own air navigation system ran fine on Friday. It didn't matter. Most Canadian flights to the U.S., and many to the Caribbean and Latin America, depend on American air traffic control, and that system is old, overloaded and waiting on Congress for money. When it fails, the cost lands on Canadian travellers, and our passenger rules treat it like a snowstorm: a rebooking or a refund, no cheque. If you're flying south this winter, that's worth knowing before you book, and it's a good reason to check what your travel insurance actually covers.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/world/livestory/faa-grounds-all-flights-united-states-air-traffic-control-live-updates-9.7421404" target="_blank" rel="noopener">CBC News: U.S. flights cleared to take off again after ground stop order (Nov. 13-14, 2026)</a></li>
<li><a href="https://www.cp24.com/local/toronto/2026/11/14/us-ground-stop-results-in-hundreds-of-cancelled-flights-at-torontos-two-airports/" target="_blank" rel="noopener">CP24: U.S. ground stop results in hundreds of cancelled flights at Toronto's two airports</a></li>
<li><a href="https://www.ctvnews.ca/world/article/canadian-airports-warn-more-delays-expected-after-us-faa-lifts-ground-stop/" target="_blank" rel="noopener">CTV News: Canadian airports warn more delays expected after U.S. FAA lifts ground stop</a></li>
<li><a href="https://www.ctvnews.ca/montreal/article/montreal-airport-suspends-all-flights-to-and-from-the-us-after-faa-ground-stop/" target="_blank" rel="noopener">CTV News Montreal: Montreal airport suspends all flights to and from the U.S.</a></li>
<li><a href="https://globalnews.ca/news/12150274/faa-usa-ground-stop-order/" target="_blank" rel="noopener">Global News: U.S. flights resuming as nationwide ground stop lifted; Canadians warned to expect delays</a></li>
<li><a href="https://www.theglobeandmail.com/world/us-politics/article-us-grounds-departing-flights-air-traffic-control-communication-issues/" target="_blank" rel="noopener">The Globe and Mail: U.S. lifts nationwide ground stop after FAA order triggers widespread flight disruptions</a></li>
<li><a href="https://www.theglobeandmail.com/world/article-faa-ground-stop-us-flights-live-updates/" target="_blank" rel="noopener">The Globe and Mail: FAA ground stop live updates</a></li>
<li><a href="https://www.ctvnews.ca/world/article/federal-aviation-administration-says-airplane-departures-can-resume-following-us-ground-stop/" target="_blank" rel="noopener">CTV News / The Associated Press: FAA says departures can resume following U.S. ground stop</a></li>
<li><a href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2019-150/FullText.html" target="_blank" rel="noopener">Justice Laws Website: Air Passenger Protection Regulations (SOR/2019-150), sections 10 and 18</a></li>
</ul>
<p><em>For education only. Verify primary sources. Not legal advice; check your airline's tariff and the Canadian Transportation Agency for your specific case.</em></p>
`,
 },
 {
 title: "Microsoft Outage: Toronto Hospitals, City Hall, Via Rail and Federal Offices Lose Email as Day 2 Begins",
 slug: "microsoft-outage-toronto-hospitals-city-hall-via-2026",
 date: "November 13, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-13.webp",
 chartType: 'bar',
 chartTitle: "Microsoft outage, Nov. 12, 2026: Downdetector reports, Canada vs. Outlook peak across 74 countries (CBC; Globe and Mail)",
 chartData: [
 { name: "Canada (Microsoft platforms)", value: 20000 },
 { name: "Outlook peak, 74 countries", value: 130000 },
 ],
 excerpt: "A Microsoft 365 outage that began Thursday knocked out Outlook, Teams and Copilot and dragged into a second day. In Canada it cut email at Toronto hospitals, the City of Toronto, universities, Via Rail, the Newfoundland government and some federal departments. Nothing was hacked and the internet stayed up. It was one company's servers failing, and it raises a hard question about how much of Canada runs on a single provider.",
 content: `
<p><strong>TL;DR:</strong> A Microsoft 365 outage that began around 11 a.m. ET Thursday took down Outlook email, Teams and the Copilot AI assistant for users in dozens of countries, and it was still not fully fixed on Friday morning. In Canada, a Toronto hospital network declared a code grey, Sunnybrook told patients to phone instead of email, the City of Toronto warned of delays, and Via Rail, universities, the Newfoundland government and some federal departments lost email. Microsoft says there is no sign of a cyberattack. Servers failed their own health checks, and the fixes did not take.</p>

<h2 id="microsoft-outage-canada">A code grey over email</h2>
<p>Unity Health Toronto, the network that includes St. Michael's Hospital, declared a code grey, which is called when there is a loss or failure of infrastructure, <a href="https://www.cp24.com/local/toronto/2026/11/12/code-grey-declared-at-toronto-hospital-network-amid-microsoft-outage/" target="_blank" rel="noopener">CP24 reports</a>. Staff could not reliably send or receive email. The network said patient and resident care was not affected and asked anyone with an urgent appointment question to call its main line.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/WFiaCzjv8I8" title="Microsoft Outage: Canada Had No Plan B" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/JJOt7T5sbf4" title="Why Did a Toronto Hospital Call Code Grey?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>It was not alone. University Health Network said its email was temporarily unavailable, with no impact on patient care. Sunnybrook told patients with urgent appointments to call because staff could not send or receive email. The City of Toronto said some services "may be temporarily unavailable or experience delays."</p>

<h2>Who else went dark</h2>
<p>Downdetector logged more than 20,000 reports of problems with Microsoft platforms in Canada, <a href="https://www.cbc.ca/news/world/microsoft-outage-9.7419814" target="_blank" rel="noopener">CBC News reports</a>. Some federal departments had trouble getting into email and meetings, though it was unclear whether any public services were affected. Via Rail warned passengers they might not get trip emails and pointed them to its train tracker and SMS alerts. The University of Toronto, Seneca Polytechnic and George Brown Polytechnic said their email was hit; classes did not appear to be, <a href="https://www.ctvnews.ca/sci-tech/article/widespread-issues-reported-with-microsoft-products-downdetector/" target="_blank" rel="noopener">CTV News reports</a>. The Newfoundland provincial government was also affected, <a href="https://www.theglobeandmail.com/business/article-microsoft-outage-experts-warn-risks-single-provider/" target="_blank" rel="noopener">the Globe and Mail reports</a>.</p>
<p>On Bay Street, the evening rush came early. Toronto's Union Station normally fills around 5 p.m. as many of the 200,000 people who work in the financial district head home. Observers told the Globe that on Thursday the procession began hours earlier, because many people simply could not work.</p>

<h2>What broke, and why the fixes failed</h2>
<p>This was not an internet outage. Bell and Rogers confirmed their networks stayed up. The failure was inside Microsoft. The company said a number of servers were "unexpectedly unavailable," failing automated health checks and straining the rest of its infrastructure, and that the problem was not caused by a jump in traffic, <a href="https://globalnews.ca/news/12148204/microsoft-outage-2026/" target="_blank" rel="noopener">Global News reports</a>. Nearly 130,000 users across 74 countries reported Outlook problems on Downdetector just after 1 p.m. ET.</p>
<p>The fixes did not land. By early Thursday evening Microsoft said its actions "have not provided the anticipated relief." Later it said changes were "not taking as expected." On Friday the outage rolled into a second day. Microsoft said it had no indication of malicious activity and was seeing "early stabilization and capacity improvements as recovery actions continue," but gave no time for full restoration, <a href="https://www.cbc.ca/news/world/microsoft-outage-friday-activity-9.7420313" target="_blank" rel="noopener">The Associated Press reports</a>. More than 430 million people use Microsoft 365 apps, according to Microsoft.</p>
<p>The disruption reached governments in Japan and Singapore and the Philippines' Supreme Court. Australia's Home Affairs Minister Tony Burke said Microsoft likened it to the July 2024 CrowdStrike outage: an update gone awry, not an attack, <a href="https://www.cp24.com/news/world/2026/11/13/microsoft-struggles-to-restore-services-as-outage-hits-companies-and-governments-worldwide/" target="_blank" rel="noopener">AP reports</a>.</p>

<h2>The real question: one provider, no plan B</h2>
<p>Experts say the bigger story is concentration. Matt Hatfield of OpenMedia told the Globe the outage shows the risk of depending on a single provider, and that there is a need "for Canada to drive a more decentralized, open-source tech stack." Vass Bednar of the Canadian Shield Institute said Microsoft "has a tight hold on white-collar work" and noted that "European governments are getting off Microsoft." Denmark, France and some German states have been moving toward open-source alternatives to cut their reliance on US providers.</p>

<h2>Why it matters</h2>
<p>For a day and a half, one American company's server failure cut email at Toronto hospitals, City Hall, universities, Via Rail, a provincial government and federal departments, and sent a chunk of Bay Street home early. Nothing was hacked. Patient care held. But the hospitals that stayed open did it by telling people to pick up the phone. Canada runs its hospitals, cities and government inboxes on one US company, and this week showed there is no plan B. Watch for whether Ottawa or the provinces ask for an incident report, and whether "digital sovereignty" moves from think-tank talking point to procurement policy.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/news/world/microsoft-outage-friday-activity-9.7420313" target="_blank" rel="noopener">CBC News / The Associated Press: Microsoft's global outage extends into 2nd day (Nov. 13, 2026)</a></li>
<li><a href="https://www.cbc.ca/news/world/microsoft-outage-9.7419814" target="_blank" rel="noopener">CBC News: Microsoft outage continues as planned fixes are not working as expected (Nov. 12, 2026)</a></li>
<li><a href="https://www.cp24.com/local/toronto/2026/11/12/code-grey-declared-at-toronto-hospital-network-amid-microsoft-outage/" target="_blank" rel="noopener">CP24: Microsoft outage impacts some Toronto hospitals, City of Toronto, post-secondary institutions</a></li>
<li><a href="https://www.ctvnews.ca/sci-tech/article/widespread-issues-reported-with-microsoft-products-downdetector/" target="_blank" rel="noopener">CTV News: Microsoft outage impacting hospitals, universities and Via Rail services</a></li>
<li><a href="https://www.theglobeandmail.com/business/article-microsoft-outage-experts-warn-risks-single-provider/" target="_blank" rel="noopener">The Globe and Mail: Experts warn of depending on single provider in light of Microsoft outage</a></li>
<li><a href="https://globalnews.ca/news/12148204/microsoft-outage-2026/" target="_blank" rel="noopener">Global News: Microsoft 365 outage</a></li>
<li><a href="https://www.cp24.com/news/world/2026/11/13/microsoft-struggles-to-restore-services-as-outage-hits-companies-and-governments-worldwide/" target="_blank" rel="noopener">CP24 / The Associated Press: Microsoft struggles to restore services as outage hits companies and governments worldwide</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },
 {
 title: "World Juniors 2026: Ottawa Bars Russian Players Even With Valid Visas, Defying a Sports-Court Order",
 slug: "world-juniors-2026-ottawa-bars-russian-players",
 date: "November 12, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-12.webp",
 chartType: 'bar',
 chartTitle: "CHL import draft 2026: players selected from Russia vs. all other countries (CHL via The Canadian Press)",
 chartData: [
 { name: "Russia", value: 32 },
 { name: "All other countries", value: 82 },
 ],
 excerpt: "Ottawa says Russian and Belarusian players will not get into Canada for the world juniors in Edmonton and Red Deer, even if they already hold valid visas. That puts Canada head to head with an Oct. 30 Court of Arbitration for Sport order to reinstate Russia, leaves Norway in limbo and puts the IIHF in a bind about six weeks before puck drop.",
 content: `
<p><strong>TL;DR:</strong> On Nov. 11, Secretary of State for Sport Adam van Koeverden said Immigration, Refugees and Citizenship Canada will individually assess and block Russian and Belarusian athletes and officials from entering Canada to compete, even if they already hold valid visas. That shuts the door on Russia at the world junior championship, which opens Dec. 26 in Edmonton and Red Deer, despite an Oct. 30 Court of Arbitration for Sport ruling ordering the IIHF to let Russian teams back in. Norway, which the IIHF had planned to drop to make room for Russia, is waiting to hear whether it is back in.</p>

<h2 id="world-juniors-russia-visa-ban">Ottawa closes the last loophole</h2>
<p>The federal government says Russian hockey players will not be permitted to compete at next month's world juniors in Alberta, even with valid Canadian visas, <a href="https://www.cbc.ca/sports/hockey/secretary-of-sport-says-canada-will-not-allow-russians-world-juniors-9.7418528" target="_blank" rel="noopener">The Canadian Press reports</a>. "The Minister will take measures to individually assess and prevent Russian and Belarusian athletes and officials from entering Canada to compete, regardless of whether they already hold valid visas," van Koeverden said in a statement, <a href="https://www.tsn.ca/hockey-canada/article/canadian-government-tells-hockey-canada-it-will-not-issue-visas-for-russians-to-play-in-wjc/" target="_blank" rel="noopener">TSN reports</a>.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/P6unNtFPXKw" title="World Juniors: Ottawa Shuts Out Russia" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/fVIiA5ozE6Q" title="Why Can&#x27;t Russia&#x27;s CHL Players Suit Up?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>That matters because Russians already play here. Russia led this year's Canadian Hockey League import draft with 32 of the 114 players selected, according to the CHL. Those players hold visas to play junior hockey in Canada. They will not be allowed to play for Russia at the world juniors.</p>
<p>Ottawa's message: the move is "not directed at the Russian and Belarusian people," but at stopping their governments from using events hosted in Canada for "state representation, political legitimacy and propaganda." And: "as long as Russia continues its war of aggression against Ukraine, there can be no return to business as usual."</p>

<h2>How we got here: a sports court said let them in</h2>
<p>Russia and Belarus have been banned from international hockey since Russia invaded Ukraine, with Belarusian help, in February 2022. On Oct. 30, the <a href="https://www.tas-cas.org/generated/assets/lists/dceab111-07bc-435f-b5f9-de88eff9db72/CAS%20Media%20Release_12573%20et%20al_final.pdf" target="_blank" rel="noopener">Court of Arbitration for Sport</a> upheld an appeal by the Russian Ice Hockey Federation. It ordered the IIHF to allow Russian teams in five events, starting with the world juniors in Canada and including the Women's World Championship in Canada in November 2027. The panel found the IIHF's safety and security arguments were "not supported by sufficient evidence."</p>
<p>Prime Minister Mark Carney answered on Nov. 3: "So if you're asking specifically about the world juniors, the Russians will not be there." Ottawa first left room for individual athletes to compete as neutrals. On Nov. 9, van Koeverden clarified that applies to individuals, not teams. The Nov. 11 statement closes the visa question too.</p>

<h2>Norway in limbo, Europe on Canada's side</h2>
<p>Norway's hockey federation said on Nov. 8 that the IIHF told it Russia would be added to the tournament at Norway's expense, <a href="https://www.euronews.com/2026/11/09/norway-dropped-from-junior-hockey-championship-to-make-room-for-russia" target="_blank" rel="noopener">Euronews reports</a>. Norway qualified and says it still hopes to play. The IIHF has not formally changed the field; its website still lists Norway among the 10 teams.</p>
<p>Canada is not alone. Hockey federations in Finland, Sweden, Czechia and Norway have said their teams will refuse to play Russia, and Switzerland has joined them, <a href="https://www.dw.com/en/norways-ice-hockey-team-says-russia-replacing-it-at-world-juniors/a-79901844" target="_blank" rel="noopener">DW reports</a>. Sponsors of next May's men's world championship in Germany, including Skoda, its main sponsor for more than 30 years, have said they would reassess or end their backing if Russia plays.</p>

<h2>Can a sports court overrule a border?</h2>
<p>Not really, says Dick Pound, a longtime IOC member and former CAS arbitrator. CAS cannot order the Canadian government to grant visas. "Short of stamping their feet and pouting, there's not much they can actually do," he told <a href="https://www.cbc.ca/sports/hockey/norway-hockey-world-championships-russia-hockey-band-9.7409018" target="_blank" rel="noopener">The Canadian Press</a>. Van Koeverden has dismissed concerns that the ban could hurt Canada's chances of hosting future events, including the Olympics.</p>
<p>The IIHF has said "the global impact of the decision made by the CAS Panel and the challenges it creates for all involved were significantly underestimated," citing visa requirements and possible changes to tournament formats. Russia's ambassador to Canada, Oleg Stepanov, has accused Ottawa of "bringing politics even into junior hockey" and of knocking out strong rivals before the puck drops, <a href="https://www.bbc.com/sport/ice-hockey/articles/c6dxw090qvnzo" target="_blank" rel="noopener">BBC Sport reports</a>.</p>

<h2>Why it matters</h2>
<p>The world juniors are Canada's holiday tournament, and this one is on home ice in about six weeks. Canada also hosts the women's worlds next November, another event on the CAS list. Ottawa is using immigration law to override an international sports court, with most of Europe's top hockey nations behind it. The IIHF now has to pick between a court order and a host country that will not let Russia in. The open questions: does Norway get its spot back, and does the IIHF try to punish the host? Ottawa is betting that the border beats a sports court, and right now it holds every card.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.cbc.ca/sports/hockey/secretary-of-sport-says-canada-will-not-allow-russians-world-juniors-9.7418528" target="_blank" rel="noopener">CBC Sports / The Canadian Press: Russian players with visas will still be barred from WJC (Nov. 11, 2026)</a></li>
<li><a href="https://www.tsn.ca/hockey-canada/article/canadian-government-tells-hockey-canada-it-will-not-issue-visas-for-russians-to-play-in-wjc/" target="_blank" rel="noopener">TSN: Canadian government tells Hockey Canada it will not issue visas for Russians to play in WJC</a></li>
<li><a href="https://globalnews.ca/news/12147202/world-juniors-russia-visa-players/" target="_blank" rel="noopener">Global News / The Canadian Press: Russian players with visas will still be barred from World Juniors</a></li>
<li><a href="https://www.tas-cas.org/generated/assets/lists/dceab111-07bc-435f-b5f9-de88eff9db72/CAS%20Media%20Release_12573%20et%20al_final.pdf" target="_blank" rel="noopener">Court of Arbitration for Sport: media release on the ice hockey ruling (Oct. 30, 2026)</a></li>
<li><a href="https://www.cbc.ca/sports/hockey/norway-hockey-world-championships-russia-hockey-band-9.7409018" target="_blank" rel="noopener">CBC Sports / The Canadian Press: Canada dismisses fears of international blowback (Nov. 4, 2026)</a></li>
<li><a href="https://www.euronews.com/2026/11/09/norway-dropped-from-junior-hockey-championship-to-make-room-for-russia" target="_blank" rel="noopener">Euronews: Norway dropped from junior hockey championship to make room for Russia</a></li>
<li><a href="https://www.dw.com/en/norways-ice-hockey-team-says-russia-replacing-it-at-world-juniors/a-79901844" target="_blank" rel="noopener">DW: Russia ice hockey return sparks World Juniors crisis</a></li>
<li><a href="https://www.bbc.com/sport/ice-hockey/articles/c6dxw090qvnzo" target="_blank" rel="noopener">BBC Sport: Canada bars Russia and Belarus from junior tournament</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Remembrance Day 2026: Four Soldiers Died Training at CFB Wainwright. Canada Still Wants Answers",
 slug: "remembrance-day-2026-four-soldiers-died-training",
 date: "November 11, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-11.webp",
 chartType: 'bar',
 chartTitle: "CFB Wainwright fire, Oct. 17, 2026: soldiers killed, injured and still in hospital (National Defence; Canadian Press; Acute Care Alberta via CBC News)",
 chartData: [
 { name: "Killed", value: 4 },
 { name: "Injured", value: 39 },
 { name: "Still in hospital (all provinces)", value: 25 },
 { name: "In hospital in Alberta", value: 21 },
 { name: "On ventilators (Alberta)", value: 15 },
 { name: "Critical (Alberta)", value: 9 },
 ],
 excerpt: "Canada pauses today for its war dead, but this year's freshest losses came at home. A grass fire at CFB Wainwright killed four soldiers and injured 39 during live-fire training on Oct. 17. Twenty-five are still in hospital, investigators want to know why training went on while the range burned, and the Silver Cross Mother laying today's national wreath lost her own daughter in a training accident.",
 content: `
<p><strong>TL;DR:</strong> On Oct. 17, a grass fire swept through a training area at Canadian Forces Base Wainwright in Alberta. Four soldiers were killed and 39 were injured. Officials said last week that 25 were still in hospital; in Alberta, 21 remain in hospital, nine in critical condition and 15 on ventilators. The fire started on a grenade launcher range that firefighters could not enter, and investigators are asking why training continued for hours while it burned. Today, the National Silver Cross Mother, Virginia Hicks, lays the national wreath in Ottawa. Her daughter also died in training.</p>

<h2 id="remembrance-day-wainwright-fire">Remembrance Day under the shadow of Wainwright</h2>
<p>Remembrance Day honours Canadians who died in service. This year, the most recent names on that list did not die overseas. Sgt. Morgan Wong, 26, of Edmonton; Pte. Shaun Farrell, 23, of Prince Albert, Sask.; Pte. Aidan Goulding, 23, of North Vancouver; and Pte. Hayden Lykkemark, 19, of Langley, B.C., were killed at CFB Wainwright on Oct. 17, <a href="https://globalnews.ca/news/12144233/wainwright-remembrance-day/" target="_blank" rel="noopener">The Canadian Press reports</a>. Prime Minister Mark Carney has called it one of the worst tragedies for the Armed Forces on Canadian soil in peacetime.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/By8Ob0ZDiF0" title="CFB Wainwright Fire: Why Did Training Continue?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/ko_xa0nEeoU" title="Silver Cross Mother on Wainwright: &quot;Not Again&quot;" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>Roughly 84 soldiers with the Princess Patricia's Canadian Light Infantry were on a field exercise when strong, sudden winds pushed a grass fire into their path. The fire reached C Company of the 3rd Battalion, PPCLI, which was doing live-fire training to prepare for a deployment to Latvia this spring, <a href="https://www.cbc.ca/news/politics/chief-of-defence-staff-wainwright-speed-of-fire-9.7393268" target="_blank" rel="noopener">CBC News reports</a>.</p>

<h2>The fire burned for hours before it reached the soldiers</h2>
<p>Military officials say the fire started from training on an automatic grenade launcher range. It broke out in a "permanent danger zone," an area firefighters could not enter because unexploded ordnance could be on the ground. The base fire hall and range control monitored it "throughout the day," the Canadian Forces Provost Marshal said. When the wind picked up, the fire grew and spread.</p>
<p>That is the central question now: investigators are trying to find out what caused the fire and why training was allowed to continue for hours. Chief of the Defence Staff Gen. Jennie Carignan said soldiers could not escape "mostly due to how fast the fire travelled." Training has resumed at the base, and she said nothing so far shows a need for immediate changes.</p>
<p>Retired Maj. Robert Parent, a former president of a military Board of Inquiry, told CBC: "One decision at any time during this process would have avoided the final and tragic outcome."</p>

<h2>Three investigations, no answers yet</h2>
<p>Military Police are investigating independently of the chain of command to determine whether any criminal or service offences occurred, <a href="https://www.canada.ca/en/department-national-defence/news/2026/10/canadian-armed-forces-provides-update-on-incident-at-canadian-forces-base-wainwright.html" target="_blank" rel="noopener">National Defence said</a>. A separate Board of Inquiry is being convened to find out how it happened and what lessons can prevent a repeat. In all, three investigations are looking into the fire.</p>

<h2>25 soldiers still in hospital</h2>
<p>Officials said last week that 25 soldiers were still in hospital. In Alberta, 21 remain in hospital, nine in critical condition and 15 on ventilators, according to Acute Care Alberta, <a href="https://www.cbc.ca/news/canada/edmonton/specialized-burn-treatments-soldiers-wainwright-military-base-fire-9.7415813" target="_blank" rel="noopener">CBC News reports</a>. Health Canada used its special access program to bring in RECELL, an unlicensed spray-on skin device, to treat the burns. Burn specialists from Toronto were flown to Edmonton on a military Hercules in October.</p>

<h2>The Silver Cross Mother knows this loss</h2>
<p>This year's National Silver Cross Mother is Virginia Hicks of Frankford, Ont. Her daughter, Sapper Mariebeth Short, a 22-year-old combat engineer, was killed when her light armoured vehicle rolled over during a training exercise at CFB Petawawa on Sept. 23, 2002, <a href="https://www.cbc.ca/news/thenational/silver-cross-mother-2026-9.7402837" target="_blank" rel="noopener">CBC News reports</a>. Today she lays a wreath at the National War Memorial in Ottawa.</p>
<p>When she heard about Wainwright, Hicks said: "Oh my God, not again." Then: "I now have four more members of our club." The families of the four soldiers will receive the Memorial Cross.</p>
<p>In Wainwright, a town of about 7,000 people 210 km southeast of Edmonton, the ceremony fills the local ice rink. "It will be different this year just with the weight of what happened," Mayor Bruce Pugh said.</p>

<h2>Why it matters</h2>
<p>Canada keeps training troops for missions abroad, including the Latvia deployment. The soldiers who died at Wainwright were preparing for that mission. Their families, and every family with someone in uniform, are owed a clear account of how a fire on a closed range ended up killing four people, and what changes before the next exercise. Remembering the fallen also means getting answers for the ones lost at home.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.canada.ca/en/department-national-defence/news/2026/10/canadian-armed-forces-provides-update-on-incident-at-canadian-forces-base-wainwright.html" target="_blank" rel="noopener">National Defence: CAF update on the CFB Wainwright incident (Oct. 22, 2026)</a></li>
<li><a href="https://www.cbc.ca/news/politics/chief-of-defence-staff-wainwright-speed-of-fire-9.7393268" target="_blank" rel="noopener">CBC News: Rapid spread of fire was main factor in CFB Wainwright deaths, injuries</a></li>
<li><a href="https://www.cbc.ca/news/canada/edmonton/specialized-burn-treatments-soldiers-wainwright-military-base-fire-9.7415813" target="_blank" rel="noopener">CBC News: Specialized burn treatments deployed for injured soldiers</a></li>
<li><a href="https://www.cbc.ca/news/thenational/silver-cross-mother-2026-9.7402837" target="_blank" rel="noopener">CBC News: This year's Silver Cross Mother has a message for grieving families</a></li>
<li><a href="https://globalnews.ca/news/12144233/wainwright-remembrance-day/" target="_blank" rel="noopener">Global News / The Canadian Press: Wainwright prepares for Remembrance Day after fire</a></li>
<li><a href="https://www.ctvnews.ca/canada/article/her-daughter-died-in-training-too-now-canadas-silver-cross-mother-has-a-message-for-wainwright-families/" target="_blank" rel="noopener">CTV News: Veteran who lost daughter in training accident named National Silver Cross Mother</a></li>
</ul>
<p><em>For education only. Verify primary sources.</em></p>
`,
 },
 {
 title: "Stellantis Sells Its Brampton Plant: Ontario's Auto Assembly Jobs Are Down 37% Since 2001",
 slug: "stellantis-sells-brampton-plant-ontarios-auto-2026",
 date: "November 10, 2026",
 category: "News",
 readTime: "6 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-10.webp",
 chartType: 'bar',
 chartTitle: "Ontario motor vehicle manufacturing employment (NAICS 3361), 2015–2025 — Statistics Canada Table 14-10-0202-01",
 chartData: [
 { name: "2015", value: 35840 },
 { name: "2016", value: 37937 },
 { name: "2017", value: 38112 },
 { name: "2018", value: 38120 },
 { name: "2019", value: 37658 },
 { name: "2020", value: 30195 },
 { name: "2021", value: 31335 },
 { name: "2022", value: 32211 },
 { name: "2023", value: 31563 },
 { name: "2024", value: 28815 },
 { name: "2025", value: 29024 },
 ],
 excerpt: "Stellantis has agreed to sell its idled Brampton Assembly Plant to armoured-vehicle maker Roshel. The number the coverage leaves out: Statistics Canada counts 29,024 motor vehicle assembly payroll jobs in Ontario in 2025, down 37% from 46,062 in 2001 and 24% from 2018. And Brampton leans on manufacturing more than Ontario does: 11.9% of its workers versus 8.9%.",
 content: `
<p><strong>TL;DR:</strong> Stellantis announced on Monday, Nov. 9 that it will sell its idled Brampton Assembly Plant to Roshel, a Brampton-based maker of armoured vehicles, for an undisclosed amount. The deal is expected to close by the end of 2026. Unifor calls it the “worst-case scenario.” The number the big outlets are not using comes from Statistics Canada: Ontario had <strong>29,024</strong> motor vehicle manufacturing payroll jobs in 2025. That is down <strong>37%</strong> from 46,062 in 2001 and <strong>24%</strong> from 38,120 in 2018, and close to the series low of 28,815 in 2024. Ontario holds <strong>81.5%</strong> of Canada’s 35,593 such jobs.</p>

<h2 id="stellantis-brampton-roshel-sale">Stellantis sells the Brampton plant to Roshel</h2>
<p>Under an asset purchase agreement, Roshel will acquire the Brampton Assembly Plant and its equipment, <a href="https://media.stellantisnorthamerica.com/newsrelease.do?id=28190&mid=1" target="_blank" rel="noopener">Stellantis said in a joint release</a>. The companies will also explore working together on vehicle technologies for the defence industry. The deal still needs to meet closing conditions, including government and regulatory requirements. Stellantis said it employs more than 10,000 Canadians outside Brampton, including at Windsor Assembly Plant and Etobicoke Casting Plant.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/wARNiyJO0nE" title="Stellantis Sells Brampton as Auto Jobs Shrink" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/MB2V__dCjew" title="Which Province Holds 81.5% of Car Assembly Jobs?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>Roshel says it has deployed more than 2,500 armoured vehicles to Ukraine. Its CEO, Roman Shimonov, said the plan is a new “Centre of Excellence for advanced manufacturing.” About 700 to 1,000 laid-off Stellantis employees could return to work under Roshel, and Roshel plans to lease about one-quarter of the site back to Stellantis for automotive work, <a href="https://globalnews.ca/news/12143427/stellantis-roshel-brampton-assembly-plant-deal/" target="_blank" rel="noopener">Global News reports</a>. Shimonov told <a href="https://www.cbc.ca/news/canada/toronto/stellantis-brampton-plant-9.7415345" target="_blank" rel="noopener">CBC</a> that Roshel has a letter of intent from a major European automaker he would not name. “Our goal is to employ thousands of people and we’ll definitely give the first priority to Brampton people,” he said.</p>
<p>The plant stopped production in 2023 to retool, and more than 2,000 workers were laid off. Retooling for Jeep production began in early 2024 and was paused in early 2025. Stellantis later moved Jeep Compass production to Illinois. <a href="https://www.theglobeandmail.com/business/article-stellantis-sale-brampton-auto-plant-roshel-november-9/" target="_blank" rel="noopener">The Globe and Mail</a> reports the plant employed more than 3,000 people and covers 2.95 million square feet on 269 acres.</p>

<h2 id="unifor-and-ottawa-react">Unifor and Ottawa react</h2>
<p>Unifor national president Lana Payne called the sale an “unacceptable outcome.” She said closing and selling the plant cuts Canada’s vehicle production capacity by 10 per cent. “Once that capacity is gone, it’s often gone for good,” she told reporters. Stellantis workers in Canada voted 97.3% last month to give Unifor a strike mandate. The union represents more than 9,000 Stellantis workers in Canada. Payne said a strike remains a last resort.</p>
<p>Industry Minister Mélanie Joly said the sale does not “erase the commitment” Stellantis made to its workers. She is calling a meeting this week with Stellantis, Unifor, the Ontario government and plant representatives. Brampton Mayor Patrick Brown said Stellantis should repay public funding it received for production in the city. Stellantis said it acknowledges its obligations under the collective agreement and is prepared to negotiate a settlement with Unifor.</p>

<h2 id="by-the-numbers">By the numbers: Ontario’s auto assembly jobs</h2>
<p>Statistics Canada’s Survey of Employment, Payrolls and Hours counts payroll employees by industry. The table below shows motor vehicle manufacturing (NAICS 3361, vehicle assembly), all employees:</p>
<table>
<thead><tr><th>Year</th><th>Ontario</th><th>Canada</th><th>Ontario share</th></tr></thead>
<tbody>
<tr><td>2001</td><td>46,062</td><td>53,204</td><td>86.6%</td></tr>
<tr><td>2008</td><td>38,073</td><td>43,347</td><td>87.8%</td></tr>
<tr><td>2018</td><td>38,120</td><td>44,747</td><td>85.2%</td></tr>
<tr><td>2020</td><td>30,195</td><td>36,304</td><td>83.2%</td></tr>
<tr><td>2023</td><td>31,563</td><td>38,310</td><td>82.4%</td></tr>
<tr><td>2024</td><td>28,815</td><td>35,933</td><td>80.2%</td></tr>
<tr><td>2025</td><td><strong>29,024</strong></td><td><strong>35,593</strong></td><td><strong>81.5%</strong></td></tr>
</tbody>
</table>
<ul>
<li>Ontario’s vehicle assembly payroll was <strong>29,024</strong> in 2025, down <strong>37.0%</strong> from 2001 and <strong>23.9%</strong> from 2018.</li>
<li>Canada-wide, the count fell <strong>33.1%</strong>, from 53,204 in 2001 to 35,593 in 2025.</li>
<li>Parts plants employ more people than assembly plants. Ontario motor vehicle parts manufacturing (NAICS 3363) had <strong>61,060</strong> payroll jobs in 2025, down from 89,317 in 2001.</li>
</ul>
<p>Brampton leans on factory work more than the rest of the province. In the 2021 Census, <strong>42,495</strong> of Brampton’s <strong>355,755</strong> workers (<strong>11.9%</strong>) were in manufacturing. That compares with <strong>8.9%</strong> in Ontario and <strong>8.0%</strong> in Canada. See the full profile on our <a href="/location/brampton/">Brampton page</a>.</p>
<p>Two cautions. Statistics Canada does not publish employment for a single plant, so these figures cannot show how many Brampton workers are still counted on payroll during their paid layoff. The table has no Ontario figures for 2002 to 2007, and Statistics Canada attaches data-quality ratings to the estimates.</p>
<p>Sources: <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410020201" target="_blank" rel="noopener">Statistics Canada Table 14-10-0202-01</a> (employment by industry, annual) and the 2021 Census of Population via our <a href="/location/brampton/">Brampton page</a>. See how Canadian Data Insights uses Statistics Canada data on our <a href="/sources/">sources page</a>.</p>

<h2 id="why-it-matters-brampton-plant">Why it matters</h2>
<p>The sale shows where Canada’s auto footprint is heading. Ontario holds more than four in five of Canada’s vehicle assembly jobs, and that count is already near its lowest point in the data. Selling an assembly plant to a defence company means Brampton will build something, but not the full vehicles it once did, unless the Stellantis lease-back or Roshel’s unnamed European automaker brings that work back. For more than 2,000 laid-off workers, the details from this week’s meeting will matter more than the headline.</p>
<p>Sources: <a href="https://media.stellantisnorthamerica.com/newsrelease.do?id=28190&mid=1" target="_blank" rel="noopener">Stellantis</a> · <a href="https://www.cbc.ca/news/canada/toronto/stellantis-brampton-plant-9.7415345" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.theglobeandmail.com/business/article-stellantis-sale-brampton-auto-plant-roshel-november-9/" target="_blank" rel="noopener">The Globe and Mail</a> · <a href="https://globalnews.ca/news/12143427/stellantis-roshel-brampton-assembly-plant-deal/" target="_blank" rel="noopener">Global News</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410020201" target="_blank" rel="noopener">Statistics Canada Table 14-10-0202-01</a></p>
<p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 10, 2026. Canadian Data Insights is for education only, not investment or legal advice.</em></p>
 `,
 },
 {
 title: "Gun Ban at the Supreme Court: Firearm Homicides Fell to 221 in 2025, the Fewest Since 2015",
 slug: "gun-ban-supreme-court-firearm-homicides-fell-2026",
 date: "November 9, 2026",
 category: "News",
 readTime: "6 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-09.webp",
 chartType: 'bar',
 chartTitle: "Firearm homicide victims in Canada, 2015–2025 — Statistics Canada Table 35-10-0170-01",
 chartData: [
 { name: "2015", value: 181 },
 { name: "2016", value: 223 },
 { name: "2017", value: 267 },
 { name: "2018", value: 253 },
 { name: "2019", value: 264 },
 { name: "2020", value: 280 },
 { name: "2021", value: 299 },
 { name: "2022", value: 346 },
 { name: "2023", value: 297 },
 { name: "2024", value: 288 },
 { name: "2025", value: 221 },
 ],
 excerpt: "The Supreme Court of Canada hears the challenge to Ottawa’s 2020 assault-style firearms ban on Nov. 9 and 10. Coverage focuses on cabinet’s legal power and buyback dollars. The number it leaves out: Statistics Canada counts 221 firearm homicide victims in 2025, the fewest since 2015 and 36% below the 2022 peak of 346. Handguns were used in 112 of them, rifles or shotguns in 70.",
 content: `
<p><strong>TL;DR:</strong> The Supreme Court of Canada is hearing four appeals against the federal government’s May 2020 ban on assault-style firearms on Monday, Nov. 9 and Tuesday, Nov. 10. The Globe and Mail calls it the biggest hearing at the top court this fall. The court will decide whether cabinet had the power to ban the guns by regulation. The number the big outlets are not using comes from Statistics Canada: police reported <strong>221 firearm homicide victims in 2025</strong>. That is the <strong>fewest since 2015</strong>, down <strong>23.3%</strong> from 288 in 2024 and <strong>36.1%</strong> from the 2022 peak of 346. Handguns were used in <strong>112</strong> of those homicides and rifles or shotguns in <strong>70</strong>.</p>

<h2 id="supreme-court-firearms-ban-hearing">The firearms ban reaches the Supreme Court</h2>
<p>In May 2020, the federal government prohibited the use, sale and importation of 1,500 firearms models and variants, including the AR-15 and Ruger Mini-14, <a href="https://www.winnipegfreepress.com/canada/2026/11/09/in-the-news-today-gun-ban-court-fight-osap-pause-b-c-storms-laboratory-fined" target="_blank" rel="noopener">The Canadian Press reported on Nov. 9</a>. Ottawa used regulatory powers rather than legislation. It increased the list to more than 2,500 types of firearms in late 2024 and early 2025, according to <a href="https://www.theglobeandmail.com/canada/article-gun-users-battle-ottawas-firearms-ban-at-supreme-court/" target="_blank" rel="noopener">The Globe and Mail</a> (David Ebner). Opponents lost in the Federal Court and the Federal Court of Appeal. A Federal Court judge dismissed a request to strike down the ban in October 2023. The Supreme Court agreed in March to hear the appeals.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/P_z8EhGAXQE" title="Supreme Court Weighs Gun Ban as Homicides Fall" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/iLPRiWv93Jk" title="Handguns or Rifles? What StatsCan Counted" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>According to the <a href="https://www.scc-csc.ca/cases-dossiers/hearings-audiences/scheduled-prevues/41858-41859-41860-41861/" target="_blank" rel="noopener">Supreme Court’s counsel sheet</a>, four cases are being heard together: Christine Generoux et al., the Canadian Coalition for Firearm Rights et al., Michael John Doherty et al., and Jennifer Eichenberg et al., all against the Attorney General of Canada. On day one, the appellants and the federal government each get 90 minutes. Day two is for interveners, including the attorneys general of Ontario, Saskatchewan and Alberta, with 10 minutes each. The court is not expected to rule at the hearing. A judgment will come later.</p>
<p>The Globe reports that several self-represented litigants will argue without a lawyer, including Generoux, from Ottawa. “Sport shooting is destroyed and hunting disrupted,” she stated in her filing. The Canadian Coalition for Firearm Rights argued the regulations were too vague to be within Ottawa’s powers. It also argued that mass shootings are rare in Canada and most high-profile shootings involve illegal guns. Five other gun groups and the provinces of Alberta, Saskatchewan and Ontario also oppose the ban. Alberta’s filing said Ottawa criminalized firearms ownership “at the stroke of a pen” for more than 100,000 Canadians licensed to own such guns. Ontario stated: “The regulations are unconstitutional.”</p>
<p>Ottawa’s response began by listing mass shootings in which killers used assault-style firearms, including Portapique, N.S., in 2020, École Polytechnique in 1989 and the Quebec City mosque in 2017. It argues Parliament has long given cabinet broad discretion to prohibit firearms in the interest of public safety, and that the ban “was reasonable and justified by the serious public safety concerns these firearms pose.” The Canadian Coalition for Gun Control is the only intervener explicitly backing Ottawa, the Globe reports.</p>

<h2 id="buyback-and-amnesty">What happens to the guns: buyback and amnesty</h2>
<p>An amnesty protects owners of the prohibited firearms until <strong>90 days after the Supreme Court rules</strong>. <a href="https://www.canada.ca/en/public-safety-canada/campaigns/firearms-buyback.html" target="_blank" rel="noopener">Public Safety Canada</a> says the amnesty orders for the 2020, 2024 and 2025 prohibitions now expire on that timeline. The declaration period for individuals has ended, and collection, deactivation and compensation were expected to run from spring to early fall 2026. The business program has closed. “While participating in the program is voluntary, compliance with the law is not,” the department says.</p>
<p>As of mid-2026, the federal government had paid businesses <strong>$96 million</strong> for about <strong>74,000</strong> guns, an average of about <strong>$1,300</strong> per weapon, the Globe reports.</p>

<h2 id="by-the-numbers">By the numbers: firearm homicides in Canada</h2>
<p>Statistics Canada’s Homicide Survey counts homicide victims by the type of firearm used. Its latest data, released July 22, 2026, cover 2025:</p>
<table>
<thead><tr><th>Year</th><th>Firearm homicide victims</th><th>Handgun</th><th>Rifle or shotgun</th><th>Share of all homicides</th></tr></thead>
<tbody>
<tr><td>2015</td><td>181</td><td>102</td><td>62</td><td>30.4%</td></tr>
<tr><td>2020</td><td>280</td><td>138</td><td>86</td><td>37.9%</td></tr>
<tr><td>2021</td><td>299</td><td>171</td><td>81</td><td>39.2%</td></tr>
<tr><td>2022</td><td><strong>346</strong> (peak)</td><td>218</td><td>79</td><td>40.0%</td></tr>
<tr><td>2023</td><td>297</td><td>169</td><td>75</td><td>38.6%</td></tr>
<tr><td>2024</td><td>288</td><td>162</td><td>99</td><td>37.5%</td></tr>
<tr><td>2025</td><td><strong>221</strong></td><td><strong>112</strong></td><td><strong>70</strong></td><td><strong>34.5%</strong></td></tr>
</tbody>
</table>
<ul>
<li><strong>221</strong> firearm homicide victims in 2025 is the lowest count since 2015 (181).</li>
<li>That is down <strong>23.3%</strong> from 2024 (288) and <strong>36.1%</strong> from the 2022 peak (346).</li>
<li>Handguns accounted for <strong>60.9%</strong> of 2025 firearm homicides where the gun type was known; rifles or shotguns for <strong>38.0%</strong>. In 37 cases the type was unknown.</li>
<li>Canada recorded <strong>672</strong> homicide victims of all kinds in 2025, down from 797 in 2024 (Table 35-10-0069-01).</li>
</ul>
<p>Two cautions. First, Statistics Canada does not separate the banned “assault-style” models from other rifles and shotguns, so these numbers cannot show how often banned guns were used. Second, the data show <em>that</em> firearm homicides fell, not <em>why</em>. They do not prove or disprove that the ban worked. Homicides are counted in the year police report them, and “share of all homicides” excludes cases where the cause of death is unknown.</p>
<p>Sources: <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510017001" target="_blank" rel="noopener">Statistics Canada Table 35-10-0170-01</a> (homicide victims by type of firearm) and <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510006901" target="_blank" rel="noopener">Table 35-10-0069-01</a> (homicide victims by method). See how Canadian Data Insights uses Statistics Canada data on our <a href="/sources/">sources page</a>.</p>

<h2 id="why-it-matters-firearms-ban">Why it matters</h2>
<p>The legal question is narrow: whether cabinet could ban more than 1,500 models (now more than 2,500) by regulation instead of through a law passed by Parliament. The stakes are broad. Whatever the court decides, the 90-day amnesty clock starts with its ruling. The data add a backdrop that rarely appears in the debate. Firearm homicides are down to 221, the fewest since 2015, and handguns, not rifles or shotguns, still account for most of them.</p>
<p>Sources: <a href="https://www.theglobeandmail.com/canada/article-gun-users-battle-ottawas-firearms-ban-at-supreme-court/" target="_blank" rel="noopener">The Globe and Mail</a> · <a href="https://www.winnipegfreepress.com/canada/2026/11/09/in-the-news-today-gun-ban-court-fight-osap-pause-b-c-storms-laboratory-fined" target="_blank" rel="noopener">The Canadian Press</a> · <a href="https://www.scc-csc.ca/cases-dossiers/hearings-audiences/scheduled-prevues/41858-41859-41860-41861/" target="_blank" rel="noopener">Supreme Court of Canada counsel sheet</a> · <a href="https://www.canada.ca/en/public-safety-canada/campaigns/firearms-buyback.html" target="_blank" rel="noopener">Public Safety Canada</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510017001" target="_blank" rel="noopener">Statistics Canada Table 35-10-0170-01</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3510006901" target="_blank" rel="noopener">Statistics Canada Table 35-10-0069-01</a></p>
<p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 9, 2026. Canadian Data Insights is for education only, not legal advice. Firearm owners should confirm their obligations with Public Safety Canada or the RCMP.</em></p>
 `,
 },
 {
 title: "Quebec Ends Universal Free Flu Shots: 7,046,190 Residents Under 65 Lose Automatic Coverage",
 slug: "quebec-ends-universal-free-flu-shots-7046190-2026",
 date: "November 8, 2026",
 category: "News",
 readTime: "6 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-08.webp",
 chartType: 'bar',
 chartTitle: "Quebec population on July 1, 2026 — Statistics Canada Table 17-10-0005-01",
 chartData: [
 { name: "Under 65", value: 7046190 },
 { name: "65 and older", value: 2020924 },
 ],
 excerpt: "Quebec is the only Canadian province that no longer offers free flu shots to everyone, as cases run about five times higher than last year at this time. Outlets have not quantified who lost automatic coverage: Statistics Canada counts 7,046,190 Quebecers under 65 on July 1, 2026 — 77.7% of the province. They are no longer automatically eligible (exceptions include chronic conditions, pregnancy, health-care workers, certain residences and household contacts). Another 2,020,924 residents aged 65 and older still qualify by age.",
 content: `
<p><strong>TL;DR:</strong> Quebec has returned to a pre-pandemic, risk-based flu-shot program and is now the only Canadian province that does not offer free flu shots to everyone, <a href="https://www.cbc.ca/news/canada/montreal/quebec-flu-shots-9.7412417" target="_blank" rel="noopener">CBC News reported on Nov. 8</a>. Infectious disease physician Dr. Don Vinh told CBC cases are about <strong>five times higher</strong> than last year at this time — a rise he said is likely <em>not</em> caused by the policy shift — and that people who pay out of pocket face a bill of <strong>$30 to $60</strong>. The number the big outlets are not using: Statistics Canada counts <strong>7,046,190 Quebecers under 65</strong> on July 1, 2026 — <strong>77.7%</strong> of the province’s 9,067,114 residents — who are no longer automatically eligible for a free shot. That is not the same as saying all of them must pay. Another <strong>2,020,924</strong> Quebecers aged 65 and older (22.3% of the province, versus 20.0% of Canada) still qualify by age.</p>

<h2 id="quebec-flu-shots-not-universal">Quebec is the only province without free flu shots for everyone</h2>
<p>This fall, Quebec stopped providing free flu shots to everyone and returned to the risk-based model it used before the pandemic (CBC News, Hayley Carolan, posted Nov. 8, 2026, 4:00 a.m. EST). During the pandemic the province offered free flu vaccines to everyone as an “exceptional” measure; CBC notes it also stopped paying for everyone’s COVID-19 vaccines last year.</p>
<div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/Oov4k-H78ew" title="7 Million Quebecers Lost Automatic Flu Coverage" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/qRdtdEh89fU" title="The Only Quebecers Covered by Age Alone" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p>The Globe and Mail reported the policy change on Sept. 4, 2026 (Tu Thanh Ha and Alanna Smith): other provinces reached by the Globe said they were still maintaining flu-shot coverage, typically offering the vaccine free to everyone six months of age and older. Quebec’s Health Department told the Globe the decision relied on guidance from the province’s immunization committee (CIQ). Department spokesman Émile Giard said that in recent years, “particularly during the pandemic, the decision was made to offer free vaccination to everyone,” and that “this year marks a change so that the vaccination program reflects the recommendations of the CIQ.” The <a href="https://montrealgazette.com/news/provincial-news/quebec-no-longer-offering-free-flu-vaccines-to-everyone/" target="_blank" rel="noopener">Montreal Gazette</a> (Abby McLaughlin, Sept. 30, 2026) quoted Health Ministry spokesperson Marie-Christine Patry using the same wording. The Globe also reported that an 11-page interim CIQ scientific opinion released in April recommended harmonizing the criteria for Quebec’s flu and COVID-19 vaccination programs, citing an interest in synchronizing the fall campaigns “to increase coverage, facilitate planning and reduce costs.”</p>
<p>Vinh, of the McGill University Health Centre, told CBC the out-of-pocket cost creates “an equity barrier to people who have to pay out of pocket, $30 to $60 for a flu shot.” In an earlier Globe and Mail report (Oct. 2, 2026), Marilie Beaulieu-Gravel of the Association québécoise des pharmaciens propriétaires said people who do not qualify can expect to pay between $30 and $40. Quebec’s <a href="https://www.quebec.ca/en/health/advice-and-prevention/vaccination/flu-vaccine" target="_blank" rel="noopener">official flu-vaccine page</a> (last updated Oct. 13, 2026) does not publish a price; it tells people to contact a pharmacy or medical clinic.</p>
<p>CBC summarized free coverage this year as: people aged 65 and older; people aged 6 months and older with certain chronic conditions; residents of CHSLDs, senior housing, intermediate care facilities for seniors, or private senior residences; pregnant people at 13 weeks or more; health-care workers; and people living in the same household as those groups. Quebec’s official page lists the same core groups in more detail — including pregnant people with certain chronic diseases at any stage, or who are healthy and at 13 weeks or more; residents of CHSLDs, Elders’ Houses, RI-SAPA intermediate resources, RPAs and similar communal settings; health-care staff; and household relatives or informal caregivers of a child under 6 months, a person aged 75 or older, a resident of those settings, a pregnant person, or a person living with certain chronic diseases. The page says a health professional can help if someone is unsure.</p>
<p>Canada’s National Advisory Committee on Immunization (NACI) recommends the flu vaccine for all children from six months to under five years old. CBC reported that Quebec only pays for children with certain chronic conditions.</p>
<p>Vinh told CBC flu cases are around five times higher than last year at this time, but that this is not likely linked to the change in vaccination strategy. He said the season started earlier, and that increased travel and climate change — which can affect how viruses mutate — could also be factors. Limiting funding to higher-risk groups, he said, is “an administrative decision, not a medical one.” National and international committees, he said, agree that people aged six months and older benefit from the flu vaccine. He warned the policy could discourage vaccination, that some eligible people might not realize they qualify, and that illness uses health-care resources and leads to missed school and work.</p>
<p>Quebec’s public health institute told CBC the idea is to decrease hospitalization by vaccinating more people in higher-risk groups. It said young adults with chronic disease in Quebec have a vaccination rate of less than 50 per cent, and that its priority is more initiatives to reach this group, without specifying how. The health ministry told CBC that universal programs do not necessarily mean more people get vaccinated, and that the goal is not to eliminate flu cases but to prevent serious complications, hospitalization and death. The institute said a risk-based strategy could prevent more hospitalizations than a universal one.</p>
<p>Dr. Jesse Papenburg, a pediatric infectious disease specialist at the Montreal Children’s Hospital and president of the committee that makes Quebec’s vaccine recommendations — not speaking on behalf of the group — told CBC it is still too early to know whether there will be more cases overall this year or a shift in the usual timeline. Quebec is an outlier in Canada, he said, but some European countries use targeted approaches. “It’s about making sure that we’re using our health-care resources in an efficient way, in a cost-effective way,” he said. The health ministry told CBC that vulnerable people should get their shots before the holiday season, and that flu, COVID-19 and RSV vaccines can be given in the same appointment.</p>

<h2 id="by-the-numbers">By the numbers: who lost automatic coverage</h2>
<p>Coverage says Quebec is the only province without universal free flu shots, and that cases are about five times higher than last year at this time. Statistics Canada lets us put a count on the population that is no longer automatically covered by age — and on the preschool ages closest to the group NACI flags as particularly important:</p>
<table>
<thead><tr><th>Measure</th><th>Figure</th></tr></thead>
<tbody>
<tr><td>Quebec population, July 1, 2026</td><td>9,067,114</td></tr>
<tr><td>Quebec aged 65 and older (still automatically eligible by age)</td><td><strong>2,020,924</strong> (22.3%)</td></tr>
<tr><td>Quebec under 65 (no longer automatically eligible)</td><td><strong>7,046,190</strong> (77.7%)</td></tr>
<tr><td>Canada aged 65 and older, July 1, 2026</td><td>8,378,381 of 41,798,407 (20.0%)</td></tr>
<tr><td>Quebec aged 65 and older, July 1, 2025</td><td>1,962,813</td></tr>
<tr><td>Quebec aged 65 and older, July 1, 2024</td><td>1,905,282</td></tr>
<tr><td>Quebec change in 65-and-older population, 2025 to 2026</td><td>+58,111 (+3.0%)</td></tr>
<tr><td>Quebec children aged 0 (under 1 year), July 1, 2026</td><td>78,176</td></tr>
<tr><td>Quebec children aged 1</td><td>77,535</td></tr>
<tr><td>Quebec children aged 2</td><td>79,271</td></tr>
<tr><td>Quebec children aged 3</td><td>82,309</td></tr>
<tr><td>Quebec children aged 4</td><td>88,875</td></tr>
<tr><td>Quebec children aged 1 to 4 combined</td><td>327,990</td></tr>
<tr><td>Quebec children aged 0 to 4</td><td>406,166</td></tr>
</tbody>
</table>
<p>Under-65 Quebecers are no longer <em>automatically</em> covered. Many still qualify — including people with certain chronic conditions, pregnant people (from 13 weeks if otherwise healthy), health-care workers, residents of listed senior-care settings, and specified household contacts or caregivers. The 7,046,190 figure is the age-based upper bound of who lost automatic eligibility, not a count of people who must pay.</p>
<p>The 0-to-4 totals are the closest published Statistics Canada ages to NACI’s “six months to under five years” group. They are not an exact match: age 0 includes infants under six months, who are not recommended for the flu vaccine, and the table has no “6 months to 4 years” bin.</p>
<p>Sources: Statistics Canada Table 17-10-0005-01 (population estimates on July 1, by age and gender). The table’s reference date appears as 2026-01-01; the underlying raw period is July 1, 2026. <a href="https://canadiandatainsights.com/location/quebec/" target="_blank" rel="noopener">Canadian Data Insights’ Quebec profile</a>, based on the 2021 Census, reports a provincial population of 8,501,833 (up 4.1% from 8,164,361 in 2016), including 422,980 children aged 0 to 4. That Census count is a different vintage from the July 1, 2026 estimates above.</p>

<h2 id="why-it-matters-quebec-flu">Why the under-65 count matters</h2>
<p>More than seven million Quebecers under 65 are no longer automatically offered a free flu shot, in the only province that has dropped universal coverage, while a physician at the MUHC is telling CBC that cases are already about five times higher than last year at this time. Vinh argues the funding limit is an administrative choice, not a medical one, and that eligible people may not realize they still qualify. Quebec’s public health institute and health ministry counter that a targeted program can focus resources on people at highest risk of hospitalization and death — including young adults with chronic disease, whose vaccination rate the institute put at less than 50 per cent.</p>
<p>Those are policy arguments. The unused number is simpler: 7,046,190 residents under 65 have lost automatic coverage, 2,020,924 aged 65 and older still have it by age, and the closest published count of preschool-age children — the group NACI says is particularly important to vaccinate — is 78,176 children aged 0 (under 1 year) plus 327,990 children aged 1 to 4.</p>
<p>Sources: <a href="https://www.cbc.ca/news/canada/montreal/quebec-flu-shots-9.7412417" target="_blank" rel="noopener">CBC News (Hayley Carolan)</a> · <a href="https://www.theglobeandmail.com/canada/article-quebec-will-not-administer-free-flu-shots-this-fall/" target="_blank" rel="noopener">The Globe and Mail (Sept. 4, 2026)</a> · <a href="https://www.theglobeandmail.com/canada/article-quebec-lose-flu-shot-coverage-vaccine-covid-19/" target="_blank" rel="noopener">The Globe and Mail (Oct. 2, 2026)</a> · <a href="https://montrealgazette.com/news/provincial-news/quebec-no-longer-offering-free-flu-vaccines-to-everyone/" target="_blank" rel="noopener">Montreal Gazette</a> · <a href="https://www.quebec.ca/en/health/advice-and-prevention/vaccination/flu-vaccine" target="_blank" rel="noopener">Gouvernement du Québec, Flu vaccination</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000501" target="_blank" rel="noopener">Statistics Canada Table 17-10-0005-01</a> · <a href="https://canadiandatainsights.com/location/quebec/" target="_blank" rel="noopener">CDI Quebec profile</a></p>
<p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 8, 2026. Canadian Data Insights is for education only, not medical advice. This is not a substitute for advice from a qualified health professional. Eligibility, timing and cost can change; verify them with Quebec public-health sources, the official flu-vaccine page, or your health-care provider.</em></p>
 `,
 },

 {
 title: "Budget 2026's 'RRSP-for-Life': 449,576 Canadians Turn 71 This Year",
 slug: "budget-2026s-rrsp-life-449576-canadians-turn",
 date: "November 7, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-07.webp",
 chartType: 'bar',
 chartTitle: "Canadians aged 71 on July 1 — Statistics Canada Table 17-10-0005-01",
 chartData: [
 { name: "2024", value: 411125 },
 { name: "2025", value: 430797 },
 { name: "2026", value: 449576 },
 ],
 excerpt: "Budget 2026 proposes an 'RRSP-for-life' that ends the forced RRSP-to-RRIF conversion at 71. Outlets say 'hundreds of thousands' a year are affected — StatsCan counts 449,576 Canadians aged 71 this year, up 9.4% in two years. But only 21% of tax filers contributed to an RRSP in 2023.",
 content: `
<p><strong>TL;DR:</strong> Budget 2026 proposes merging the RRSP and RRIF into a single <strong>"RRSP-for-life"</strong>, which the budget says "would eliminate the need for individuals to convert their RRSP to a RRIF at age 71." Minimum withdrawals stay, contributions still stop at 71, and a consultation runs to <strong>Jan. 8, 2027</strong>. The number the big outlets aren't using: Statistics Canada counts <strong>449,576 Canadians aged 71</strong> on July 1, 2026 — up <strong>9.4%</strong> from 411,125 in 2024 — with <strong>462,003</strong> aged 70 right behind them. But only <strong>21% of tax filers</strong> (6.35 million of 29.97 million) made an RRSP contribution in 2023.</p>

 <h2 id="budget-2026-rrsp-for-life">What Budget 2026 proposes for RRSPs</h2>
 <p>Finance Minister François-Philippe Champagne tabled Budget 2026 on Nov. 5. Today, Canadians must cash out their RRSP, buy an annuity, or convert it to a Registered Retirement Income Fund (RRIF) by the end of the year they turn 71. The budget proposes folding the core features of the two accounts into one plan that stays open for life.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/a41JnpN86qk" title="The RRSP Rule 449,576 Canadians Face" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/-saduYdsld8" title="Only 21% of Filers Fund an RRSP" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <ul>
 <li><strong>No forced conversion:</strong> the RRSP would no longer have to become a RRIF at 71 (Budget 2026, quoted by Global News; Investment Executive).</li>
 <li><strong>Minimum withdrawals stay:</strong> holders would still have to withdraw a minimum share each year, based on life expectancy (CBC News; Investment Executive).</li>
 <li><strong>No new contribution years:</strong> contributions still end in the year you turn 71, the Finance Minister's press secretary confirmed to CBC.</li>
 <li><strong>Successor holder:</strong> a surviving spouse or common-law partner could become a "successor holder", with simpler tax-free transfers to qualified survivors (CBC; Investment Executive).</li>
 <li><strong>Timing:</strong> a Finance Canada consultation runs until <strong>Jan. 8, 2027</strong>. Nothing changes until legislation passes; CIBC's Jamie Golombek expects it could take years (CBC; Global News).</li>
 <li><strong>2026 contribution limit:</strong> 18% of 2025 earned income, up to <strong>$33,810</strong> (CBC).</li>
 </ul>

 <h2 id="by-the-numbers">By the numbers: who the change actually touches</h2>
 <p>Coverage says the conversion is paperwork for "hundreds of thousands" every year. Statistics Canada lets us put an exact count on it — and on how many Canadians use RRSPs at all:</p>
 <table>
 <thead><tr><th>Measure</th><th>Figure</th></tr></thead>
 <tbody>
 <tr><td>Canadians aged 71, July 1, 2024</td><td>411,125</td></tr>
 <tr><td>Canadians aged 71, July 1, 2025</td><td>430,797</td></tr>
 <tr><td>Canadians aged 71, July 1, 2026</td><td><strong>449,576</strong> (+9.4% vs 2024)</td></tr>
 <tr><td>Canadians aged 70, July 1, 2026 (next year's cohort)</td><td>462,003</td></tr>
 <tr><td>Canadians aged 65+, July 1, 2026</td><td>8,378,381 (20.0% of 41.8 million)</td></tr>
 <tr><td>Tax filers with RRSP contributions, 2023</td><td>6,350,070 of 29,965,100 (21%)</td></tr>
 <tr><td>Total RRSP contributions, 2023</td><td>$55.73 billion</td></tr>
 <tr><td>Median RRSP contribution, 2023</td><td>$4,000</td></tr>
 <tr><td>Average age of RRSP contributors, 2023</td><td>46</td></tr>
 <tr><td>Share of contributors aged 65+, 2023</td><td>7% (11% of contribution dollars)</td></tr>
 </tbody>
 </table>
 <p>By province, the 71-year-old cohort on July 1, 2026 is largest in Ontario (166,319), Quebec (107,760), British Columbia (64,627) and Alberta (46,523), followed by Manitoba (14,805), Nova Scotia (13,784), Saskatchewan (13,285), New Brunswick (11,439), Newfoundland and Labrador (7,966) and P.E.I. (2,114).</p>
 <p>Sources: Statistics Canada Table 17-10-0005-01 (population estimates on July 1, by age) and Table 11-10-0044-01 (tax filers with RRSP contributions, 2023 tax year). Not everyone aged 71 holds an RRSP; the cohort is the upper bound of who faces the age-71 deadline this year.</p>

 <h2 id="why-it-matters-rrsp-for-life">Why the cohort size matters</h2>
 <p>The age-71 deadline arrives for a bigger group every year: nearly 450,000 Canadians this year and more than 460,000 next. Removing a forced account switch for that many people — and letting a surviving spouse simply take over the plan — is real relief for families and for the banks that chase every client turning 71.</p>
 <p>But the reform is a convenience fix for people who already saved. Only about one in five tax filers put money into an RRSP in 2023, and CPA Canada's Li Zhang told CBC that only 33 to 37 per cent of Canadians have access to a pension. For seniors without registered savings, "RRSP-for-life" changes nothing. The withdrawal minimums — and the tax that comes with them — also stay.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/business/rrsp-for-life-9.7412568" target="_blank" rel="noopener">CBC News (Jeff Lagerquist)</a> · <a href="https://globalnews.ca/news/12139983/budget-2026-rrsp-for-life/" target="_blank" rel="noopener">Global News (Uday Rana)</a> · <a href="https://www.investmentexecutive.com/news/economy/budget-2026/budget-proposes-rrsp-for-life-eliminating-need-to-convert-to-rrif/" target="_blank" rel="noopener">Investment Executive</a> · <a href="https://budget.canada.ca/2026/report-rapport/pdf/budget-2026.pdf" target="_blank" rel="noopener">Budget 2026</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000501" target="_blank" rel="noopener">Statistics Canada Table 17-10-0005-01</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110004401" target="_blank" rel="noopener">Statistics Canada Table 11-10-0044-01</a></p>
 <p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 7, 2026. Canadian Data Insights is for education only, not financial or tax advice. Verify primary sources.</em></p>
 `,
 },

 {
 title: "Canada Spends $665 Per Capita on Defence. Budget 2026 Charts $157B by 2030",
 slug: "canada-spends-665-per-capita-defence-budget-2026",
 date: "November 6, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-06.webp",
 chartType: 'bar',
 chartTitle: "Defence spending per capita, 2024 (CAD) — Statistics Canada CCOFOG",
 chartData: [
 { name: "CGG defence", value: 665 },
 { name: "Federal defence", value: 676 },
 { name: "Federal military", value: 620 },
 ],
 excerpt: "Budget 2026 charts a path to ~$157 billion a year on defence by 2030 (4%+ of GDP) and 5% by 2035. StatsCan already puts consolidated defence at $665 per Canadian in 2024 — the baseline outlets aren't pairing with that path.",
 content: `

 <p><strong>TL;DR:</strong> Budget 2026 charts a path to slightly more than <strong>4% of GDP on defence</strong> — about <strong>$157 billion a year by 2030</strong> — and toward NATO's <strong>5% by 2035</strong>. By 2030-31 that means <strong>$99.2 billion</strong> in direct military spending plus <strong>$58.3 billion</strong> for defence infrastructure. The number the big outlets aren't putting next to that path: Statistics Canada already puts consolidated Canadian defence at <strong>$665 per capita in 2024</strong> (+13.3% from $587), and federal defence at <strong>$676</strong> (military defence <strong>$620</strong> of that).</p>

 <h2 id="federal-budget-2026-defence-spending">What Budget 2026 says on defence</h2>
 <p>Finance Minister François-Philippe Champagne tabled Budget 2026 — titled <em>Masters of our destiny</em> — on Nov. 5 under Prime Minister Mark Carney. Canada.ca Key Measures says the plan builds on Canada's achievement of NATO's 2% of GDP defence target and puts the country "on track to spend 4% of GDP on defence this decade and reach 5% of GDP by 2035," with investments in the Defence Industrial Strategy and the Defence Drone Initiative.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/wazdm_5FbVk" title="Canada Already Spends $665 on Defence" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/VBM8aVzZY9c" title="Per Capita Defence Rose 13% Last Year" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <ul>
 <li><strong>2030 path:</strong> slightly more than 4% of GDP — roughly <strong>$157 billion</strong> annually by the end of the decade (CBC News, Murray Brewster).</li>
 <li><strong>2030-31 split:</strong> direct military spending <strong>$99.2 billion</strong> + defence infrastructure <strong>$58.3 billion</strong> (CBC).</li>
 <li><strong>Near term:</strong> ongoing budget year direct <strong>$75 billion</strong> + infrastructure <strong>$50 billion</strong>; 2027-28 direct <strong>$89 billion</strong> + infrastructure <strong>$52 billion</strong> (CBC).</li>
 <li><strong>NATO frame:</strong> 5% of GDP by 2035 (3.5% military + 1.5% defence-related); 2029 is the review year (CBC).</li>
 <li><strong>Defence Drone Initiative:</strong> <strong>$2.3 billion over five years</strong>, starting next year (CBC).</li>
 <li><strong>Operation REASSURANCE:</strong> Canada.ca Key Measures provides <strong>$7.6 billion over five years</strong> to extend and expand Canada's largest overseas mission on NATO's Eastern Flank. CBC, citing the Defence Department's annual budget, puts a <strong>$7.1 billion</strong> figure on the extended Latvia mission — prefer the Canada.ca figure; the two are not reconciled here.</li>
 <li><strong>Equipment:</strong> references already-planned purchases of up to 12 submarines, airborne early warning jets, armoured vehicles and drones; light on other equipment detail (CBC).</li>
 </ul>
 <p>Associated Press reports the budget includes about <strong>$142.1 billion CAD</strong> in multiyear spending and tax breaks. Broader Budget 2026 measures (housing, groceries top-up, critical minerals, electricity) are context only — this deep-dive is the defence path.</p>

 <h2 id="by-the-numbers">By the numbers: StatsCan defence per capita vs the budget path</h2>
 <p>Statistics Canada's Canadian Classification of Functions of Government (CCOFOG) release for 2024 puts today's baseline in dollars per Canadian — the comparison outlets are not leading with:</p>
 <table>
 <thead><tr><th>Measure</th><th>Figure</th></tr></thead>
 <tbody>
 <tr><td>Consolidated CGG defence per capita, 2024</td><td>$665 (+13.3% from $587)</td></tr>
 <tr><td>Federal defence per capita, 2024</td><td>$676</td></tr>
 <tr><td>— of which military defence</td><td>$620</td></tr>
 <tr><td>Budget path ≈4% of GDP by end of decade</td><td>~$157 billion / year</td></tr>
 <tr><td>2030-31 direct military</td><td>$99.2 billion</td></tr>
 <tr><td>2030-31 defence infrastructure</td><td>$58.3 billion</td></tr>
 <tr><td>Ongoing year: direct + infrastructure</td><td>$75B + $50B</td></tr>
 <tr><td>2027-28: direct + infrastructure</td><td>$89B + $52B</td></tr>
 <tr><td>Defence Drone Initiative</td><td>$2.3B / 5 years</td></tr>
 <tr><td>Operation REASSURANCE (Canada.ca)</td><td>$7.6B / 5 years</td></tr>
 </tbody>
 </table>
 <p>Sources for the per-capita rows: Statistics Canada The Daily (Nov. 27, 2025), Table 1 consolidated per capita CCOFOG 2024, and Overview infographic 11-627-M2025056. Federal defence rows are unconsolidated federal government data.</p>

 <h2 id="why-it-matters-defence-path">Why the per-capita baseline matters</h2>
 <p>A climb to four-plus per cent of GDP is a fiscal choice measured in hundreds of billions. Starting from <strong>$665 per Canadian</strong> in consolidated defence (and <strong>$676</strong> federally) makes the scale of that climb concrete — without inventing a reconciliation between per-capita accounting and the budget's cash path.</p>
 <p>Analysts quoted by CBC are already asking whether fiscal pressure and the 2029 NATO review will hold the line after 2030, and whether the Defence Department can spend the money fast enough that it does not become a tempting offset for other priorities. Execution — submarines, AEW jets, drones, Latvia — will decide whether the path on paper becomes kit in the field.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/politics/defence-budget-military-nato-trump-9.7411329" target="_blank" rel="noopener">CBC News (Murray Brewster)</a> · <a href="https://www.canada.ca/en/department-finance/news/2026/11/budget-2026-key-measures.html" target="_blank" rel="noopener">Canada.ca Budget 2026 Key Measures</a> · <a href="https://apnews.com/article/canada-budget-carney-trump-1ec6134771fbeaea75552415b1bab8c9" target="_blank" rel="noopener">Associated Press</a> · <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/251127/dq251127b-eng.htm" target="_blank" rel="noopener">Statistics Canada The Daily</a> · <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/251127/t001b-eng.htm" target="_blank" rel="noopener">StatsCan Table 1</a> · <a href="https://www150.statcan.gc.ca/n1/pub/11-627-m/11-627-m2025056-eng.htm" target="_blank" rel="noopener">StatsCan Overview 11-627-M</a> · <a href="https://budget.canada.ca/2026/report-rapport/pdf/budget-2026.pdf" target="_blank" rel="noopener">Budget 2026 PDF</a></p>
 <p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 6, 2026. Canadian Data Insights is for education only. Verify primary sources.</em></p>
 `,
 },

 {
 title: "Sherritt Lays Off 47% of Canadian Staff. Canada Has Only Three Nickel Refineries",
 slug: "sherritt-lays-off-47-canadian-staff-canada-2026",
 date: "November 5, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-05.webp",
 chartType: 'bar',
 chartTitle: "Canada cobalt production 2024 (tonnes), Natural Resources Canada",
 chartData: [
 { name: "Refined cobalt", value: 5920 },
 { name: "Mine cobalt", value: 3351 },
 ],
 excerpt: "Sherritt is temporarily laying off about 280 employees — 47% of its Canadian workforce — for ~90 days while Fort Saskatchewan refining stays idle. Canada refined 5,920 tonnes of cobalt in 2024 at just three plants, and Fort Saskatchewan is one of them.",
 content: `
<p><strong>TL;DR:</strong> Sherritt International is temporarily laying off about <strong>280 employees — 47% of its Canadian workforce</strong> — for roughly 90 days while its Fort Saskatchewan, Alta., nickel and cobalt refinery stays idle. The plant stopped refining on June 22, 2026 after Cuban feed ran out under expanded U.S. sanctions. The number the big outlets aren't putting next to the layoff count: Canada refined only <strong>5,920 tonnes of cobalt in 2024</strong> at <strong>three</strong> refineries, and Fort Saskatchewan is one of them. Nickel mine production was <strong>125,364 tonnes</strong> (fourth globally) and nickel-related exports were <strong>$4.5 billion</strong>.</p>

 <h2 id="sherritt-fort-saskatchewan-layoffs">What Sherritt announced</h2>
 <p>On Nov. 4, Toronto-based Sherritt International Corp. (TSX:S) said it will temporarily lay off approximately 280 employees — 47% of its Canadian staff — as it preserves liquidity and works to restore metals refining at Fort Saskatchewan (Sherritt; The Canadian Press). The company expects the layoffs to last about 90 days, with earlier recalls possible if refining restarts.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/fM2bWnJZoDc" title="Why Sherritt Laid Off Half Its Staff" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/7y_GDrqt8sM" title="Canada Refined Cobalt at Just 3 Plants" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <ul>
 <li><strong>Still running on site:</strong> ammonia fertilizer and sulphuric acid production and sales, necessary maintenance, and environmental protection and safety work continue (Sherritt).</li>
 <li><strong>Why refining stopped:</strong> feed inventory from the Moa joint venture in Cuba was depleted; refining ceased June 22, 2026 (Sherritt; CBC News / The Canadian Press).</li>
 <li><strong>Sanctions path:</strong> after U.S. Executive Order 14404 expanded Cuba-related sanctions, Sherritt suspended direct participation in the Cuban joint venture on May 7, 2026 (Sherritt).</li>
 <li><strong>Regulatory progress:</strong> on Oct. 19, 2026 it received the first of a series of anticipated U.S. Treasury OFAC emergency licences needed to restart mining/processing in Cuba and refining in Canada (Sherritt).</li>
 </ul>
 <p>When refining first paused in June, Sherritt told CBC no jobs were lost at that time and that fertilizer, acid and maintenance would keep the Alberta workforce busy. Today's announcement is the staffing cut that followed months of idle refining capacity.</p>

 <h2 id="by-the-numbers">By the numbers: three Canadian cobalt refineries</h2>
 <p>Natural Resources Canada (citing Statistics Canada production data) puts Canada's critical-minerals refining footprint in plain view:</p>
 <table>
 <thead><tr><th>Canada, 2024</th><th>Figure</th></tr></thead>
 <tbody>
 <tr><td>Refined cobalt production</td><td>5,920 tonnes (3 refineries)</td></tr>
 <tr><td>Cobalt mine production</td><td>~3,351 tonnes</td></tr>
 <tr><td>Cobalt and cobalt-product exports</td><td>$344 million</td></tr>
 <tr><td>Nickel mine production</td><td>125,364 tonnes (4th globally)</td></tr>
 <tr><td>Nickel and nickel-based product exports</td><td>$4.5 billion</td></tr>
 </tbody>
 </table>
 <p>NRCan lists Canada's three key <strong>nickel</strong> refineries as Fort Saskatchewan, Alta.; Sudbury, Ont.; and Long Harbour, N.L. The same three cities host Canada's refined-cobalt capacity (Fort Saskatchewan; Port Colborne, Ont.; Long Harbour). Sherritt calls Fort Saskatchewan the only significant cobalt refinery and one of just three nickel refineries in North America.</p>
 <p><strong>Local Census context:</strong> <a href="/location/fort-saskatchewan/">Fort Saskatchewan</a> had <strong>27,088</strong> people in the 2021 Census (+12.1% from 2016), a median age of 36.0, <strong>13,245 employed</strong> and an unemployment rate of 10.7%. Roughly 280 temporary layoffs equal about <strong>2.1%</strong> of the city's employed labour force if the cuts land locally — a material hit in a city of this size.</p>

 <h2 id="why-it-matters-critical-minerals">Why it matters for critical minerals</h2>
 <p>Nickel and cobalt sit in the batteries and stainless steels of the energy transition. Canada already mines meaningful nickel, but refining capacity is concentrated. When one of three domestic nickel refineries sits idle because Cuban feed and U.S. licences are blocked, the bottleneck is not ore in the ground — it is geopolitics and a thin refining network.</p>
 <p>Sherritt says it remains focused on restarting and on being "a key contributor to North America's critical minerals supply chain." The OFAC licence in October is a start; more licences and a rebuilt feed pipeline are still required before Fort Saskatchewan pours metal again.</p>
 <p>Sources: <a href="https://sherritt.com/sherritt-announces-temporary-workforce-layoffs-as-it-advances-path-toward-restoring-its-metals-refining-operations/" target="_blank" rel="noopener">Sherritt International</a> · <a href="https://www.theglobeandmail.com/business/article-sherritt-layoffs-canadian-staff/" target="_blank" rel="noopener">The Canadian Press via The Globe and Mail</a> · <a href="https://www.cbc.ca/news/canada/edmonton/sherritt-fort-sask-refinery-9.7250254" target="_blank" rel="noopener">CBC News / The Canadian Press (June 2026)</a> · <a href="https://natural-resources.canada.ca/minerals-mining/mining-data-statistics-analysis/minerals-metals-facts/nickel-facts" target="_blank" rel="noopener">NRCan Nickel facts</a> · <a href="https://natural-resources.canada.ca/minerals-mining/mining-data-statistics-analysis/minerals-metals-facts/cobalt-facts" target="_blank" rel="noopener">NRCan Cobalt facts</a> · Statistics Canada, 2021 Census of Population (see <a href="/sources/">sources</a>)</p>
 <p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 5, 2026. Canadian Data Insights is for education only. Verify primary sources.</em></p>
 `,
 },

 {
 title: "Toys R Us Returns Inside Staples. Canadian Toy Prices Are Still Below 2002 Levels",
 slug: "toys-r-us-returns-inside-staples-canadian-2026",
 date: "November 4, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-04.webp",
 chartType: 'bar',
 chartTitle: "Price change to September 2026 (%), Statistics Canada CPI",
 chartData: [
 { name: "All items, 10 years", value: 32.0 },
 { name: "Toys, games & hobby, 10 years", value: 7.7 },
 { name: "All items, 12 months", value: 3.1 },
 { name: "Toys, games & hobby, 12 months", value: 0.4 },
 ],
 excerpt: "Toys R Us is coming back to Canada as shop-in-shops inside roughly 300 Staples stores, starting Nov. 14 in Richmond Hill. The data angle: Canada's price index for toys, games and hobby supplies is still slightly below its 2002 level, while overall prices are up 70%. What the deal is, why the old chain collapsed, and the numbers behind it.",
 content: `
 <p><strong>TL;DR:</strong> Toys "R" Us is returning to Canada, but not as big-box stores. Staples Canada says it will open Toys "R" Us and new Parties "R" Us departments inside its stores, starting with a pilot in <strong>Richmond Hill, Ont., on Nov. 14</strong> and growing to roughly <strong>300 Staples stores</strong> by the end of 2027. The number the big outlets aren't showing you: Statistics Canada's price index for <strong>toys, games and hobby supplies was 99.5 in September 2026</strong>, slightly <em>below</em> its 2002 base of 100. Over the same stretch, all consumer prices rose about <strong>70%</strong> (index 170.0). Toys are one of the few things in the basket that cost about what they did 24 years ago.</p>

 <h2 id="toys-r-us-staples">What Staples and Toys R Us announced</h2>
 <p>On Nov. 3, Staples Canada said it has been named the official and exclusive Canadian retail partner for Toys "R" Us Canada and Parties "R" Us Canada (Staples Canada). The first shop-in-shop opens at the Staples store at 45 Red Maple Road in <a href="/location/richmond-hill/">Richmond Hill</a>, with a grand opening on Saturday, Nov. 14, plus an online experience on staples.ca.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/INZjj2ld004" title="Why Toys R Us Is Moving Into Staples" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/WA6TesGvTMU" title="Toy Prices Haven&#x27;t Budged in 24 Years" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <ul>
 <li><strong>Scale:</strong> the companies hope to have the departments in roughly 300 Staples stores by the end of 2027 (The Canadian Press).</li>
 <li><strong>New concept:</strong> Parties "R" Us will sell balloons, party goods, seasonal essentials and licensed party products (Staples Canada).</li>
 <li><strong>Who owns the brand now:</strong> Staples' partner is Next Century Ipco Can ULC, an affiliate of U.S. firm Ad Populum, which owns Party City and manages several toy companies. Next Century bought 150 Toys "R" Us Canada trademarks earlier this year (The Canadian Press).</li>
 <li><strong>Still unknown:</strong> Staples offered no hints about which brands or kinds of toys the shops will sell (The Canadian Press via BNN Bloomberg), and no store-by-store schedule.</li>
 </ul>

 <h2 id="how-the-old-chain-collapsed">How the old chain collapsed</h2>
 <p>Toys "R" Us Canada, owned since 2021 by Ancaster, Ont.-based Putman Investments, filed for creditor protection on Feb. 3, 2026. It had closed <strong>53 stores</strong> in the previous two years, owed at least <strong>$120 million</strong> to vendors and "substantial" amounts to landlords, and had 22 stores still open (CBC News / The Canadian Press). In court documents, the company blamed inflation, rising labour costs, supply chain disruptions and a shift toward e-commerce.</p>
 <p>By the time an Ontario court approved splitting the business among three buyers, the chain was down to <strong>15 stores and 260 employees</strong> (CBC News / The Canadian Press). A numbered company run by Doug Putman bought 10 store leases, the inventory and equipment; his lawyers have said he can use the Toys "R" Us name until Jan. 25, 2027, and hopes to extend that or rebrand.</p>

 <h2 id="by-the-numbers">By the numbers: flat toy prices, rising everything else</h2>
 <p>Statistics Canada's Consumer Price Index tracks a category called "toys, games (excluding video games) and hobby supplies." Here's how it compares with the overall index:</p>
 <table>
 <thead><tr><th>CPI, Canada (2002 = 100)</th><th>Toys, games and hobby supplies</th><th>All items</th></tr></thead>
 <tbody>
 <tr><td>September 2016</td><td>92.4</td><td>128.8</td></tr>
 <tr><td>September 2025</td><td>99.1</td><td>164.9</td></tr>
 <tr><td>September 2026</td><td>99.5</td><td>170.0</td></tr>
 <tr><td>Change, 10 years</td><td>+7.7%</td><td>+32.0%</td></tr>
 <tr><td>Change, 12 months</td><td>+0.4%</td><td>+3.1%</td></tr>
 </tbody>
 </table>
 <p>An index of 99.5 means toy prices, on average, are about where they were in 2002, while the overall basket is up 70%. That's a tough place for a big-box toy chain: shelf prices barely move, while the costs the company itself pointed to, like labour and rent, don't stand still.</p>
 <p><strong>The online squeeze:</strong> Canadian retail e-commerce sales hit <strong>$5.27 billion</strong> in August 2026, <strong>6.9%</strong> of all retail sales, up from 6.2% a year earlier. Online sales grew <strong>15.5%</strong> in a year, versus 4.5% for retail overall (Statistics Canada, unadjusted).</p>
 <p><strong>The category still sells:</strong> sporting goods, hobby, musical instrument and book retailers rang up <strong>$1.55 billion</strong> in August 2026, up 4.9% from a year earlier (Statistics Canada, unadjusted).</p>
 <p><strong>The customers:</strong> Canada had <strong>6,012,795</strong> children under 15 in the 2021 Census, 16.3% of the population (<a href="/location/canada/">Canada profile</a>). Richmond Hill, home of the pilot store, had 29,970 children under 15 out of 202,022 residents (<a href="/location/richmond-hill/">Richmond Hill profile</a>).</p>

 <h2 id="why-it-matters">Why it matters to you</h2>
 <p>For parents, the good news in the data is that toys are one of the rare categories where prices haven't run away. For the brand, a department inside about 300 existing Staples stores means no new big-box leases, the cost that helped sink the old chain. Whether a shop-in-shop can win back holiday shoppers from online retailers is the question to watch, starting Nov. 14 in Richmond Hill.</p>
 <p>Sources: <a href="https://globalnews.ca/news/12134766/toys-r-us-returns-canada-staples-stores/" target="_blank" rel="noopener">The Canadian Press via Global News</a> · <a href="https://www.bnnbloomberg.ca/business/company-news/2026/11/03/toys-r-us-canada-to-open-within-300-staples-stores-by-end-of-2027/" target="_blank" rel="noopener">The Canadian Press via BNN Bloomberg</a> · <a href="https://www.staples.ca/a/learn/staples-canada-named-official-and-exclusive-canadian-retail-partner-for-toys-r-us-canada" target="_blank" rel="noopener">Staples Canada</a> · <a href="https://www.cbc.ca/news/business/toys-r-us-canada-creditor-protection-9.7073015" target="_blank" rel="noopener">CBC News (Feb. 3, 2026)</a> · <a href="https://www.cbc.ca/news/business/toysrus-court-approval-sale-9.7244928" target="_blank" rel="noopener">CBC News (court approval)</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" target="_blank" rel="noopener">Statistics Canada, table 18-10-0004-01</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2010005601" target="_blank" rel="noopener">Statistics Canada, table 20-10-0056-01</a> · Statistics Canada, 2021 Census of Population (see <a href="/sources/">sources</a>)</p>
 <p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 4, 2026. Canadian Data Insights is for education only. Verify primary sources.</em></p>
 `,
 },
 {
 title: "Hackers Hit Europe's Supermarket Fridges. Canadians Spend $309 Million a Day at Grocery Stores",
 slug: "hackers-hit-europes-supermarket-fridges-canadians-2026",
 date: "November 3, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-03.webp",
 chartType: 'bar',
 chartTitle: "Sales at supermarkets and other grocery retailers, August 2026 (billions of dollars, unadjusted)",
 chartData: [
 { name: "Ontario", value: 3.31 },
 { name: "Quebec", value: 2.40 },
 { name: "British Columbia", value: 1.43 },
 { name: "Alberta", value: 1.10 },
 { name: "Manitoba", value: 0.35 },
 { name: "Saskatchewan", value: 0.27 },
 { name: "Nova Scotia", value: 0.25 },
 { name: "New Brunswick", value: 0.19 },
 ],
 excerpt: "Canadians spent $9.58 billion at supermarkets and grocery stores in August 2026, about $309 million a day. Hackers just turned up the fridges at grocers in seven European countries. No Canadian store has been hit, but Canada's Cyber Centre has already logged tampering with control systems here. What happened, and the numbers behind it.",
 content: `
 <p><strong>TL;DR:</strong> For the second time in less than a month, hackers took control of supermarket fridges and freezers in Europe, this time at stores in <strong>seven</strong> countries, sending some freezers to <strong>50 C</strong> and forcing grocers to throw out food. No similar incidents have been reported in Canada. But the stakes here are big: Canadians spent <strong>$9.58 billion</strong> at supermarkets and other grocery retailers in August 2026, about <strong>$309 million a day</strong> (Statistics Canada). And Canada's Cyber Centre has already reported hacktivists tampering with internet-connected control systems in Canada, including a grain-drying silo on a farm.</p>

 <h2 id="supermarket-fridge-cyberattack">What happened in Europe's supermarkets</h2>
 <p>A hacking attack on Monday, Nov. 2, raised temperatures in refrigerator and freezer units at dozens of European stores. It hit Ahold Delhaize and Colruyt in Belgium and Luxembourg, Swedish grocers ICA and Coop, and at least one Ikea store (CBC News/Reuters). Stores in seven countries, including Belgium, Sweden and Ireland, reported refrigeration problems linked to suspected cyberattacks (CTV News).</p>
 <p>"Everything is destroyed," an ICA store manager in Stockholm told Reuters. The attack happened at 2 a.m. and was only noticed hours later: "all our freezers reached 50 degrees" (CBC News/Reuters).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/PGyO2TomNHE" title="Could Hackers Hit Canada&#39;s Grocery Fridges?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/ioWJfVHKPcw" title="Hackers Sent Freezers to 50 Degrees" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <ul>
 <li><strong>Coop (Sweden):</strong> 7 of its 800 stores affected.</li>
 <li><strong>Carrefour (Belgium):</strong> 15 of its 700 stores.</li>
 <li><strong>Musgrave (Ireland):</strong> 13 SuperValu stores; some chilled and frozen products pulled from sale.</li>
 <li><strong>Colruyt (Belgium):</strong> five shops.</li>
 <li><strong>One Belgian butcher:</strong> about €15,000 ($23,485 Cdn) of meat ruined.</li>
 </ul>
 <p>It follows an attack in France last month, when hackers seized control of cooling units at hundreds of supermarkets, causing fires and food losses. No one has claimed responsibility for either attack (CBC News).</p>

 <h2 id="how-fridges-get-hacked">How a fridge gets hacked</h2>
 <p>In many large grocery stores, every fridge and freezer is linked to a control unit that sets temperatures, runs defrost cycles and raises alarms. Those controllers can often be reached over the internet so maintenance firms can manage them remotely (CTV News).</p>
 <p>At least some of the affected units used temperature-control technology from Danish firm Danfoss, which was also targeted in France. Danfoss said the French units were running outdated firmware or had reached end of life. After a researcher disclosed a vulnerability over the summer, the company released a patch and urged customers to install it (CBC News).</p>

 <h2 id="could-it-happen-in-canada">Could it happen in Canada?</h2>
 <p>No similar incidents have been reported here. Danfoss sells products in Canada, but it is not known which Canadian grocers, if any, use the affected systems. Metro declined to discuss its cybersecurity (CTV News). Cybersecurity expert Ritesh Kotak told CTV that some Canadian stores could, in theory, be vulnerable.</p>
 <p>Canada has seen this kind of tampering before. In an October 2025 alert, the <a href="https://www.cyber.gc.ca/en/alerts-advisories/al25-016-internet-accessible-industrial-control-systems-ics-abused-hacktivists" target="_blank" rel="noopener">Canadian Centre for Cyber Security</a> said it and the RCMP had received multiple reports of hacktivists manipulating internet-accessible industrial control systems: water pressure at a water facility, a tank gauge at an oil and gas company, and temperature and humidity in a grain-drying silo on a Canadian farm. It named food as one of the sectors where regulation doesn't cover cyber security, and advised organizations to inventory exposed devices and use VPNs with two-factor authentication instead of leaving controls open to the internet.</p>

 <h2 id="by-the-numbers">By the numbers: what's riding on Canada's grocery aisles</h2>
 <p>Statistics Canada's monthly retail survey shows how much money flows through the stores that rely on those fridges:</p>
 <table>
 <thead><tr><th>Supermarkets and other grocery retailers</th><th>Sales</th></tr></thead>
 <tbody>
 <tr><td>Canada, August 2026 (unadjusted)</td><td>$9.58 billion (about $309 million a day)</td></tr>
 <tr><td>Canada, 12 months from Sept. 2025 to Aug. 2026</td><td>$113.7 billion</td></tr>
 <tr><td>Share of all Canadian retail sales, August 2026 (seasonally adjusted)</td><td>12.8%</td></tr>
 <tr><td>Ontario, August 2026</td><td>$3.31 billion (about $107 million a day)</td></tr>
 <tr><td>Quebec, August 2026</td><td>$2.40 billion (about $77 million a day)</td></tr>
 <tr><td>British Columbia, August 2026</td><td>$1.43 billion (about $46 million a day)</td></tr>
 <tr><td>Alberta, August 2026</td><td>$1.10 billion (about $36 million a day)</td></tr>
 </tbody>
 </table>
 <p>Daily figures divide the monthly total by August's 31 days. Ontario and Quebec together account for about <strong>60%</strong> of the national total.</p>
 <p><strong>The people behind the counters:</strong> retail trade employed <strong>2,149,640</strong> people across <a href="/location/canada/#industry">Canada</a> in the 2021 Census, <strong>11.1%</strong> of the labour force, including 798,090 in <a href="/location/ontario/#industry">Ontario</a> and 514,090 in <a href="/location/quebec/#industry">Quebec</a>.</p>
 <p><strong>The price backdrop:</strong> Canada's food price index was up <strong>2.2%</strong> in the 12 months to September 2026, with all items up 3.1% (<a href="/location/canada/#consumer-prices">Statistics Canada CPI via Canadian Data Insights</a>).</p>

 <h2 id="why-it-matters">Why it matters to you</h2>
 <p>Grocery is about one in every eight dollars of Canadian retail spending. No Canadian store has been hit, but the Cyber Centre has already documented attacks on Canadian control systems, including on a farm. A fridge attack here would mean spoiled stock and empty cases, and losses someone pays for, at a time when food prices are already rising.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/business/europe-fridge-cyber-incident-9.7405834" target="_blank" rel="noopener">CBC News (Reuters)</a> · <a href="https://www.cp24.com/news/world/2026/11/03/could-the-cyberattack-that-shut-down-european-grocery-fridges-happen-here-next/" target="_blank" rel="noopener">CTV News</a> · <a href="https://www.cyber.gc.ca/en/alerts-advisories/al25-016-internet-accessible-industrial-control-systems-ics-abused-hacktivists" target="_blank" rel="noopener">Canadian Centre for Cyber Security, AL25-016</a> · <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2010005601" target="_blank" rel="noopener">Statistics Canada, table 20-10-0056-01</a> · Statistics Canada, 2021 Census of Population and table 18-10-0004-01 (see <a href="/sources/">sources</a>)</p>
 <p><em>Topic chosen using Google Trends Canada interest on the morning of Nov. 3, 2026. Canadian Data Insights is for education only. Verify primary sources.</em></p>
 `,
 },
 {
 title: "Metal in Halloween Candy: RCMP Investigate in Happy Valley-Goose Bay, One of N.L.'s Youngest Towns",
 slug: "metal-halloween-candy-rcmp-investigate-happy-valley-2026",
 date: "November 2, 2026",
 category: "News",
 readTime: "5 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-02.webp",
 chartType: 'bar',
 chartTitle: "Share of residents under 15, 2021 Census (percent)",
 chartData: [
 { name: "Happy Valley-Goose Bay", value: 17.5 },
 { name: "Canada", value: 16.3 },
 { name: "Newfoundland and Labrador", value: 13.4 },
 ],
 excerpt: "17.5% of Happy Valley-Goose Bay residents are under 15, versus 13.4% across Newfoundland and Labrador. That's the town where RCMP are investigating three reports of small metal items in Halloween Coffee Crisp bars. What police know, what they advise, and the numbers behind it.",
 content: `
 <p><strong>TL;DR:</strong> RCMP in Happy Valley-Goose Bay, N.L., received <strong>three</strong> reports of small metal items found in treat-sized Coffee Crisp bars collected while trick-or-treating on Saturday night. Police are still working to find where the treats came from. The town is unusually young for its province: in the 2021 Census, <strong>17.5%</strong> of its 8,040 residents were under 15, compared with <strong>13.4%</strong> across Newfoundland and Labrador. That means a lot of Halloween bags in one small town.</p>

 <h2 id="halloween-candy-metal">What happened in Happy Valley-Goose Bay</h2>
 <p>RCMP Newfoundland and Labrador say they received three reports in Happy Valley-Goose Bay of small metal items found in treat-sized Coffee Crisp bars that were collected on Saturday night, Oct. 31 (RCMP). The reports came in Sunday morning (VOCM). Police are investigating to determine the source of the treats, and as of Monday morning were still trying to determine where they came from (VOCM).</p>
 <p>Police have not said whether the metal came from deliberate tampering or a manufacturing defect. Their advice names both possibilities.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/07ikXSNKtbU" title="Metal in Halloween Candy: Check Your Kids&#39; Haul" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/SrL7_UI-Dtk" title="3 Reports of Metal in Coffee Crisp Bars" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>If you find something similar:</strong> contact the Happy Valley-Goose Bay detachment at <strong>709-896-3383</strong> or <strong>1-800-709-RCMP (7267)</strong> (RCMP).</p>

 <h2 id="what-police-advise">What the RCMP advise every parent</h2>
 <ul>
 <li>Check treats thoroughly before kids eat them.</li>
 <li>Look for signs of tampering <em>and</em> for manufacturing defects.</li>
 <li>Make sure the packaging is intact.</li>
 <li>Keep only treats that are a recognizable, trusted commercial brand.</li>
 <li>If you're worried a treat has been tampered with, set it aside and contact your local police detachment right away.</li>
 </ul>
 <p>Setting a suspicious treat aside, rather than throwing it out, gives investigators something to trace.</p>

 <h2 id="by-the-numbers">By the numbers: a young town in an older province</h2>
 <p>The candy reports come from one of the youngest communities in Newfoundland and Labrador. Here is how <a href="/location/happy-valley-goose-bay/#population">Happy Valley-Goose Bay</a> compares with <a href="/location/newfoundland-and-labrador/#population">Newfoundland and Labrador</a> and <a href="/location/canada/#population">Canada</a> in the 2021 Census:</p>
 <table>
 <thead><tr><th></th><th>Happy Valley-Goose Bay</th><th>Newfoundland and Labrador</th><th>Canada</th></tr></thead>
 <tbody>
 <tr><td>Population (2021)</td><td>8,040</td><td>510,550</td><td>36,991,981</td></tr>
 <tr><td>Residents under 15</td><td>1,405 (17.5%)</td><td>68,190 (13.4%)</td><td>6,012,795 (16.3%)</td></tr>
 <tr><td>Median age</td><td>39.2</td><td>48.4</td><td>41.6</td></tr>
 <tr><td>Couples with children, share of households</td><td>26.7% (820 of 3,075)</td><td>22.8% (50,825 of 223,255)</td><td>25.3% (3,789,795 of 14,978,945)</td></tr>
 </tbody>
 </table>
 <p>The town counted <strong>515</strong> children aged 5 to 9 and <strong>490</strong> aged 10 to 14, about <strong>1,005</strong> kids in prime trick-or-treat years (Statistics Canada rounds these counts). Across Canada, about <strong>4.18 million</strong> children were aged 5 to 14 (2,054,900 aged 5 to 9 and 2,126,705 aged 10 to 14).</p>
 <p>Happy Valley-Goose Bay's median age of <strong>39.2</strong> is nine years younger than the province's <strong>48.4</strong>. Its population held roughly steady between censuses, at 8,040 in 2021 versus 8,109 in 2016.</p>
 <p><strong>How young is that?</strong> Among the <strong>15</strong> Newfoundland and Labrador municipalities with at least 5,000 residents, Happy Valley-Goose Bay has the <strong>3rd-youngest</strong> median age (after Paradise at 38.0 and Labrador City at 38.4) and the <strong>5th-highest</strong> share of residents under 15.</p>

 <h2 id="why-it-matters">Why it matters to you</h2>
 <p>Most Halloween hauls are still sitting in Canadian kitchens this week. The advice from police applies anywhere: check wrappers, look for defects as well as tampering, and call police instead of tossing anything suspicious, so investigators can trace where it came from.</p>
 <p>Sources: <a href="https://rcmp.ca/en/nl/news/2026/11/4358385" target="_blank" rel="noopener">RCMP Newfoundland and Labrador</a> · <a href="https://ntv.ca/news/rcmp-investigating-after-metal-items-found-in-halloween-candy-in-happy-valley-goose-bay/" target="_blank" rel="noopener">NTV News</a> · <a href="https://vocm.com/2026/11/01/rcmp-investigate-reports-of-metal-found-in-halloween-candy/" target="_blank" rel="noopener">VOCM (Nov. 1)</a> · <a href="https://vocm.com/2026/11/02/police-reminding-parents-to-check-halloween-haul-after-reports-of-tampered-treats/" target="_blank" rel="noopener">VOCM (Nov. 2)</a> · Statistics Canada, 2021 Census of Population (see <a href="/sources/">sources</a>)</p>
 <p><em>Canadian Data Insights is for education only. Verify primary sources.</em></p>
 `,
 },
 {
 title: "Canadian News Deep-Dives — November 1, 2026: Ebola's Canadian Angle, WestJet's Fuel Alarm, the Bridle Path Home Invasion",
 slug: "canadian-news-deep-dives-november-1-2026",
 date: "November 1, 2026",
 category: "News",
 readTime: "8 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-11-01.webp",
 chartType: 'bar',
 chartTitle: "Transportation and warehousing share of the labour force, 2021 Census (percent)",
 chartData: [
 { name: "Calgary", value: 6.4 },
 { name: "Laval", value: 6.1 },
 { name: "Montreal", value: 5.1 },
 { name: "Canada", value: 5.1 },
 ],
 excerpt: "Three deep-dives: why Africa's top doctor, who lives in Canada, is asking Ottawa to do more as Ebola passes 10,000 cases; why WestJet says doubled jet fuel costs could hit fares; and what we know about the Bridle Path home invasion suspect wanted on a Canada-wide warrant.",
 content: `
 <p><strong>TL;DR:</strong> Today's most-searched Canadian news stories on Google Trends Canada, explained in depth. The Ebola outbreak in the Democratic Republic of Congo has passed <strong>10,000</strong> confirmed cases, and Africa's top doctor, who has called Canada home since 2013, is asking Canada for more support; the federal government says the risk here remains <strong>low</strong>, with border measures in place until <strong>Nov. 27</strong>. WestJet says jet fuel costs have <strong>doubled</strong> and airlines can pass only part of that on through fares, as Air Canada cuts its outlook. And Toronto police have issued a <strong>Canada-wide warrant</strong> for a suspect in the Bridle Path home invasion.</p>

 <h2 id="ebola-canada">1. Ebola passes 10,000 cases: the Canadian angle, and Canada's actual risk</h2>
 <p>Confirmed Ebola cases in the Democratic Republic of Congo have surpassed <strong>10,000</strong>, and the latest report from the country's public health institute shows the death toll has surpassed <strong>5,000</strong>. The outbreak was declared in mid-May and is caused by the Bundibugyo strain, for which there is no approved treatment or vaccine. It is the country's largest-ever outbreak and the fastest-growing and second-largest Ebola outbreak ever recorded, behind only the 2014-2016 West Africa crisis, which infected more than 28,000 people (CBC News).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/v1bmVLuuQlY" title="Ebola Passes 10,000 Cases. Is Canada at Risk?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/XO-rFzmbp_0" title="Africa&#x27;s Top Ebola Doctor Lives in Canada" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>A Canadian voice at the centre:</strong> Dr. Jean Kaseya, director-general of the Africa Centres for Disease Control and Prevention, has called Canada home since 2013. His three children attend university in Toronto and his wife lives in Laval, Que. "No one is safe today," he told CBC News. "If this outbreak [continues] like that, with the same magnitude, in one year we'll have more than what West Africa had in two years and a half." He said the risk to Canada remains low, but urged Canada to "move from low to zero by supporting [Africa] to stop the outbreak where it is currently." His message to Canadians: "No fear, no panic, but take it seriously" (CBC News).</p>
 <p><strong>Where it has spread:</strong> smaller numbers of infections have appeared in Uganda, Kenya and Nigeria, which reported its first Ebola infection in a decade (CBC News).</p>
 <p><strong>What Canada has done:</strong> Canada committed <strong>$8 million</strong> to the response in May, including <strong>$2 million</strong> for Africa CDC. In late July, Health Canada authorized Moderna to launch a clinical trial of its Bundibugyo vaccine. University of Winnipeg microbiologist Jason Kindrachuk says Canadian and Congolese scientists have sequenced more than <strong>1,000</strong> genomes, but that "there's a real need for Canada and other countries to step up" (CBC News).</p>
 <p><strong>Canada's official risk and travel rules:</strong> the Public Health Agency of Canada says the overall risk to the general population in Canada remains low, and no importations of Ebola disease have previously occurred in Canada (PHAC). Temporary border measures apply to anyone who has visited or lives in Uganda, South Sudan or the DRC, even in transit, and last until <strong>Nov. 27, 2026</strong> at 11:59 pm (PHAC). Asymptomatic travellers who were in those countries in the past 21 days must quarantine for <strong>21 days</strong>, and foreign nationals who were in the DRC in that window can't enter (Canada Gazette).</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/laval/">Laval</a>, where Kaseya's family lives, had <strong>438,366</strong> residents, next to <a href="/location/montreal/">Montreal</a> at <strong>1,762,949</strong>. Across <a href="/location/canada/#industry">Canada</a>, health care and social assistance employed <strong>12.7%</strong> of the labour force (2,446,370 of 19,310,340), the front line if a case ever were imported.</p>
 <p><strong>Why it matters to you:</strong> the risk in Canada is officially low. If you or family travel to or from Uganda, South Sudan or the DRC, check the border rules before Nov. 27.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/health/africa-top-doctor-ebola-9.7403252" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.canada.ca/en/public-health/services/emergency-preparedness-response/rapid-risk-assessments-public-health-professionals/ebola-disease-bundibugyo-virus-democratic-republic-congo-uganda-2026-07-07.html" target="_blank" rel="noopener">PHAC risk assessment</a> · <a href="https://www.canada.ca/en/public-health/services/diseases/ebola/border-measures.html" target="_blank" rel="noopener">PHAC border measures</a> · <a href="https://gazette.gc.ca/rp-pr/p1/2026/2026-10-10/html/notice-avis-eng.html" target="_blank" rel="noopener">Canada Gazette</a></p>

 <h2 id="westjet-fuel">2. WestJet says jet fuel costs doubled. Will your airfare follow?</h2>
 <p>WestJet Group chief executive Alexis von Hoensbroech told the Calgary Chamber of Commerce on Oct. 29 that geopolitical tensions have caused jet fuel costs to <strong>double</strong>, while transborder demand slowed and the Cuban leisure market stayed closed. Fuel is an airline's single largest expense. "Canada's aviation system has very few shock absorbers left," he said, and WestJet called for a national strategy on cost pressures (Financial Post, CTV News).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/DPl417OO-qw" title="Why Doubled Jet Fuel Could Raise Your Airfare" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/mIkc39TlQpM" title="Air Canada&#x27;s Fuel Bill Jumped $906 Million" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>The fare question:</strong> "Airlines can recover only part of the increase through fares, leaving thin margins to absorb the rest," WestJet said (Financial Post).</p>
 <p><strong>Air Canada's numbers:</strong> the same day, Air Canada reported record third-quarter operating revenues of <strong>$7 billion</strong>, but cut its full-year adjusted EBITDA guidance to <strong>$2.4 billion-$2.7 billion</strong>, from $2.9 billion-$3.2 billion. CFO John Di Bert cited a <strong>$906 million</strong> year-over-year increase in fuel expense, with fuel prices 10 cents per litre above expectations. It now expects to offset about <strong>70 per cent</strong> of the extra fourth-quarter fuel cost, down from 100 per cent (Financial Post).</p>
 <p><strong>The loan fight:</strong> Air Transat and Porter were each approved for a <strong>$150 million</strong> four-year loan and Flair for <strong>$76 million</strong> under the federal LASR financing program. WestJet says those loans sway market dynamics: "We fundamentally believe that governments should not intervene in markets if they want a healthy and competitive industry" (Financial Post).</p>
 <p><strong>By the numbers (2021 Census):</strong> in <a href="/location/calgary/#industry">Calgary</a>, WestJet's home city, <strong>6.4%</strong> of the labour force worked in transportation and warehousing (46,840 of 730,050), compared with <strong>5.1%</strong> across <a href="/location/canada/#industry">Canada</a> (981,030 of 19,310,340).</p>
 <p><strong>Why it matters to you:</strong> if airlines can pass on only part of a doubled fuel bill, watch for higher fares and fewer seats on thinner routes this winter. Booking flexibility is worth more than usual.</p>
 <p>Sources: <a href="https://financialpost.com/transportation/airlines/westjet-sounds-alarm-high-fuel-costs-air-canada-lowers-outlook/" target="_blank" rel="noopener">Financial Post</a> · <a href="https://www.ctvnews.ca/calgary/article/westjet-ceo-calls-for-national-aviation-strategy-amid-rising-costs/" target="_blank" rel="noopener">CTV News Calgary</a></p>

 <h2 id="bridle-path-home-invasion">3. Bridle Path home invasion: Canada-wide warrant for a suspect police say was shot by an accomplice</h2>
 <p>Around 3:40 a.m. on Thursday, Oct. 29, three suspects armed with firearms and a hammer forced their way into a home near Post Road and Hyde Park Circle, in Toronto's Bridle Path neighbourhood near Bayview and Lawrence avenues. They demanded valuables, a struggle broke out and multiple guns were fired. Three family members, aged <strong>75, 26 and 28</strong>, were shot; the 75-year-old man and a 64-year-old woman were also struck with a hammer. All four were taken to hospital, and the suspects fled in a dark SUV before police arrived (Toronto Police Service).</p>
 <p><strong>The suspect:</strong> police have named Daijohn Richards, <strong>23</strong>, of Toronto, and issued a <strong>Canada-wide warrant</strong> on charges including four counts of discharging a firearm with intent to wound, four counts of robbery with a firearm and three counts of aggravated assault. Investigators believe he was accidentally shot in the shoulder by an accomplice (Toronto Police Service, Global News).</p>
 <p><strong>The hospital gap:</strong> Richards walked into a Toronto hospital with a gunshot wound on Thursday. Police approached him there but did not yet have evidence to arrest him; he was discharged Friday afternoon, and police say they developed that evidence Friday evening, hours later. He is now missing (CBC News, The Globe and Mail).</p>
 <p><strong>Still at large:</strong> two other suspects, believed to be in their 20s and wearing dark clothes, have not been identified. "All three suspects are considered armed and dangerous and we are asking members of the public to not approach them," Insp. Kristy Smith said. Some family members have been released from hospital; police say injuries are life-altering, not life-threatening (CBC News, The Globe and Mail). Tips go to the Hold Up Squad at 416-808-7350.</p>
 <p><strong>By the numbers (2021 Census):</strong> single-detached houses are only <strong>23.3%</strong> of occupied dwellings in <a href="/location/toronto/#dwellings">Toronto</a> (270,490 of 1,160,890), while apartments in buildings of five or more storeys are <strong>46.7%</strong> (542,625). Across <a href="/location/canada/#dwellings">Canada</a>, single-detached houses are <strong>52.6%</strong> (7,872,310 of 14,978,940).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/l2Y90FeQA6k" title="How a Wounded Suspect Walked Out of Hospital" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/jab2-UXXIE4" title="Why Police Couldn&#x27;t Hold This Wounded Suspect" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>Why it matters to you:</strong> the case is rare and drew national attention because of where it happened. The open question is procedural: how a wounded suspect left hospital before police had grounds to hold him.</p>
 <p>Sources: <a href="https://www.tps.ca/media-centre/news-releases/three-suspects-sought-in-home-invasion-investigati-1/" target="_blank" rel="noopener">Toronto Police Service</a> · <a href="https://www.cbc.ca/news/canada/toronto/bridle-path-neighbourhood-home-invasion-toronto-police-update-9.7404151" target="_blank" rel="noopener">CBC News</a> · <a href="https://globalnews.ca/news/12128691/toronto-home-invasion-suspect/" target="_blank" rel="noopener">Global News</a> · <a href="https://www.theglobeandmail.com/canada/article-toronto-police-bridle-path-home-invasion-october-31/" target="_blank" rel="noopener">The Globe and Mail</a></p>

 <h2>Data sources</h2>
 <p>Population and labour-force figures are from the 2021 Census of Population as presented on Canadian Data Insights location pages; shares are calculated from those counts. See <a href="/sources/">Data sources</a>. News facts are from the linked reports. Topics were chosen using Google Trends Canada interest on the morning of Nov. 1, 2026. This post is for education only and is not medical, travel or legal advice.</p>
 `,
 },
 {
 title: "Canada's industry map: oil & gas, healthcare and public-admin towns",
 slug: "canadas-industry-towns",
 date: "October 31, 2026",
 category: "Labour",
 readTime: "9 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadas-industry-towns.webp",
 chartType: 'bar',
 chartTitle: "Mining, quarrying, and oil and gas extraction, places of 50,000 or more (percent)",
 chartData: [
 { name: "Wood Buffalo", value: 29.6 },
 { name: "Grande Prairie", value: 10.2 },
 { name: "Gt. Sudbury", value: 9.1 },
 { name: "Red Deer", value: 5.5 },
 { name: "Medicine Hat", value: 4.6 },
 { name: "Calgary", value: 4.4 },
 { name: "Strathcona", value: 3.8 },
 { name: "Airdrie", value: 3.8 },
 ],
 excerpt: "Wood Buffalo led Canadian places of 50,000 or more: 29.6% of the labour force worked in mining, quarrying, and oil and gas extraction. Thunder Bay led health care and social assistance, at 20.0%. Gatineau led public administration, at 26.2%. Canada was 1.2%, 12.7%, and 6.2%.",
 content: `
 <p>In the 2021 Census, <strong>29.6%</strong> of <a href="/location/wood-buffalo/#industry">Wood Buffalo</a>'s labour force worked in mining, quarrying, and oil and gas extraction — the highest share among Canada's <strong>101</strong> census subdivisions with <strong>50,000</strong> or more residents. <a href="/location/grande-prairie/#industry">Grande Prairie</a> was next, at 10.2%. Across <a href="/location/canada/#industry">Canada</a>, the same share was <strong>1.2%</strong>.</p>

 <p>Two other rankings use the same labour-force total. <a href="/location/thunder-bay/#industry">Thunder Bay</a> led health care and social assistance, at <strong>20.0%</strong>. Canada's share was <strong>12.7%</strong>. <a href="/location/gatineau/#industry">Gatineau</a> led public administration, at <strong>26.2%</strong>. Canada's share was <strong>6.2%</strong>. <a href="/location/ottawa/#industry">Ottawa</a> was second on that list, at 21.1%, and has the largest public-administration count in the group of 101. A separate list further down covers places of 10,000 to 49,999. None of those smaller places rank above Wood Buffalo on mining, oil and gas. Fourteen rank above Thunder Bay on health care. Three rank above Gatineau on public administration.</p>

 <p>The percentage is the published count for that industry, divided by the published labour-force total. On this site that total is the labour force aged 15 and over. It is the same calculation as the <a href="/location/wood-buffalo/#industry">industry section</a> on each location page. The census gives each person one industry, the North American Industry Classification System (NAICS) sector of their job. These shares describe the labour force living in the place. They are not a count of workplaces located there.</p>

 <p>Mining, quarrying, and oil and gas extraction is one sector. The file does not split oil and gas from mining or quarrying. Health care and social assistance is one sector. The file does not split hospitals and clinics from social assistance. Public administration is one sector. This file does not split federal, provincial, territorial, local, or defence employment into separate columns.</p>

 <p>The industry categories do not add up to that labour-force total. Statistics Canada randomly rounds census counts, and people with no classified industry stay in the published total. This page does not estimate that remainder, and it does not adjust for rounding.</p>

 <p>This is a different ranking from <a href="/blog/canadas-trades-heavy-towns/">Canada's trades-heavy towns</a> and from <a href="/blog/canadas-bachelors-vs-trades-cities/">bachelor's vs trades</a>. The trades-towns post counts an occupation, as a share of the same labour force. The education post counts credentials, as a share of everyone aged 15 and over. <a href="/blog/canadas-top-work-from-home-cities/">Worked at home</a> is a share of the employed labour force. Wood Buffalo led the occupation list, at 31.3% (13,345 of 42,655). It leads this mining list as well.</p>

 <h2>Places of 50,000 or more: mining, quarrying, and oil and gas</h2>
 <p>The ranking below keeps the list to census subdivisions — cities, towns, and other municipalities — with a 2021 population of at least 50,000. That threshold leaves 101 places. Every figure is calculated from the census counts in this site's location file. Nine of the top 15 are in Alberta. Three are in Ontario, and one each in British Columbia, Newfoundland and Labrador, and Saskatchewan.</p>

 <p><a href="/location/calgary/#industry">Calgary</a> does not lead the share. It has the largest count in this sector in the group of 101: <strong>32,410</strong> people.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Mining, quarrying, and oil and gas</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/wood-buffalo/#industry">Wood Buffalo</a></td><td>Alberta</td><td class="num">72,326</td><td class="num">12,625</td><td class="num">42,655</td><td class="num">29.6%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/grande-prairie/#industry">Grande Prairie</a></td><td>Alberta</td><td class="num">64,141</td><td class="num">3,750</td><td class="num">36,645</td><td class="num">10.2%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/greater-sudbury-grand-sudbury/#industry">Greater Sudbury</a></td><td>Ontario</td><td class="num">166,004</td><td class="num">7,620</td><td class="num">84,000</td><td class="num">9.1%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/red-deer/#industry">Red Deer</a></td><td>Alberta</td><td class="num">100,844</td><td class="num">2,940</td><td class="num">53,415</td><td class="num">5.5%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/medicine-hat/#industry">Medicine Hat</a></td><td>Alberta</td><td class="num">63,271</td><td class="num">1,445</td><td class="num">31,715</td><td class="num">4.6%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/calgary/#industry">Calgary</a></td><td>Alberta</td><td class="num">1,306,784</td><td class="num">32,410</td><td class="num">730,050</td><td class="num">4.4%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/strathcona-county/#industry">Strathcona County</a></td><td>Alberta</td><td class="num">99,225</td><td class="num">2,090</td><td class="num">54,405</td><td class="num">3.8%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/airdrie/#industry">Airdrie</a></td><td>Alberta</td><td class="num">74,100</td><td class="num">1,560</td><td class="num">41,335</td><td class="num">3.8%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/kamloops/#industry">Kamloops</a></td><td>British Columbia</td><td class="num">97,902</td><td class="num">1,575</td><td class="num">51,030</td><td class="num">3.1%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/north-bay/#industry">North Bay</a></td><td>Ontario</td><td class="num">52,662</td><td class="num">640</td><td class="num">25,420</td><td class="num">2.5%</td></tr>
 <tr><td class="num">11</td><td><a href="/location/st-john-s/#industry">St. John's</a></td><td>Newfoundland and Labrador</td><td class="num">110,525</td><td class="num">1,210</td><td class="num">57,380</td><td class="num">2.1%</td></tr>
 <tr><td class="num">12</td><td><a href="/location/saskatoon/#industry">Saskatoon</a></td><td>Saskatchewan</td><td class="num">266,141</td><td class="num">2,975</td><td class="num">144,115</td><td class="num">2.1%</td></tr>
 <tr><td class="num">13</td><td><a href="/location/st-albert/#industry">St. Albert</a></td><td>Alberta</td><td class="num">68,232</td><td class="num">725</td><td class="num">36,040</td><td class="num">2.0%</td></tr>
 <tr><td class="num">14</td><td><a href="/location/edmonton/#industry">Edmonton</a></td><td>Alberta</td><td class="num">1,010,899</td><td class="num">10,225</td><td class="num">554,040</td><td class="num">1.8%</td></tr>
 <tr><td class="num">15</td><td><a href="/location/thunder-bay/#industry">Thunder Bay</a></td><td>Ontario</td><td class="num">108,843</td><td class="num">780</td><td class="num">53,350</td><td class="num">1.5%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Shares are shown to one decimal place, matching the location pages. <a href="/location/strathcona-county/#industry">Strathcona County</a> (2,090 of 54,405) ranks just ahead of <a href="/location/airdrie/#industry">Airdrie</a> (1,560 of 41,335), and <a href="/location/st-john-s/#industry">St. John's</a> (1,210 of 57,380) just ahead of <a href="/location/saskatoon/#industry">Saskatoon</a> (2,975 of 144,115), on the unrounded share. Both pairs round to the same tenth, 3.8% and 2.1%.</p>

 <p><a href="/location/greater-sudbury-grand-sudbury/#industry">Greater Sudbury</a> in this table is the census subdivision named Greater Sudbury / Grand Sudbury, population 166,004. It is 3rd, at 9.1% (7,620 of 84,000). A high share here is the whole sector, mining and quarrying included. The file does not say how much of that 7,620 is oil and gas.</p>

 <p>Three more places round above Canada's 1.2% and sit just outside the table. <a href="/location/cape-breton/#industry">Cape Breton</a> is 16th, at 1.4% (570 of 41,585). <a href="/location/lethbridge/#industry">Lethbridge</a> is 17th, at 1.3% (685 of 51,775). <a href="/location/sarnia/#industry">Sarnia</a> is 18th, at 1.3% (425 of 33,035). Lethbridge ranks just ahead of Sarnia on the unrounded share.</p>

 <p><a href="/location/wood-buffalo/#industry">Wood Buffalo</a>, first on this list, is last on health care among the same 101 places, at 6.6% (2,815 of 42,655).</p>

 <h2>Health care and social assistance</h2>
 <p>The same 101 places, ranked on health care and social assistance. Five of the top 15 are in Ontario. Four are in Quebec, two in Alberta, and one each in Nova Scotia, Manitoba, New Brunswick, and British Columbia.</p>

 <p><a href="/location/toronto/#industry">Toronto</a> does not lead the share. It has the largest health-care count in the group of 101: <strong>163,465</strong> people.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Health care and social assistance</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/thunder-bay/#industry">Thunder Bay</a></td><td>Ontario</td><td class="num">108,843</td><td class="num">10,685</td><td class="num">53,350</td><td class="num">20.0%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/cape-breton/#industry">Cape Breton</a></td><td>Nova Scotia</td><td class="num">93,694</td><td class="num">8,125</td><td class="num">41,585</td><td class="num">19.5%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/sherbrooke/#industry">Sherbrooke</a></td><td>Quebec</td><td class="num">172,950</td><td class="num">16,415</td><td class="num">89,165</td><td class="num">18.4%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/trois-rivieres/#industry">Trois-Rivières</a></td><td>Quebec</td><td class="num">139,163</td><td class="num">12,085</td><td class="num">67,075</td><td class="num">18.0%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/north-bay/#industry">North Bay</a></td><td>Ontario</td><td class="num">52,662</td><td class="num">4,515</td><td class="num">25,420</td><td class="num">17.8%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/peterborough/#industry">Peterborough</a></td><td>Ontario</td><td class="num">83,651</td><td class="num">7,005</td><td class="num">39,850</td><td class="num">17.6%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/sault-ste-marie/#industry">Sault Ste. Marie</a></td><td>Ontario</td><td class="num">72,051</td><td class="num">5,835</td><td class="num">33,215</td><td class="num">17.6%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/brandon/#industry">Brandon</a></td><td>Manitoba</td><td class="num">51,313</td><td class="num">4,725</td><td class="num">27,405</td><td class="num">17.2%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/kingston/#industry">Kingston</a></td><td>Ontario</td><td class="num">132,485</td><td class="num">11,520</td><td class="num">66,980</td><td class="num">17.2%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/lethbridge/#industry">Lethbridge</a></td><td>Alberta</td><td class="num">98,406</td><td class="num">8,650</td><td class="num">51,775</td><td class="num">16.7%</td></tr>
 <tr><td class="num">11</td><td><a href="/location/repentigny/#industry">Repentigny</a></td><td>Quebec</td><td class="num">86,100</td><td class="num">7,375</td><td class="num">44,715</td><td class="num">16.5%</td></tr>
 <tr><td class="num">12</td><td><a href="/location/saint-john/#industry">Saint John</a></td><td>New Brunswick</td><td class="num">69,895</td><td class="num">5,720</td><td class="num">35,225</td><td class="num">16.2%</td></tr>
 <tr><td class="num">13</td><td><a href="/location/saguenay/#industry">Saguenay</a></td><td>Quebec</td><td class="num">144,723</td><td class="num">11,620</td><td class="num">71,660</td><td class="num">16.2%</td></tr>
 <tr><td class="num">14</td><td><a href="/location/nanaimo/#industry">Nanaimo</a></td><td>British Columbia</td><td class="num">99,863</td><td class="num">8,060</td><td class="num">49,975</td><td class="num">16.1%</td></tr>
 <tr><td class="num">15</td><td><a href="/location/red-deer/#industry">Red Deer</a></td><td>Alberta</td><td class="num">100,844</td><td class="num">8,495</td><td class="num">53,415</td><td class="num">15.9%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/peterborough/#industry">Peterborough</a> (7,005 of 39,850) ranks just ahead of <a href="/location/sault-ste-marie/#industry">Sault Ste. Marie</a> (5,835 of 33,215). Both round to 17.6%. <a href="/location/brandon/#industry">Brandon</a> (4,725 of 27,405) ranks just ahead of <a href="/location/kingston/#industry">Kingston</a> (11,520 of 66,980). Both round to 17.2%. <a href="/location/saint-john/#industry">Saint John</a> (5,720 of 35,225) ranks just ahead of <a href="/location/saguenay/#industry">Saguenay</a> (11,620 of 71,660). Both round to 16.2%.</p>

 <p><a href="/location/cape-breton/#industry">Cape Breton</a> in this table is the regional municipality, population 93,694. <a href="/location/thunder-bay/#industry">Thunder Bay</a>, first here, is 15th on mining, at 1.5% (780 of 53,350), and 18th on public administration, at 7.2% (3,865 of 53,350).</p>

 <h2>Public administration</h2>
 <p>The same 101 places, ranked on public administration. Four of the top 15 are in Ontario. Three are in Quebec, two in British Columbia, two in Nova Scotia, and one each in New Brunswick, Newfoundland and Labrador, Alberta, and Saskatchewan.</p>

 <p><a href="/location/ottawa/#industry">Ottawa</a> does not lead the share. It has the largest public-administration count in the group of 101: <strong>116,235</strong> people. The paired write-up of the top two places is <a href="/blog/ottawa-vs-gatineau-2021-census/">Ottawa vs Gatineau</a>.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Public administration</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/gatineau/#industry">Gatineau</a></td><td>Quebec</td><td class="num">291,041</td><td class="num">40,725</td><td class="num">155,315</td><td class="num">26.2%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/ottawa/#industry">Ottawa</a></td><td>Ontario</td><td class="num">1,017,449</td><td class="num">116,235</td><td class="num">549,985</td><td class="num">21.1%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/quebec-city/#industry">Québec</a></td><td>Quebec</td><td class="num">549,459</td><td class="num">39,380</td><td class="num">293,660</td><td class="num">13.4%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/victoria/#industry">Victoria</a></td><td>British Columbia</td><td class="num">91,867</td><td class="num">6,915</td><td class="num">53,400</td><td class="num">12.9%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/fredericton/#industry">Fredericton</a></td><td>New Brunswick</td><td class="num">63,116</td><td class="num">4,425</td><td class="num">34,905</td><td class="num">12.7%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/saanich/#industry">Saanich</a></td><td>British Columbia</td><td class="num">117,735</td><td class="num">7,410</td><td class="num">62,535</td><td class="num">11.8%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/kingston/#industry">Kingston</a></td><td>Ontario</td><td class="num">132,485</td><td class="num">7,710</td><td class="num">66,980</td><td class="num">11.5%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/st-john-s/#industry">St. John's</a></td><td>Newfoundland and Labrador</td><td class="num">110,525</td><td class="num">6,020</td><td class="num">57,380</td><td class="num">10.5%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/st-albert/#industry">St. Albert</a></td><td>Alberta</td><td class="num">68,232</td><td class="num">3,775</td><td class="num">36,040</td><td class="num">10.5%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/halifax/#industry">Halifax</a></td><td>Nova Scotia</td><td class="num">439,819</td><td class="num">24,935</td><td class="num">242,690</td><td class="num">10.3%</td></tr>
 <tr><td class="num">11</td><td><a href="/location/regina/#industry">Regina</a></td><td>Saskatchewan</td><td class="num">226,404</td><td class="num">11,795</td><td class="num">121,685</td><td class="num">9.7%</td></tr>
 <tr><td class="num">12</td><td><a href="/location/greater-sudbury-grand-sudbury/#industry">Greater Sudbury</a></td><td>Ontario</td><td class="num">166,004</td><td class="num">7,545</td><td class="num">84,000</td><td class="num">9.0%</td></tr>
 <tr><td class="num">13</td><td><a href="/location/levis/#industry">Lévis</a></td><td>Quebec</td><td class="num">149,683</td><td class="num">7,435</td><td class="num">82,795</td><td class="num">9.0%</td></tr>
 <tr><td class="num">14</td><td><a href="/location/cape-breton/#industry">Cape Breton</a></td><td>Nova Scotia</td><td class="num">93,694</td><td class="num">3,520</td><td class="num">41,585</td><td class="num">8.5%</td></tr>
 <tr><td class="num">15</td><td><a href="/location/north-bay/#industry">North Bay</a></td><td>Ontario</td><td class="num">52,662</td><td class="num">2,045</td><td class="num">25,420</td><td class="num">8.0%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/st-john-s/#industry">St. John's</a> (6,020 of 57,380) ranks just ahead of <a href="/location/st-albert/#industry">St. Albert</a> (3,775 of 36,040). Both round to 10.5%. <a href="/location/greater-sudbury-grand-sudbury/#industry">Greater Sudbury</a> (7,545 of 84,000) ranks just ahead of <a href="/location/levis/#industry">Lévis</a> (7,435 of 82,795). Both round to 9.0%.</p>

 <p><a href="/location/quebec-city/#industry">Québec</a> in that table is the city, population 549,459, not <a href="/location/quebec/#industry">the province</a>. The city's share is 13.4% (39,380 of 293,660). The province's share is 6.6% (290,765 of 4,435,460). <a href="/location/saanich/#industry">Saanich</a> is the district municipality, population 117,735. <a href="/location/victoria/#industry">Victoria</a> is the city, 4th at 12.9% (6,915 of 53,400). <a href="/location/halifax/#industry">Halifax</a> is the regional municipality, population 439,819.</p>

 <p><a href="/location/ottawa/#industry">Ottawa</a>, at 21.1% (116,235 of 549,985), sits well above <a href="/location/ontario/#industry">Ontario</a>, at 5.8% (428,030 of 7,399,205). <a href="/location/fredericton/#industry">Fredericton</a>, at 12.7% (4,425 of 34,905), sits above <a href="/location/new-brunswick/#industry">New Brunswick</a>, at 9.1% (35,260 of 389,470).</p>

 <h2>The three shares, side by side</h2>
 <p>A high share in one sector is not the same fact as a high share in another. The leaders on each list, plus Calgary, Toronto, and Canada, use the same labour-force total for every column. Manufacturing, and agriculture, forestry, fishing and hunting, are in the last two columns.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th>Place</th>
 <th class="num">Mining, oil and gas</th>
 <th class="num">Health care</th>
 <th class="num">Public administration</th>
 <th class="num">Manufacturing</th>
 <th class="num">Agriculture</th>
 </tr>
 </thead>
 <tbody>
 <tr><td><a href="/location/wood-buffalo/#industry">Wood Buffalo</a></td><td class="num">29.6%</td><td class="num">6.6%</td><td class="num">4.8%</td><td class="num">2.0%</td><td class="num">0.2%</td></tr>
 <tr><td><a href="/location/thunder-bay/#industry">Thunder Bay</a></td><td class="num">1.5%</td><td class="num">20.0%</td><td class="num">7.2%</td><td class="num">3.6%</td><td class="num">1.5%</td></tr>
 <tr><td><a href="/location/gatineau/#industry">Gatineau</a></td><td class="num">0.2%</td><td class="num">12.5%</td><td class="num">26.2%</td><td class="num">2.7%</td><td class="num">0.4%</td></tr>
 <tr><td><a href="/location/ottawa/#industry">Ottawa</a></td><td class="num">0.1%</td><td class="num">11.4%</td><td class="num">21.1%</td><td class="num">3.0%</td><td class="num">0.4%</td></tr>
 <tr><td><a href="/location/calgary/#industry">Calgary</a></td><td class="num">4.4%</td><td class="num">12.5%</td><td class="num">3.3%</td><td class="num">4.5%</td><td class="num">0.4%</td></tr>
 <tr><td><a href="/location/toronto/#industry">Toronto</a></td><td class="num">0.1%</td><td class="num">10.8%</td><td class="num">3.6%</td><td class="num">6.4%</td><td class="num">0.2%</td></tr>
 <tr><td><a href="/location/canada/#industry">Canada</a></td><td class="num">1.2%</td><td class="num">12.7%</td><td class="num">6.2%</td><td class="num">8.0%</td><td class="num">2.3%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/wood-buffalo/#industry">Wood Buffalo</a> is 2.0% manufacturing (850 of 42,655) and 0.2% agriculture (90 of 42,655). Both are below Canada. <a href="/location/sherbrooke/#industry">Sherbrooke</a>, 3rd on health care, is 12.4% manufacturing (11,045 of 89,165), above Canada's 8.0% (1,540,490 of 19,310,340).</p>

 <p>Among the 101 places, <a href="/location/granby/#industry">Granby</a> leads manufacturing, at <strong>21.1%</strong> (7,095 of 33,700). <a href="/location/norfolk-county/#industry">Norfolk County</a> leads agriculture, forestry, fishing and hunting, at <strong>8.1%</strong> (2,570 of 31,620). Canada's agriculture share is 2.3% (434,800 of 19,310,340). Norfolk County was 3rd on the occupation ranking in the trades-towns post, at 24.3% (7,685 of 31,620). A job in the trades and a job in agriculture are different census facts, and both are different from the industry of the employer.</p>

 <h2>Where the largest cities land</h2>
 <p>Five census subdivisions in the file have 1,000,000 residents or more. On mining, oil and gas, <a href="/location/calgary/#industry">Calgary</a> is 6th, at <strong>4.4%</strong> (32,410 of 730,050). <a href="/location/edmonton/#industry">Edmonton</a> is 14th, at <strong>1.8%</strong> (10,225 of 554,040). <a href="/location/toronto/#industry">Toronto</a> is 82nd, at <strong>0.1%</strong> (1,985 of 1,518,420). <a href="/location/montreal/#industry">Montréal</a> is 86th, at <strong>0.1%</strong> (1,195 of 959,130). <a href="/location/ottawa/#industry">Ottawa</a> is 94th, at <strong>0.1%</strong> (550 of 549,985).</p>

 <p><a href="/location/winnipeg/#industry">Winnipeg</a>, at 749,607 residents, is 69th on mining, at 0.2% (665 of 402,365). <a href="/location/vancouver/#industry">Vancouver</a>, at 662,248 residents, is 38th, at 0.3% (1,250 of 394,670).</p>

 <p>On health care, Edmonton is 38th, at <strong>13.9%</strong> (77,255 of 554,040). Montréal is 45th, at <strong>13.4%</strong> (128,175 of 959,130). Calgary is 58th, at <strong>12.5%</strong> (90,910 of 730,050). Ottawa is 70th, at <strong>11.4%</strong> (62,860 of 549,985). Toronto is 79th, at <strong>10.8%</strong> (163,465 of 1,518,420), below Canada's 12.7%, with the largest count. Winnipeg is 26th, at 15.0% (60,445 of 402,365). Vancouver is 68th, at 11.6% (45,910 of 394,670).</p>

 <p><a href="/location/gatineau/#industry">Gatineau</a>, at 291,041 residents, is already 1st on public administration. On health care it is 57th, at 12.5% (19,415 of 155,315), just ahead of Calgary. Both round to 12.5%.</p>

 <p>On public administration, Ottawa is 2nd. Edmonton is 23rd, at <strong>6.5%</strong> (36,125 of 554,040). <a href="/location/saint-jean-sur-richelieu/#industry">Saint-Jean-sur-Richelieu</a> is 24th, at 6.5% (3,335 of 51,225). Winnipeg is 25th, at 6.5% (26,050 of 402,365). All three round to 6.5%. Edmonton's unrounded share is the highest of the three. Toronto is 83rd, at 3.6% (54,970 of 1,518,420). Montréal is 72nd, at 4.0% (38,595 of 959,130). Calgary is 93rd, at 3.3% (24,185 of 730,050). Vancouver is 78th, at 3.9% (15,240 of 394,670).</p>

 <h2>The low end of the 50,000-person list</h2>
 <p><a href="/location/brampton/#industry">Brampton</a> is last on mining, oil and gas, at <strong>0.1%</strong>. The five lowest all round to 0.1%. They rank on the unrounded share.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Mining, quarrying, and oil and gas</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">97</td><td><a href="/location/niagara-falls/#industry">Niagara Falls</a></td><td>Ontario</td><td class="num">94,415</td><td class="num">45</td><td class="num">46,120</td><td class="num">0.1%</td></tr>
 <tr><td class="num">98</td><td><a href="/location/kitchener/#industry">Kitchener</a></td><td>Ontario</td><td class="num">256,885</td><td class="num">135</td><td class="num">139,695</td><td class="num">0.1%</td></tr>
 <tr><td class="num">99</td><td><a href="/location/markham/#industry">Markham</a></td><td>Ontario</td><td class="num">338,503</td><td class="num">135</td><td class="num">170,540</td><td class="num">0.1%</td></tr>
 <tr><td class="num">100</td><td><a href="/location/vaughan/#industry">Vaughan</a></td><td>Ontario</td><td class="num">323,103</td><td class="num">135</td><td class="num">176,630</td><td class="num">0.1%</td></tr>
 <tr><td class="num">101</td><td><a href="/location/brampton/#industry">Brampton</a></td><td>Ontario</td><td class="num">656,480</td><td class="num">225</td><td class="num">355,755</td><td class="num">0.1%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/waterloo/#industry">Waterloo</a>, at 0.1% (65 of 65,955), is 96th, just ahead of Niagara Falls (45 of 46,120). Kitchener, Markham, and Vaughan each have a count of 135. Kitchener (135 of 139,695) ranks ahead of Markham (135 of 170,540), which ranks ahead of Vaughan (135 of 176,630).</p>

 <p>Wood Buffalo is last on health care, at <strong>6.6%</strong>. The five lowest:</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Health care and social assistance</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">97</td><td><a href="/location/brampton/#industry">Brampton</a></td><td>Ontario</td><td class="num">656,480</td><td class="num">30,440</td><td class="num">355,755</td><td class="num">8.6%</td></tr>
 <tr><td class="num">98</td><td><a href="/location/aurora/#industry">Aurora</a></td><td>Ontario</td><td class="num">62,057</td><td class="num">2,835</td><td class="num">34,205</td><td class="num">8.3%</td></tr>
 <tr><td class="num">99</td><td><a href="/location/halton-hills/#industry">Halton Hills</a></td><td>Ontario</td><td class="num">62,951</td><td class="num">2,785</td><td class="num">36,155</td><td class="num">7.7%</td></tr>
 <tr><td class="num">100</td><td><a href="/location/caledon/#industry">Caledon</a></td><td>Ontario</td><td class="num">76,581</td><td class="num">3,235</td><td class="num">43,140</td><td class="num">7.5%</td></tr>
 <tr><td class="num">101</td><td><a href="/location/wood-buffalo/#industry">Wood Buffalo</a></td><td>Alberta</td><td class="num">72,326</td><td class="num">2,815</td><td class="num">42,655</td><td class="num">6.6%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Waterloo is 96th on health care, at 8.6% (5,670 of 65,955), just ahead of Brampton (30,440 of 355,755). Both round to 8.6%.</p>

 <p>Brampton is also last on public administration, at <strong>2.7%</strong>. The five lowest:</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Public administration</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">97</td><td><a href="/location/drummondville/#industry">Drummondville</a></td><td>Quebec</td><td class="num">79,258</td><td class="num">1,185</td><td class="num">39,755</td><td class="num">3.0%</td></tr>
 <tr><td class="num">98</td><td><a href="/location/kitchener/#industry">Kitchener</a></td><td>Ontario</td><td class="num">256,885</td><td class="num">4,085</td><td class="num">139,695</td><td class="num">2.9%</td></tr>
 <tr><td class="num">99</td><td><a href="/location/waterloo/#industry">Waterloo</a></td><td>Ontario</td><td class="num">121,436</td><td class="num">1,900</td><td class="num">65,955</td><td class="num">2.9%</td></tr>
 <tr><td class="num">100</td><td><a href="/location/windsor/#industry">Windsor</a></td><td>Ontario</td><td class="num">229,660</td><td class="num">2,925</td><td class="num">106,880</td><td class="num">2.7%</td></tr>
 <tr><td class="num">101</td><td><a href="/location/brampton/#industry">Brampton</a></td><td>Ontario</td><td class="num">656,480</td><td class="num">9,670</td><td class="num">355,755</td><td class="num">2.7%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Kitchener (4,085 of 139,695) ranks just ahead of Waterloo (1,900 of 65,955). Both round to 2.9%. Windsor (2,925 of 106,880) ranks just ahead of Brampton (9,670 of 355,755). Both round to 2.7%.</p>

 <h2>The national figure</h2>
 <p>For <a href="/location/canada/#industry">Canada</a>, 239,030 people worked in mining, quarrying, and oil and gas extraction out of a labour force of 19,310,340, which is <strong>1.2%</strong>. Health care and social assistance was 2,446,370, which is <strong>12.7%</strong>. Public administration was 1,188,915, which is <strong>6.2%</strong>. The country's 2021 population was 36,991,981. That Canada figure is the country's published counts in the location file. It is not the sum of the municipal rows above.</p>

 <p>Among the 101 places of 50,000 or more, the median mining share was <strong>0.2%</strong>. <a href="/location/victoria/#industry">Victoria</a> holds that middle place, 51st, at 0.2% (130 of 53,400). The median health-care share was <strong>13.1%</strong>. <a href="/location/st-albert/#industry">St. Albert</a> holds that middle place, 51st, at 13.1% (4,735 of 36,040). <a href="/location/fredericton/#industry">Fredericton</a> is 50th and also rounds to 13.1% (4,590 of 34,905). The median public-administration share was <strong>4.9%</strong>. <a href="/location/ajax/#industry">Ajax</a> holds that middle place, 51st, at 4.9% (3,350 of 68,525).</p>

 <p>On the one-decimal shares used in the tables, 18 places round above Canada's 1.2% on mining and 83 round lower. None round to 1.2%. On health care, 53 places round above Canada's 12.7%, <a href="/location/mirabel/#industry">Mirabel</a> (4,530 of 35,560) and <a href="/location/oshawa/#industry">Oshawa</a> (11,115 of 87,550) round to the same 12.7%, and 46 round lower. On public administration, 28 places round above Canada's 6.2%, three round to the same 6.2% — <a href="/location/medicine-hat/#industry">Medicine Hat</a> (1,965 of 31,715), <a href="/location/sault-ste-marie/#industry">Sault Ste. Marie</a> (2,050 of 33,215), and <a href="/location/kawartha-lakes/#industry">Kawartha Lakes</a> (2,245 of 36,500) — and 70 round lower.</p>

 <p>Added together, those 101 places had 106,045 people in mining, oil and gas out of a labour force of 12,888,495, a combined share of <strong>0.8%</strong>. Health care was <strong>12.5%</strong> (1,608,060 of 12,888,495). Public administration was <strong>5.9%</strong> (764,710 of 12,888,495). The 314 places of 10,000 to 49,999 combine to <strong>1.6%</strong> on mining (52,905 of 3,257,685), <strong>13.0%</strong> on health care (422,220 of 3,257,685), and <strong>6.6%</strong> on public administration (214,360 of 3,257,685).</p>

 <p>The median counts each municipality once. The combined share counts every person in the labour force. On mining, large counts in Calgary, Wood Buffalo, and Edmonton pull the 50,000-person group above the median, and the group still sits below Canada. The smaller band, taken together, sits above Canada. On health care, the 101 places together sit just below Canada, and the smaller band sits just above it. On public administration, the 101 places together sit below Canada, and the smaller band sits above it.</p>

 <p><a href="/location/alberta/#industry">Alberta</a> was the highest province or territory on mining, oil and gas, at <strong>4.9%</strong> (112,890 of 2,295,380). The <a href="/location/northwest-territories/#industry">Northwest Territories</a> were next, at <strong>4.3%</strong> (980 of 22,550). <a href="/location/prince-edward-island/#industry">Prince Edward Island</a> was the lowest, at <strong>0.2%</strong> (200 of 83,500). Calgary, at 4.4%, sits near the Alberta share.</p>

 <p><a href="/location/newfoundland-and-labrador/#industry">Newfoundland and Labrador</a> was the highest on health care, at <strong>16.5%</strong> (40,245 of 243,330). <a href="/location/nunavut/#industry">Nunavut</a> was the lowest, at <strong>9.1%</strong> (1,310 of 14,380). Among provinces, <a href="/location/ontario/#industry">Ontario</a> was the lowest, at <strong>11.6%</strong> (859,910 of 7,399,205).</p>

 <p>Nunavut was the highest on public administration, at <strong>29.3%</strong> (4,220 of 14,380). The Northwest Territories were next, at <strong>27.4%</strong> (6,185 of 22,550). <a href="/location/yukon/#industry">Yukon</a> was 24.6% (5,785 of 23,520). Among provinces, Prince Edward Island was the highest, at <strong>10.9%</strong> (9,105 of 83,500). Alberta was the lowest province or territory, at <strong>5.2%</strong> (118,270 of 2,295,380).</p>

 <h2>Places of 10,000 to 49,999</h2>
 <p>Dropping the floor to 10,000 residents, and stopping below 50,000, leaves <strong>314</strong> census subdivisions. None of them exceed Wood Buffalo's 29.6% on mining, oil and gas. <a href="/location/bonnyville-no-87/#industry">Bonnyville No. 87</a>, at 12,897 residents, is first, at <strong>19.7%</strong>. The top 10 are below. Seven are in Alberta, and one each in Ontario, Quebec, and Saskatchewan.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Mining, quarrying, and oil and gas</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/bonnyville-no-87/#industry">Bonnyville No. 87</a></td><td>Alberta</td><td class="num">12,897</td><td class="num">1,345</td><td class="num">6,815</td><td class="num">19.7%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/yellowhead-county/#industry">Yellowhead County</a></td><td>Alberta</td><td class="num">10,426</td><td class="num">785</td><td class="num">5,220</td><td class="num">15.0%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/timmins/#industry">Timmins</a></td><td>Ontario</td><td class="num">41,145</td><td class="num">3,145</td><td class="num">21,010</td><td class="num">15.0%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/val-d-or/#industry">Val-d'Or</a></td><td>Quebec</td><td class="num">32,752</td><td class="num">2,615</td><td class="num">17,545</td><td class="num">14.9%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/lloydminster-part/#industry">Lloydminster (Part)</a></td><td>Alberta</td><td class="num">19,739</td><td class="num">1,520</td><td class="num">10,735</td><td class="num">14.2%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/estevan/#industry">Estevan</a></td><td>Saskatchewan</td><td class="num">10,851</td><td class="num">835</td><td class="num">5,980</td><td class="num">14.0%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/clearwater-county/#industry">Clearwater County</a></td><td>Alberta</td><td class="num">11,865</td><td class="num">845</td><td class="num">6,475</td><td class="num">13.1%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/cold-lake/#industry">Cold Lake</a></td><td>Alberta</td><td class="num">15,661</td><td class="num">1,120</td><td class="num">8,740</td><td class="num">12.8%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/grande-prairie-county-no-1/#industry">Grande Prairie County No. 1</a></td><td>Alberta</td><td class="num">23,769</td><td class="num">1,665</td><td class="num">13,250</td><td class="num">12.6%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/sylvan-lake/#industry">Sylvan Lake</a></td><td>Alberta</td><td class="num">15,995</td><td class="num">1,070</td><td class="num">8,835</td><td class="num">12.1%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/yellowhead-county/#industry">Yellowhead County</a> (785 of 5,220) ranks just ahead of <a href="/location/timmins/#industry">Timmins</a> (3,145 of 21,010). Both round to 15.0%. Yellowhead County was 5th on the occupation ranking in the trades-towns post, at 29.4% (1,535 of 5,220).</p>

 <p>Bonnyville No. 87 is the municipal district. <a href="/location/bonnyville/#industry">Bonnyville</a>, the town, is a separate census subdivision of 6,404 residents. It falls below the 10,000 floor, so it is not in this ranking. <a href="/location/lloydminster-part/#industry">Lloydminster (Part)</a> is the Alberta census subdivision in this file, population 19,739. A Saskatchewan part is not a separate row here. <a href="/location/grande-prairie-county-no-1/#industry">Grande Prairie County No. 1</a>, population 23,769, is a different census subdivision from the city of Grande Prairie, population 64,141, which is 2nd on the 50,000-person list.</p>

 <p>Fourteen places in this band post a higher health-care share than Thunder Bay's 20.0%. <a href="/location/grand-falls-windsor/#industry">Grand Falls-Windsor</a>, at 13,853 residents, is first, at <strong>24.2%</strong> (1,520 of 6,270). The top 10 are below. Three are in Quebec, two in Newfoundland and Labrador, two in Ontario, and one each in Saskatchewan, New Brunswick, and Nova Scotia.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Health care and social assistance</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/grand-falls-windsor/#industry">Grand Falls-Windsor</a></td><td>Newfoundland and Labrador</td><td class="num">13,853</td><td class="num">1,520</td><td class="num">6,270</td><td class="num">24.2%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/saint-charles-borromee/#industry">Saint-Charles-Borromée</a></td><td>Quebec</td><td class="num">15,285</td><td class="num">1,380</td><td class="num">6,065</td><td class="num">22.8%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/elliot-lake/#industry">Elliot Lake</a></td><td>Ontario</td><td class="num">11,372</td><td class="num">785</td><td class="num">3,540</td><td class="num">22.2%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/north-battleford/#industry">North Battleford</a></td><td>Saskatchewan</td><td class="num">13,836</td><td class="num">1,510</td><td class="num">6,850</td><td class="num">22.0%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/edmundston/#industry">Edmundston</a></td><td>New Brunswick</td><td class="num">16,437</td><td class="num">1,620</td><td class="num">7,410</td><td class="num">21.9%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/kenora/#industry">Kenora</a></td><td>Ontario</td><td class="num">14,967</td><td class="num">1,630</td><td class="num">7,750</td><td class="num">21.0%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/corner-brook/#industry">Corner Brook</a></td><td>Newfoundland and Labrador</td><td class="num">19,333</td><td class="num">1,860</td><td class="num">8,920</td><td class="num">20.9%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/rimouski/#industry">Rimouski</a></td><td>Quebec</td><td class="num">48,935</td><td class="num">4,975</td><td class="num">23,870</td><td class="num">20.8%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/yarmouth-md/#industry">Yarmouth</a></td><td>Nova Scotia</td><td class="num">10,067</td><td class="num">1,055</td><td class="num">5,085</td><td class="num">20.7%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/baie-comeau/#industry">Baie-Comeau</a></td><td>Quebec</td><td class="num">20,687</td><td class="num">2,105</td><td class="num">10,300</td><td class="num">20.4%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Four more also exceed Thunder Bay. <a href="/location/selkirk/#industry">Selkirk</a> is 11th, at 20.3% (930 of 4,590). <a href="/location/portage-la-prairie/#industry">Portage la Prairie</a> is 12th, at 20.2% (1,305 of 6,445). <a href="/location/owen-sound/#industry">Owen Sound</a> is 13th, at 20.2% (1,980 of 9,790). <a href="/location/gander/#industry">Gander</a> is 14th, at 20.1% (1,195 of 5,940). Portage la Prairie ranks just ahead of Owen Sound. Both round to 20.2%.</p>

 <p><a href="/location/yarmouth-md/#industry">Yarmouth</a> in this table is the municipal district, population 10,067. <a href="/location/yarmouth/#industry">Yarmouth</a>, the town, is a separate census subdivision of 6,829 residents. It falls below the 10,000 floor, so it is not in this ranking.</p>

 <p>Three places in this band exceed Gatineau's 26.2% on public administration. <a href="/location/petawawa/#industry">Petawawa</a>, at 18,160 residents, is first, at <strong>45.4%</strong> (4,305 of 9,475). <a href="/location/yellowknife/#industry">Yellowknife</a> is second, at 29.5%. <a href="/location/cantley/#industry">Cantley</a> is third, at 28.8%. The top 10 are below.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Public administration</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/petawawa/#industry">Petawawa</a></td><td>Ontario</td><td class="num">18,160</td><td class="num">4,305</td><td class="num">9,475</td><td class="num">45.4%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/yellowknife/#industry">Yellowknife</a></td><td>Northwest Territories</td><td class="num">20,340</td><td class="num">3,675</td><td class="num">12,475</td><td class="num">29.5%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/cantley/#industry">Cantley</a></td><td>Quebec</td><td class="num">11,449</td><td class="num">1,910</td><td class="num">6,625</td><td class="num">28.8%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/cold-lake/#industry">Cold Lake</a></td><td>Alberta</td><td class="num">15,661</td><td class="num">2,185</td><td class="num">8,740</td><td class="num">25.0%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/whitehorse/#industry">Whitehorse</a></td><td>Yukon</td><td class="num">28,201</td><td class="num">4,110</td><td class="num">16,900</td><td class="num">24.3%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/val-des-monts/#industry">Val-des-Monts</a></td><td>Quebec</td><td class="num">13,328</td><td class="num">1,705</td><td class="num">7,470</td><td class="num">22.8%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/russell/#industry">Russell</a></td><td>Ontario</td><td class="num">19,598</td><td class="num">2,345</td><td class="num">11,065</td><td class="num">21.2%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/clarence-rockland/#industry">Clarence-Rockland</a></td><td>Ontario</td><td class="num">26,505</td><td class="num">2,850</td><td class="num">13,875</td><td class="num">20.5%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/esquimalt/#industry">Esquimalt</a></td><td>British Columbia</td><td class="num">17,533</td><td class="num">2,045</td><td class="num">9,980</td><td class="num">20.5%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/colwood/#industry">Colwood</a></td><td>British Columbia</td><td class="num">18,961</td><td class="num">2,030</td><td class="num">10,200</td><td class="num">19.9%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/clarence-rockland/#industry">Clarence-Rockland</a> (2,850 of 13,875) ranks just ahead of <a href="/location/esquimalt/#industry">Esquimalt</a> (2,045 of 9,980). Both round to 20.5%. Esquimalt is the district municipality, population 17,533. <a href="/location/cold-lake/#industry">Cold Lake</a> is 8th on the smaller mining list, at 12.8% (1,120 of 8,740), and 4th here, at 25.0% (2,185 of 8,740). The two shares use the same labour-force total.</p>

 <p><a href="/location/iqaluit/#industry">Iqaluit</a>, at 7,429 residents, falls below the 10,000 floor. Its public-administration share is 43.5% (1,835 of 4,220). It is not in this ranking. The 45.4% in Petawawa is the whole public-administration sector. The file does not split defence employment out of that sector.</p>

 <p>Random rounding moves a share more when the labour force is small. Petawawa's denominator is 9,475 people. Gatineau's is 155,315, and Toronto's is 1,518,420. A few people rounded into or out of a count change the first decimal in the smaller place and do not change it in the larger one. The ranks above use the published counts as stored.</p>

 <h2>Questions the rankings can answer</h2>
 <p><strong>Which places have the highest oil and gas share?</strong> Among places of 50,000 or more, Wood Buffalo, at 29.6% (12,625 of 42,655), then Grande Prairie, at 10.2% (3,750 of 36,645). The census sector is mining, quarrying, and oil and gas extraction. Greater Sudbury is 3rd, at 9.1% (7,620 of 84,000), and the file does not split mining from oil and gas. Among places of 10,000 to 49,999, Bonnyville No. 87 is first, at 19.7% (1,345 of 6,815), still below Wood Buffalo.</p>

 <p><strong>Does the highest share mean the most jobs?</strong> The share and the count answer different questions. Calgary's mining count is 32,410, larger than Wood Buffalo's 12,625, at a share of 4.4% (32,410 of 730,050). Toronto's health-care count is 163,465, larger than Thunder Bay's 10,685, at a share of 10.8% (163,465 of 1,518,420). Ottawa's public-administration count is 116,235, larger than Gatineau's 40,725, at a share of 21.1% (116,235 of 549,985).</p>

 <p><strong>Where is health care the largest share of the local labour force?</strong> Thunder Bay, at 20.0% (10,685 of 53,350), among places of 50,000 or more. Canada is 12.7% (2,446,370 of 19,310,340). Grand Falls-Windsor leads the 10,000-to-49,999 list, at 24.2% (1,520 of 6,270). The sector includes social assistance. The file does not split that out.</p>

 <p><strong>Where is public administration the largest share?</strong> Among places of 50,000 or more, Gatineau, at 26.2% (40,725 of 155,315), then Ottawa, at 21.1%. Among places of 10,000 to 49,999, Petawawa, at 45.4% (4,305 of 9,475). Iqaluit, below that floor, is 43.5% (1,835 of 4,220). The column is the whole sector.</p>

 <p><strong>What are the cutoff and the denominator?</strong> The headline list is 101 census subdivisions with 50,000 or more residents. The smaller list is 314 census subdivisions with 10,000 to 49,999 residents. The denominator is the published labour force aged 15 and over, the same total as the industry section on each location page. <a href="/location/oakville/#industry">Oakville</a> led the worked-at-home ranking and the bachelor's-degree ranking. On this map its mining share is 0.4% (465 of 113,190), its health-care share is 9.4% (10,655 of 113,190), and its public-administration share is 3.6% (4,035 of 113,190).</p>

 <h2>Compare a place yourself</h2>
 <p>Open any linked place for the full industry breakdown, or set two places side by side in the <a href="/compare/">comparison tool</a>. The education, commute, occupation, and industry sections use the same anchors on location pages and in that tool. The worked-at-home ranking is in <a href="/blog/canadas-top-work-from-home-cities/">Canada's top work-from-home cities</a>. The occupation ranking is in <a href="/blog/canadas-trades-heavy-towns/">Canada's trades-heavy towns</a>. The credential ranking is in <a href="/blog/canadas-bachelors-vs-trades-cities/">bachelor's vs trades</a>.</p>

 <h2>Sources</h2>
 <p>Industry counts, including mining, quarrying, and oil and gas extraction, health care and social assistance, public administration, manufacturing, and agriculture, forestry, fishing and hunting, plus labour-force totals and population, are from the <a href="https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E" target="_blank" rel="noopener">Statistics Canada 2021 Census of Population (Census Profile)</a>, as stored for each place in the Canadian Data Insights location file. Shares on this page are calculated here from those published counts. The occupation counts cited for comparison are from the same file. See <a href="/sources/">how this site handles census data</a>. Statistics Canada data is used under the <a href="https://open.canada.ca/en/open-government-licence-canada" target="_blank" rel="noopener">Open Government Licence – Canada</a>. This post is by Andrew.</p>
 `,
 },
 {
 title: "Canadian News Deep-Dives — October 31, 2026: Canada's EU 'Associate Member' Push, a Record El Niño Winter, Backstreet Boys Seat Refunds",
 slug: "canadian-news-deep-dives-october-31-2026",
 date: "October 31, 2026",
 category: "News",
 readTime: "8 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-10-31.webp",
 chartType: 'bar',
 chartTitle: "Can speak both English and French, 2021 Census (percent)",
 chartData: [
 { name: "Montreal", value: 58.5 },
 { name: "Canada", value: 18.0 },
 ],
 excerpt: "Three deep-dives: what Canada actually got from the Canada-EU summit and what 'associate member' would mean, what a record 'super' El Niño means for your winter, and why Backstreet Boys fans in Toronto face a Nov. 22 refund-or-relocate choice.",
 content: `
 <p><strong>TL;DR:</strong> Today's most-searched Canadian news stories on Google Trends Canada, explained in depth. Canada and the EU launched an <strong>Alliance for the Future</strong> in Montreal, and Prime Minister Mark Carney says Canada wants to become the EU's <strong>first associate member</strong>, a status that doesn't exist yet. A record "super" El Niño points to a <strong>milder-than-normal winter</strong> for most of Canada, but a drier one in the West. And Backstreet Boys fans who bought obstructed-view presale seats for the 2027 Toronto shows say their replacement seats are worse, with a <strong>Nov. 22</strong> refund-or-relocate deadline.</p>

 <h2 id="canada-eu-alliance">1. Canada wants to be the EU's first 'associate member.' Here's what was actually agreed</h2>
 <p>Canada hosted the 21st Canada-EU Summit in Montreal on Oct. 29-30, with European Council President António Costa and European Commission President Ursula von der Leyen. The leaders launched the <strong>Alliance for the Future</strong> and announced more than twenty new measures (Prime Minister of Canada). "We are working toward the deepest possible partnership, short of accession because of our geography, with Canada becoming the European Union's first associate member," Carney said in his closing remarks (CBC News).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/hTyIoCv08jM" title="What Canada Actually Got From the EU Summit" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/OMBk4X4Y67s" title="Canada Wants Into the EU. Here&#x27;s the Catch" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>What's signed or concluded:</strong> a Canada-EU Digital Trade Agreement, Canada's first agreement dedicated entirely to digital trade; a Canada-EU Competition Agreement to crack down on anti-competitive practices on both sides of the Atlantic; and Canada joining the European High Performance Computing Joint Undertaking, which gives Canadian researchers and businesses access to the JUPITER supercomputer. Ottawa also announced up to <strong>$2.5 billion</strong> in financing for Alberta-based De Havilland to increase waterbomber production, and a more than <strong>$44 million</strong> contract for Montreal-based Galvion to supply military helmets to Latvia (Prime Minister of Canada).</p>
 <p><strong>What's still to negotiate:</strong> connecting Canadian and EU instant payment systems, a working group on opening banking and insurance markets, expanding Canada's role in the Erasmus+ student exchange program, and joining the next Horizon Europe research program (Prime Minister of Canada).</p>
 <p><strong>The catch on 'associate member':</strong> the status doesn't currently exist in the EU. Sources told CBC News the term was removed from the draft joint statement, with one saying Germany called it a red line; the final text calls for "an ever-closer association of Canada to the EU, short of full membership itself." A Canadian official said there is no formal process: "It's a concept." Asked about cost, Carney said "we don't view this as paying for something, we view this as coming together." He wants to conclude negotiations in June, with Canada's cabinet and the European Commission meeting in March. EU members would have to vote, and Carney has said a new partnership will go to a vote in Parliament. Opposition Leader Pierre Poilievre called the summit "big talk" with a lack of concrete results (CBC News).</p>
 <p><strong>The trade stakes:</strong> the EU is Canada's second-largest trading partner for goods and services, about <strong>$178 billion</strong> in 2025, and Canadian businesses exported nearly <strong>$15 billion</strong> in digitally deliverable services to the EU in 2024 (Prime Minister of Canada).</p>
 <p><strong>By the numbers (2021 Census):</strong> in <a href="/location/montreal/#languages">Montreal</a>, the summit's host city, <strong>58.5%</strong> of residents (1,018,100 of 1,741,260) could speak both English and French, compared with <strong>18.0%</strong> across <a href="/location/canada/#languages">Canada</a> (6,581,680 of 36,620,955).</p>
 <p><strong>Why it matters to you:</strong> the concrete wins are mostly for businesses and researchers for now. Watch March and June for what "associate member" would actually mean, and what it would cost.</p>
 <p>Sources: <a href="https://www.pm.gc.ca/en/news/news-releases/2026/10/30/canada-and-european-union-announce-new-alliance-future-create-greater" target="_blank" rel="noopener">Prime Minister of Canada</a> · <a href="https://www.pm.gc.ca/en/news/statements/2026/10/30/joint-statement-canada-and-european-union-building-together-alliance" target="_blank" rel="noopener">Joint statement</a> · <a href="https://www.cbc.ca/news/politics/european-union-canada-associate-member-von-der-leyen-9.7401989" target="_blank" rel="noopener">CBC News</a></p>

 <h2 id="super-el-nino">2. A record 'super' El Niño: what it means for Canada's winter</h2>
 <p>This year's El Niño, a warming of the central Pacific Ocean, hasn't even peaked yet; that's expected some time in December. It has already broken records, with daily ocean temperatures reaching nearly <strong>3.5 C</strong> above the 1991-2020 average, beating the previous high of 3.08 C in 2015 (CBC News).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/WBgFcdNRNxg" title="Why El Niño Means a Milder Canadian Winter" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/dpbZrgJbdPM" title="This El Niño Already Broke a Record" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>Not yet:</strong> Bill Merryfield, a research scientist with Environment and Climate Change Canada, says El Niño's larger impacts across Canada generally don't set in until late December. "They tend to sort of intensify as the winter sets in." Atlantic Canada has already felt it: only one named hurricane has formed in the Atlantic basin so far this season, which ends Nov. 30 (CBC News).</p>
 <p><strong>Warm, and dry in the West:</strong> "We tend to see unusually mild winters really from coast to coast across the provinces," Merryfield said, noting Prairie winter temperatures in the 1997-98 and 2015-16 events were as much as five degrees or more above historical norms. Zeke Hausfather of Berkeley Earth expects drier conditions from December in B.C., Alberta and Saskatchewan, with 12 of 13 modelling groups expecting those regions to get <strong>19 per cent</strong> less rainfall. That raises fire risk heading into 2027 (CBC News).</p>
 <p><strong>Still winter:</strong> Hausfather says most of north-central Canada is expected to be about two degrees warmer than normal, but "weather isn't going away." Cold days and snowstorms still happen (CBC News). The Weather Network also flags a possible unusual weakening of the polar vortex in early November, though its forecast still favours a mild start to winter across much of Canada (The Weather Network).</p>
 <p><strong>Why it matters to you:</strong> most of Canada should get a milder-than-normal winter, but don't skip winter tires or storm prep. In the West, a dry winter is the bigger worry for next fire season.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/science/el-nino-winter-9.7398251" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.theweathernetwork.com/en/news/weather/forecasts/canada-who-woke-up-the-polar-vortex-early" target="_blank" rel="noopener">The Weather Network</a></p>

 <h2 id="backstreet-boys-seats">3. Backstreet Boys fans moved to cheaper, still-obstructed seats: your refund deadline</h2>
 <p>The Backstreet Boys are expected to play <strong>12 shows</strong> at Toronto's Rogers Centre across four weekends from February to March 2027. Rogers, the organizer, gave its customers "exclusive" access to an Oct. 5 presale; Live Nation runs the concerts and its subsidiary Ticketmaster sells the tickets. Days later, dozens of fans said Ticketmaster hadn't flagged their seats as obstructed, and that similar seats were later selling at a discount (CBC News).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/8jciqpCqO5w" title="Backstreet Boys Fans Paid Double for Blocked Seats" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/wnYBjmzvNIU" title="Did Fans Pay Double for Blocked Seats?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>The price gap:</strong> Thunder Bay fan Lisa Parent paid just over <strong>$5,500</strong> for eight presale tickets for the Feb. 20 show. The same seats for a March 5 show carried a "partially obstructed view" warning and totalled just over <strong>$2,900</strong>, about half. On Oct. 7, a Ticketmaster agent had told her the seats were "not located under obstructed view" (CBC News).</p>
 <p><strong>The fix that wasn't:</strong> Live Nation promised affected fans would be "proactively relocated to comparable full-view locations." But Betsabe Bustillos of Welland, Ont., who paid around <strong>$1,300</strong> for four second-row seats, says she was moved much farther back, to seats that are also obstructed. She says she must tell Ticketmaster by <strong>Nov. 22</strong> whether she wants a refund or the relocation. Another fan, Giulianna Heto, says an agent suggested she resell her tickets and not mention the obstruction. Live Nation apologized: "We understand this has been frustrating and appreciate the patience of fans as we work to resolve these issues" (CBC News).</p>
 <p><strong>Why it matters to you:</strong> if you bought presale seats, check your tickets for an obstructed-view label, keep screenshots of what you were shown at purchase, and watch for the refund-or-relocate deadline in your Ticketmaster messages.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/canada/toronto/live-nation-relocates-backstreet-boys-fans-to-cheaper-obstructed-seats-9.7403274" target="_blank" rel="noopener">CBC News (Oct. 30)</a> · <a href="https://www.cbc.ca/news/canada/toronto/backstreet-boys-toronto-fans-presale-tickets-9.7380358" target="_blank" rel="noopener">CBC News (Oct. 15)</a> · <a href="https://www.ctvnews.ca/toronto/consumer-alert/article/backstreet-boys-fans-upset-after-seats-they-bought-for-toronto-show-turned-out-to-be-obstructed/" target="_blank" rel="noopener">CTV News Toronto</a></p>

 <h2>Data sources</h2>
 <p>Language figures are from the 2021 Census of Population as presented on Canadian Data Insights location pages; shares are calculated from those counts. See <a href="/sources/">Data sources</a>. News facts are from the linked reports. Topics were chosen using Google Trends Canada interest on the morning of Oct. 31, 2026.</p>
 `,
 },
 {
 title: "Bachelor's vs trades: education mix by Canadian city (2021 Census)",
 slug: "canadas-bachelors-vs-trades-cities",
 date: "October 30, 2026",
 category: "Education",
 readTime: "8 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadas-bachelors-vs-trades-cities.webp",
 chartType: 'bar',
 chartTitle: "Bachelor's degree or higher, places of 50,000 or more (percent)",
 chartData: [
 { name: "Oakville", value: 47.9 },
 { name: "Vancouver", value: 44.9 },
 { name: "Richmond Hill", value: 44.7 },
 { name: "N. Van. District", value: 44.0 },
 { name: "Waterloo", value: 43.6 },
 { name: "Victoria", value: 42.6 },
 { name: "North Vancouver", value: 42.4 },
 { name: "Ottawa", value: 41.4 },
 ],
 excerpt: "Oakville led Canadian places of 50,000 or more: 47.9% of residents aged 15 and over held a bachelor's degree or higher. Saguenay led on apprenticeship or trades certificates, at 23.2%. In nine of those places, trades certificates outnumber degrees. Canada was 26.7% and 8.7%.",
 content: `

 <p>In the 2021 Census, <strong>47.9%</strong> of <a href="/location/oakville/#education">Oakville</a> residents aged 15 and over held a bachelor's degree or higher — the highest share among Canada's <strong>101</strong> census subdivisions with <strong>50,000</strong> or more residents. <a href="/location/vancouver/#education">Vancouver</a> was next, at 44.9%. Across <a href="/location/canada/#education">Canada</a>, the same share was <strong>26.7%</strong>.</p>

 <p>The other ranking uses the apprenticeship or trades certificate, and the same population. <a href="/location/saguenay/#education">Saguenay</a> led those 101 places, at <strong>23.2%</strong>. Canada's share was <strong>8.7%</strong>. In nine of the 101, trades certificates outnumber bachelor's degrees. All nine are in Quebec. A separate list further down covers places of 10,000 to 49,999. <a href="/location/westmount/#education">Westmount</a>, at 19,658 residents, leads that smaller degree list, at 63.3%.</p>

 <p>Both percentages divide a published count by the population aged 15 and over. Bachelor's degree or higher is one highest credential. Apprenticeship or trades certificate is another. A person is in one group, not both. College, CEGEP or other non-university certificate is a third group, and it is not inside either share. For Canada, that college share was 18.8% (5,714,490 of 30,335,915). The education section on each location page uses these same counts and the same denominator.</p>

 <p>This is a different ranking from <a href="/blog/canadas-trades-heavy-towns/">Canada's trades-heavy towns</a>. That post counts people whose job was in trades, transport and equipment operators, as a share of the labour force. This post counts credentials, as a share of everyone aged 15 and over. <a href="/location/wood-buffalo/#education">Wood Buffalo</a> led the occupation list, at 31.3% (13,345 of 42,655). On this credential list it is 13th, at 14.5% (8,025 of 55,245), and bachelor's degrees still outnumber trades certificates there (10,790 and 8,025).</p>

 <p>Statistics Canada randomly rounds census counts, so a set of categories can miss its published total by a few people. For Canada, the four published parts of postsecondary — trades certificate, college or CEGEP, university certificate below the bachelor level, and bachelor's or higher — add up to the postsecondary total of 17,339,045. This page does not adjust municipal rows for rounding, and it does not estimate any remainder.</p>

 <h2>Places of 50,000 or more: bachelor's degree or higher</h2>
 <p>The ranking below keeps the list to census subdivisions — cities, towns, and other municipalities — with a 2021 population of at least 50,000. That threshold leaves 101 places. Every figure is calculated from the census counts in this site's location file. Nine of the top 15 are in Ontario, five are in British Columbia, and one is in New Brunswick.</p>

 <p><a href="/location/toronto/#education">Toronto</a> does not lead the share. It has the largest bachelor's count in the group of 101: <strong>976,620</strong> people.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Bachelor's or higher</th>
 <th class="num">Trades certificate</th>
 <th class="num">Aged 15+</th>
 <th class="num">Bachelor's share</th>
 <th class="num">Trades share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/oakville/#education">Oakville</a></td><td>Ontario</td><td class="num">213,759</td><td class="num">83,230</td><td class="num">4,910</td><td class="num">173,625</td><td class="num">47.9%</td><td class="num">2.8%</td></tr>
<tr><td class="num">2</td><td><a href="/location/vancouver/#education">Vancouver</a></td><td>British Columbia</td><td class="num">662,248</td><td class="num">260,240</td><td class="num">24,410</td><td class="num">580,010</td><td class="num">44.9%</td><td class="num">4.2%</td></tr>
<tr><td class="num">3</td><td><a href="/location/richmond-hill/#education">Richmond Hill</a></td><td>Ontario</td><td class="num">202,022</td><td class="num">76,510</td><td class="num">5,260</td><td class="num">170,980</td><td class="num">44.7%</td><td class="num">3.1%</td></tr>
<tr><td class="num">4</td><td><a href="/location/north-vancouver-district/#education">North Vancouver District</a></td><td>British Columbia</td><td class="num">88,168</td><td class="num">32,065</td><td class="num">3,850</td><td class="num">72,820</td><td class="num">44.0%</td><td class="num">5.3%</td></tr>
<tr><td class="num">5</td><td><a href="/location/waterloo/#education">Waterloo</a></td><td>Ontario</td><td class="num">121,436</td><td class="num">43,915</td><td class="num">3,185</td><td class="num">100,820</td><td class="num">43.6%</td><td class="num">3.2%</td></tr>
<tr><td class="num">6</td><td><a href="/location/victoria/#education">Victoria</a></td><td>British Columbia</td><td class="num">91,867</td><td class="num">33,860</td><td class="num">4,320</td><td class="num">79,470</td><td class="num">42.6%</td><td class="num">5.4%</td></tr>
<tr><td class="num">7</td><td><a href="/location/north-vancouver/#education">North Vancouver</a></td><td>British Columbia</td><td class="num">58,120</td><td class="num">21,280</td><td class="num">2,965</td><td class="num">50,205</td><td class="num">42.4%</td><td class="num">5.9%</td></tr>
<tr><td class="num">8</td><td><a href="/location/ottawa/#education">Ottawa</a></td><td>Ontario</td><td class="num">1,017,449</td><td class="num">345,465</td><td class="num">29,735</td><td class="num">834,135</td><td class="num">41.4%</td><td class="num">3.6%</td></tr>
<tr><td class="num">9</td><td><a href="/location/toronto/#education">Toronto</a></td><td>Ontario</td><td class="num">2,794,356</td><td class="num">976,620</td><td class="num">80,935</td><td class="num">2,377,950</td><td class="num">41.1%</td><td class="num">3.4%</td></tr>
<tr><td class="num">10</td><td><a href="/location/aurora/#education">Aurora</a></td><td>Ontario</td><td class="num">62,057</td><td class="num">20,715</td><td class="num">1,785</td><td class="num">50,830</td><td class="num">40.8%</td><td class="num">3.5%</td></tr>
<tr><td class="num">11</td><td><a href="/location/milton/#education">Milton</a></td><td>Ontario</td><td class="num">132,979</td><td class="num">40,300</td><td class="num">3,505</td><td class="num">99,460</td><td class="num">40.5%</td><td class="num">3.5%</td></tr>
<tr><td class="num">12</td><td><a href="/location/markham/#education">Markham</a></td><td>Ontario</td><td class="num">338,503</td><td class="num">111,165</td><td class="num">7,030</td><td class="num">283,405</td><td class="num">39.2%</td><td class="num">2.5%</td></tr>
<tr><td class="num">13</td><td><a href="/location/fredericton/#education">Fredericton</a></td><td>New Brunswick</td><td class="num">63,116</td><td class="num">20,220</td><td class="num">2,515</td><td class="num">52,730</td><td class="num">38.3%</td><td class="num">4.8%</td></tr>
<tr><td class="num">14</td><td><a href="/location/burnaby/#education">Burnaby</a></td><td>British Columbia</td><td class="num">249,125</td><td class="num">81,580</td><td class="num">10,870</td><td class="num">213,475</td><td class="num">38.2%</td><td class="num">5.1%</td></tr>
<tr><td class="num">15</td><td><a href="/location/mississauga/#education">Mississauga</a></td><td>Ontario</td><td class="num">717,961</td><td class="num">230,635</td><td class="num">22,470</td><td class="num">603,595</td><td class="num">38.2%</td><td class="num">3.7%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Shares are shown to one decimal place, matching the location pages. <a href="/location/burnaby/#education">Burnaby</a> (81,580 of 213,475) ranks just ahead of <a href="/location/mississauga/#education">Mississauga</a> (230,635 of 603,595). Both round to 38.2%.</p>

 <p><a href="/location/north-vancouver-district/#education">North Vancouver District</a> in this table is the district municipality, population 88,168. <a href="/location/north-vancouver/#education">North Vancouver</a> is the city, population 58,120, at 42.4% (21,280 of 50,205). <a href="/location/waterloo/#education">Waterloo</a> is the city of 121,436, not a regional total. <a href="/location/fredericton/#education">Fredericton</a> is the one Atlantic place in the top 15, at 38.3% (20,220 of 52,730). <a href="/location/new-brunswick/#education">New Brunswick</a> as a whole was 19.0% (122,865 of 648,245).</p>

 <h2>Apprenticeship or trades certificate</h2>
 <p>The same 101 places, ranked the other way. The top 12 are in Quebec, and 14 of the top 15 are. <a href="/location/wood-buffalo/#education">Wood Buffalo</a> is the one place outside Quebec in that top 15.</p>

 <p><a href="/location/montreal/#education">Montréal</a> does not lead the share. It has the largest trades-certificate count in the group of 101: <strong>135,320</strong> people. Its bachelor's count is larger still, at 522,915.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Bachelor's or higher</th>
 <th class="num">Trades certificate</th>
 <th class="num">Aged 15+</th>
 <th class="num">Bachelor's share</th>
 <th class="num">Trades share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/saguenay/#education">Saguenay</a></td><td>Quebec</td><td class="num">144,723</td><td class="num">20,985</td><td class="num">27,700</td><td class="num">119,590</td><td class="num">17.5%</td><td class="num">23.2%</td></tr>
<tr><td class="num">2</td><td><a href="/location/mirabel/#education">Mirabel</a></td><td>Quebec</td><td class="num">61,108</td><td class="num">7,055</td><td class="num">10,485</td><td class="num">48,245</td><td class="num">14.6%</td><td class="num">21.7%</td></tr>
<tr><td class="num">3</td><td><a href="/location/mascouche/#education">Mascouche</a></td><td>Quebec</td><td class="num">51,183</td><td class="num">6,190</td><td class="num">8,475</td><td class="num">39,930</td><td class="num">15.5%</td><td class="num">21.2%</td></tr>
<tr><td class="num">4</td><td><a href="/location/drummondville/#education">Drummondville</a></td><td>Quebec</td><td class="num">79,258</td><td class="num">8,710</td><td class="num">12,525</td><td class="num">64,035</td><td class="num">13.6%</td><td class="num">19.6%</td></tr>
<tr><td class="num">5</td><td><a href="/location/terrebonne/#education">Terrebonne</a></td><td>Quebec</td><td class="num">119,944</td><td class="num">15,170</td><td class="num">18,230</td><td class="num">94,250</td><td class="num">16.1%</td><td class="num">19.3%</td></tr>
<tr><td class="num">6</td><td><a href="/location/saint-jean-sur-richelieu/#education">Saint-Jean-sur-Richelieu</a></td><td>Quebec</td><td class="num">97,873</td><td class="num">12,265</td><td class="num">14,835</td><td class="num">79,075</td><td class="num">15.5%</td><td class="num">18.8%</td></tr>
<tr><td class="num">7</td><td><a href="/location/repentigny/#education">Repentigny</a></td><td>Quebec</td><td class="num">86,100</td><td class="num">12,230</td><td class="num">12,515</td><td class="num">69,450</td><td class="num">17.6%</td><td class="num">18.0%</td></tr>
<tr><td class="num">8</td><td><a href="/location/saint-hyacinthe/#education">Saint-Hyacinthe</a></td><td>Quebec</td><td class="num">57,239</td><td class="num">6,540</td><td class="num">8,285</td><td class="num">46,350</td><td class="num">14.1%</td><td class="num">17.9%</td></tr>
<tr><td class="num">9</td><td><a href="/location/trois-rivieres/#education">Trois-Rivières</a></td><td>Quebec</td><td class="num">139,163</td><td class="num">22,550</td><td class="num">20,005</td><td class="num">114,125</td><td class="num">19.8%</td><td class="num">17.5%</td></tr>
<tr><td class="num">10</td><td><a href="/location/granby/#education">Granby</a></td><td>Quebec</td><td class="num">69,025</td><td class="num">7,405</td><td class="num">9,680</td><td class="num">56,025</td><td class="num">13.2%</td><td class="num">17.3%</td></tr>
<tr><td class="num">11</td><td><a href="/location/levis/#education">Lévis</a></td><td>Quebec</td><td class="num">149,683</td><td class="num">29,765</td><td class="num">20,365</td><td class="num">121,095</td><td class="num">24.6%</td><td class="num">16.8%</td></tr>
<tr><td class="num">12</td><td><a href="/location/sherbrooke/#education">Sherbrooke</a></td><td>Quebec</td><td class="num">172,950</td><td class="num">34,895</td><td class="num">23,115</td><td class="num">139,990</td><td class="num">24.9%</td><td class="num">16.5%</td></tr>
<tr><td class="num">13</td><td><a href="/location/wood-buffalo/#education">Wood Buffalo</a></td><td>Alberta</td><td class="num">72,326</td><td class="num">10,790</td><td class="num">8,025</td><td class="num">55,245</td><td class="num">19.5%</td><td class="num">14.5%</td></tr>
<tr><td class="num">14</td><td><a href="/location/blainville/#education">Blainville</a></td><td>Quebec</td><td class="num">59,819</td><td class="num">11,665</td><td class="num">6,900</td><td class="num">48,010</td><td class="num">24.3%</td><td class="num">14.4%</td></tr>
<tr><td class="num">15</td><td><a href="/location/quebec-city/#education">Québec</a></td><td>Quebec</td><td class="num">549,459</td><td class="num">132,100</td><td class="num">64,890</td><td class="num">452,695</td><td class="num">29.2%</td><td class="num">14.3%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/quebec-city/#education">Québec</a> (64,890 of 452,695) ranks just ahead of <a href="/location/longueuil/#education">Longueuil</a> (29,680 of 207,820). Both round to 14.3%. Longueuil is 16th, just outside the table. Québec in that sentence is the city, not <a href="/location/quebec/#education">the province</a>.</p>

 <p>A high trades-certificate share is not the same fact as trades certificates outnumbering degrees. <a href="/location/trois-rivieres/#education">Trois-Rivières</a> is 9th on this list, at 17.5% (20,005 of 114,125), and bachelor's degrees are still higher, at 19.8% (22,550 of 114,125). <a href="/location/wood-buffalo/#education">Wood Buffalo</a>, 13th here, is the same kind of case: 10,790 bachelor's degrees and 8,025 trades certificates.</p>

 <p>College or CEGEP stays near the national share inside this top 10. It runs from 16.2% in <a href="/location/saint-hyacinthe/#education">Saint-Hyacinthe</a> (7,530 of 46,350) to 19.8% in <a href="/location/saguenay/#education">Saguenay</a> (23,725 of 119,590). Canada is 18.8%. Trades-certificate shares in the same ten places run from 17.3% to 23.2%, above Canada's 8.7%.</p>

 <h2>Where trades certificates outnumber degrees</h2>
 <p>Nine of the 101 places have more residents whose highest credential is an apprenticeship or trades certificate than residents whose highest credential is a bachelor's degree or higher. All nine are in Quebec. The ratio is the trades-certificate count divided by the bachelor's-or-higher count, shown to two decimal places.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Trades certificate</th>
 <th class="num">Bachelor's or higher</th>
 <th class="num">Trades per degree</th>
 <th class="num">Trades share</th>
 <th class="num">Bachelor's share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/mirabel/#education">Mirabel</a></td><td>Quebec</td><td class="num">61,108</td><td class="num">10,485</td><td class="num">7,055</td><td class="num">1.49</td><td class="num">21.7%</td><td class="num">14.6%</td></tr>
<tr><td class="num">2</td><td><a href="/location/drummondville/#education">Drummondville</a></td><td>Quebec</td><td class="num">79,258</td><td class="num">12,525</td><td class="num">8,710</td><td class="num">1.44</td><td class="num">19.6%</td><td class="num">13.6%</td></tr>
<tr><td class="num">3</td><td><a href="/location/mascouche/#education">Mascouche</a></td><td>Quebec</td><td class="num">51,183</td><td class="num">8,475</td><td class="num">6,190</td><td class="num">1.37</td><td class="num">21.2%</td><td class="num">15.5%</td></tr>
<tr><td class="num">4</td><td><a href="/location/saguenay/#education">Saguenay</a></td><td>Quebec</td><td class="num">144,723</td><td class="num">27,700</td><td class="num">20,985</td><td class="num">1.32</td><td class="num">23.2%</td><td class="num">17.5%</td></tr>
<tr><td class="num">5</td><td><a href="/location/granby/#education">Granby</a></td><td>Quebec</td><td class="num">69,025</td><td class="num">9,680</td><td class="num">7,405</td><td class="num">1.31</td><td class="num">17.3%</td><td class="num">13.2%</td></tr>
<tr><td class="num">6</td><td><a href="/location/saint-hyacinthe/#education">Saint-Hyacinthe</a></td><td>Quebec</td><td class="num">57,239</td><td class="num">8,285</td><td class="num">6,540</td><td class="num">1.27</td><td class="num">17.9%</td><td class="num">14.1%</td></tr>
<tr><td class="num">7</td><td><a href="/location/saint-jean-sur-richelieu/#education">Saint-Jean-sur-Richelieu</a></td><td>Quebec</td><td class="num">97,873</td><td class="num">14,835</td><td class="num">12,265</td><td class="num">1.21</td><td class="num">18.8%</td><td class="num">15.5%</td></tr>
<tr><td class="num">8</td><td><a href="/location/terrebonne/#education">Terrebonne</a></td><td>Quebec</td><td class="num">119,944</td><td class="num">18,230</td><td class="num">15,170</td><td class="num">1.20</td><td class="num">19.3%</td><td class="num">16.1%</td></tr>
<tr><td class="num">9</td><td><a href="/location/repentigny/#education">Repentigny</a></td><td>Quebec</td><td class="num">86,100</td><td class="num">12,515</td><td class="num">12,230</td><td class="num">1.02</td><td class="num">18.0%</td><td class="num">17.6%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/mirabel/#education">Mirabel</a> is the widest gap, at 1.49 trades certificates for every bachelor's degree or higher (10,485 and 7,055). <a href="/location/repentigny/#education">Repentigny</a> is the narrowest. Trades certificates lead by 285 people (12,515 and 12,230), a ratio of 1.02.</p>

 <p>The other end of the same ratio is a degree-heavy suburb. In <a href="/location/oakville/#education">Oakville</a> there are 16.95 people with a bachelor's degree or higher for every trades certificate (83,230 and 4,910). <a href="/location/markham/#education">Markham</a> is next, at 15.81 (111,165 and 7,030). <a href="/location/richmond-hill/#education">Richmond Hill</a> is third, at 14.55 (76,510 and 5,260). Canada is 3.06 (8,086,245 and 2,641,555).</p>

 <p><a href="/location/markham/#education">Markham</a> has the lowest trades-certificate share in the group of 101, at 2.5%. <a href="/location/oakville/#education">Oakville</a> is second-lowest, at 2.8%, and first on the bachelor's share. Oakville also led the worked-at-home ranking in <a href="/blog/canadas-top-work-from-home-cities/">Canada's top work-from-home cities</a>, and it was last on the occupation list in the trades-towns post, at 9.0% (10,235 of 113,190). The three rankings use different census questions. Worked at home is a share of the employed labour force. The occupation share uses the labour force. This post uses the population aged 15 and over.</p>

 <h2>Where the largest cities land</h2>
 <p>Five census subdivisions in the file have 1,000,000 residents or more. <a href="/location/ottawa/#education">Ottawa</a> is 8th on bachelor's degrees, at <strong>41.4%</strong> (345,465 of 834,135), and 94th on trades certificates, at 3.6% (29,735 of 834,135). <a href="/location/toronto/#education">Toronto</a> is 9th and 97th, at 41.1% and 3.4%. <a href="/location/montreal/#education">Montréal</a> is 19th and 30th, at 36.0% (522,915 of 1,453,295) and 9.3% (135,320 of 1,453,295). <a href="/location/calgary/#education">Calgary</a> is 22nd and 64th, at 35.7% (377,450 of 1,056,230) and 5.9% (62,155 of 1,056,230). <a href="/location/edmonton/#education">Edmonton</a> is 34th and 42nd, at 29.7% (241,480 of 812,610) and 7.3% (59,580 of 812,610).</p>

 <p><a href="/location/winnipeg/#education">Winnipeg</a>, at 749,607 residents, is 37th on bachelor's degrees, at 29.2% (178,745 of 612,550), and 68th on trades certificates, at 5.7% (34,885 of 612,550). <a href="/location/vancouver/#education">Vancouver</a> is already in the first table: 2nd on bachelor's degrees and 88th on trades certificates, at 4.2% (24,410 of 580,010).</p>

 <h2>The low end of the 50,000-person list</h2>
 <p><a href="/location/norfolk-county/#education">Norfolk County</a> is last on bachelor's degrees among the 101 places, at <strong>12.5%</strong>. The five lowest:</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Bachelor's or higher</th>
 <th class="num">Trades certificate</th>
 <th class="num">Aged 15+</th>
 <th class="num">Bachelor's share</th>
 <th class="num">Trades share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">97</td><td><a href="/location/drummondville/#education">Drummondville</a></td><td>Quebec</td><td class="num">79,258</td><td class="num">8,710</td><td class="num">12,525</td><td class="num">64,035</td><td class="num">13.6%</td><td class="num">19.6%</td></tr>
<tr><td class="num">98</td><td><a href="/location/kawartha-lakes/#education">Kawartha Lakes</a></td><td>Ontario</td><td class="num">79,247</td><td class="num">8,985</td><td class="num">5,420</td><td class="num">66,700</td><td class="num">13.5%</td><td class="num">8.1%</td></tr>
<tr><td class="num">99</td><td><a href="/location/granby/#education">Granby</a></td><td>Quebec</td><td class="num">69,025</td><td class="num">7,405</td><td class="num">9,680</td><td class="num">56,025</td><td class="num">13.2%</td><td class="num">17.3%</td></tr>
<tr><td class="num">100</td><td><a href="/location/chatham-kent/#education">Chatham-Kent</a></td><td>Ontario</td><td class="num">103,988</td><td class="num">11,030</td><td class="num">5,500</td><td class="num">85,225</td><td class="num">12.9%</td><td class="num">6.5%</td></tr>
<tr><td class="num">101</td><td><a href="/location/norfolk-county/#education">Norfolk County</a></td><td>Ontario</td><td class="num">67,490</td><td class="num">6,975</td><td class="num">4,405</td><td class="num">55,980</td><td class="num">12.5%</td><td class="num">7.9%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Last on bachelor's degrees is not the same fact as the smallest postsecondary share. <a href="/location/norfolk-county/#education">Norfolk County</a>'s postsecondary share is 47.2% (26,410 of 55,980), below Canada's 57.2% (17,339,045 of 30,335,915). Its college share is 25.5% (14,250 of 55,980), above Canada's 18.8%. <a href="/location/kawartha-lakes/#education">Kawartha Lakes</a> is 98th on bachelor's degrees and 37th on trades certificates, at 8.1% (5,420 of 66,700). Its college share is 26.0% (17,330 of 66,700), and its postsecondary share is 49.0% (32,655 of 66,700).</p>

 <p>Those two places sat near the top of the occupation ranking. <a href="/location/kawartha-lakes/#education">Kawartha Lakes</a> was 2nd, at 24.7% of the labour force (9,030 of 36,500). <a href="/location/norfolk-county/#education">Norfolk County</a> was 3rd, at 24.3% (7,685 of 31,620). Their trades-certificate shares, 8.1% and 7.9%, sit near Canada's 8.7%. A job in the trades and a trades certificate as one's highest credential are different census facts.</p>

 <p>On the trades-certificate ranking, <a href="/location/markham/#education">Markham</a> is last, at 2.5% (7,030 of 283,405). Then <a href="/location/oakville/#education">Oakville</a> at 2.8%, <a href="/location/richmond-hill/#education">Richmond Hill</a> at 3.1% (5,260 of 170,980), <a href="/location/waterloo/#education">Waterloo</a> at 3.2% (3,185 of 100,820), and <a href="/location/toronto/#education">Toronto</a> at 3.4% (80,935 of 2,377,950). <a href="/location/milton/#education">Milton</a> (3,505 of 99,460) ranks just ahead of <a href="/location/aurora/#education">Aurora</a> (1,785 of 50,830). Both round to 3.5%. Toronto's trades-certificate count is still the second-largest in the group of 101, after Montréal.</p>

 <h2>The national figure</h2>
 <p>For <a href="/location/canada/#education">Canada</a>, 8,086,245 people held a bachelor's degree or higher out of a population aged 15 and over of 30,335,915, which is <strong>26.7%</strong>. The trades-certificate count was 2,641,555, which is <strong>8.7%</strong>. The country's 2021 population was 36,991,981. That Canada figure is the country's published counts in the location file. It is not the sum of the municipal rows above.</p>

 <p>High school diploma or equivalency also rounds to 26.7%, from a larger count: 8,097,295 of 30,335,915. The two groups are different people. Postsecondary credentials, the wider group that contains both degrees and trades certificates, were 57.2% (17,339,045 of 30,335,915).</p>

 <p>Among the 101 places of 50,000 or more, the median bachelor's share was <strong>24.9%</strong>. <a href="/location/laval/#education">Laval</a> holds that middle place, 51st, at 24.9% (88,110 of 354,415). <a href="/location/sherbrooke/#education">Sherbrooke</a> ranks just ahead, 50th, and also rounds to 24.9% (34,895 of 139,990). The median trades-certificate share was <strong>6.7%</strong>. <a href="/location/halifax/#education">Halifax</a> holds that middle place, at 6.7% (24,760 of 370,355). Halifax here is the regional municipality, population 439,819.</p>

 <p>On the one-decimal shares used in the tables, 41 places round above Canada's 26.7% on bachelor's degrees, <a href="/location/st-albert/#education">St. Albert</a> rounds to the same 26.7% (14,620 of 54,675), and 59 round lower. On trades certificates, 32 places round above Canada's 8.7%, three round to the same 8.7% — <a href="/location/kelowna/#education">Kelowna</a> (10,650 of 122,175), <a href="/location/port-coquitlam/#education">Port Coquitlam</a> (4,410 of 50,770), and <a href="/location/sarnia/#education">Sarnia</a> (5,240 of 60,375) — and 66 round lower.</p>

 <p>Added together, those 101 places had 6,296,965 people with a bachelor's degree or higher out of 19,837,945 aged 15 and over, a combined share of <strong>31.7%</strong>. The trades-certificate combined share was <strong>6.9%</strong> (1,360,125 of 19,837,945). The median counts each municipality once. The combined share counts every person aged 15 and over, so large places with high degree shares — Toronto, Montréal, Vancouver, and Ottawa — pull the bachelor's figure above both the median and the Canada figure. The same large places pull the trades-certificate figure below Canada. The 314 places of 10,000 to 49,999 combine to <strong>20.2%</strong> on bachelor's degrees (1,047,655 of 5,185,495) and <strong>10.7%</strong> on trades certificates (556,215 of 5,185,495).</p>

 <p><a href="/location/ontario/#education">Ontario</a> was the highest province or territory on bachelor's degrees, at <strong>29.9%</strong> (3,528,600 of 11,782,820). <a href="/location/nunavut/#education">Nunavut</a> was the lowest, at <strong>10.6%</strong> (2,605 of 24,535). Among provinces, <a href="/location/newfoundland-and-labrador/#education">Newfoundland and Labrador</a> was the lowest, at <strong>16.6%</strong> (72,190 of 433,960). On trades certificates, <a href="/location/quebec/#education">Quebec</a> was the highest, at <strong>15.8%</strong> (1,096,360 of 6,918,730), and its bachelor's share was 23.5% (1,628,940 of 6,918,730). <a href="/location/ontario/#education">Ontario</a> was the lowest on trades certificates, at <strong>5.0%</strong> (592,485 of 11,782,820). <a href="/location/nunavut/#education">Nunavut</a> also rounds to 5.0% (1,235 of 24,535). Ontario's unrounded share is slightly lower. <a href="/location/alberta/#education">Alberta</a> rounds to the same 8.7% as Canada (295,285 of 3,375,135).</p>

 <h2>Places of 10,000 to 49,999</h2>
 <p>Dropping the floor to 10,000 residents, and stopping below 50,000, leaves <strong>314</strong> census subdivisions. Six of them post a higher bachelor's share than Oakville. <a href="/location/westmount/#education">Westmount</a> is first, at <strong>63.3%</strong> (10,415 of 16,450). The top eight are below. Five are in Quebec, two in British Columbia, and one in Alberta.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Bachelor's or higher</th>
 <th class="num">Trades certificate</th>
 <th class="num">Aged 15+</th>
 <th class="num">Bachelor's share</th>
 <th class="num">Trades share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/westmount/#education">Westmount</a></td><td>Quebec</td><td class="num">19,658</td><td class="num">10,415</td><td class="num">345</td><td class="num">16,450</td><td class="num">63.3%</td><td class="num">2.1%</td></tr>
<tr><td class="num">2</td><td><a href="/location/mont-royal/#education">Mont-Royal</a></td><td>Quebec</td><td class="num">20,953</td><td class="num">9,855</td><td class="num">450</td><td class="num">16,430</td><td class="num">60.0%</td><td class="num">2.7%</td></tr>
<tr><td class="num">3</td><td><a href="/location/oak-bay/#education">Oak Bay District</a></td><td>British Columbia</td><td class="num">17,990</td><td class="num">8,145</td><td class="num">585</td><td class="num">15,345</td><td class="num">53.1%</td><td class="num">3.8%</td></tr>
<tr><td class="num">4</td><td><a href="/location/saint-lambert/#education">Saint-Lambert</a></td><td>Quebec</td><td class="num">22,761</td><td class="num">9,530</td><td class="num">945</td><td class="num">18,380</td><td class="num">51.8%</td><td class="num">5.1%</td></tr>
<tr><td class="num">5</td><td><a href="/location/beaconsfield/#education">Beaconsfield</a></td><td>Quebec</td><td class="num">19,277</td><td class="num">7,915</td><td class="num">525</td><td class="num">15,570</td><td class="num">50.8%</td><td class="num">3.4%</td></tr>
<tr><td class="num">6</td><td><a href="/location/west-vancouver/#education">West Vancouver District</a></td><td>British Columbia</td><td class="num">44,122</td><td class="num">18,635</td><td class="num">1,275</td><td class="num">37,225</td><td class="num">50.1%</td><td class="num">3.4%</td></tr>
<tr><td class="num">7</td><td><a href="/location/kirkland/#education">Kirkland</a></td><td>Quebec</td><td class="num">19,413</td><td class="num">7,025</td><td class="num">780</td><td class="num">16,170</td><td class="num">43.4%</td><td class="num">4.8%</td></tr>
<tr><td class="num">8</td><td><a href="/location/canmore/#education">Canmore</a></td><td>Alberta</td><td class="num">15,990</td><td class="num">5,745</td><td class="num">905</td><td class="num">13,485</td><td class="num">42.6%</td><td class="num">6.7%</td></tr>
 </tbody>
 </table>
 </div>

 <p>The trades-certificate list for the same population band is not a second copy of the big-city ranking. <a href="/location/saint-lin-laurentides/#education">Saint-Lin--Laurentides</a> is first, at <strong>28.4%</strong> (5,185 of 18,245), above Saguenay's 23.2%. Its bachelor's share is 5.0% (905 of 18,245). The top 10 are all in Quebec. Saint-Lin--Laurentides was also second on the occupation ranking in the trades-towns post.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Bachelor's or higher</th>
 <th class="num">Trades certificate</th>
 <th class="num">Aged 15+</th>
 <th class="num">Bachelor's share</th>
 <th class="num">Trades share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/saint-lin-laurentides/#education">Saint-Lin--Laurentides</a></td><td>Quebec</td><td class="num">24,030</td><td class="num">905</td><td class="num">5,185</td><td class="num">18,245</td><td class="num">5.0%</td><td class="num">28.4%</td></tr>
<tr><td class="num">2</td><td><a href="/location/sainte-sophie/#education">Sainte-Sophie</a></td><td>Quebec</td><td class="num">18,080</td><td class="num">1,145</td><td class="num">3,980</td><td class="num">14,095</td><td class="num">8.1%</td><td class="num">28.2%</td></tr>
<tr><td class="num">3</td><td><a href="/location/sainte-julienne/#education">Sainte-Julienne</a></td><td>Quebec</td><td class="num">11,173</td><td class="num">665</td><td class="num">2,425</td><td class="num">8,840</td><td class="num">7.5%</td><td class="num">27.4%</td></tr>
<tr><td class="num">4</td><td><a href="/location/saint-raymond/#education">Saint-Raymond</a></td><td>Quebec</td><td class="num">11,108</td><td class="num">910</td><td class="num">2,390</td><td class="num">9,010</td><td class="num">10.1%</td><td class="num">26.5%</td></tr>
<tr><td class="num">5</td><td><a href="/location/saint-colomban/#education">Saint-Colomban</a></td><td>Quebec</td><td class="num">17,740</td><td class="num">1,800</td><td class="num">3,590</td><td class="num">13,650</td><td class="num">13.2%</td><td class="num">26.3%</td></tr>
<tr><td class="num">6</td><td><a href="/location/saint-felicien/#education">Saint-Félicien</a></td><td>Quebec</td><td class="num">10,089</td><td class="num">1,115</td><td class="num">2,110</td><td class="num">8,315</td><td class="num">13.4%</td><td class="num">25.4%</td></tr>
<tr><td class="num">7</td><td><a href="/location/dolbeau-mistassini/#education">Dolbeau-Mistassini</a></td><td>Quebec</td><td class="num">13,718</td><td class="num">1,275</td><td class="num">2,735</td><td class="num">11,065</td><td class="num">11.5%</td><td class="num">24.7%</td></tr>
<tr><td class="num">8</td><td><a href="/location/lavaltrie/#education">Lavaltrie</a></td><td>Quebec</td><td class="num">14,425</td><td class="num">1,040</td><td class="num">2,850</td><td class="num">11,575</td><td class="num">9.0%</td><td class="num">24.6%</td></tr>
<tr><td class="num">9</td><td><a href="/location/beauharnois/#education">Beauharnois</a></td><td>Quebec</td><td class="num">13,638</td><td class="num">1,235</td><td class="num">2,780</td><td class="num">11,295</td><td class="num">10.9%</td><td class="num">24.6%</td></tr>
<tr><td class="num">10</td><td><a href="/location/saint-hippolyte/#education">Saint-Hippolyte</a></td><td>Quebec</td><td class="num">10,669</td><td class="num">1,405</td><td class="num">2,180</td><td class="num">8,880</td><td class="num">15.8%</td><td class="num">24.5%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/lavaltrie/#education">Lavaltrie</a> (2,850 of 11,575) ranks just ahead of <a href="/location/beauharnois/#education">Beauharnois</a> (2,780 of 11,295). Both round to 24.6%.</p>

 <p>Random rounding moves a share more when the population aged 15 and over is small. Saint-Lin--Laurentides' denominator is 18,245 people. Saguenay's is 119,590, and Toronto's is 2,377,950. A few people rounded into or out of a count change the first decimal in the smaller place and do not change it in the larger one. The ranks above use the published counts as stored.</p>

 <h2>Movers, parents, and career changers</h2>
 <p>A mover comparing cities is looking at the credentials of people aged 15 and over who already live there. Hiring rules and job postings sit outside this census question. <a href="/location/oakville/#education">Oakville</a> and <a href="/location/saguenay/#education">Saguenay</a> answer different questions: 47.9% with a bachelor's degree or higher in Oakville, 23.2% with a trades certificate in Saguenay. <a href="/location/burlington/#education">Burlington</a>, next door to Oakville, is 35.6% (54,880 of 154,075) on bachelor's degrees and 4.3% (6,550 of 154,075) on trades certificates. The paired write-ups are <a href="/blog/oakville-vs-burlington-2021-census/">Oakville vs Burlington</a>, <a href="/blog/toronto-vs-vancouver-2021-census/">Toronto vs Vancouver</a>, <a href="/blog/montreal-vs-quebec-2021-census/">Montréal vs Québec</a>, and <a href="/blog/sherbrooke-vs-trois-rivieres-2021-census/">Sherbrooke vs Trois-Rivières</a>.</p>

 <p>A parent reading a "most educated" list is reading one credential. The census records the highest certificate, diploma, or degree of residents aged 15 and over. <a href="/location/norfolk-county/#education">Norfolk County</a> is last on bachelor's degrees, at 12.5%, with a college share of 25.5%, above the Canada figure. Its postsecondary share, 47.2%, remains below Canada's 57.2%.</p>

 <p>Someone changing fields can read the ratio the same way: which credential is more common among the adults already there. Oakville has 16.95 bachelor's degrees for every trades certificate. Mirabel has 1.49 trades certificates for every bachelor's degree. Canada has 3.06. Classroom seats and current job openings sit outside this table. A trades certificate, a college or CEGEP diploma, and a bachelor's degree are three different highest credentials in the same count. The location page has the rest of the breakdown.</p>

 <h2>Compare a place yourself</h2>
 <p>Open any linked place for the full education breakdown, or set two places side by side in the <a href="/compare/">comparison tool</a>. The education, commute, occupation, and industry sections use the same anchors on location pages and in that tool. The worked-at-home ranking is in <a href="/blog/canadas-top-work-from-home-cities/">Canada's top work-from-home cities</a>. The occupation ranking is in <a href="/blog/canadas-trades-heavy-towns/">Canada's trades-heavy towns</a>.</p>

 <h2>Sources</h2>
 <p>Education counts, including bachelor's degree or higher, apprenticeship or trades certificate, college or CEGEP, and the population aged 15 and over, plus population and the occupation counts cited for comparison, are from the <a href="https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E" target="_blank" rel="noopener">Statistics Canada 2021 Census of Population (Census Profile)</a>, as stored for each place in the Canadian Data Insights location file. Shares on this page are calculated here from those published counts. See <a href="/sources/">how this site handles census data</a>. Statistics Canada data is used under the <a href="https://open.canada.ca/en/open-government-licence-canada" target="_blank" rel="noopener">Open Government Licence – Canada</a>. This post is by Andrew.</p>
 `,
 },

 {
 title: "Canadian News Deep-Dives — October 30, 2026: Ottawa's $1.6B Cohere Stake, 735 CRA Job Notices, Who Falls Back Nov. 1",
 slug: "canadian-news-deep-dives-october-30-2026",
 date: "October 30, 2026",
 category: "News",
 readTime: "8 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-10-30.webp",
 chartType: 'bar',
 chartTitle: "Population by Nov. 1 clock change, 2021 Census (millions; whole-province totals)",
 chartData: [
 { name: "Still fall back (ON, QC, Atlantic)", value: 25.14 },
 { name: "Stay put (BC, AB, MB, SK, NWT, YT)", value: 11.82 },
 ],
 excerpt: "Three deep-dives: why Ottawa is buying up to $1.6 billion of Toronto AI company Cohere and what it gets in return, what 735 workforce adjustment notices mean at the Canada Revenue Agency, and which Canadians will and won't turn their clocks back on Sunday.",
 content: `
 <p><strong>TL;DR:</strong> Today's three most-searched Canadian news stories on Google Trends Canada, explained in depth with 2021 Census context. Ottawa will invest up to <strong>$1.6 billion</strong> for a stake in Toronto-based AI company Cohere, tied to 1,000 jobs and $1.7 billion in Canadian computing by 2030. The Canada Revenue Agency sent <strong>735</strong> workforce adjustment notices, with up to 260 employees expected to leave. And on Sunday, Nov. 1, most of Ontario, Quebec and Atlantic Canada fall back an hour while B.C., Alberta and Manitoba don't.</p>

 <h2 id="cohere-investment">1. Ottawa will invest up to $1.6 billion in Cohere. Here's what it gets in return</h2>
 <p>On Thursday, Oct. 29, Prime Minister Mark Carney announced the federal government's commitment to make an equity investment of up to <strong>$1.6 billion</strong> in Cohere, the Toronto-founded company that builds secure AI systems for businesses and governments. The government calls it a commercial investment, made alongside private investors including NVIDIA, Bell and Germany's Schwarz Group, and paid out in stages (Prime Minister of Canada).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/SVFir9NdbGo" title="Why Ottawa Is Buying a Piece of Cohere" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/hhNQh1EPKNc" title="Ottawa&#x27;s Cohere Deal Comes With Strings" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>The strings attached:</strong> Cohere will create at least <strong>1,000</strong> new high-paying Canadian technical jobs by 2030, commit at least <strong>$1.7 billion</strong> to additional computing infrastructure in Canada by 2030, and keep its Canadian incorporation and headquarters. Ottawa says it will get regular reporting on progress against those commitments. "Cohere will stay Canadian, creating more opportunities for our workers and businesses. Its incorporation and headquarters will remain here," Carney said (CBC News).</p>
 <p><strong>The bigger round:</strong> the federal money is part of a planned <strong>$7-billion</strong> financing that would value Cohere at <strong>$35.7 billion</strong>, which The Globe and Mail says is the largest-ever financing by a Canadian startup. Schwarz Group, owner of Lidl and Kaufland, led the round after pledging $780 million in April as part of Cohere's merger with German AI developer Aleph Alpha. Cohere has completed only an initial close and did not say how much has been committed so far (CBC News).</p>
 <p><strong>Not the first cheque:</strong> in 2024, a federal industrial fund awarded Cohere $240 million to help pay for computing power to train its models on Canadian soil. AI Minister Evan Solomon said the new investment was made on "very favourable commercial terms" and will be paid out as Cohere reaches its hiring and infrastructure commitments (The Globe and Mail).</p>
 <p><strong>By the numbers (2021 Census):</strong> in <a href="/location/toronto/#occupation">Toronto</a>, where Cohere was founded, <strong>10.5%</strong> of the labour force (159,770 of 1,518,420) worked in natural and applied sciences occupations, compared with <strong>8.2%</strong> for <a href="/location/canada/#occupation">Canada</a>. That is the talent pool the 1,000-job pledge draws on.</p>
 <p><strong>Why it matters to you:</strong> Canadians, through the federal government, will own part of a private AI company. Whether that pays off depends on Cohere hitting its 2030 targets, which the government says it will track. This is general information, not investment advice.</p>
 <p>Sources: <a href="https://www.pm.gc.ca/en/news/news-releases/2026/10/29/canada-announces-landmark-investment-cohere-scale-secure-sovereign-ai" target="_blank" rel="noopener">Prime Minister of Canada</a> · <a href="https://www.cbc.ca/news/business/canada-cohere-ai-investment-9.7401367" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.theglobeandmail.com/business/article-ottawa-buys-stake-in-cohere-357-billion-in-new-financing/" target="_blank" rel="noopener">The Globe and Mail</a></p>

 <h2 id="cra-workforce-adjustment">2. The CRA sends 735 workforce adjustment notices: who is affected</h2>
 <p>On Wednesday, Oct. 28, the Canada Revenue Agency told <strong>735</strong> executive and non-executive employees at its Ottawa headquarters and regional offices that their positions may be affected by workforce adjustments. The CRA gave guarantees of continued employment to <strong>110</strong> of them, mainly in compliance, and says up to <strong>260</strong> employees are expected to leave (CTV News Ottawa; Ottawa Citizen).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/fNICEAsUiqA" title="Will CRA Job Cuts Slow Your Tax Service?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/W5SCpJgYswo" title="735 CRA Notices, but Far Fewer Exits" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>Which branches:</strong> the Union of Taxation Employees said 534 of its members got notices, in the Appeals Branch; Assessment, Benefit, and Service Branch; Commissioner's Office; Human Resources Branch; and Compliance Programs Branch. Reasons cited include the end of pandemic-related funding and workloads, expenditure reductions, organizational streamlining, centralization, and digital or self-service delivery. A CRA spokesperson confirmed no letters went to contact centre workers, who field taxpayers' calls (Ottawa Citizen).</p>
 <p><strong>A notice is not a layoff, yet:</strong> affected employees may receive a guarantee of a reasonable job offer, a voluntary departure option, or go through a layoff determination process (UTE; PSAC).</p>
 <p><strong>The bigger picture:</strong> the CRA employed <strong>48,774</strong> people as of March 31, 2026, down from 52,499 a year earlier. Its 2026-27 departmental plan shows $1.2 billion in spending reductions over three years, and in April it said up to 210 jobs were being cut, mainly linked to winding down the federal fuel charge. Budget 2025 set out a plan to shrink the federal public service by 28,000 positions by 2029. The Public Service Alliance of Canada has announced a strike vote for roughly 120,000 federal public servants (CTV News).</p>
 <p><strong>By the numbers (2021 Census):</strong> in <a href="/location/ottawa/#industry">Ottawa</a>, <strong>21.1%</strong> of the labour force (116,235 of 549,985) worked in public administration, more than three times the national share of <strong>6.2%</strong> (<a href="/location/canada/#industry">Canada</a>). Federal cuts land hardest on the capital's economy.</p>
 <p><strong>Why it matters to you:</strong> the CRA says services to Canadians will continue without disruption and contact centres were spared this round. If you are a federal employee who got a notice, read it closely and note its deadlines.</p>
 <p>Sources: <a href="https://www.ctvnews.ca/ottawa/article/canada-revenue-agency-issues-new-round-of-workforce-adjustment-notices-union/" target="_blank" rel="noopener">CTV News Ottawa</a> · <a href="https://ottawacitizen.com/public-service/new-round-of-canada-revenue-agency-layoffs-targeting-260-employees" target="_blank" rel="noopener">Ottawa Citizen</a> · <a href="https://www.ute-sei.org/fr/nouvelles-evenements/nouvelles/nouveau-reamenagement-des-effectifs-534-membres-touches" target="_blank" rel="noopener">Union of Taxation Employees</a> · <a href="https://psacunion.ca/faq-workforce-adjustment-canada-revenue-agency" target="_blank" rel="noopener">PSAC</a></p>

 <h2 id="time-change">3. Clocks fall back Sunday, but not everywhere: who's ending the time change</h2>
 <p>On Sunday, <strong>Nov. 1</strong>, most of Ontario, Quebec and the Atlantic provinces will turn their clocks back an hour for the end of daylight saving time. Most of British Columbia, as well as Alberta, Manitoba and the Northwest Territories, are no longer changing their clocks, joining Yukon and Saskatchewan (CBC News).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/rfaXNeFM-fk" title="Why a Third of Canadians Won't Fall Back" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/W8tabQuWAvI" title="11.8 Million Canadians Won&#x27;t Fall Back" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>Province by province:</strong> B.C.'s last change was March 8, 2026; its year-round time is now called Pacific time (PCT), UTC-7 (Government of British Columbia). Alberta has adopted permanent Alberta Time (ABT), previously Mountain Daylight Time (Government of Alberta). Manitoba Premier Wab Kinew announced the change in September after more than 90% of 72,000 online votes said time was up for the switch (Winnipeg Free Press). And Quebec Premier Paul St-Pierre Plamondon said Wednesday his government is moving to end the clock change, without yet deciding which time to keep (CBC News).</p>
 <p><strong>The health debate:</strong> sleep researchers say permanent standard time, the time we return to in the fall, fits the body's internal clock better than permanent daylight time, which several provinces chose. University of Calgary professor Michael Antle said standard time would have been better for Alberta, given its already-late winter sunrises: "It's not the choice I would have made" (CBC News).</p>
 <p><strong>By the numbers (2021 Census):</strong> the six provinces and territories that won't fall back had <strong>11,819,474</strong> residents, about <strong>32%</strong> of <a href="/location/canada/">Canada's</a> 36,991,981 (<a href="/location/british-columbia/">B.C.</a> 5,000,879; <a href="/location/alberta/">Alberta</a> 4,262,635; <a href="/location/manitoba/">Manitoba</a> 1,342,153; <a href="/location/saskatchewan/">Saskatchewan</a> 1,132,505; N.W.T. 41,070; Yukon 40,232). <a href="/location/ontario/">Ontario</a>, <a href="/location/quebec/">Quebec</a> and the four Atlantic provinces, which still change, had 25,135,649 (about 68%). These are whole-province totals; local exceptions, such as northwestern Ontario and parts of B.C., are not adjusted.</p>
 <p><strong>Why it matters to you:</strong> from Sunday, the time gap between Toronto and Calgary or Vancouver changes for the winter. Double-check cross-province meetings, flights and appointments, and update older devices that may not adjust automatically.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/canada/daylight-saving-time-canada-health-9.7399791" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.winnipegfreepress.com/breakingnews/2026/10/29/manitoba-daylight-time-permanent" target="_blank" rel="noopener">Winnipeg Free Press</a> · <a href="https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time" target="_blank" rel="noopener">Government of British Columbia</a> · <a href="https://www.alberta.ca/albertas-new-time-system-abt" target="_blank" rel="noopener">Government of Alberta</a></p>

 <h2>Data sources</h2>
 <p>Population, occupation and industry figures are from the 2021 Census of Population as presented on Canadian Data Insights location pages; shares are calculated from those counts. See <a href="/sources/">Data sources</a>. News facts are from the linked reports. Topics were chosen using Google Trends Canada interest on the morning of Oct. 30, 2026.</p>
 `,
 },
 {
 title: "Canada's Trades-Heavy Towns (2021 Census)",
 slug: "canadas-trades-heavy-towns",
 date: "October 29, 2026",
 category: "Labour",
 readTime: "7 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadas-trades-heavy-towns.webp",
 chartType: 'bar',
 chartTitle: "Trades, transport and equipment operators, places of 50,000 or more (percent)",
 chartData: [
 { name: "Wood Buffalo", value: 31.3 },
 { name: "Kawartha Lakes", value: 24.7 },
 { name: "Norfolk County", value: 24.3 },
 { name: "Maple Ridge", value: 23.2 },
 { name: "Grande Prairie", value: 23.2 },
 { name: "Airdrie", value: 23.0 },
 { name: "Abbotsford", value: 22.9 },
 { name: "Brampton", value: 22.5 },
 ],
 excerpt: "Wood Buffalo led Canadian places of 50,000 or more: 31.3% of the labour force was in trades, transport and equipment operators. Lac Ste. Anne County led places of 10,000 to 49,999, at 31.9%. The national share was 16.8%.",
 content: `
 <p>In the 2021 Census, <strong>31.3%</strong> of <a href="/location/wood-buffalo/#occupation">Wood Buffalo</a>'s labour force was in trades, transport and equipment operators — the highest share among Canada's <strong>101</strong> census subdivisions with <strong>50,000</strong> or more residents. <a href="/location/kawartha-lakes/#occupation">Kawartha Lakes</a> was next, at 24.7%. Across <a href="/location/canada/#occupation">Canada</a>, the same share was <strong>16.8%</strong>. Two places of 10,000 to 49,999 rank higher than Wood Buffalo. That list is below.</p>

 <p>The percentage is the published count for trades, transport and equipment operators, divided by the published labour-force total. On this site that total is the labour force aged 15 and over. It is a wider base than the employed labour force used for place of work. It is the same calculation as the <a href="/location/wood-buffalo/#occupation">occupation section</a> on each location page.</p>

 <p>The occupation categories do not add up to that labour-force total. Statistics Canada randomly rounds census counts, and people with no classified occupation stay in the published total. This page does not estimate that remainder, and it does not adjust for rounding.</p>

 <h2>Places of 50,000 or more</h2>
 <p>The ranking below keeps the list to census subdivisions — cities, towns, and other municipalities — with a 2021 population of at least 50,000. That threshold leaves 101 places. Every figure is calculated from the census counts in this site's location file. Seven of the top 15 are in British Columbia. Four are in Ontario, three in Alberta, and one in Quebec.</p>

 <p>Brampton does not lead the share, but it has the largest trades count in this top 15: <strong>80,200</strong> people.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Trades, transport and equipment operators</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/wood-buffalo/#occupation">Wood Buffalo</a></td><td>Alberta</td><td class="num">72,326</td><td class="num">13,345</td><td class="num">42,655</td><td class="num">31.3%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/kawartha-lakes/#occupation">Kawartha Lakes</a></td><td>Ontario</td><td class="num">79,247</td><td class="num">9,030</td><td class="num">36,500</td><td class="num">24.7%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/norfolk-county/#occupation">Norfolk County</a></td><td>Ontario</td><td class="num">67,490</td><td class="num">7,685</td><td class="num">31,620</td><td class="num">24.3%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/maple-ridge/#occupation">Maple Ridge</a></td><td>British Columbia</td><td class="num">90,990</td><td class="num">11,575</td><td class="num">49,870</td><td class="num">23.2%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/grande-prairie/#occupation">Grande Prairie</a></td><td>Alberta</td><td class="num">64,141</td><td class="num">8,505</td><td class="num">36,645</td><td class="num">23.2%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/airdrie/#occupation">Airdrie</a></td><td>Alberta</td><td class="num">74,100</td><td class="num">9,525</td><td class="num">41,335</td><td class="num">23.0%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/abbotsford/#occupation">Abbotsford</a></td><td>British Columbia</td><td class="num">153,524</td><td class="num">18,570</td><td class="num">81,080</td><td class="num">22.9%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/brampton/#occupation">Brampton</a></td><td>Ontario</td><td class="num">656,480</td><td class="num">80,200</td><td class="num">355,755</td><td class="num">22.5%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/surrey/#occupation">Surrey</a></td><td>British Columbia</td><td class="num">568,322</td><td class="num">68,505</td><td class="num">308,190</td><td class="num">22.2%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/chilliwack/#occupation">Chilliwack</a></td><td>British Columbia</td><td class="num">93,203</td><td class="num">10,310</td><td class="num">46,785</td><td class="num">22.0%</td></tr>
 <tr><td class="num">11</td><td><a href="/location/caledon/#occupation">Caledon</a></td><td>Ontario</td><td class="num">76,581</td><td class="num">9,380</td><td class="num">43,140</td><td class="num">21.7%</td></tr>
 <tr><td class="num">12</td><td><a href="/location/delta/#occupation">Delta</a></td><td>British Columbia</td><td class="num">108,455</td><td class="num">12,560</td><td class="num">58,010</td><td class="num">21.7%</td></tr>
 <tr><td class="num">13</td><td><a href="/location/prince-george/#occupation">Prince George</a></td><td>British Columbia</td><td class="num">76,708</td><td class="num">8,745</td><td class="num">41,275</td><td class="num">21.2%</td></tr>
 <tr><td class="num">14</td><td><a href="/location/mirabel/#occupation">Mirabel</a></td><td>Quebec</td><td class="num">61,108</td><td class="num">7,460</td><td class="num">35,560</td><td class="num">21.0%</td></tr>
 <tr><td class="num">15</td><td><a href="/location/kamloops/#occupation">Kamloops</a></td><td>British Columbia</td><td class="num">97,902</td><td class="num">10,575</td><td class="num">51,030</td><td class="num">20.7%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Shares are shown to one decimal place, matching the location pages. Two pairs round to the same tenth. Maple Ridge (11,575 of 49,870) ranks just ahead of Grande Prairie (8,505 of 36,645), and Caledon (9,380 of 43,140) just ahead of Delta (12,560 of 58,010), on the unrounded share.</p>

 <h2>Places of 10,000 to 49,999</h2>
 <p>Places under 50,000 residents post higher shares than that list. Dropping the floor to 10,000 residents, and stopping below 50,000, leaves <strong>314</strong> census subdivisions. <a href="/location/lac-ste-anne-county/#occupation">Lac Ste. Anne County</a>, at 10,832 residents, is first, at <strong>31.9%</strong>. <a href="/location/saint-lin-laurentides/#occupation">Saint-Lin--Laurentides</a> is second, at <strong>31.5%</strong>. Both are above Wood Buffalo's 31.3%. The top 20 are below. Seven are in Alberta, five in Quebec, three in Manitoba, two in British Columbia, two in Ontario, and one in Nova Scotia.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Trades, transport and equipment operators</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/lac-ste-anne-county/#occupation">Lac Ste. Anne County</a></td><td>Alberta</td><td class="num">10,832</td><td class="num">1,775</td><td class="num">5,565</td><td class="num">31.9%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/saint-lin-laurentides/#occupation">Saint-Lin--Laurentides</a></td><td>Quebec</td><td class="num">24,030</td><td class="num">4,010</td><td class="num">12,715</td><td class="num">31.5%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/hanover/#occupation">Hanover</a></td><td>Manitoba</td><td class="num">17,216</td><td class="num">2,650</td><td class="num">8,490</td><td class="num">31.2%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/st-clements/#occupation">St. Clements</a></td><td>Manitoba</td><td class="num">11,586</td><td class="num">1,890</td><td class="num">6,315</td><td class="num">29.9%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/yellowhead-county/#occupation">Yellowhead County</a></td><td>Alberta</td><td class="num">10,426</td><td class="num">1,535</td><td class="num">5,220</td><td class="num">29.4%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/sainte-sophie/#occupation">Sainte-Sophie</a></td><td>Quebec</td><td class="num">18,080</td><td class="num">2,950</td><td class="num">10,190</td><td class="num">28.9%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/mackenzie-county/#occupation">Mackenzie County</a></td><td>Alberta</td><td class="num">12,804</td><td class="num">1,475</td><td class="num">5,105</td><td class="num">28.9%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/prince-rupert/#occupation">Prince Rupert</a></td><td>British Columbia</td><td class="num">12,300</td><td class="num">1,950</td><td class="num">6,780</td><td class="num">28.8%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/lavaltrie/#occupation">Lavaltrie</a></td><td>Quebec</td><td class="num">14,425</td><td class="num">2,205</td><td class="num">7,680</td><td class="num">28.7%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/sainte-julienne/#occupation">Sainte-Julienne</a></td><td>Quebec</td><td class="num">11,173</td><td class="num">1,615</td><td class="num">5,665</td><td class="num">28.5%</td></tr>
 <tr><td class="num">11</td><td><a href="/location/mission/#occupation">Mission</a></td><td>British Columbia</td><td class="num">41,519</td><td class="num">6,045</td><td class="num">21,345</td><td class="num">28.3%</td></tr>
 <tr><td class="num">12</td><td><a href="/location/parkland-county/#occupation">Parkland County</a></td><td>Alberta</td><td class="num">32,205</td><td class="num">4,785</td><td class="num">17,135</td><td class="num">27.9%</td></tr>
 <tr><td class="num">13</td><td><a href="/location/east-hants/#occupation">East Hants</a></td><td>Nova Scotia</td><td class="num">22,892</td><td class="num">3,380</td><td class="num">12,400</td><td class="num">27.3%</td></tr>
 <tr><td class="num">14</td><td><a href="/location/brock/#occupation">Brock</a></td><td>Ontario</td><td class="num">12,567</td><td class="num">1,750</td><td class="num">6,490</td><td class="num">27.0%</td></tr>
 <tr><td class="num">15</td><td><a href="/location/leduc/#occupation">Leduc</a></td><td>Alberta</td><td class="num">34,094</td><td class="num">4,940</td><td class="num">18,355</td><td class="num">26.9%</td></tr>
 <tr><td class="num">16</td><td><a href="/location/tache/#occupation">Taché</a></td><td>Manitoba</td><td class="num">11,916</td><td class="num">1,765</td><td class="num">6,615</td><td class="num">26.7%</td></tr>
 <tr><td class="num">17</td><td><a href="/location/south-dundas/#occupation">South Dundas</a></td><td>Ontario</td><td class="num">11,044</td><td class="num">1,370</td><td class="num">5,140</td><td class="num">26.7%</td></tr>
 <tr><td class="num">18</td><td><a href="/location/saint-colomban/#occupation">Saint-Colomban</a></td><td>Quebec</td><td class="num">17,740</td><td class="num">2,645</td><td class="num">10,055</td><td class="num">26.3%</td></tr>
 <tr><td class="num">19</td><td><a href="/location/spruce-grove/#occupation">Spruce Grove</a></td><td>Alberta</td><td class="num">37,645</td><td class="num">5,375</td><td class="num">20,595</td><td class="num">26.1%</td></tr>
 <tr><td class="num">20</td><td><a href="/location/bonnyville-no-87/#occupation">Bonnyville No. 87</a></td><td>Alberta</td><td class="num">12,897</td><td class="num">1,775</td><td class="num">6,815</td><td class="num">26.0%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Shares are again to one decimal place. Sainte-Sophie (2,950 of 10,190) ranks just ahead of Mackenzie County (1,475 of 5,105), and Taché (1,765 of 6,615) just ahead of South Dundas (1,370 of 5,140), on the unrounded share.</p>

 <p><a href="/location/hanover/#occupation">Hanover</a> in this table is the rural municipality in Manitoba, population 17,216. <a href="/location/hanover-on/#occupation">Hanover, Ontario</a>, is a separate census subdivision of 7,967 residents. It falls below the 10,000 floor, so it is not in this ranking.</p>

 <p>Random rounding moves a share more when the labour force is small. Lac Ste. Anne County's denominator is 5,565 people. Wood Buffalo's is 42,655, and Toronto's is 1,518,420. A few people rounded into or out of a count change the first decimal in the smaller place and do not change it in the larger one. The ranks above use the published counts as stored.</p>

 <h2>Natural resources and manufacturing</h2>
 <p>Natural resources, agriculture and related production, and manufacturing and utilities, are separate occupation groups. They use the same labour-force total as the trades share. A high trades share is not the same fact as a high natural-resources share. In the top 10 of the 10,000-to-49,999 list, natural resources runs from 1.7% to 16.5%. Manufacturing stays in a narrower band, from 3.2% to 7.3%. Canada is 2.8% and 4.4% on those two groups.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th>Place</th>
 <th class="num">Trades</th>
 <th class="num">Natural resources</th>
 <th class="num">Manufacturing</th>
 </tr>
 </thead>
 <tbody>
 <tr><td><a href="/location/lac-ste-anne-county/#occupation">Lac Ste. Anne County</a></td><td class="num">31.9%</td><td class="num">13.4%</td><td class="num">4.2%</td></tr>
 <tr><td><a href="/location/saint-lin-laurentides/#occupation">Saint-Lin--Laurentides</a></td><td class="num">31.5%</td><td class="num">1.9%</td><td class="num">6.4%</td></tr>
 <tr><td><a href="/location/hanover/#occupation">Hanover</a></td><td class="num">31.2%</td><td class="num">10.7%</td><td class="num">6.1%</td></tr>
 <tr><td><a href="/location/st-clements/#occupation">St. Clements</a></td><td class="num">29.9%</td><td class="num">4.0%</td><td class="num">3.2%</td></tr>
 <tr><td><a href="/location/yellowhead-county/#occupation">Yellowhead County</a></td><td class="num">29.4%</td><td class="num">16.5%</td><td class="num">7.3%</td></tr>
 <tr><td><a href="/location/sainte-sophie/#occupation">Sainte-Sophie</a></td><td class="num">28.9%</td><td class="num">1.7%</td><td class="num">6.7%</td></tr>
 <tr><td><a href="/location/mackenzie-county/#occupation">Mackenzie County</a></td><td class="num">28.9%</td><td class="num">15.9%</td><td class="num">6.7%</td></tr>
 <tr><td><a href="/location/prince-rupert/#occupation">Prince Rupert</a></td><td class="num">28.8%</td><td class="num">4.0%</td><td class="num">3.5%</td></tr>
 <tr><td><a href="/location/lavaltrie/#occupation">Lavaltrie</a></td><td class="num">28.7%</td><td class="num">1.8%</td><td class="num">4.6%</td></tr>
 <tr><td><a href="/location/sainte-julienne/#occupation">Sainte-Julienne</a></td><td class="num">28.5%</td><td class="num">2.1%</td><td class="num">5.3%</td></tr>
 <tr><td><a href="/location/canada/#occupation">Canada</a></td><td class="num">16.8%</td><td class="num">2.8%</td><td class="num">4.4%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/yellowhead-county/#occupation">Yellowhead County</a> has the highest natural-resources share in that top 10, at <strong>16.5%</strong> (860 of 5,220), and the highest manufacturing share in the group, at <strong>7.3%</strong> (380 of 5,220). <a href="/location/mackenzie-county/#occupation">Mackenzie County</a> is next on natural resources, at 15.9% (810 of 5,105). <a href="/location/lac-ste-anne-county/#occupation">Lac Ste. Anne County</a> is 13.4% (745 of 5,565). <a href="/location/hanover/#occupation">Hanover</a> is 10.7% (910 of 8,490).</p>

 <p>The other end of the same top 10 is close to, or under, the Canada natural-resources share. <a href="/location/sainte-sophie/#occupation">Sainte-Sophie</a> is 1.7% (175 of 10,190). <a href="/location/saint-lin-laurentides/#occupation">Saint-Lin--Laurentides</a>, second on trades, is 1.9% (240 of 12,715). <a href="/location/lavaltrie/#occupation">Lavaltrie</a> is 1.8% (140 of 7,680). Manufacturing in the top 10 runs from 3.2% in <a href="/location/st-clements/#occupation">St. Clements</a> (200 of 6,315) to Yellowhead County's 7.3%. Canada's manufacturing share is 4.4% (857,540 of 19,310,340). Canada's natural-resources share is 2.8% (541,235 of 19,310,340).</p>

 <p>Among the 15 larger places in the first table, <a href="/location/norfolk-county/#occupation">Norfolk County</a> has the highest manufacturing share, at <strong>10.5%</strong> (3,325 of 31,620), and the highest natural-resources share, at <strong>7.2%</strong> (2,275 of 31,620). <a href="/location/wood-buffalo/#occupation">Wood Buffalo</a>, the trades leader in that list, is 4.0% natural resources (1,690 of 42,655) and 6.1% manufacturing (2,595 of 42,655). The three groups do not add up to the labour-force total.</p>

 <h2>Where the largest cities land</h2>
 <p>Five census subdivisions in the file have 1,000,000 residents or more. <a href="/location/edmonton/#occupation">Edmonton</a> is the only one above the Canada share: 32nd at <strong>18.5%</strong> (102,620 of 554,040). <a href="/location/calgary/#occupation">Calgary</a> is 59th at <strong>15.8%</strong> (115,655 of 730,050). <a href="/location/toronto/#occupation">Toronto</a> is 89th at <strong>11.6%</strong> (175,505 of 1,518,420) and has the largest trades count in the group of 101. <a href="/location/montreal/#occupation">Montréal</a> is 93rd at <strong>10.3%</strong> (98,535 of 959,130). <a href="/location/ottawa/#occupation">Ottawa</a> is 99th at <strong>10.0%</strong> (54,825 of 549,985).</p>

 <p><a href="/location/winnipeg/#occupation">Winnipeg</a>, at 749,607 residents, ranked 57th at <strong>16.0%</strong> (64,295 of 402,365). <a href="/location/vancouver/#occupation">Vancouver</a> ranked 96th at <strong>10.1%</strong> (39,750 of 394,670).</p>

 <h2>The low end of the 50,000-person list</h2>
 <p><a href="/location/oakville/#occupation">Oakville</a> is last among the 101 places, at <strong>9.0%</strong>. The five lowest:</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Trades, transport and equipment operators</th>
 <th class="num">Labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">97</td><td><a href="/location/waterloo/#occupation">Waterloo</a></td><td>Ontario</td><td class="num">121,436</td><td class="num">6,640</td><td class="num">65,955</td><td class="num">10.1%</td></tr>
 <tr><td class="num">98</td><td><a href="/location/markham/#occupation">Markham</a></td><td>Ontario</td><td class="num">338,503</td><td class="num">17,160</td><td class="num">170,540</td><td class="num">10.1%</td></tr>
 <tr><td class="num">99</td><td><a href="/location/ottawa/#occupation">Ottawa</a></td><td>Ontario</td><td class="num">1,017,449</td><td class="num">54,825</td><td class="num">549,985</td><td class="num">10.0%</td></tr>
 <tr><td class="num">100</td><td><a href="/location/fredericton/#occupation">Fredericton</a></td><td>New Brunswick</td><td class="num">63,116</td><td class="num">3,475</td><td class="num">34,905</td><td class="num">10.0%</td></tr>
 <tr><td class="num">101</td><td><a href="/location/oakville/#occupation">Oakville</a></td><td>Ontario</td><td class="num">213,759</td><td class="num">10,235</td><td class="num">113,190</td><td class="num">9.0%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Vancouver, at 10.1%, ranks 96th, just ahead of Waterloo and Markham on the unrounded share. Vancouver is 39,750 of 394,670. Waterloo is 6,640 of 65,955. Markham is 17,160 of 170,540. Ottawa (54,825 of 549,985) ranks just ahead of Fredericton (3,475 of 34,905). Both round to 10.0%.</p>

 <p>Oakville led the worked-at-home ranking in <a href="/blog/canadas-top-work-from-home-cities/">Canada's top work-from-home cities</a>. It is last on this list. The two rankings use different census questions and different denominators. Worked at home is a share of the employed labour force. This post is a share of the labour force.</p>

 <h2>The national figure</h2>
 <p>For <a href="/location/canada/#occupation">Canada</a>, 3,239,500 people were in trades, transport and equipment operators out of a labour force of 19,310,340, which is <strong>16.8%</strong>. The country's 2021 population was 36,991,981. That Canada figure is the country's published counts in the location file. It is not the sum of the municipal rows above.</p>

 <p>Among the 101 places of 50,000 or more, the median share was <strong>16.3%</strong>. <a href="/location/belleville/#occupation">Belleville</a> holds that middle place, at 16.3% (4,160 of 25,450). On the one-decimal shares used in the tables, 47 places round above Canada's 16.8% and 54 round lower. Added together, those 101 places had 1,916,155 people in this occupation group out of a labour force of 12,888,495, a combined share of <strong>14.9%</strong>. The 314 places of 10,000 to 49,999 combine to <strong>19.3%</strong> (630,075 of 3,257,685). The median counts each municipality once. The combined share counts every person in the labour force, so large places with lower shares — Toronto, Montréal, Calgary, and Ottawa — pull the 50,000-person group below both the median and the Canada figure. The smaller band, taken together, sits above Canada.</p>

 <p><a href="/location/newfoundland-and-labrador/#occupation">Newfoundland and Labrador</a> was the highest province or territory in the file, at <strong>19.4%</strong> (47,285 of 243,330). <a href="/location/alberta/#occupation">Alberta</a> was next, at <strong>19.3%</strong> (441,955 of 2,295,380). <a href="/location/quebec/#occupation">Quebec</a> was the lowest, at <strong>15.8%</strong> (702,290 of 4,435,460). <a href="/location/ontario/#occupation">Ontario</a> was the second lowest, at <strong>15.9%</strong> (1,175,410 of 7,399,205).</p>

 <h2>Compare a place yourself</h2>
 <p>Open any linked place for the full occupation breakdown, or set two places side by side in the <a href="/compare/">comparison tool</a>. The education, commute, occupation, and industry sections use the same anchors on location pages and in that tool. The worked-at-home ranking is in <a href="/blog/canadas-top-work-from-home-cities/">Canada's top work-from-home cities</a>.</p>

 <h2>Sources</h2>
 <p>Trades, natural-resources, and manufacturing counts, labour-force totals, and population are from the <a href="https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E" target="_blank" rel="noopener">Statistics Canada 2021 Census of Population (Census Profile)</a>, as stored for each place in the Canadian Data Insights location file. Shares on this page are calculated here from those published counts. See <a href="/sources/">how this site handles census data</a>. Statistics Canada data is used under the <a href="https://open.canada.ca/en/open-government-licence-canada" target="_blank" rel="noopener">Open Government Licence – Canada</a>. This post is by Andrew.</p>
    `,
  },
  {
 title: "Canadian News Deep-Dives — October 29, 2026: Bank of Canada Hikes to 2.5%, Gillingham Wins Winnipeg, Rogers' 1.6% Card Fee",
 slug: "canadian-news-deep-dives-october-29-2026",
 date: "October 29, 2026",
 category: "News",
 readTime: "8 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadian-news-roundup-2026-10-29.webp",
 chartType: 'bar',
 chartTitle: "Winnipeg mayoral race, Oct. 28, 2026 — top four candidates by unofficial vote share (%)",
 chartData: [
 { name: "Gillingham", value: 39.82 },
 { name: "Klein", value: 20.71 },
 { name: "Redden", value: 19.84 },
 { name: "Vogiatzakis", value: 9.66 },
 ],
 excerpt: "Three deep-dives: the Bank of Canada's first rate hike since 2023 and what a 4.70% prime means for borrowers, Scott Gillingham's second term and a remade Winnipeg council, and the 1.6% fee Rogers will add to credit card bill payments in January.",
 content: `
 <p><strong>TL;DR:</strong> Today's three most-searched Canadian news stories on Google Trends Canada, explained in depth with 2021 Census context. The Bank of Canada raised its key rate to 2.5%, its first increase since July 2023, and the big banks' prime rate is 4.70% as of today. Winnipeg re-elected Mayor Scott Gillingham but sent nine new faces to its 15-seat council. And Rogers will add a 1.6% charge when you pay your bill by credit card, starting Jan. 17, 2027.</p>

 <h2 id="bank-of-canada-hike">1. The Bank of Canada raises its key rate to 2.5% — the first hike since 2023</h2>
 <p>On Wednesday, Oct. 28, the Bank of Canada increased its target for the overnight rate by 25 basis points to <strong>2.5%</strong>, with the Bank Rate at 2.75% and the deposit rate at 2.45%. Governor Tiff Macklem said it is the first interest rate increase since <strong>July 2023</strong>.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/oOwEwuc6qoA" title="Why Did the Bank of Canada Raise Rates?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/TrxjSst6gbQ" title="What the Rate Hike Costs Your Mortgage" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>Why it hiked:</strong> "With the outlook for inflation substantially higher and the economy showing resilience, an increase in the policy rate is needed to reduce the risk that elevated energy prices could spill over and become generalized inflation," Macklem said (The Globe and Mail). The Bank says the conflict in the Middle East is in its eighth month with no clear path to resolution, and higher-for-longer energy prices add to the persistence of inflation.</p>
 <p><strong>The inflation picture:</strong> CPI inflation has been around 3% since April and is expected to rise to about <strong>3.5%</strong> by the end of the year. Excluding gasoline, inflation was 2.2% in September, and core measures remain close to 2%. The Bank now expects inflation to average 3% in 2027, a percentage point above its July projection, before coming back to 2% in the middle of 2028.</p>
 <p><strong>The economy:</strong> GDP grew 3.3% in the second quarter and unemployment has been around 6.5% for several months. The Bank expects growth to slow in the fourth quarter because of new US tariffs, then pick up in 2027. It projects growth of 1% in 2026 and 2% in 2027 and 2028.</p>
 <p><strong>Prime is now 4.70%:</strong> RBC, TD, BMO, CIBC, Scotiabank and National Bank all raised their prime rates by 25 basis points, from 4.45% to <strong>4.70%</strong>, effective today, Oct. 29 (Financial Post). Variable-rate mortgages tied to prime rise first; new fixed mortgage rates follow bond yields (CBC News). Toronto broker Marcus Tzaferis told CBC that a quarter-point hike adds about <strong>$70 a month</strong> on average to payments on a $500,000 mortgage. Senior Deputy Governor Carolyn Rogers said the housing market is already struggling, particularly in Ontario and British Columbia, and the hike will add to that pressure.</p>
 <p><strong>More to come?</strong> "There could be a need to raise the policy rate further, but given the uncertainties, we will proceed carefully," Macklem said, adding decisions will be made one meeting at a time. The next rate announcement is <strong>Dec. 9, 2026</strong>.</p>
 <p><strong>By the numbers (2021 Census):</strong> the median Canadian household had a total income of <strong>$84,000</strong> in 2020, across <strong>14,978,941</strong> occupied private dwellings (<a href="/location/canada/">Canada profile</a>). That is the income base absorbing any higher monthly payments.</p>
 <p><strong>Why it matters to you:</strong> if you have a variable-rate mortgage, a home equity line of credit or another prime-linked loan, your cost goes up starting today. If you are renewing soon, compare fixed and variable offers carefully. This is general information, not financial advice.</p>
 <p>Sources: <a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" target="_blank" rel="noopener">Bank of Canada</a> · <a href="https://www.theglobeandmail.com/business/article-bank-of-canada-interest-rate-decision-oct-28-live-updates/" target="_blank" rel="noopener">The Globe and Mail</a> · <a href="https://www.cbc.ca/news/business/bank-of-canada-hike-mortgage-housing-market-9.7400127" target="_blank" rel="noopener">CBC News</a> · <a href="https://financialpost.com/fp-finance/banking/banks-raise-prime-rate-after-bank-of-canada-interest-rate-increase" target="_blank" rel="noopener">Financial Post</a> · <a href="https://www.newswire.ca/news-releases/rbc-royal-bank-announces-change-to-prime-rate-837555648.html" target="_blank" rel="noopener">RBC</a> · <a href="https://td.mediaroom.com/2026-10-28-TD-Canada-Trust-announces-change-to-TD-Prime-Rate" target="_blank" rel="noopener">TD</a></p>

 <h2 id="winnipeg-election">2. Gillingham wins a second term in Winnipeg as voters remake council</h2>
 <p>Scott Gillingham was re-elected mayor of Winnipeg on Wednesday. Unofficial results gave him <strong>80,206</strong> votes (<strong>39.82%</strong>), ahead of former MLA and city councillor Kevin Klein with 41,703 (20.71%), software developer Noah Redden with 39,962 (19.84%) and funeral home director Mike Vogiatzakis with 19,463 (9.66%). The other eight candidates in a field of 12, the most since 1992, each had less than 3% (Winnipeg Free Press; The Canadian Press).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/HMJKkaKIS-U" title="Why Winnipeg Kept Its Mayor but Changed Council" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/7q9Ga_jYLhU" title="Winnipeg Kept Its Mayor, Not Its Council" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>A stronger mandate:</strong> Gillingham won in 2022 with 27.52% of the vote, the smallest share for any Winnipeg mayor in recent history, and a margin of only 4,391 votes (Winnipeg Free Press; CBC News). "Tonight you have given me the honour of serving as your mayor once again," he told supporters. "Thank you, Winnipeg. I will never take your trust for granted."</p>
 <p><strong>A new-look council:</strong> nine of 15 wards will have new councillors. Four incumbents lost: Ross Eadie to Natalie Smith in Mynarski, Devi Sharma to Greg McFarlane in Old Kildonan, Shawn Dobson to Kelly Ryback in St. James, and Russ Wyatt to Lora Meseman in Transcona. In the five open wards, voters elected Jasmine Brar (Waverley West), Ray DuBois (St. Norbert-Seine River), Sara MacArthur (River Heights-Fort Garry), Jeff Palmer (Fort Rouge-East Fort Garry) and Chris Sigurdson (St. Vital) (Winnipeg Free Press).</p>
 <p><strong>Turnout watch:</strong> a record <strong>50,767</strong> people voted in advance, up 21% from 2022. Overall turnout was 37.5% in 2022, the lowest since 1989, and 42.33% in 2018 (Winnipeg Free Press).</p>
 <p><strong>What's next:</strong> the campaign focused on housing and public safety, and Gillingham has vowed to tackle homelessness, addictions, mental health and crime. Klein conceded and said he would hold a news conference Friday (The Canadian Press). Almost every other Manitoba community voted Wednesday too.</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/winnipeg/">Winnipeg</a> had <strong>749,607</strong> residents, up 6.3% from 2016. Its median age was 38.8 (Canada: 41.6), its median household income was $80,000 in 2020 (Canada: $84,000), and 12.9% of residents were in low income (Canada: 11.1%). The city had 315,465 private dwellings, 300,431 of them occupied by usual residents. See also <a href="/location/manitoba/">Manitoba</a>.</p>
 <p><strong>Why it matters to you:</strong> if you live in Winnipeg, more than half of your council is new, so check who now represents your ward before the next round of budget and housing decisions.</p>
 <p>Sources: <a href="https://www.winnipegfreepress.com/breakingnews/2026/10/28/gillingham-takes-lead-in-mayoral-race" target="_blank" rel="noopener">Winnipeg Free Press</a> · <a href="https://www.theglobeandmail.com/canada/article-scott-gillingham-re-elected-as-mayor-of-winnipeg/" target="_blank" rel="noopener">The Canadian Press via The Globe and Mail</a> · <a href="https://www.cbc.ca/news/canada/manitoba/winnipeg-mayoral-race-analysis-2026-9.7400665" target="_blank" rel="noopener">CBC News</a> · <a href="https://globalnews.ca/news/12122725/election-day-winnipeg-2026/" target="_blank" rel="noopener">Global News</a></p>

 <h2 id="rogers-credit-card-fee">3. Rogers will charge 1.6% when you pay your bill by credit card</h2>
 <p>Starting <strong>Jan. 17, 2027</strong>, Rogers will add a <strong>1.6%</strong> "credit card processing charge" every time a customer pays a Rogers bill by credit card, whether through Auto-Pay or a one-time payment. Rogers says the charge "reflects the fees we are charged by credit card companies." MoneySense reports Fido bills are included. On a $100 bill, that is $1.60.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/fHEEN0UhICo" title="How to Avoid Rogers' New Credit Card Fee" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/2rbkf_-pLMg" title="Does Your Card Beat Rogers&#x27; New Fee?" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>Rogers' reasoning:</strong> a spokesperson said its credit card processing costs have gone up nearly 40% since 2020 and it now pays about <strong>$150 million</strong> a year in fees (CBC News; MobileSyrup).</p>
 <p><strong>Who is exempt:</strong> customers in Quebec, where the Consumer Protection Act prohibits such fees (MoneySense), customers on select specialized plans such as Connected for Success, and former Shaw Mobile customers on migrated plans.</p>
 <p><strong>How to avoid it:</strong> the charge does not apply to direct debit, online banking payments, cheques, Rogers gift cards, prepaid cards, Debit Mastercard or Visa Debit. MoneySense's analysis found a card earning 1% to 1.5% back on telecom bills won't cover a 1.6% fee, while a 2% card roughly breaks even.</p>
 <p><strong>Is this allowed?</strong> Card surcharges became possible in Canada after a class-action settlement. Under Mastercard's rules, in effect since Oct. 6, 2022, a credit card surcharge can't exceed 2.4% or the merchant's actual cost, whichever is lower, and surcharges aren't allowed on Debit Mastercard or prepaid cards (MoneySense). Telus rolled out a 1.5% credit card fee for mobile and home internet customers in 2022 before scrapping it a year later (CBC News).</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/quebec/">Quebec</a>, where the fee won't apply, had <strong>8,501,833</strong> residents, about 23% of <a href="/location/canada/">Canada's</a> 36,991,981.</p>
 <p><strong>Why it matters to you:</strong> if you pay Rogers or Fido by credit card outside Quebec, decide before January whether your card rewards still beat the fee, or switch to debit or a bank payment.</p>
 <p>Sources: <a href="https://www.rogers.com/support/billing-accounts/understanding-the-credit-card-processing-charge" target="_blank" rel="noopener">Rogers</a> · <a href="https://www.cbc.ca/news/business/rogers-credit-card-fee-9.7391506" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.moneysense.ca/spend/credit-cards/rogers-credit-card-payment-fee/" target="_blank" rel="noopener">MoneySense</a> · <a href="https://mobilesyrup.com/2026/10/21/rogers-credit-card-processing-fee/" target="_blank" rel="noopener">MobileSyrup</a></p>

 <h2>Data sources</h2>
 <p>Population, age, income, low-income and dwelling figures are from the 2021 Census of Population (income refers to 2020) as presented on Canadian Data Insights location pages. See <a href="/sources/">Data sources</a>. News facts are from the linked reports. Topics were chosen using Google Trends Canada interest on the morning of Oct. 29, 2026.</p>
 `,
 },
 {
 title: "Canada's Top Work-from-Home Cities (2021 Census)",
 slug: "canadas-top-work-from-home-cities",
 date: "October 28, 2026",
 category: "Labour",
 readTime: "6 min read",
 author: "Andrew",
 heroImage: "/images/blog/canadas-top-work-from-home-cities.webp",
 chartType: 'bar',
 chartTitle: "Worked at home, places of 50,000 or more (percent)",
 chartData: [
 { name: "Oakville", value: 44.9 },
 { name: "Ottawa", value: 43.7 },
 { name: "Waterloo", value: 40.3 },
 { name: "Richmond Hill", value: 39.8 },
 { name: "Toronto", value: 39.0 },
 { name: "Aurora", value: 38.8 },
 { name: "Markham", value: 38.6 },
 { name: "Milton", value: 37.0 },
 ],
 excerpt: "Oakville led Canadian places of 50,000 or more: 44.9% worked at home in the 2021 Census. The national share was 24.3%. See the top 15 and the lowest.",
 content: `
 <p>In the 2021 Census, <strong>44.9%</strong> of Oakville's employed labour force worked at home — the highest share among Canada's <strong>101</strong> census subdivisions with <strong>50,000</strong> or more residents. <a href="/location/ottawa/#commute">Ottawa</a> was next, at 43.7%. Across Canada, the same share was <strong>24.3%</strong>.</p>

 <p>The percentage is the published count of people who worked at home, divided by the published place-of-work total. On this site that total is the employed labour force aged 15 and over. It is the same calculation as the <a href="/location/oakville/#commute">commute section</a> on each location page: worked at home, usual place of work, no fixed workplace address, and worked outside Canada.</p>

 <p>The census question refers to the reference week in <strong>May 2021</strong>, when COVID-19 restrictions were still widespread. These shares are higher than they would be in a more ordinary week after offices reopened. "Worked at home" also includes people whose job is based at home, not only employees who left an office temporarily. The file does not split those groups apart.</p>

 <h2>Places of 50,000 or more</h2>
 <p>The ranking below keeps the list to census subdivisions — cities, towns, and other municipalities — with a 2021 population of at least 50,000. That threshold leaves 101 places. Smaller municipalities can post very high shares, and a separate list further down covers places of 10,000 to 49,999. Every figure is calculated from the census counts in this site's location file. Statistics Canada randomly rounds those counts, so a set of categories can miss its published total by a few people. This page does not adjust for that.</p>

 <p>Thirteen of the top 15 are in Ontario. Toronto does not lead the share, but it has the largest worked-at-home count in the group: <strong>510,240</strong> people.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Worked at home</th>
 <th class="num">Employed labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/oakville/#commute">Oakville</a></td><td>Ontario</td><td class="num">213,759</td><td class="num">44,885</td><td class="num">99,945</td><td class="num">44.9%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/ottawa/#commute">Ottawa</a></td><td>Ontario</td><td class="num">1,017,449</td><td class="num">215,705</td><td class="num">493,140</td><td class="num">43.7%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/waterloo/#commute">Waterloo</a></td><td>Ontario</td><td class="num">121,436</td><td class="num">23,380</td><td class="num">58,050</td><td class="num">40.3%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/richmond-hill/#commute">Richmond Hill</a></td><td>Ontario</td><td class="num">202,022</td><td class="num">37,055</td><td class="num">93,020</td><td class="num">39.8%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/toronto/#commute">Toronto</a></td><td>Ontario</td><td class="num">2,794,356</td><td class="num">510,240</td><td class="num">1,308,110</td><td class="num">39.0%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/aurora/#commute">Aurora</a></td><td>Ontario</td><td class="num">62,057</td><td class="num">11,720</td><td class="num">30,170</td><td class="num">38.8%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/markham/#commute">Markham</a></td><td>Ontario</td><td class="num">338,503</td><td class="num">56,810</td><td class="num">147,070</td><td class="num">38.6%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/milton/#commute">Milton</a></td><td>Ontario</td><td class="num">132,979</td><td class="num">23,160</td><td class="num">62,640</td><td class="num">37.0%</td></tr>
 <tr><td class="num">9</td><td><a href="/location/burlington/#commute">Burlington</a></td><td>Ontario</td><td class="num">186,948</td><td class="num">33,075</td><td class="num">89,495</td><td class="num">37.0%</td></tr>
 <tr><td class="num">10</td><td><a href="/location/pickering/#commute">Pickering</a></td><td>Ontario</td><td class="num">99,186</td><td class="num">16,745</td><td class="num">46,790</td><td class="num">35.8%</td></tr>
 <tr><td class="num">11</td><td><a href="/location/north-vancouver-district/#commute">North Vancouver District</a></td><td>British Columbia</td><td class="num">88,168</td><td class="num">15,400</td><td class="num">44,490</td><td class="num">34.6%</td></tr>
 <tr><td class="num">12</td><td><a href="/location/whitby/#commute">Whitby</a></td><td>Ontario</td><td class="num">138,501</td><td class="num">22,440</td><td class="num">64,840</td><td class="num">34.6%</td></tr>
 <tr><td class="num">13</td><td><a href="/location/vaughan/#commute">Vaughan</a></td><td>Ontario</td><td class="num">323,103</td><td class="num">53,225</td><td class="num">154,615</td><td class="num">34.4%</td></tr>
 <tr><td class="num">14</td><td><a href="/location/vancouver/#commute">Vancouver</a></td><td>British Columbia</td><td class="num">662,248</td><td class="num">123,110</td><td class="num">359,280</td><td class="num">34.3%</td></tr>
 <tr><td class="num">15</td><td><a href="/location/mississauga/#commute">Mississauga</a></td><td>Ontario</td><td class="num">717,961</td><td class="num">111,685</td><td class="num">331,995</td><td class="num">33.6%</td></tr>
 </tbody>
 </table>
 </div>

 <p>Waterloo in this table is the city of 121,436, not a regional total. Shares are shown to one decimal place, matching the location pages. Two pairs round to the same tenth. Milton (23,160 of 62,640) ranks just ahead of Burlington (33,075 of 89,495), and North Vancouver District (15,400 of 44,490) just ahead of Whitby (22,440 of 64,840), on the unrounded share. North Vancouver District is the district municipality, not the <a href="/location/north-vancouver/#commute">City of North Vancouver</a>, which had 58,120 residents and a worked-at-home share of 30.6% (9,930 of 32,490).</p>

 <h2>Where the largest cities land</h2>
 <p>Outside this top 15, the next-largest cities sit much closer to the national figure, or below it. <a href="/location/montreal/#commute">Montréal</a> ranked 21st at <strong>30.3%</strong> (260,415 of 859,920). <a href="/location/calgary/#commute">Calgary</a> ranked 25th at <strong>28.5%</strong> (182,015 of 638,645). <a href="/location/edmonton/#commute">Edmonton</a> ranked 50th at <strong>21.1%</strong> (102,215 of 483,855). <a href="/location/winnipeg/#commute">Winnipeg</a> ranked 63rd at <strong>18.8%</strong> (68,960 of 366,595).</p>

 <h2>The low end of the same list</h2>
 <p>The same 50,000-person cutoff produces a very different bottom. Brandon, Man., is last among the 101 places, at <strong>8.5%</strong>. The five lowest:</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Worked at home</th>
 <th class="num">Employed labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">97</td><td><a href="/location/wood-buffalo/#commute">Wood Buffalo</a></td><td>Alberta</td><td class="num">72,326</td><td class="num">4,595</td><td class="num">38,920</td><td class="num">11.8%</td></tr>
 <tr><td class="num">98</td><td><a href="/location/drummondville/#commute">Drummondville</a></td><td>Quebec</td><td class="num">79,258</td><td class="num">4,285</td><td class="num">37,540</td><td class="num">11.4%</td></tr>
 <tr><td class="num">99</td><td><a href="/location/medicine-hat/#commute">Medicine Hat</a></td><td>Alberta</td><td class="num">63,271</td><td class="num">2,785</td><td class="num">27,925</td><td class="num">10.0%</td></tr>
 <tr><td class="num">100</td><td><a href="/location/grande-prairie/#commute">Grande Prairie</a></td><td>Alberta</td><td class="num">64,141</td><td class="num">3,095</td><td class="num">32,300</td><td class="num">9.6%</td></tr>
 <tr><td class="num">101</td><td><a href="/location/brandon/#commute">Brandon</a></td><td>Manitoba</td><td class="num">51,313</td><td class="num">2,165</td><td class="num">25,340</td><td class="num">8.5%</td></tr>
 </tbody>
 </table>
 </div>

 <h2>What the share is measuring</h2>
 <p>The census does not record a reason. Industry and education counts for the same places show why a high share, and a low one, can come from different kinds of work.</p>
 <p><a href="/location/oakville/#commute">Oakville</a> is a professional and highly educated suburb. <strong>47.9%</strong> of residents aged 15 and over held a bachelor's degree or higher (83,230 of 173,625), compared with <strong>26.7%</strong> in Canada (8,086,245 of 30,335,915). Professional, scientific and technical services were <strong>15.0%</strong> of Oakville's labour force (17,005 of 113,190), compared with <strong>8.1%</strong> nationally (1,571,160 of 19,310,340).</p>
 <p><a href="/location/ottawa/#commute">Ottawa</a> combines that pattern with government employment. Public administration was <strong>21.1%</strong> of the city's labour force (116,235 of 549,985), compared with <strong>6.2%</strong> in Canada (1,188,915 of 19,310,340).</p>
 <p>At the other end, <a href="/location/wood-buffalo/#commute">Wood Buffalo</a>'s labour force was concentrated in mining, quarrying, and oil and gas extraction: <strong>29.6%</strong> (12,625 of 42,655), compared with <strong>1.2%</strong> nationally (239,030 of 19,310,340). Those jobs are much more likely to have a worksite, or no fixed workplace, than a home office. Industry shares use the published labour-force total, a wider base than the place-of-work total behind the worked-at-home percentage. Education shares use the population aged 15 and over. Location pages use those same denominators.</p>

 <h2>The national figure, and the group of 101</h2>
 <p>For <a href="/location/canada/">Canada</a>, 4,214,860 people worked at home out of an employed labour force of 17,321,700, which is <strong>24.3%</strong>. The country's 2021 population was 36,991,981.</p>
 <p>Among the 101 places of 50,000 or more, the median share was <strong>21.0%</strong>. On the one-decimal shares used in the tables, 37 places round above Canada's 24.3%, <a href="/location/longueuil/#commute">Longueuil</a> rounds to the same 24.3% (30,435 of 125,030), and 63 round lower. Added together, those 101 places had 3,154,420 people working at home out of 11,465,845 in the employed labour force, a combined share of <strong>27.5%</strong>. The median counts each municipality once. The combined share counts every employed person, so large places with high shares — Toronto, Montréal, Vancouver, and Ottawa — pull it above both the median and the Canada figure.</p>
 <p><a href="/location/ontario/#commute">Ontario</a> was the highest province or territory in the file, at <strong>29.7%</strong> (1,929,760 of 6,492,895). That lines up with an Ontario-heavy top of the municipal list.</p>

 <h2>Places of 10,000 to 49,999</h2>
 <p>Dropping the floor to 10,000 residents, and stopping below 50,000, leaves <strong>314</strong> census subdivisions. The top of that list is not a second copy of the big-city ranking. Several are small, affluent suburbs. One is a farming township. Westmount, at 19,658 residents, would have ranked above Oakville if the population floor were lower.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th class="num">Rank</th>
 <th>Place</th>
 <th>Province</th>
 <th class="num">Population</th>
 <th class="num">Worked at home</th>
 <th class="num">Employed labour force</th>
 <th class="num">Share</th>
 </tr>
 </thead>
 <tbody>
 <tr><td class="num">1</td><td><a href="/location/westmount/#commute">Westmount</a></td><td>Quebec</td><td class="num">19,658</td><td class="num">3,965</td><td class="num">8,680</td><td class="num">45.7%</td></tr>
 <tr><td class="num">2</td><td><a href="/location/beaconsfield/#commute">Beaconsfield</a></td><td>Quebec</td><td class="num">19,277</td><td class="num">3,930</td><td class="num">9,205</td><td class="num">42.7%</td></tr>
 <tr><td class="num">3</td><td><a href="/location/saint-lambert/#commute">Saint-Lambert</a></td><td>Quebec</td><td class="num">22,761</td><td class="num">4,500</td><td class="num">10,580</td><td class="num">42.5%</td></tr>
 <tr><td class="num">4</td><td><a href="/location/west-vancouver/#commute">West Vancouver District</a></td><td>British Columbia</td><td class="num">44,122</td><td class="num">7,140</td><td class="num">17,640</td><td class="num">40.5%</td></tr>
 <tr><td class="num">5</td><td><a href="/location/mont-royal/#commute">Mont-Royal</a></td><td>Quebec</td><td class="num">20,953</td><td class="num">3,690</td><td class="num">9,410</td><td class="num">39.2%</td></tr>
 <tr><td class="num">6</td><td><a href="/location/wellesley/#commute">Wellesley</a></td><td>Ontario</td><td class="num">11,318</td><td class="num">2,240</td><td class="num">5,840</td><td class="num">38.4%</td></tr>
 <tr><td class="num">7</td><td><a href="/location/whitchurch-stouffville/#commute">Whitchurch-Stouffville</a></td><td>Ontario</td><td class="num">49,864</td><td class="num">8,980</td><td class="num">23,530</td><td class="num">38.2%</td></tr>
 <tr><td class="num">8</td><td><a href="/location/oak-bay/#commute">Oak Bay District</a></td><td>British Columbia</td><td class="num">17,990</td><td class="num">2,855</td><td class="num">7,595</td><td class="num">37.6%</td></tr>
 </tbody>
 </table>
 </div>

 <p><a href="/location/westmount/#commute">Westmount</a> looks like the Oakville pattern, in a smaller place: 63.3% of residents aged 15 and over held a bachelor's degree or higher (10,415 of 16,450), and professional, scientific and technical services were 19.5% of the labour force (1,835 of 9,405). <a href="/location/wellesley/#commute">Wellesley</a>, a township of 11,318 in Ontario, is a different case. Agriculture, forestry, fishing and hunting was <strong>16.7%</strong> of its labour force (1,015 of 6,080), compared with <strong>2.3%</strong> in Canada (434,800 of 19,310,340). A high worked-at-home share there is consistent with jobs based on the farm, not only with remote office work.</p>

 <h2>Compare a place yourself</h2>
 <p>Open any linked place for the full commute breakdown, or set two places side by side in the <a href="/compare/">comparison tool</a>. The commute, education, occupation, and industry sections use the same anchors on location pages and in that tool.</p>

 <h2>Sources</h2>
 <p>Worked-at-home counts, employed-labour-force totals, population, industry, and education counts are from the <a href="https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E" target="_blank" rel="noopener">Statistics Canada 2021 Census of Population (Census Profile)</a>, as stored for each place in the Canadian Data Insights location file. Shares on this page are calculated here from those published counts. See <a href="/sources/">how this site handles census data</a>. Statistics Canada data is used under the <a href="https://open.canada.ca/en/open-government-licence-canada" target="_blank" rel="noopener">Open Government Licence – Canada</a>. This post is by Andrew.</p>
 `,
 },
 {
 title: "Canadian News Deep-Dives — October 28, 2026: $40M Lotto Max Ticket Expires, RBC Blocks AI Agents, Canada's First Eurovision Vote",
 slug: "canadian-news-deep-dives-october-28-2026",
 date: "October 28, 2026",
 category: "News",
 readTime: "8 min read",
 heroImage: "/images/blog/canadian-news-roundup-2026-10-28.webp",
 chartType: 'bar',
 chartTitle: "Where the $40M ticket was sold — Grey County municipalities by population (2021 Census)",
 chartData: [
 { name: "Owen Sound", value: 21612 },
 { name: "West Grey", value: 13131 },
 { name: "Meaford", value: 11485 },
 { name: "Georgian Bluffs", value: 11100 },
 { name: "Grey Highlands", value: 10424 },
 { name: "The Blue Mountains", value: 9390 },
 { name: "Southgate", value: 8716 },
 { name: "Hanover", value: 7967 },
 { name: "Chatsworth", value: 7080 },
 ],
 excerpt: "Three deep-dives: a $40-million Lotto Max ticket sold in Grey County expires at the end of today, RBC becomes the first Canadian bank to block personal AI agents from online banking, and Canadians start voting on the country's first-ever Eurovision act.",
 content: `
 <p><strong>TL;DR:</strong> Today's three most-searched Canadian news stories on Google Trends Canada, explained in depth with 2021 Census context. A $40-million Lotto Max jackpot sold in Grey County, Ont., expires at the end of today unless someone claims it. Royal Bank of Canada is cutting off third-party personal AI agents from online banking. And CBC/Radio-Canada has named five finalists to become Canada's first Eurovision entrant, with a public vote open until Nov. 5.</p>

 <h2 id="grey-county-lotto-max">1. The unclaimed $40-million Lotto Max ticket from Grey County expires today</h2>
 <p>A <strong>$40-million</strong> Lotto Max jackpot from the Tuesday, Oct. 28, 2025 draw still has not been claimed, and it expires at the end of the day on <strong>Wednesday, Oct. 28, 2026</strong>, one year after the draw, the Ontario Lottery and Gaming Corporation (OLG) says. The ticket was bought at an authorized lottery retailer somewhere in Grey County, Ont.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/UAKX70tRY7U" title="Unclaimed $40M Lotto Max Ticket Expires Today: Who Bought It in Grey County? | Canada News" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/4pxecoqJiZw" title="$40M Lotto Max Ticket Expires Today" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>The winning numbers:</strong> 06, 14, 17, 19, 26, 43, 45, with bonus number 27.</p>
 <p><strong>Who might have it:</strong> OLG says it has "very detailed information" about the ticket but does not know who bought it, because it was sold at a store. "Because Grey County is a popular destination for tourists, cottagers and day-trippers, there is possibility that the winning ticket may not belong to a local resident," OLG said (Global News). OLG lists Grey County communities including Owen Sound, Meaford, The Blue Mountains, Flesherton, Markdale, Durham and Hanover.</p>
 <p><strong>About 50 claims:</strong> OLG issued a final urgent appeal on Tuesday, after earlier reminders on Oct. 5 and Oct. 22. An OLG spokesperson said it is doing due diligence on approximately 50 claims, plus any more that arrive before the deadline, so it may take time before OLG can say whether the prize is officially unclaimed (Owen Sound Sun Times). When a $70-million prize went unclaimed a few years ago, reviewing more than 1,100 claims took about two months, OLG told INSAUGA. After today, people can no longer validate the ticket or file a claim, even if they believe they lost it.</p>
 <p><strong>Where the money goes:</strong> if the ticket expires, the $40 million is returned to players through future bonus games or promotions. It would become Canada's second-largest unclaimed Lotto Max prize, behind a <strong>$70-million</strong> ticket from the June 28, 2022 draw that was sold in Scarborough (CKNX).</p>
 <p><strong>How to check:</strong> scan old tickets with the OLG app, an in-store self-checker or a retailer's terminal; start a claim on OLG.ca's Unclaimed Tickets page; or call OLG at 1-800-387-0098.</p>
 <p><strong>By the numbers (2021 Census):</strong> Grey County's nine municipalities had a combined <strong>100,905</strong> residents. The largest is <a href="/location/owen-sound/">Owen Sound</a> (21,612, median age 48.0), followed by <a href="/location/west-grey/">West Grey</a> (13,131), <a href="/location/meaford/">Meaford</a> (11,485), <a href="/location/georgian-bluffs/">Georgian Bluffs</a> (11,100), <a href="/location/grey-highlands/">Grey Highlands</a> (10,424), <a href="/location/the-blue-mountains/">The Blue Mountains</a> (9,390), <a href="/location/southgate/">Southgate</a> (8,716), <a href="/location/hanover-on/">Hanover</a> (7,967) and <a href="/location/chatsworth/">Chatsworth</a> (7,080).</p>
 <p><strong>Cottage country in the data:</strong> across those nine municipalities, <strong>7,874</strong> of 50,183 private dwellings (about <strong>15.7%</strong>) were not occupied by usual residents on Census day, a group that includes cottages and other seasonal homes. In <a href="/location/the-blue-mountains/">The Blue Mountains</a> it was about <strong>41%</strong> (3,048 of 7,396). The town's population grew 33.7% from 2016 to 2021, and its median age was 58.8. That fits OLG's point that the buyer may have been a visitor.</p>
 <p><strong>Why it matters to you:</strong> if you bought a Lotto Max ticket in Grey County around Oct. 28, 2025, or visited the area then, check pockets, glove boxes, bags and drawers today.</p>
 <p>Sources: <a href="https://www.newswire.ca/news-releases/time-is-running-out-to-check-your-lotto-max-tickets-40-million-prize-yet-to-be-claimed-872581053.html" target="_blank" rel="noopener">OLG (Oct. 22 release)</a> · <a href="https://globalnews.ca/news/12123023/lotto-max-october-28-winning-ticket/" target="_blank" rel="noopener">Global News</a> · <a href="https://www.ctvnews.ca/kitchener/article/unclaimed-40-million-lotto-max-ticket-in-grey-county-set-to-expire-wednesday/" target="_blank" rel="noopener">CTV News Kitchener</a> · <a href="https://www.owensoundsuntimes.com/news/40-million-lotto-max-ticket-sold-in-grey-county-still-unclaimed/" target="_blank" rel="noopener">Owen Sound Sun Times</a> · <a href="https://cknxnewstoday.ca/midwestern/news/2026/10/27/40m-grey-county-lotto-ticket-could-become-canadas-second-largest-unclaimed-prize" target="_blank" rel="noopener">CKNX</a> · <a href="https://www.insauga.com/someone-may-lose-out-on-40-million-this-week-in-canada/" target="_blank" rel="noopener">INSAUGA</a></p>

 <h2 id="rbc-ai-agents">2. RBC blocks personal AI agents from online banking</h2>
 <p>Royal Bank of Canada is blocking third-party personal artificial intelligence agents from directly accessing its digital properties, including online banking. RBC is the first Canadian bank to block external AI agents on its sites, The Globe and Mail reports. In the U.S., JPMorgan Chase and Charles Schwab recently said they are blocking or limiting outside AI agents' access to customer data.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/0LQOJzAGblo" title="RBC Blocks Personal AI Agents From Online Banking: What It Means for You | Canada News" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/9pOXDELY6r0" title="RBC Just Blocked AI Agents From Online Banking" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>What's an AI agent here?</strong> Customers can authorize agents such as Meta Platforms' Muse to access bank accounts, transaction history and credit card data to analyze spending and make recommendations (Globe and Mail).</p>
 <p><strong>RBC's reasoning:</strong> an internal memo on Tuesday evening, signed by head of technology and operations Naim Kazmi and head of personal banking Erica Nielsen, said the decision followed a security review. "While we recognize the potential of agentic AI to assist customers, we know that third-party personal AI agents accessing banking systems can create unacceptable customer risk, including acting beyond customer expectations or creating liability exposure," the memo said. RBC said it will start blocking the platforms immediately; the memo did not list which tools are covered.</p>
 <p><strong>What clients are told:</strong> RBC says existing AI-agent connections to RBC accounts will stop working. Clients can keep using RBC's website and mobile app, its own digital tools and customer service. "We understand that this may be disappointing for the small portion of our clients who use these tools," spokesperson Jeff Lanthier said. CEO Dave McKay wrote on LinkedIn that as agents become more autonomous, the stakes are high if something goes wrong, from fraud and consumer harm to risks to the wider financial system (Financial Post).</p>
 <p><strong>The regulator's view:</strong> Peter Routledge, head of the Office of the Superintendent of Financial Institutions (OSFI), said Tuesday at Tech Festival Canada that OSFI will leave the decision to individual banks as long as they follow its guidelines: "Where I stand right now on third-party risk and AI is we're more principles-based." He said customers could switch providers depending on whether they want to use AI agents, and that a board deciding agents are too risky, "provided it's done in a responsible way," is "indicative of sound risk management." BMO CEO Darryl White said last week customers should not share sensitive banking data with AI agents (Globe and Mail).</p>
 <p><strong>Why it matters to you:</strong> if an AI assistant reads or manages your RBC accounts, expect it to lose access. Never give any AI tool your banking password or PIN; use your bank's own app instead.</p>
 <p>Sources: <a href="https://www.theglobeandmail.com/business/article-banks-ai-agents-client-data-osfi/" target="_blank" rel="noopener">The Globe and Mail</a> · <a href="https://financialpost.com/fp-finance/banking/rbc-block-personal-ai-agents-from-online-banking" target="_blank" rel="noopener">Financial Post</a> · <a href="https://www.rbcroyalbank.com/en-ca/my-money-matters/money-academy/cyber-security/understanding-cyber-security/understanding-third-party-ai-agents-and-your-rbc-banking/" target="_blank" rel="noopener">RBC</a></p>

 <h2 id="canada-eurovision">3. Canada picks its first-ever Eurovision act: five finalists, public vote until Nov. 5</h2>
 <p>CBC/Radio-Canada on Tuesday named the five finalists competing to become Canada's first Eurovision Song Contest entrant: <strong>William Cloutier</strong>, <strong>Josiane</strong>, <strong>Rêve</strong>, <strong>Talk</strong> and <strong>Tyler Shaw</strong>. The 2027 contest will be held in Bulgaria next May. Canada is the first new country to join Eurovision since Australia in 2015, and more than 130 million viewers across 35 countries watched the most recent edition (CBC News).</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/Ne5X0MW2MJY" title="Canada's First Eurovision: Meet the 5 Finalists and How to Vote | Canada News" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/L1EFJsYBKEo" title="Canada Is Going to Eurovision. You Pick Who Goes" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>How they were chosen:</strong> 325 artists applied between Aug. 31 and Sept. 9. CBC/Radio-Canada's music teams cut the field to 15, and a jury of music industry professionals and the executive vice-presidents of CBC and Radio-Canada picked the final five in Toronto on Oct. 8.</p>
 <p><strong>How to vote:</strong> watch the performances and vote at CBC.ca/eurovision, up to 10 times, until <strong>Thursday, Nov. 5, at 11:59 p.m. PT</strong>. The winner will be announced by December, and PricewaterhouseCoopers is overseeing the voting and tabulation. Prime Minister Mark Carney posted on X: "Canada is going to Eurovision 2027. It's up to you to decide who takes the stage."</p>
 <ul>
 <li><strong>William Cloutier</strong> (Victoriaville, Que.): won Star Académie in 2021 and has played Johnny Rockfort in <em>Starmania</em> more than 360 times across Europe and Quebec.</li>
 <li><strong>Josiane</strong> (Dieppe, N.B.): Acadian singer-songwriter who moves between French and English; won La Voix in 2020. Her song <em>Lose It All</em> has more than six million streams.</li>
 <li><strong>Rêve</strong> (born in Montreal, based in Toronto): Juno-winning dance-pop artist behind <em>Ctrl + Alt + Del</em>, <em>Big Boom</em> and <em>Whitney</em>.</li>
 <li><strong>Talk</strong> (Ottawa): known for <em>Run Away to Mars</em>; won the 2024 Juno for breakthrough artist.</li>
 <li><strong>Tyler Shaw</strong> (born in Richmond, B.C., raised in Coquitlam): broke through with <em>Kiss Goodnight</em> in 2012 and toured Europe for the first time in 2026.</li>
 </ul>
 <p><strong>By the numbers (2021 Census):</strong> the finalists' hometowns span the country. <a href="/location/victoriaville/">Victoriaville</a> had 47,760 residents, and about <strong>95.6%</strong> had French as their mother tongue. <a href="/location/dieppe/">Dieppe</a> grew <strong>10.8%</strong> from 2016 to 28,114 residents; about 63.9% had French as their mother tongue and about 70.5% could speak both English and French. <a href="/location/ottawa/">Ottawa</a> passed a million people (1,017,449, +8.9%), while <a href="/location/richmond/">Richmond</a> (209,937) and <a href="/location/coquitlam/">Coquitlam</a> (148,625) are in Metro Vancouver.</p>
 <p><strong>Why it matters to you:</strong> for the first time, Canadians choose who represents the country on one of the world's biggest music stages, and the vote is open now.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/entertainment/eurovision-canada-finalists-9.7397690" target="_blank" rel="noopener">CBC News</a> · <a href="https://mediacentre.cbc.ca/announcement/5762/eurovision-song-contest-2027-it-s-up-to-the-public-to-choose-canada-s-representative/" target="_blank" rel="noopener">CBC/Radio-Canada Media Centre</a> · <a href="https://www.cbc.ca/music/talk-reve-tyler-shaw-josiane-william-cloutier-eurovision-finalists-music-9.7398359" target="_blank" rel="noopener">CBC Music</a> · <a href="https://www.ctvnews.ca/entertainment/article/canadas-eurovision-finalists-to-be-announced-today-by-cbc/" target="_blank" rel="noopener">CTV News (The Canadian Press)</a></p>

 <h2>Data sources</h2>
 <p>Population, age, language and dwelling figures are from the 2021 Census of Population as presented on Canadian Data Insights location pages; Grey County totals are the sum of its nine municipalities. "Not occupied by usual residents" includes seasonal and vacant dwellings. See <a href="/sources/">Data sources</a>. News facts are from the linked reports. Topics were chosen using Google Trends Canada. This post is by Andrew and is for education only; verify primary sources before making decisions.</p>
 `,
 },
 {
 title: "Canadian News Deep-Dives — October 27, 2026: Chow Wins Again, Tedjo Takes Mississauga, the West Stops Falling Back",
 slug: "canadian-news-deep-dives-october-27-2026",
 date: "October 27, 2026",
 category: "News",
 readTime: "8 min read",
 heroImage: "/images/blog/canadian-news-roundup-2026-10-27.webp",
 chartType: 'bar',
 chartTitle: "No clock change this fall — population of provinces/territories on permanent time (2021 Census, thousands)",
 chartData: [
 { name: "B.C.", value: 5001 },
 { name: "Alberta", value: 4263 },
 { name: "Manitoba", value: 1342 },
 { name: "Saskatchewan", value: 1133 },
 { name: "N.W.T.", value: 41 },
 { name: "Yukon", value: 40 },
 ],
 excerpt: "Three deep-dives: Olivia Chow wins a second term in Toronto with about 54% of the vote, Alvin Tedjo comes from fourth in the polls to beat Mississauga's current and former mayors, and Western Canada won't turn its clocks back on Nov. 1.",
 content: `
 <p><strong>TL;DR:</strong> Today's three most-searched Canadian news stories on Google Trends Canada, explained in depth with 2021 Census context. Toronto re-elected Olivia Chow. Mississauga elected Alvin Tedjo over incumbent Carolyn Parrish and former mayor Bonnie Crombie. And on Sunday, Nov. 1, B.C., Alberta and Manitoba won't "fall back," splitting Canada into clock-changers and non-changers.</p>

 <h2 id="toronto-chow">1. Olivia Chow wins a second term as Toronto mayor</h2>
 <p>Incumbent Olivia Chow won re-election as Toronto mayor on Monday, Oct. 26, defeating former councillor Brad Bradford, CBC News projected. Unofficial results with all <strong>1,431</strong> polls reporting gave Chow <strong>532,201</strong> votes (<strong>54.16%</strong>) and Bradford <strong>404,013</strong> (<strong>41.11%</strong>). The Globe and Mail reported the same split of about 54% to 41% with almost all votes counted.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/zkRmFn5HYXI" title="Olivia Chow Wins Toronto Again: 54% to 41% and a Record Vote" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/GwH7v67L4uo" title="Chow Wins Toronto Again: 54% to 41%" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>Turnout:</strong> <strong>982,660</strong> ballots were counted, a turnout of <strong>45.84%</strong> of <strong>2,143,771</strong> eligible voters (City of Toronto unofficial results). Advance voting jumped nearly <strong>72%</strong> from the 2023 mayoral byelection: more than 222,000 early ballots from Oct. 6 to 11, up from over 129,000 in 2023 (City of Toronto, via CBC).</p>
 <p><strong>Where she won:</strong> CP24's ward-by-ward breakdown of unofficial results shows Chow won all five Scarborough wards with between 51% and 56.7% of the vote, and took 72.4% in Toronto Centre and 69% in Parkdale-High Park. Bradford won Etobicoke Centre (59%), York Centre (64.2%) and Eglinton-Lawrence (62.8%). Chow's narrowest lead was 0.7 points in Don Valley North, and she more than doubled Bradford's vote count in his own ward, Beaches-East York. Pollster Nick Nanos called it a "crushing victory" for her campaign team: "They delivered on the ground."</p>
 <p><strong>The close ones:</strong> CP24 also reported Chow ahead by just 0.9 points in Etobicoke North (45.4%), behind in Etobicoke-Lakeshore (47.1% to Bradford's 49.4%), and ahead in York South-Weston (48.8% to 43.9%), Humber River-Black Creek (49.7% to 40.7%) and Toronto-St. Paul's (by 5.1 points). Downtown she took 67% in Spadina-Fort York and 63.4% in University-Rosedale.</p>
 <p><strong>The polls said it was close:</strong> a Liaison Strategies poll the week before election day had Bradford at 49% and Chow at 47% among decided and leaning voters (margin of error ±3.1 points, 19 times out of 20), a statistical dead heat (<a href="https://www.cbc.ca/news/canada/ontario-municipal-elections-explainer-9.7392950" target="_blank" rel="noopener">CBC News</a>). The final margin was about 13 points.</p>
 <p><strong>Record vote totals:</strong> both candidates received more votes than the winner of either of the last two mayoral races. John Tory won in 2022 with 342,158 votes, and Chow won the 2023 byelection with 269,372. In the 2022 municipal election, 563,124 ballots were cast in total (CP24).</p>
 <p><strong>A rematch:</strong> Chow and Bradford also faced each other in the 2023 byelection after John Tory resigned. When Chow first won in 2023, she became the first racialized person and the third woman to serve as Toronto mayor (CBC).</p>
 <p><strong>The new council:</strong> CBC projected progressive council wins including Diana Chan McNally (Parkdale-High Park), Chiara Padovani (York South-Weston, defeating long-time incumbent Frances Nunziata), Mike Layton (University-Rosedale), Nate Erskine-Smith (Beaches-East York) and Curran Stikuts (Toronto Centre).</p>
 <p>In her victory speech, Chow said she had spoken with Prime Minister Mark Carney and Ontario Premier Doug Ford, pledged to keep investing in police, paramedics and community programs, and said she would keep Toronto's water "in public hands" (Globe and Mail).</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/toronto/">Toronto</a> had <strong>2,794,356</strong> residents (+2.3% since 2016), a density of 4,427.8 people per km², a median age of 39.6, a 2020 median household income of <strong>$84,000</strong>, a low-income rate of 13.2%, and 1,253,238 private dwellings (1,160,892 occupied).</p>
 <p><strong>How Toronto lives (2021 Census):</strong> about <strong>46.7%</strong> of occupied dwellings (542,625 of 1,160,890) were apartments in buildings of five or more storeys, compared with about 23.3% single-detached houses (270,490) and 14.0% apartments in smaller buildings (162,245). Residents aged 65 and older made up 17.1% of the population and children 14 and under 13.8%. About 41.9% of residents (1,162,715 of 2,772,630) reported a mother tongue other than English or French. See <a href="/location/toronto/">Toronto on Canadian Data Insights</a>.</p>
 <p><strong>Why it matters to you:</strong> Toronto's mayor and council set property taxes, housing approvals, TTC transit, policing and water policy for Canada's largest city.</p>
 <p>Sources: <a href="https://www.cbc.ca/news/canada/toronto/olivia-chow-wins-mayoral-race-cbc-projects-9.7397015" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.cbc.ca/news/canada/toronto/olivia-chow-progressive-council-toronto-mayor-second-term-9.7396703" target="_blank" rel="noopener">CBC News (council)</a> · <a href="https://www.theglobeandmail.com/canada/article-five-takeaways-from-ontarios-municipal-elections/" target="_blank" rel="noopener">The Globe and Mail</a> · <a href="https://www.cp24.com/local/toronto/2026/10/27/how-olivia-chow-won-a-second-term/" target="_blank" rel="noopener">CP24</a></p>

 <h2 id="mississauga-tedjo">2. Alvin Tedjo beats Parrish and Crombie to become Mississauga's mayor</h2>
 <p>Ward 2 councillor Alvin Tedjo has been elected mayor of Mississauga, defeating incumbent Carolyn Parrish and former mayor Bonnie Crombie. The City of Mississauga's unofficial results give Tedjo <strong>74,479</strong> votes, or <strong>38.9%</strong> of ballots cast. CBC News reported Parrish at <strong>51,853</strong> votes (27.3%) and Crombie at <strong>43,191</strong> (22.7%); CBC put Tedjo's share at 39.2%. Unofficial turnout was <strong>33.9%</strong>, with <strong>191,166</strong> voters casting ballots. Results remain unofficial until the City Clerk certifies them.</p>
 <div class="video-embed" style="position:relative;width:100%;max-width:960px;aspect-ratio:16/9;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;"><iframe src="https://www.youtube-nocookie.com/embed/Yot-W9NLh6k" title="Alvin Tedjo Is Mississauga&#39;s New Mayor: From 4th in the Polls to 38.9%" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<div class="video-embed video-embed-short" style="position:relative;width:100%;max-width:315px;aspect-ratio:9/16;margin:1.5rem 0;border-radius:12px;overflow:hidden;background:#eef0f5;">
  <iframe src="https://www.youtube-nocookie.com/embed/5g_rH_on1Cw" title="Tedjo Goes From 4th to Mississauga Mayor" style="position:absolute;inset:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
 <p><strong>From fourth to first:</strong> a Liaison Strategies poll in August had Tedjo a distant fourth at <strong>12%</strong> among decided and leaning voters, with Parrish and Crombie at 35% each. By Oct. 22 he had climbed to <strong>31%</strong>, ahead of Parrish (28%) and just behind Crombie (35%), CBC reported. Tedjo had finished second to Parrish in the 2024 mayoral byelection, 25% to 31%.</p>
 <p><strong>A generational shift:</strong> Tedjo, 43, is just the fourth person to hold the job in nearly half a century. Hazel McCallion became mayor in 1978 and served 36 years, followed by Crombie for nearly a decade, then Parrish. Crombie had left the office to lead the Ontario Liberal Party and returned to municipal politics this year.</p>
 <p>"It is beyond a doubt the honour of a lifetime to stand here as your next mayor of the city of Mississauga. This is a tremendous responsibility that I do not take lightly," Tedjo said. Conceding, Parrish said: "He's going to have a tough job ahead of him and he can pick up the phone and call me anytime, and I'll tell him what not to do."</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/mississauga/">Mississauga</a> had <strong>717,961</strong> residents, down 0.5% from 721,599 in 2016, making it Canada's 7th-largest census subdivision. Its 2020 median household income was <strong>$102,000</strong> (compared with $84,000 in <a href="/location/toronto/">Toronto</a>), the median age was 40.8, the low-income rate was 9.4%, and about <strong>45.9%</strong> of residents (328,130 of 714,840) reported a mother tongue other than English or French. The city had 254,089 private dwellings (244,575 occupied).</p>
 <p><strong>Why it matters to you:</strong> Mississauga's new mayor will help set property taxes, housing approvals and transit priorities for more than 700,000 people next door to Toronto.</p>
 <p>Sources: <a href="https://www.mississauga.ca/city-of-mississauga-news/news/mississauga-announces-unofficial-results-for-2026-municipal-election/" target="_blank" rel="noopener">City of Mississauga</a> · <a href="https://www.cbc.ca/news/canada/toronto/mississauga-mayor-result-9.7397010" target="_blank" rel="noopener">CBC News</a> · <a href="https://www.ctvnews.ca/toronto/gta-elections-2026/article/alvin-tedjo-beats-out-parrish-and-crombie-to-become-new-mayor-of-mississauga/" target="_blank" rel="noopener">CTV News</a></p>

 <h2 id="permanent-daylight-time">3. Western Canada won't "fall back" on Nov. 1</h2>
 <p>When most of Ontario, Quebec, Atlantic Canada and Nunavut turn their clocks back an hour this Sunday, Nov. 1, much of Western Canada won't. Here's who is doing what:</p>
 <ul>
 <li><strong>British Columbia:</strong> the final clock change was March 8, 2026. On Nov. 1 clocks stay put, completing the move to year-round Pacific time (PCT, UTC-7). The East Kootenay (including Cranbrook, Fernie, Sparwood, Invermere, Kimberley, Radium Hot Springs and Elkford) stays aligned with Alberta at UTC-6; Golden makes one last change on Nov. 1 to UTC-7.</li>
 <li><strong>Alberta:</strong> the Official Time Act passed in June. From Nov. 1, clocks no longer reset to Mountain Standard Time; the province stays on "Alberta Time" (ABT) year-round.</li>
 <li><strong>Manitoba:</strong> announced Sept. 17 that it will stay on daylight saving time permanently. Of nearly 72,000 survey votes, <strong>92%</strong> wanted to end seasonal changes; 58% preferred permanent daylight time and 34% permanent standard time.</li>
 <li><strong>Northwestern Ontario:</strong> Ontario said Oct. 13 it intends to make daylight time permanent in Kenora and communities west of the 90th meridian by Nov. 1 to stay aligned with Manitoba. The rest of Ontario keeps changing clocks.</li>
 <li><strong>Already done:</strong> Yukon has been on permanent time since 2020 and Saskatchewan since 1966. The Northwest Territories is also ending time changes, and Quebec's Nunavik region has moved to permanent daylight time.</li>
 </ul>
 <p><strong>What about the rest of Ontario?</strong> Ontario's Time Amendment Act, 2020 would make daylight time permanent province-wide only once brought into force; CBC reports it depends on Quebec and New York doing the same.</p>
 <p><strong>The trade-offs:</strong> The Weather Network says Vancouver will see a 9:07 a.m. sunrise on New Year's Day and Edmonton a 9:50 a.m. sunrise. CBC reported Alberta's switch caused digital calendar problems for some; the global Time Zone Database was updated for Alberta in an Aug. 7 release, but some calendar and booking systems maintain their own.</p>
 <p><strong>By the numbers (2021 Census):</strong> the six provinces and territories with no clock change this fall — <a href="/location/british-columbia/">British Columbia</a> (5,000,879), <a href="/location/alberta/">Alberta</a> (4,262,635), <a href="/location/manitoba/">Manitoba</a> (1,342,153), <a href="/location/saskatchewan/">Saskatchewan</a> (1,132,505), the <a href="/location/northwest-territories/">Northwest Territories</a> (41,070) and <a href="/location/yukon/">Yukon</a> (40,232) — had a combined <strong>11,819,474</strong> residents, about <strong>32%</strong> of <a href="/location/canada/">Canada's</a> 36,991,981 (our sum; it excludes northwestern Ontario and Nunavik). <a href="/location/ontario/">Ontario</a> (14,223,942) and <a href="/location/quebec/">Quebec</a> (8,501,833) mostly keep changing their clocks.</p>
 <p><strong>Why it matters to you:</strong> from Nov. 1 the winter time gap between East and West changes — Vancouver will run two or three hours behind Toronto depending on the season — so double-check flights, meetings, broadcasts and calendar invites that cross provincial lines.</p>
 <p>Sources: <a href="https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time" target="_blank" rel="noopener">Government of B.C.</a> · <a href="https://www.alberta.ca/albertas-new-time-system-abt" target="_blank" rel="noopener">Government of Alberta</a> · <a href="https://news.gov.mb.ca/news/print,index.html?item=75397&amp;posted=2026-09-17" target="_blank" rel="noopener">Government of Manitoba</a> · <a href="https://news.ontario.ca/en/release/1008130/ontario_moving_to_permanent_daylight_saving_time_in_parts_of_northwestern_ontario" target="_blank" rel="noopener">Ontario Newsroom</a> · <a href="https://www.cbc.ca/news/canada/time-zone-canada-map-9.7349663" target="_blank" rel="noopener">CBC News (maps)</a> · <a href="https://www.cbc.ca/news/canada/manitoba/daylight-time-manitoba-9.7347844" target="_blank" rel="noopener">CBC News (Manitoba)</a> · <a href="https://www.cbc.ca/news/canada/calgary/alberta-permanent-daylight-savings-businesses-calendars-9.7331872" target="_blank" rel="noopener">CBC News (Alberta calendars)</a> · <a href="https://www.theweathernetwork.com/en/news/weather/seasonal/what-permanent-daylight-saving-time-means-for-canada" target="_blank" rel="noopener">The Weather Network</a></p>

 <h2>Data sources</h2>
 <p>Population, income, age and dwelling figures are from the 2021 Census of Population (income for 2020) as presented on Canadian Data Insights location pages. See <a href="/sources/">Data sources</a>. Election results are unofficial until certified. News facts are from the linked reports. Topics were chosen using Google Trends Canada. This post is by Andrew and is for education only; verify primary sources.</p>
 `,
 },
 {
 title: "Canadian News Roundup — October 26, 2026: Ontario Votes, B.C. Turns Blue, Alberta Referendum Results",
 slug: "canadian-news-roundup-october-26-2026-ontario",
 date: "October 26, 2026",
 category: "News",
 readTime: "6 min read",
 heroImage: "/images/blog/canadian-news-roundup-2026-10-26.webp",
 chartType: 'bar',
 chartTitle: "Ontario mayoral races in the news — population (2021 Census, thousands)",
 chartData: [
 { name: "Toronto", value: 2794 },
 { name: "Ottawa", value: 1017 },
 { name: "Mississauga", value: 718 },
 { name: "Hamilton", value: 569 },
 { name: "Oshawa", value: 175 },
 { name: "Cambridge", value: 138 },
 { name: "Thunder Bay", value: 109 },
 ],
 excerpt: "More than 11.8 million Ontarians can vote in today's municipal elections, the B.C. Conservatives won their first majority since 1928, Alberta's immigration questions passed, and the Bank of Canada decides on rates Wednesday.",
 content: `
 <p><strong>TL;DR:</strong> Ontario picks mayors and councils today, with Toronto's race polling as a dead heat. B.C. elected its first Conservative majority since 1928, Alberta voters backed all five immigration questions but rejected constitutional changes, and most economists now expect the Bank of Canada to raise rates on Wednesday. Plus a historic First Nations–first ministers meeting and a Go Public investigation into Air Canada compensation denials.</p>

 <h2>1. Ontario votes in municipal elections today</h2>
 <p>Monday is municipal election day across Ontario, and most polling stations are open from 10 a.m. to 8 p.m. More than <strong>11.8 million</strong> Ontarians are eligible to vote, and about <strong>6,663</strong> candidates are running for <strong>2,800</strong> positions, including mayor, councillor and school board trustee, according to the Association of Municipalities of Ontario.</p>
 <p>In Toronto, incumbent Olivia Chow faces councillor Brad Bradford. A Liaison Strategies poll last week had Bradford at <strong>49%</strong> and Chow at <strong>47%</strong> among decided and leaning voters (margin of error ±3.1 points, 19 times out of 20), a statistical dead heat. In Ottawa, a Quorus Consulting Group survey put incumbent Mark Sutcliffe at <strong>28%</strong> and Jeff Leiper at <strong>24%</strong>. Thunder Bay has 10 mayoral candidates, with Mayor Ken Boshcoff not seeking re-election, and the city faces a <strong>$30.6 million</strong> annual infrastructure deficit.</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/ontario/">Ontario</a> had <strong>14,223,942</strong> residents (+5.8% since 2016). <a href="/location/toronto/">Toronto</a> counted 2,794,356 (+2.3%), <a href="/location/ottawa/">Ottawa</a> 1,017,449 (+8.9%), <a href="/location/mississauga/">Mississauga</a> 717,961 (−0.5%), <a href="/location/hamilton/">Hamilton</a> 569,353 (+6.0%), <a href="/location/oshawa/">Oshawa</a> 175,383 (+10.0%), <a href="/location/cambridge/">Cambridge</a> 138,479 (+6.6%) and <a href="/location/thunder-bay/">Thunder Bay</a> 108,843 (+0.9%).</p>
 <p><strong>Why it matters to you:</strong> mayors and councils set property taxes, housing approvals, transit and policing budgets in Canada's most populous province.</p>
 <p>Source: <a href="https://www.cbc.ca/news/canada/ontario-municipal-elections-explainer-9.7392950" target="_blank" rel="noopener">CBC News</a></p>

 <h2>2. Bank of Canada rate decision on Wednesday</h2>
 <p>Inflation rose to <strong>3.1%</strong> in September, pushed up by fuel prices, while core measures stayed subdued. The economy is weak: GDP stalled in July (0% growth), and August GDP, expected at +0.1%, comes out Friday. Even so, most major forecasters now expect the Bank of Canada to raise its key overnight rate when it announces its decision and Monetary Policy Report on <strong>Wednesday, Oct. 28</strong>.</p>
 <p><strong>Why it matters to you:</strong> a hike would push up costs on variable-rate mortgages and lines of credit.</p>
 <p>Source: <a href="https://www.cbc.ca/news/business/armstrong-inflation-bank-of-canada-interest-rates-9.7393998" target="_blank" rel="noopener">CBC News</a></p>

 <h2>3. Alberta referendum: immigration questions pass, constitutional changes rejected</h2>
 <p>All five immigration-related questions in Alberta's referendum won majority support, while four constitutional reform questions were rejected. Requiring proof of citizenship to vote in provincial elections had the highest yes share at <strong>58%</strong>, and about <strong>55%</strong> backed Alberta taking greater control of immigration. The three questions on limiting some services for some non-permanent residents received 52.6%, 53% and 52%. Elections Alberta hand-counted <strong>20,574,612</strong> ballots, which it called the most ever counted by hand in a Canadian electoral event; results become official Oct. 29. CBC also reported that First Nations celebrated the decisive defeat of the separation question.</p>
 <p>Premier Danielle Smith said the province will prioritize changes for economic migrants and "proceed with caution" on the rest.</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/alberta/">Alberta</a> had 4,262,635 residents (+4.8% since 2016), including <a href="/location/calgary/">Calgary</a> at 1,306,784 (+5.5%) and <a href="/location/edmonton/">Edmonton</a> at 1,010,899 (+8.3%).</p>
 <p><strong>Why it matters to you:</strong> temporary residents such as international students and foreign workers could face new residency rules or fees for some provincial services if these measures become law.</p>
 <p>Source: <a href="https://www.cbc.ca/news/canada/calgary/alberta-referendum-questions-immigration-constitution-9.7394465" target="_blank" rel="noopener">CBC News</a></p>

 <h2>4. B.C. Conservatives win first majority since 1928</h2>
 <p>CBC News projects a B.C. Conservative majority government under Premier-designate Lorne Doerkson, the party's first since 1928. David Eby, who called the election two years early, resigned as premier and NDP leader. CBC projected at least 11 Conservative wins in previously NDP-held ridings, all but one in Metro Vancouver and many in Surrey and the Tri-Cities. Green Leader Emily Lowan was projected to win her first seat.</p>
 <p><strong>By the numbers (2021 Census):</strong> <a href="/location/british-columbia/">British Columbia</a> had 5,000,879 residents (+7.6% since 2016); <a href="/location/surrey/">Surrey</a> grew 9.7% to 568,322.</p>
 <p><strong>Why it matters to you:</strong> a new government changes direction on housing, the economy and Indigenous rights legislation in Canada's third most populous province.</p>
 <p>Source: <a href="https://www.cbc.ca/news/canada/british-columbia/livestory/bc-provincial-election-results-live-updates-2026-9.7389208" target="_blank" rel="noopener">CBC News</a></p>

 <h2>5. First Nations and first ministers meet for the first time in two decades</h2>
 <p>First Nations leaders and Canada's first ministers meet in Ottawa today to discuss Indigenous rights, the first such meeting in two decades. The last was in 2005 in Kelowna, B.C., which produced the Kelowna Accord. AFN National Chief Cindy Woodhouse Nepinak says chiefs want "tangible results," though she said a declaration will not come out of this meeting because the AFN needs more time to consult chiefs. AFN discussion papers mention economic prosperity, policing, constitutional rights, health and education.</p>
 <p><strong>Why it matters to you:</strong> commitments could shape resource projects, policing and services in First Nations communities across the country.</p>
 <p>Source: <a href="https://www.cbc.ca/news/indigenous/first-nations-first-ministers-9.7393838" target="_blank" rel="noopener">CBC News</a></p>

 <h2>6. Air Canada's maintenance "loophole" on compensation</h2>
 <p>Documents obtained by CBC Go Public show Air Canada told passengers their flights were cancelled for safety-related maintenance, making them ineligible for compensation, while the planes they were scheduled to fly were used on other routes. Under the Air Passenger Protection Regulations, passengers can be entitled to up to <strong>$1,000</strong> for delays within the airline's control and not required for safety. Gatineau's Juan Rojas won $1,000 after the Canadian Transportation Agency found Air Canada's safety claim unfounded. Air Canada says it made commercial decisions to reassign aircraft and was within its rights.</p>
 <p><strong>Why it matters to you:</strong> if your flight is cancelled for "maintenance," it may be worth asking which aircraft was affected before accepting a denial.</p>
 <p>Source: <a href="https://www.cbc.ca/news/gopublic/air-canada-maintenance-loophole-deny-compensation-9.7392314" target="_blank" rel="noopener">CBC News</a></p>

 <h2>Data sources</h2>
 <p>Population figures are from the 2021 Census of Population as presented on Canadian Data Insights location pages. See <a href="/sources/">Data sources</a>. News facts are from the linked reports. This roundup is for education only; verify primary sources.</p>
 `,
 },
 {
 title: "Toronto vs Calgary Population: 2,794,356 vs 1,306,784 + Income",
 slug: "toronto-vs-calgary-2021-census",
 date: "September 14, 2026",
 category: "Comparisons",
 readTime: "6 min read",
 heroImage: "/images/blog/compare/toronto-vs-calgary-2021-census.png",
 chartType: 'bar',
 chartTitle: "Toronto vs Calgary — Key Metrics",
 chartData: [
 { name: "Toronto pop. (M)", value: 2.79 },
 { name: "Calgary pop. (M)", value: 1.31 },
 { name: "Toronto growth %", value: 2.3 },
 { name: "Calgary growth %", value: 5.5 },
 { name: "Toronto med. HH $k", value: 74 },
 { name: "Calgary med. HH $k", value: 85 },
 ],
 excerpt: "Toronto is bigger, but Calgary grew faster (5.5% vs 2.3%). Median income is $85,000 in Calgary and $74,000 in Toronto. Average age: Toronto 41.5, Calgary 38.8.",
 content: `
 <p>Toronto and Calgary sit at opposite ends of a familiar Canadian trade-off: sheer scale versus growth and household income. Here is a clear head-to-head.</p>

 <h2>Population &amp; growth</h2>
 <p><a href="/location/toronto/"><strong>Toronto</strong></a> counted <strong>2,794,356</strong> residents in 2021 — more than double Calgary's <strong>1,306,784</strong>. Size, however, is not the same as momentum. Toronto's population rose <strong>2.3%</strong> from 2016 to 2021, while <a href="/location/calgary/"><strong>Calgary</strong></a> grew <strong>5.5%</strong> over the same period.</p>

 <p>In short: Toronto remains the country's largest municipal population; Calgary added people faster from 2016 to 2021.</p>

 <h2>Income</h2>
 <p>Median after-tax household income tells a different story. Calgary households sat at <strong>$85,000</strong> (median after tax), versus <strong>$74,000</strong> in Toronto. That gap matters for cost-of-living conversations: Toronto's larger labour market does not automatically translate into higher typical household take-home pay in this snapshot.</p>

 <h2>Age profile</h2>
 <p>Average age was <strong>41.5</strong> years in Toronto and <strong>38.8</strong> in Calgary. Calgary's younger profile lines up with faster growth and a labour market historically tied to energy and professional services migration.</p>

 <h2>Quick comparison table</h2>
 <ul>
 <li><strong>Population (2021):</strong> Toronto 2,794,356 · Calgary 1,306,784</li>
 <li><strong>Growth 2016–2021:</strong> Toronto 2.3% · Calgary 5.5%</li>
 <li><strong>Median HH income (after tax):</strong> Toronto $74,000 · Calgary $85,000</li>
 <li><strong>Average age:</strong> Toronto 41.5 · Calgary 38.8</li>
 </ul>

 <blockquote>Toronto wins on scale; Calgary leads on recent growth, median household income, and a younger average age — all from the same 2021 data release.</blockquote>

 <h2>Explore the full datasets</h2>
 <p>Dig into every section (households, labour, languages, dwellings) on the location profiles, or build your own side-by-side:</p>
 <ul>
 <li><a href="/location/toronto/">Toronto demographic profile</a></li>
 <li><a href="/location/calgary/">Calgary demographic profile</a></li>
 <li><a href="/compare/">Location Comparison tool</a> — choose both places, then Toronto and Calgary</li>
 </ul>
 `,
 },
 {
 title: "Canada's Shift to Secondary Cities: 2016–2021 Trends",
 slug: "canada-shift-to-secondary-cities",
 date: "September 25, 2025",
 category: "Urban Planning",
 readTime: "8 min read",
 heroImage: "/images/blog/urban-shift.webp",
 chartType: 'bar',
 chartTitle: "Population Growth 2016-2021: Major Hubs vs. Secondary Cities",
 chartData: [
 { name: "Toronto (CMA)", value: 4.6 },
 { name: "Montreal (CMA)", value: 4.6 },
 { name: "Vancouver (CMA)", value: 7.3 },
 { name: "Kelowna (CMA)", value: 14.0 },
 { name: "Milton (T)", value: 20.7 },
 { name: "Airdrie (CY)", value: 20.3 },
 ],
 excerpt: "Analyzing how mid-sized Canadian cities outpaced major hubs in growth during the last census cycle, and what it means for the future of remote work.",
 content: `
 <p>Data from 2021 revealed a profound shift in where Canadians choose to live. While Toronto, Vancouver, and Montreal continue to be the economic heartbeats of the nation, the fastest growth rates aren't happening in the downtown cores. Instead, they are found in 'secondary' cities—places like Kelowna, BC, and Milton, ON.</p>
 
 <h2>The Rise of the Mid-Sized Hub</h2>
 <p>Across Canada, the population of census metropolitan areas (CMAs) grew by 5.2% from 2016 to 2021. However, smaller urban centers adjacent to these CMAs grew at nearly double that rate in some cases. This trend suggests a 'desire for space' that was accelerated by the global pandemic and the subsequent rise of remote-first employment.</p>
 
 <p>Cities like <strong>Kelowna</strong> and <strong>Milton</strong> represent a new frontier in Canadian urbanism. These are no longer just bedroom communities; they are becoming self-sustaining hubs of economic activity with their own burgeoning tech sectors and service economies.</p>
 
 <blockquote>"The pandemic didn't create the migration to secondary cities, but it acted as a massive catalyst, decoupling employment from physical office locations."</blockquote>
 
 <h2>What the Data Tells Us</h2>
 <p>When we look at the population growth rankings, we see a clear pattern. Municipalities within a 1-2 hour commute of a major center have seen a surge in property values and local resource demand. For policymakers, this means a shift in focus toward regional transit and decentralized infrastructure.</p>
 
 <p>In our data visualization below, notice the stark difference between the growth of traditional CMAs and the explosive expansion of cities like Airdrie and Milton. This isn't just a housing story—it's a fundamental restructuring of the Canadian demographic landscape.</p>
 
 <p>As we move toward the next census cycle, we expect to see these secondary cities develop more robust local service sectors, further reducing the reliance on the traditional 'Big Three' metropolitan areas.</p>
 `,
 },
 {
 title: "The Income Breakdown: Exploring Regional Disparities",
 slug: "income-breakdown-regional-disparities",
 date: "October 12, 2025",
 category: "Economy",
 readTime: "7 min read",
 heroImage: "/images/blog/income-disparity.webp",
 chartType: 'area',
 chartTitle: "Median After-Tax Household Income by Selected Region",
 chartData: [
 { name: "Canada Total", value: 73000 },
 { name: "Alberta", value: 83000 },
 { name: "Ontario", value: 77000 },
 { name: "BC", value: 76000 },
 { name: "Quebec", value: 64000 },
 { name: "Nova Scotia", value: 63000 },
 ],
 excerpt: "A side-by-side look at median household incomes and low-income prevalence across the provinces, revealing the hidden layers of Canadian prosperity.",
 content: `
 <p>National averages often mask the stark realities of regional economic health. By diving into 2021 income data, we can see how the cost of living and industry specialization create a complex map of wealth across Canada.</p>
 
 <h2>Median vs. Average: Why it Matters</h2>
 <p>In regions with high concentrations of resource-based wealth, the difference between average and median income can be significant. Our data shows that while the average income might be skewed high by a small percentage of top earners, the median income provides a more grounded view of what the 'typical' household is actually bringing home.</p>
 
 <p>For instance, in <strong>Alberta</strong>, the median household income remains significantly higher than the national average, driven by the energy sector. However, the volatility of these industries often leads to greater fluctuations in employment rates compared to the service-driven economy of <strong>Ontario</strong>.</p>
 
 <h2>Low-Income Prevalence</h2>
 <p>One of the most critical metrics we track at Canadian Data Insights is the prevalence of low income (LIM-AT). Interestingly, some of the wealthiest provinces by average income also struggle with high rates of low-income prevalence in their urban centers, highlighting the ongoing challenge of income inequality.</p>
 
 <p>The gap between the top earners and the lowest deciles is widening in cities like Toronto and Vancouver, where high housing costs erode the purchasing power of even median-income households.</p>
 
 <p>Understanding these disparities is the first step toward targeted economic intervention. You can explore these metrics side-by-side using our <a href="/compare/">Comparison Tool</a>.</p>
 `,
 },
 {
 title: "Multicultural Horizons: The Languages Shaping Modern Canada",
 slug: "multicultural-horizons-languages-shaping-canada",
 date: "November 02, 2025",
 category: "Society",
 readTime: "6 min read",
 heroImage: "/images/blog/multicultural-languages.webp",
 chartType: 'pie',
 chartTitle: "Top Mother Tongues in Canada (2021)",
 chartData: [
 { name: "English", value: 58.1 },
 { name: "French", value: 21.4 },
 { name: "Mandarin", value: 3.5 },
 { name: "Punjabi", value: 2.8 },
 { name: "Cantonese", value: 1.9 },
 { name: "Other", value: 12.3 },
 ],
 excerpt: "Moving beyond the English-French bilingual identity to look at the growth of non-official mother tongues and their impact on local communities.",
 content: `
 <p>Canada's identity has long been defined by its two official languages. However, 2021 language data paints a picture of a nation that is rapidly diversifying far beyond English and French.</p>
 
 <h2>The Growth of Non-Official Languages</h2>
 <p>Over 4.6 million Canadians speak a language other than English or French at home. Languages like <strong>Mandarin</strong>, <strong>Punjabi</strong>, and <strong>Tagalog</strong> have seen double-digit growth rates, reflecting the changing patterns of global migration and Canada's role as a multicultural destination.</p>
 
 <p>This linguistic diversity is a core strength of the Canadian economy, facilitating international trade and cultural exchange. However, it also presents unique challenges for public service delivery and social cohesion.</p>
 
 <h2>Impact on Urban Centers</h2>
 <p>In major hubs like Toronto and Vancouver, non-official languages are increasingly the primary mother tongue for large segments of the population. This has profound implications for how services are delivered, from healthcare to education and retail.</p>
 
 <p>As the 'neither' category (those who speak neither English nor French) remains low, it indicates that Canada’s multiculturalism is additive—new arrivals are maintaining their heritage languages while successfully integrating into the broader Canadian economic fabric.</p>
 
 <p>In our chart below, we visualize the current breakdown of mother tongues. While the official languages still dominate, the 'Other' category is a mosaic of hundreds of languages that define the modern Canadian experience.</p>
 `,
 },
];

/** All blog posts (compare SEO posts + census/CPI editorial posts + existing posts). */
export const blogPosts: BlogPost[] = [...compareBlogPosts, ...day7Posts, ...existingBlogPosts];

