export const en = {
  "billing.title": "Billing",
  "billing.description": "Payments run through Stripe.",
  "billing.loadError":
    "We couldn't load your billing details right now. Please try again.",
  "billing.refreshError": "Failed to refresh billing details.",
  "billing.planLabel": "Plan",
  "billing.freePlan": "Free Plan",
  "billing.creditsEachMonth": "${amount} of credits each month",
  "billing.upgradeToAccess":
    "Upgrade to access every feature and more credits each month.",
  "billing.ownerOnly":
    "Only the organization owner can change the plan or buy credits. Ask them if you need more.",
  "billing.manageSubscription": "Manage subscription",
  "billing.redirectingToStripe": "Redirecting to Stripe…",
  "billing.openPortalError":
    "We couldn't open the billing portal. Please try again.",
  "billing.checkoutError": "We couldn't start the checkout. Please try again.",
  "billing.getMoreCredits": "Get more credits",
  "billing.topUpCredits": "Top-up credits",
  "billing.topUpFreeSummary":
    "Need more than your monthly credits? On a paid plan, buy as many as you need. They never expire.",
  "billing.topUpPaidSummary":
    "Never expire and are used after your monthly credits.",
  "billing.topUpAmountAria": "Top-up amount in USD",
  "billing.buyCreditsAmount": "Buy ${amount} of credits",
  "billing.topUpRange": "Enter between ${min}–${max}.",
  "billing.budgetSpentBuyMore":
    "You've hit your monthly auto-reload budget. Raise it below to buy more.",
  "billing.autoReloadPaidSummary":
    "On a paid plan, buy more automatically when you run low, up to a monthly budget you set.",
  "billing.fix.title": "Fix your payment",
  "billing.fix.paymentSection": "Payment",
  "billing.fix.loadingDetails": "Loading your billing details",
  "billing.fix.unavailableTitle": "Billing unavailable",
  "billing.fix.checkingTitle": "Checking your payment…",
  "billing.fix.checkingDescription":
    "Stripe is retrying the charge with your updated card. This usually takes a few seconds.",
  "billing.fix.waitingForStripe": "Waiting for Stripe",
  "billing.fix.allSetTitle": "You're all set",
  "billing.fix.upToDateTitle": "Your billing is up to date",
  "billing.fix.paymentWentThrough":
    "The payment went through and your subscription is active again.",
  "billing.fix.nothingOutstanding":
    "There's nothing outstanding on your account.",
  "billing.fix.backToBilling": "Back to billing",
  "billing.fix.ownerOnlyDescription":
    "A payment for this organization didn’t go through. Only the organization owner can update the card, so please ask them to visit this page.",
  "billing.fix.stillUnpaidTitle": "Still showing as unpaid",
  "billing.fix.stillUnpaidDescription":
    "Your subscription is still marked past due. Stripe can take a few minutes to retry the charge. If you added a new card but the invoice is still listed as open in the portal, you can pay it there directly.",
  "billing.fix.lastPaymentDescription":
    "Your last payment didn't go through. This usually means the card expired or the bank declined the charge. Nothing has been turned off yet.",
  "billing.fix.paymentMethodSection": "Payment method",
  "billing.fix.cardOnFileLabel": "Card on file",
  "billing.fix.cardOnFileDescription":
    "Add a working card in the billing portal. It becomes your default for future renewals, and the open invoice can be paid on the same screen.",
  "billing.fix.openingStripe": "Opening Stripe…",
  "billing.fix.openPortal": "Open billing portal",
  "billing.fix.footer": "Something look wrong? Email {email}.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "billing.title": "账单",
  "billing.description": "付款通过 Stripe 处理。",
  "billing.loadError": "目前无法加载你的账单详情。请重试。",
  "billing.refreshError": "刷新账单详情失败。",
  "billing.planLabel": "方案",
  "billing.freePlan": "免费方案",
  "billing.creditsEachMonth": "每月 ${amount} 额度",
  "billing.upgradeToAccess": "升级即可使用全部功能，并获得更多每月额度。",
  "billing.ownerOnly":
    "只有组织所有者可以更改方案或购买额度。如需更多额度，请联系所有者。",
  "billing.manageSubscription": "管理订阅",
  "billing.redirectingToStripe": "正在跳转到 Stripe…",
  "billing.openPortalError": "无法打开账单门户。请重试。",
  "billing.checkoutError": "无法开始结账。请重试。",
  "billing.getMoreCredits": "获取更多额度",
  "billing.topUpCredits": "充值额度",
  "billing.topUpFreeSummary":
    "每月额度不够用？在付费方案中，你可以按需购买任意数量的额度，永不过期。",
  "billing.topUpPaidSummary": "永不过期，会在每月额度用完后使用。",
  "billing.topUpAmountAria": "充值金额（美元）",
  "billing.buyCreditsAmount": "购买 ${amount} 额度",
  "billing.topUpRange": "请输入 ${min}–${max} 之间的金额。",
  "billing.budgetSpentBuyMore":
    "你已达到每月自动充值预算。请在下方提高预算以继续购买。",
  "billing.autoReloadPaidSummary":
    "在付费方案中，额度不足时会自动购买，上限为你设置的每月预算。",
  "billing.fix.title": "修复付款",
  "billing.fix.paymentSection": "付款",
  "billing.fix.loadingDetails": "正在加载账单详情",
  "billing.fix.unavailableTitle": "账单不可用",
  "billing.fix.checkingTitle": "正在检查付款…",
  "billing.fix.checkingDescription":
    "Stripe 正在使用你更新的银行卡重试扣款。这通常需要几秒钟。",
  "billing.fix.waitingForStripe": "正在等待 Stripe",
  "billing.fix.allSetTitle": "一切就绪",
  "billing.fix.upToDateTitle": "你的账单已是最新状态",
  "billing.fix.paymentWentThrough": "付款成功，你的订阅已恢复。",
  "billing.fix.nothingOutstanding": "你的账户没有未结清款项。",
  "billing.fix.backToBilling": "返回账单",
  "billing.fix.ownerOnlyDescription":
    "此组织的一笔付款未成功。只有组织所有者可以更新银行卡，请让对方访问此页面。",
  "billing.fix.stillUnpaidTitle": "仍显示为未付款",
  "billing.fix.stillUnpaidDescription":
    "你的订阅仍标记为逾期。Stripe 可能需要几分钟来重试扣款。如果你已添加新银行卡，但发票在门户中仍显示为未结清，可以直接在那里付款。",
  "billing.fix.lastPaymentDescription":
    "你上一次付款未成功。通常是因为银行卡过期或银行拒绝了扣款。目前尚未停用任何功能。",
  "billing.fix.paymentMethodSection": "付款方式",
  "billing.fix.cardOnFileLabel": "已保存的银行卡",
  "billing.fix.cardOnFileDescription":
    "在账单门户中添加一张可用的银行卡。它会成为后续续费的默认卡，未结清的发票也可以在同一页面支付。",
  "billing.fix.openingStripe": "正在打开 Stripe…",
  "billing.fix.openPortal": "打开账单门户",
  "billing.fix.footer": "发现异常？请发送邮件至 {email}。",
};
