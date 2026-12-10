export const en = {
  "keywords.validation.enterKeyword": "Please enter at least one keyword.",
  "keywords.validation.tooMany":
    "Please enter no more than {count} keywords (one per line).",
  "keywords.wildcard.needWord":
    "Add at least one word besides *, like best * for dogs.",
  "keywords.wildcard.unsupportedCountry":
    "Wildcard search isn't available for this country.",
  "keywords.title": "Keyword Research",
  "keywords.description":
    "Find keyword ideas, how often people search for them, and who ranks today.",
  "keywords.recentSearches": "Recent searches",
  "keywords.noun.keyword.one": "keyword",
  "keywords.noun.keyword.many": "keywords",
  "keywords.search.aria": "Keyword research",
  "keywords.search.placeholderMobile":
    "A keyword, or a pattern like best * tools",
  "keywords.search.placeholderDesktop":
    "Enter a keyword, or a pattern like best * for dogs",
  "keywords.search.inputAria": "Keywords",
  "keywords.search.submit": "Search",
  "keywords.search.adsNote":
    "Keyword data for this country comes from Google Ads. Volume, CPC and trends are available. Difficulty and intent are not.",
  "keywords.search.cityTitle":
    "Search volume for one city, county or region. Leave empty for the whole country.",
  "keywords.search.cityLabel": "City",
  "keywords.options.aria": "Search options",
  "keywords.options.ariaChanged": "Search options, {count} changed",
  "keywords.options.label": "Options",
  "keywords.options.title": "Search options",
  "keywords.options.appliesNext": "Apply to your next search",
  "keywords.options.resultLimit": "Keyword ideas to fetch",
  "keywords.options.source": "Keyword source",
  "keywords.options.googleAdsOnly":
    "Not available for countries served from Google Ads data.",
  "keywords.options.mode.auto.label": "Auto",
  "keywords.options.mode.auto.help":
    "Phrase matches and category ideas, blended",
  "keywords.options.mode.suggestions.label": "Phrase match",
  "keywords.options.mode.suggestions.help": "Keywords that contain your words",
  "keywords.options.mode.ideas.label": "Category ideas",
  "keywords.options.mode.ideas.help": "Keywords from the same topic category",
  "keywords.options.mode.related.label": "People also search for",
  "keywords.options.mode.related.help": "Searches Google shows as related",
  "keywords.options.clickstream.label": "Clickstream-refined volumes",
  "keywords.options.clickstream.helpAds":
    "Not available for countries served from Google Ads data.",
  "keywords.options.clickstream.helpLocal": "Not available for local results.",
  "keywords.options.clickstream.helpDefault":
    "Google reports one combined volume for similar keywords. This estimates each keyword's own. Uses 2x the credits.",
  "keywords.options.group.label": "Group similar keywords",
  "keywords.options.group.help":
    "Keywords that share one reported volume sit under the first of them.",
  "keywords.example.tool": "keyword research tool",
  "keywords.example.pattern": "best * for small business",
  "keywords.example.podcast": "how to start a podcast",
  "keywords.start.trySearch": "Try a search",
  "keywords.start.recent": "Recent searches",
  "keywords.start.suggested": "Suggested for your site",
  "keywords.start.loadingSuggestions": "Loading suggestions",
  "keywords.start.suggestionsError": "Couldn't load suggestions",
  "keywords.start.tryAgain": "Try again",
  "keywords.start.remove": "Remove {keyword} from recent searches",
  "keywords.start.reason.closeTop3": "Close to top 3",
  "keywords.start.reason.closePageOne": "Close to page 1",
  "keywords.start.generateTitle": "Get suggestions from your website",
  "keywords.start.generateBodyHosted":
    "We read your site and suggest topics to research. Uses a small amount of credits.",
  "keywords.start.generateBodySelf":
    "We read your site and suggest topics to research.",
  "keywords.start.outOfCredits": "You're out of credits.",
  "keywords.start.generateError":
    "We couldn't generate suggestions. Check that your website loads, then try again.",
  "keywords.start.generate": "Generate suggestions",
  "keywords.states.keywordIdeas": "Keyword ideas",
  "keywords.states.findingIdeas": "Finding keyword ideas for {keyword}",
  "keywords.states.outOfCredits": "You're out of credits",
  "keywords.states.searchFailed": "This search didn't go through",
  "keywords.states.tryAgain": "Try again",
  "keywords.states.noDataTitle": "Not enough keyword data for this search yet",
  "keywords.states.noDataBody":
    "We couldn't find keyword ideas for {keyword} in {location}. Try a broader phrase, another country, or the Auto keyword source in Options.",
  "keywords.states.thisLocation": "this location",
  "keywords.save.title": "Save {count} {noun}",
  "keywords.save.confirm": "Save keywords",
  "keywords.save.body": "They go to Saved keywords in this project.",
  "keywords.save.localNote":
    "Saved keywords show national numbers. The local volume for {location} isn't saved.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "keywords.validation.enterKeyword": "请至少输入一个关键词。",
  "keywords.validation.tooMany": "最多输入 {count} 个关键词（每行一个）。",
  "keywords.wildcard.needWord":
    "请在 * 之外至少添加一个词，例如 best * for dogs。",
  "keywords.wildcard.unsupportedCountry": "此国家不支持通配符搜索。",
  "keywords.title": "关键词研究",
  "keywords.description": "查找关键词灵感、搜索频率，以及当前排名情况。",
  "keywords.recentSearches": "最近查询",
  "keywords.noun.keyword.one": "个关键词",
  "keywords.noun.keyword.many": "个关键词",
  "keywords.search.aria": "关键词研究",
  "keywords.search.placeholderMobile": "输入关键词，或 best * tools 这样的模式",
  "keywords.search.placeholderDesktop":
    "输入关键词，或 best * for dogs 这样的模式",
  "keywords.search.inputAria": "关键词",
  "keywords.search.submit": "搜索",
  "keywords.search.adsNote":
    "该国家的关键词数据来自 Google Ads。提供搜索量、CPC 和趋势，不提供难度和意图。",
  "keywords.search.cityTitle":
    "查看某个城市、县或地区的搜索量。留空表示整个国家。",
  "keywords.search.cityLabel": "城市",
  "keywords.options.aria": "搜索选项",
  "keywords.options.ariaChanged": "搜索选项，已更改 {count} 项",
  "keywords.options.label": "选项",
  "keywords.options.title": "搜索选项",
  "keywords.options.appliesNext": "应用到下一次搜索",
  "keywords.options.resultLimit": "获取的关键词数量",
  "keywords.options.source": "关键词来源",
  "keywords.options.googleAdsOnly": "来自 Google Ads 数据的国家不支持此选项。",
  "keywords.options.mode.auto.label": "自动",
  "keywords.options.mode.auto.help": "混合短语匹配和类目灵感",
  "keywords.options.mode.suggestions.label": "短语匹配",
  "keywords.options.mode.suggestions.help": "包含你输入词语的关键词",
  "keywords.options.mode.ideas.label": "类目灵感",
  "keywords.options.mode.ideas.help": "同一主题类目下的关键词",
  "keywords.options.mode.related.label": "相关搜索",
  "keywords.options.mode.related.help": "Google 展示的相关搜索",
  "keywords.options.clickstream.label": "点击流修正搜索量",
  "keywords.options.clickstream.helpAds":
    "来自 Google Ads 数据的国家不支持此选项。",
  "keywords.options.clickstream.helpLocal": "本地结果不支持此选项。",
  "keywords.options.clickstream.helpDefault":
    "Google 会为相似关键词报告一个合并搜索量，此选项会估算每个关键词自己的搜索量。消耗 2 倍额度。",
  "keywords.options.group.label": "合并相似关键词",
  "keywords.options.group.help":
    "共享同一报告搜索量的关键词会归到第一个关键词下面。",
  "keywords.example.tool": "关键词研究工具",
  "keywords.example.pattern": "适合小企业的最佳 *",
  "keywords.example.podcast": "如何开始做播客",
  "keywords.start.trySearch": "试试搜索",
  "keywords.start.recent": "最近查询",
  "keywords.start.suggested": "为你的网站推荐",
  "keywords.start.loadingSuggestions": "正在加载推荐",
  "keywords.start.suggestionsError": "无法加载推荐",
  "keywords.start.tryAgain": "重试",
  "keywords.start.remove": "从最近查询中移除 {keyword}",
  "keywords.start.reason.closeTop3": "接近前 3 名",
  "keywords.start.reason.closePageOne": "接近第 1 页",
  "keywords.start.generateTitle": "从你的网站获取推荐",
  "keywords.start.generateBodyHosted":
    "我们会读取你的网站并推荐可研究的话题。会消耗少量额度。",
  "keywords.start.generateBodySelf": "我们会读取你的网站并推荐可研究的话题。",
  "keywords.start.outOfCredits": "额度已用完。",
  "keywords.start.generateError":
    "无法生成推荐。请确认网站可以正常访问后重试。",
  "keywords.start.generate": "生成推荐",
  "keywords.states.keywordIdeas": "关键词灵感",
  "keywords.states.findingIdeas": "正在查找 {keyword} 的关键词灵感",
  "keywords.states.outOfCredits": "额度已用完",
  "keywords.states.searchFailed": "这次搜索没有完成",
  "keywords.states.tryAgain": "重试",
  "keywords.states.noDataTitle": "这次搜索的关键词数据还不够",
  "keywords.states.noDataBody":
    "我们在{location}没有找到 {keyword} 的关键词灵感。试试更宽泛的词、其他国家，或在选项中使用“自动”来源。",
  "keywords.states.thisLocation": "此地区",
  "keywords.save.title": "保存 {count} {noun}",
  "keywords.save.confirm": "保存关键词",
  "keywords.save.body": "它们会保存到这个项目的“已保存关键词”。",
  "keywords.save.localNote":
    "已保存关键词显示全国数据，{location} 的本地搜索量不会被保存。",
};
