/* FreeMoneyHeckYeah directory data.
   Each entry: [name, url, description, regions, top pick?, referral url?]
   Regions: WW worldwide, US, UK, CA, AU, EU, FR, DE, AS (Asia).
   To add your own referral link, put it as the 6th value: the public link stays as the 2nd. */
window.FMHY_PAGES = [
{
 id: "surveys", group: "Earn", title: "Surveys", short: "Paid surveys, polls and research studies",
 intro: "Surveys are the easiest start, but most panels pay only a few cents to a couple of dollars each and screen many people out. Join several, fill your profile honestly, and drop the ones that keep disqualifying you.",
 sections: [
  { h: "Survey panels", items: [
   ["Prolific","https://www.prolific.com","Academic and AI research studies with a fair minimum hourly rate and clear time estimates. One of the most respected platforms.","WW",1],
   ["YouGov","https://yougov.com","Opinion polls on news, brands and politics. Points convert to cash or vouchers.","WW",1],
   ["Toluna Influencers","https://www.toluna.com","Large global panel with surveys, product tests and community polls.","WW"],
   ["Ipsos iSay","https://www.ipsosisay.com","Panel run by Ipsos, one of the biggest research firms. Pays in points for gift cards.","WW"],
   ["LifePoints","https://www.lifepointspanel.com","Kantar's consumer panel, available in dozens of countries.","WW"],
   ["Survey Junkie","https://www.surveyjunkie.com","Simple survey site with PayPal and bank payouts.","US UK CA AU"],
   ["Branded Surveys","https://surveys.gobranded.com","Surveys with a loyalty tier that adds bonuses over time.","US UK CA"],
   ["Opinion Outpost","https://www.opinionoutpost.com","Dynata panel with short surveys and low cash-out thresholds.","US UK CA"],
   ["Valued Opinions","https://www.valuedopinions.com","Long-running Dynata panel, pays in gift cards.","WW"],
   ["Pinecone Research","https://www.pineconeresearch.com","Invite-only panel known for paying well per survey. Grab an invite when it opens.","US UK CA DE"],
   ["Mobrog","https://www.mobrog.com","Survey router with PayPal payouts in many countries.","WW"],
   ["Triaba","https://www.triaba.com","European survey panel with PayPal payouts.","EU WW"],
   ["Panelbase","https://www.panelbase.net","UK panel with steady survey flow and a £10 cash-out.","UK"],
   ["Pureprofile","https://www.pureprofile.com","Surveys with instant payout to PayPal or bank.","AU UK US"],
   ["OpinionWorld","https://www.opinionworld.com","Survey panel with points for PayPal credit and gift cards.","US"],
   ["Tellwut","https://www.tellwut.com","Quick polls and surveys with points for gift cards.","US CA"],
   ["Eureka Surveys","https://www.eurekasurveys.com","Short mobile surveys for US users.","US"],
   ["Rakuten Insight","https://insight.rakuten.com","Asia-Pacific panel by Rakuten.","AS"],
   ["The Panel Station","https://www.thepanelstation.com","Panel across Asia, the Middle East and beyond.","AS WW"]
  ]},
  { h: "Survey apps", note: "Phone apps that send short surveys as notifications.", items: [
   ["Google Opinion Rewards","https://surveys.google.com/google-opinion-rewards/","Tiny surveys from Google. Android pays Play Store credit, iOS pays to PayPal.","WW",1],
   ["AttaPoll","https://attapoll.app","Survey app with PayPal payouts and many countries supported.","WW"],
   ["Poll Pay","https://pollpay.app","Mobile surveys with PayPal and gift card payouts.","WW"],
   ["Qmee","https://www.qmee.com","Surveys with no minimum cash-out to PayPal.","US UK CA AU"],
   ["Five Surveys","https://www.fivesurveys.com","Finish five surveys, get paid a fixed amount.","WW"],
   ["Surveytime","https://surveytime.io","Fixed small reward per completed survey, paid instantly.","WW"]
  ]},
  { h: "Paid interviews and focus groups", note: "Fewer slots, much higher pay: often $50 to $150 for an hour-long call.", items: [
   ["User Interviews","https://www.userinterviews.com","Paid research sessions with companies, online or in person.","US UK CA WW",1],
   ["Respondent","https://www.respondent.io","High-paying interviews, especially for professionals.","WW",1],
   ["dscout","https://dscout.com","Video diary missions and interviews through an app.","US UK CA"],
   ["Testing Time","https://www.testingtime.com","European platform for paid user-research sessions.","EU"],
   ["Wynter","https://wynter.com","Paid feedback on B2B websites from professionals.","WW"]
  ]}
 ]
},
{
 id: "tasks", group: "Earn", title: "Tasks and microtasks", short: "Paid tasks, AI training, testing and transcription",
 intro: "Small online jobs you pick when you want. AI training pays the best in 2026, but entry tests are strict and work comes in waves.",
 sections: [
  { h: "Microtask platforms", items: [
   ["Clickworker","https://www.clickworker.com","Text, data, photo and survey tasks with PayPal payouts.","WW",1],
   ["Microworkers","https://www.microworkers.com","Short tasks posted by many companies, paid per task.","WW"],
   ["Neevo","https://neevo.ai","Voice, image and text data tasks by Defined.ai.","WW"],
   ["OneForma","https://www.oneforma.com","Language, transcription and annotation projects.","WW"]
  ]},
  { h: "AI training and data annotation", note: "You rate or write answers to help train AI models. Expect an unpaid assessment first. Projects can end suddenly and pay rates change often, so do not rely on one platform.", items: [
   ["DataAnnotation","https://www.dataannotation.tech","Writing and coding tasks to train chatbots, paid hourly.","US UK CA AU",1],
   ["Outlier","https://outlier.ai","AI training projects for generalists and experts. Took over from Remotasks.","WW"],
   ["Alignerr","https://www.alignerr.com","Expert AI training work in many subjects.","WW"],
   ["Mercor","https://mercor.com","Higher-paid AI training contracts for skilled professionals. Some projects were paused after a security incident in December 2026.","WW"],
   ["Appen Experts","https://appenexperts.com","Appen's contributor platform for paid AI training work, formerly CrowdGen and Appen Connect.","WW"],
   ["TELUS Digital AI Community","https://jobs.telusdigital.com/search/jobs?cfm5=AI+Community&ns_category=ai-community","Search rater, map and data projects, often part-time.","WW"]
  ]},
  { h: "Website and app testing", items: [
   ["UserTesting","https://www.usertesting.com","Record your screen and voice while trying websites. Paid per test.","WW",1],
   ["Userlytics","https://www.userlytics.com","Usability tests and interviews, paid by PayPal.","WW"],
   ["uTest","https://www.utest.com","Find bugs in real products for pay. Good for learning QA.","WW",1],
   ["Test IO","https://test.io","Paid bug-hunting cycles on apps and websites.","WW"],
   ["Testbirds","https://www.testbirds.com","European crowdtesting with paid test projects.","EU WW"],
   ["BetaTesting","https://betatesting.com","Try new products and apps, sometimes keep the product.","US WW"],
   ["PlaybookUX","https://www.playbookux.com","Paid usability tests and interviews.","WW"],
   ["Tryber","https://tryber.me","Crowdtesting community run by UNGUESS, which now owns Testbirds and Ferpection.","EU WW"]
  ]},
  { h: "Transcription and captions", items: [
   ["Rev","https://www.rev.com/freelancers","Transcribe and caption audio, paid weekly by PayPal. New applicants may join a waitlist.","WW",1],
   ["TranscribeMe","https://www.transcribeme.com","Short audio clips, a good entry point.","WW"],
   ["GoTranscript","https://gotranscript.com","Transcription and translation work for beginners.","WW"],
   ["Verbit","https://verbit.ai","Transcription work for the professional market.","WW"],
   ["CastingWords","https://castingwords.com","Transcription tasks, US-based workers.","US"],
   ["Happy Scribe","https://www.happyscribe.com","Freelance proofreading of transcripts and subtitles.","WW"]
  ]},
  { h: "Field tasks and mystery shopping", note: "Real mystery shops never ask you to wire or deposit money.", items: [
   ["Premise","https://www.premise.com","Photos and short tasks around your neighbourhood.","WW"],
   ["MSPA Americas","https://mspa-americas.org","Trade body listing legit mystery shopping companies.","US CA",1],
   ["BARE International","https://www.bareinternational.com","Mystery shopping in hotels, shops and restaurants.","WW"],
   ["Market Force","https://www.marketforce.com","Mystery shops for big retail and restaurant chains.","US CA UK"],
   ["Sinclair Customer Metrics","https://www.sinclaircustomermetrics.com","Mystery shopping for retailers and banks.","US"],
   ["Roamler","https://www.roamler.com","Store checks and product photos in shops near you, paid by bank or PayPal.","UK FR DE EU"]
  ]}
 ]
},
{
 id: "rewards", group: "Earn", title: "Reward sites", short: "Get-paid-to sites and offerwalls",
 intro: "Get-paid-to sites bundle surveys, games, app installs and offers in one place. Offers can pay well but read their terms: some require purchases or long play time.",
 sections: [
  { h: "Get-paid-to sites", items: [
   ["Swagbucks","https://www.swagbucks.com","One of the oldest reward sites: surveys, shopping cashback, videos and offers.","US UK CA AU FR DE WW",1],
   ["PrizeRebel","https://www.prizerebel.com","Surveys and offers with many gift cards.","WW"],
   ["ySense","https://www.ysense.com","Surveys, tasks and offers. Formerly ClixSense.","WW"],
   ["InboxDollars","https://www.inboxdollars.com","Paid emails, surveys, games and cashback.","US"],
   ["MyPoints","https://www.mypoints.com","Shopping, surveys and videos for points.","US CA"],
   ["KashKick","https://kashkick.com","Offers, games and surveys with PayPal payouts.","US"],
   ["GrabPoints","https://www.grabpoints.com","Offers and surveys with PayPal and gift cards.","WW"],
   ["Gamehag","https://gamehag.com","Rewards for playing games, paid mostly in game keys and skins.","WW"],
   ["Moolineo","https://www.moolineo.com","French get-paid-to site with cashback and surveys.","FR"]
  ]},
  { h: "Search and browse rewards", items: [
   ["Microsoft Rewards","https://rewards.bing.com","Points for Bing searches, daily quizzes and Xbox play. Redeem for gift cards.","WW",1],
  ]}
 ]
},
{
 id: "games", group: "Earn", title: "Play and earn", short: "Free games that give rewards",
 intro: "Only apps that never ask you to bet or deposit money are listed here. Rewards are small for casual play; the bigger payouts come from reaching level goals inside offer games.",
 sections: [
  { h: "Reward game apps", items: [
   ["Mistplay","https://www.mistplay.com","Play mobile games on Android and earn units for gift cards.","US CA UK DE FR AU",1],
   ["JustPlay","https://www.justplayapps.com","Loyalty program that pays you for time in its own games.","WW"],
   ["Gamehag","https://gamehag.com","PC and mobile game rewards, paid in Steam keys and skins.","WW"]
  ]},
  { h: "Rewards in stores you already use", items: [
   ["Microsoft Rewards on Xbox","https://rewards.bing.com","Earn points by playing Game Pass titles on Xbox and PC.","WW",1],
   ["Google Play Points","https://play.google.com/about/play-points/","Points on Play Store purchases and some games, spent as credit.","WW"],
   ["Steam Community Market","https://steamcommunity.com/market/","Sell trading cards and items you earn by playing, for Steam Wallet credit.","WW"]
  ]},
  { h: "Free-entry tournaments", items: [
   ["Battlefy","https://battlefy.com","Esports tournaments, many free to enter with prize pools.","WW",1]
  ]}
 ]
},
{
 id: "cashback", group: "Save", title: "Cashback and coupons", short: "Cashback portals, receipt apps, coupons and student discounts",
 intro: "Cashback only makes sense for things you were going to buy anyway. Stack a cashback portal with a receipt app for the same purchase.",
 sections: [
  { h: "Cashback portals", items: [
   ["Rakuten","https://www.rakuten.com","Big US cashback portal with quarterly payouts by PayPal or check.","US",1],
   ["TopCashback","https://www.topcashback.com","Pays out the full commission it receives, often the highest rates.","US UK",1],
   ["Quidco","https://www.quidco.com","Leading UK cashback site.","UK"],
   ["BeFrugal","https://www.befrugal.com","US cashback with a best-rate guarantee.","US"],
   ["Rakuten Canada","https://www.rakuten.ca","Canadian cashback portal.","CA"],
   ["Great Canadian Rebates","https://www.greatcanadianrebates.ca","Canadian-owned cashback site.","CA"],
   ["iGraal","https://www.igraal.com","Most popular cashback site in France.","FR",1],
   ["Poulpeo","https://www.poulpeo.com","French cashback and coupon site.","FR"],
   ["eBuyClub","https://www.ebuyclub.com","French cashback and vouchers.","FR"],
   ["Shoop","https://www.shoop.de","German cashback portal.","DE"],
   ["Payback","https://www.payback.de","Loyalty points across many shops in Germany and other countries.","DE EU"],
   ["ShopBack","https://www.shopback.com","Cashback across Southeast Asia, Taiwan, Australia and the US.","AS AU US"]
  ]},
  { h: "Receipt scanning apps", items: [
   ["Fetch","https://fetch.com","Scan any grocery receipt for points. Very easy to use.","US",1],
   ["Ibotta","https://ibotta.com","Cashback on groceries and in-store offers.","US"],
   ["Receipt Hog","https://www.receipthog.com","Coins for scanning receipts, paid by PayPal.","US"],
   ["Checkout 51","https://www.checkout51.com","Weekly grocery offers paid as cashback.","US CA"],
   ["Caddle","https://getcaddle.com","Canadian app with receipts, surveys and offers.","CA"],
   ["Shopmium","https://www.shopmium.com","Cashback on specific supermarket products.","FR UK US EU"]
  ]},
  { h: "Card-linked and in-store offers", items: [
   ["Upside","https://www.upside.com","Cashback on fuel, groceries and restaurants.","US CA",1],
   ["Joko","https://www.joko.com","French app with automatic cashback when you pay by card.","FR",1],
   ["Airtime","https://airtime.co.uk","Formerly Airtime Rewards: shop with a linked card, get money off your phone bill.","UK"]
  ]},
  { h: "Coupon codes", items: [
   ["RetailMeNot","https://www.retailmenot.com","Coupon codes for thousands of US stores.","US",1],
   ["Ma-Reduc","https://www.ma-reduc.com","French coupon codes, part of Poulpeo.","FR"],
   ["VoucherCodes","https://www.vouchercodes.co.uk","UK discount codes and restaurant deals.","UK"],
   ["Groupon","https://www.groupon.com","Discounted local activities and restaurants.","US CA"]
  ]},
  { h: "Student and youth discounts", items: [
   ["UNiDAYS","https://www.myunidays.com","Free student discounts at big brands.","WW",1],
   ["Student Beans","https://www.studentbeans.com","Student discount codes worldwide.","WW"],
   ["Pass Culture","https://pass.culture.fr","French state culture credit: €50 at 17 and €150 at 18, to spend on books, cinema, concerts and courses.","FR",1]
  ]}
 ]
},
{
 id: "fitness", group: "Earn", title: "Move and earn", short: "Walk-to-earn and health research apps",
 intro: "These apps reward steps or healthy habits you already have. Expect gift cards and small cash rather than real income.",
 sections: [
  { h: "Walk-to-earn apps", items: [
   ["Sweatcoin","https://sweatco.in","Turns verified steps into coins for rewards and gift cards.","WW",1],
   ["WeWard","https://wewardapp.com","Steps become cash, gifts or donations. Very popular in France.","FR EU US UK",1],
   ["Macadam","https://macadam.app","Steps become coins you can cash out by bank transfer or gift card. First cash-out at €15, and the app shows ads.","FR EU"],
   ["Charity Miles","https://charitymiles.org","Every walk or run earns money for a charity you pick.","WW"]
  ]},
  { h: "Health and research", items: [
   ["Evidation","https://my.evidation.com","Formerly Achievement. Points for healthy activity and health studies, paid out in cash.","US",1],
   ["Paceline","https://paceline.fit","Rewards for weekly exercise tracked with a wearable.","US"]
  ]}
 ]
},
{
 id: "passive", group: "Earn", title: "Passive income", short: "Background apps and money you are owed",
 intro: "Set it once and forget it. The unclaimed-money searches are completely free and official; it takes five minutes to check.",
 sections: [
  { h: "Unclaimed money and refunds", note: "Official government searches. They never charge a fee.", items: [
   ["MissingMoney","https://www.missingmoney.com","Official multi-state search for unclaimed US property.","US",1],
   ["Ciclade","https://ciclade.caissedesdepots.fr","French state search for dormant bank accounts and life insurance.","FR",1],
   ["Bank of Canada unclaimed balances","https://www.bankofcanada.ca/unclaimed-balances/","Search for forgotten Canadian bank balances.","CA"],
   ["Moneysmart unclaimed money","https://moneysmart.gov.au/find-unclaimed-money","Australian government search for lost money and super.","AU"],
   ["My Lost Account","https://www.mylostaccount.org.uk","Free UK search for lost bank and savings accounts.","UK"],
   ["EU flight compensation","https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm","Up to €600 for long delays or cancellations. Claim straight from the airline for free.","EU UK"],
   ["Top Class Actions","https://topclassactions.com","Open US class-action settlements you can claim.","US"]
  ]},
  { h: "Bandwidth sharing", note: "Legal, but someone else's traffic leaves from your connection. Check your internet provider's terms and never run it on a work network.", items: [
   ["Honeygain","https://www.honeygain.com","Shares unused internet bandwidth for small payouts.","WW",1],
   ["Pawns.app","https://pawns.app","Bandwidth sharing plus surveys.","WW"],
   ["EarnApp","https://earnapp.com","Bandwidth sharing app by Bright Data.","WW"],
   ["PacketStream","https://packetstream.io","Peer-to-peer proxy network, paid per GB.","WW"]
  ]},
  { h: "Panels that measure your media use", items: [
   ["Nielsen Computer and Mobile Panel","https://computermobilepanel.nielsen.com","Install the app, keep it running, earn monthly rewards.","US",1]
  ]}
 ]
},
{
 id: "sell", group: "Earn", title: "Sell and rent", short: "Turn stuff, photos and space into money",
 intro: "Selling what you no longer use is often the fastest money on this whole site.",
 sections: [
  { h: "Sell second-hand", items: [
   ["Vinted","https://www.vinted.com","Clothes and more, no seller fees.","EU UK",1],
   ["eBay","https://www.ebay.com","Sell almost anything worldwide. No selling fees for private sellers in the UK.","WW",1],
   ["Facebook Marketplace","https://www.facebook.com/marketplace/","Local buying and selling.","WW"],
   ["Leboncoin","https://www.leboncoin.fr","France's biggest classifieds site.","FR"],
   ["Kleinanzeigen","https://www.kleinanzeigen.de","Germany's biggest classifieds site.","DE"],
   ["Gumtree","https://www.gumtree.com","Local classifieds across the UK.","UK"],
   ["Gumtree Australia","https://www.gumtree.com.au","Local classifieds across Australia.","AU"],
   ["OfferUp","https://offerup.com","Buy and sell locally in the US.","US"],
   ["Kijiji","https://www.kijiji.ca","Canada's biggest classifieds site.","CA"],
   ["Wallapop","https://es.wallapop.com","Spain's main second-hand app.","EU"],
   ["Marktplaats","https://www.marktplaats.nl","The Netherlands' biggest classifieds site.","EU"],
   ["Carousell","https://www.carousell.sg","Second-hand marketplace in Southeast Asia, Hong Kong and Taiwan.","AS"],
   ["Depop","https://www.depop.com","Fashion resale app. No selling fees in the UK, US and Australia, buyers pay a small fee.","US UK AU EU"],
   ["Vestiaire Collective","https://www.vestiairecollective.com","Sell pre-owned designer and luxury fashion. Items are checked before they ship.","WW"],
   ["Poshmark","https://poshmark.com","Fashion resale marketplace.","US CA"],
   ["Mercari","https://www.mercari.com","Sell items with simple shipping labels.","US"],
   ["Swappa","https://swappa.com","Sell your used phone directly to buyers, low 3% fee.","US"],
   ["musicMagpie","https://www.musicmagpie.co.uk","Sell tech, media and books by post.","UK"],
   ["World of Books Sell","https://sell.worldofbooks.com/en-gb","Formerly Ziffit. Scan barcodes of books, CDs and games, send them free.","UK"],
   ["Momox","https://www.momox.de","Sell books, games and clothes by scanning barcodes.","DE FR EU"],
   ["reBuy","https://www.rebuy.de/verkaufen","Sell used phones, tech, books and games by post.","DE"],
   ["Gazelle","https://www.gazelle.com/trade-in","Sell used phones and tablets.","US"],
   ["ThredUp","https://www.thredup.com","Send a bag of clothes, they sell it for you.","US"]
  ]},
  { h: "Sell photos and designs", items: [
   ["Adobe Stock Contributor","https://contributor.stock.adobe.com","Sell photos, videos and illustrations.","WW",1],
   ["Shutterstock Contributor","https://submit.shutterstock.com","Earn royalties on stock images.","WW"],
   ["Alamy","https://www.alamy.com","Stock agency with a high commission share.","WW"],
   ["Pond5","https://www.pond5.com","Sell stock video clips, music and sound effects.","WW"],
   ["Redbubble","https://www.redbubble.com","Upload designs, they print and ship products.","WW"],
   ["TeePublic","https://www.teepublic.com","Print-on-demand shirts and stickers.","WW"],
   ["Spreadshirt","https://www.spreadshirt.com","Print-on-demand marketplace and shop builder.","WW"],
   ["Etsy","https://www.etsy.com","Sell handmade and digital items.","WW"],
   ["Gumroad","https://gumroad.com","Sell digital downloads directly.","WW"]
  ]},
  { h: "Rent out what you own", items: [
   ["Turo","https://turo.com","Rent out your car.","US CA UK AU FR",1],
   ["Airbnb","https://www.airbnb.com/host/homes","Rent out a spare room or your home while you travel.","WW"],
   ["JustPark","https://www.justpark.com","Rent out your driveway or parking space.","UK"],
   ["Stashbee","https://stashbee.com","Rent out a spare room, garage or loft as storage.","UK"],
   ["Spacer","https://www.spacer.com.au","Rent out parking or storage space in Australia.","AU"],
   ["Hygglo","https://hygglo.com","Rent out tools, cameras and gear to neighbours. The old Fat Llama site now leads here.","UK EU"],
   ["Neighbor","https://www.neighbor.com","Rent out storage space.","US"],
   ["Peerspace","https://www.peerspace.com","Rent your space for shoots and events.","US CA UK AU DE FR EU"]
  ]},
  { h: "Recycle for money", items: [
   ["ecoATM","https://www.ecoatm.com","Kiosks in supermarkets that pay cash for old phones on the spot.","US CA"],
   ["Back Market trade-in","https://www.backmarket.com","Get paid for old phones, tablets and laptops.","WW",1],
   ["Recyclivre","https://www.recyclivre.com","French site that collects your old books for free and resells them.","FR"],
   ["Earth911 recycling search","https://search.earth911.com","Find places that pay for scrap metal and cans near you.","US"]
  ]}
 ]
},
{
 id: "gigs", group: "Earn", title: "Gigs and freelance", short: "Use your skills for real hourly pay",
 intro: "This is where beermoney turns into real income. Start with one skill and one platform.",
 sections: [
  { h: "Freelance marketplaces", items: [
   ["Fiverr","https://www.fiverr.com","Sell small fixed-price services.","WW",1],
   ["Upwork","https://www.upwork.com","Largest marketplace for freelance projects.","WW",1],
   ["Freelancer","https://www.freelancer.com","Bid on projects in every field.","WW"],
   ["PeoplePerHour","https://www.peopleperhour.com","UK-born freelance marketplace.","UK WW"],
   ["Malt","https://www.malt.com","Freelance platform popular in France and Europe.","FR EU"],
   ["Contra","https://contra.com","Commission-free freelance profiles.","WW"],
   ["ComeUp","https://comeup.com/fr","French marketplace for small freelance services, formerly 5euros.com.","FR"],
   ["Codeur.com","https://www.codeur.com","French site where clients post projects and freelancers send quotes.","FR"]
  ]},
  { h: "Teaching and tutoring", items: [
   ["Preply","https://preply.com","Teach languages and school subjects online.","WW",1],
   ["italki","https://www.italki.com","Language teaching marketplace.","WW"],
   ["Cambly","https://www.cambly.com","Casual English conversation with learners.","WW"],
   ["Superprof","https://www.superprof.com","Find private students online or locally.","WW"],
   ["Outschool","https://outschool.com/educators/home","Teach small online classes to kids on any subject you know well. No teaching diploma needed.","US CA UK AU"],
   ["Wyzant","https://www.wyzant.com","US tutoring marketplace.","US"],
   ["Stuvia","https://www.stuvia.com","Sell your study notes and summaries to other students.","EU UK US CA"]
  ]},
  { h: "Writing, voice and translation", items: [
   ["Medium Partner Program","https://medium.com/partner-program","Get paid when members read your stories.","WW"],
   ["Textbroker","https://www.textbroker.com","Write articles for clients by the word.","US DE FR"],
   ["Voices","https://www.voices.com","Voice-over jobs marketplace.","WW",1],
   ["Voice123","https://voice123.com","Voice actor job board.","WW"],
   ["ProZ","https://www.proz.com","Biggest community for freelance translators.","WW",1],
   ["Smartcat","https://www.smartcat.com","Translation work platform.","WW"]
  ]},
  { h: "Local gigs", items: [
   ["TaskRabbit","https://www.taskrabbit.com","Furniture assembly, moving help and odd jobs.","US UK CA FR DE",1],
   ["Rover","https://www.rover.com","Pet sitting and dog walking.","US CA UK EU",1],
   ["Pawshake","https://www.pawshake.com","Pet sitting in 20 countries across Europe, Australia, Canada and Asia.","EU UK AU CA AS"],
   ["Care.com","https://www.care.com","Babysitting, pet care and senior care.","US CA UK AU EU"],
   ["Yoopies","https://yoopies.fr","Babysitting, tutoring and housekeeping in France.","FR"],
   ["Instawork","https://www.instawork.com","Book paid shifts in warehouses, events and restaurants.","US CA"],
   ["Indeed Flex","https://www.indeedflex.com","Temporary shifts booked in an app, run by Indeed.","US UK"],
   ["Brigad","https://www.brigad.co","One-off shifts for freelance hospitality and care workers.","FR UK"],
   ["StaffMe","https://www.staffme.fr","Short paid missions for students in France.","FR"]
  ]},
  { h: "Delivery and driving", items: [
   ["Uber","https://www.uber.com","Drive or deliver with Uber Eats on your own schedule.","WW",1],
   ["DoorDash","https://www.doordash.com","Food delivery in the US, Canada, Australia and more.","US CA AU"],
   ["Deliveroo","https://deliveroo.co.uk","Food delivery by bike, scooter or car.","UK FR EU"],
   ["Instacart","https://www.instacart.com","Shop and deliver groceries.","US CA"],
   ["Shipt","https://www.shipt.com/be-a-shopper/","Shop and deliver groceries for Target and other stores. New shoppers are accepted based on local need.","US"],
   ["Lyft","https://www.lyft.com/driver","Drive passengers in your own car.","US CA"]
  ]},
  { h: "Creator programs", items: [
   ["YouTube Partner Program","https://www.youtube.com/creators/","Earn from ads and memberships on your videos.","WW",1],
   ["Twitch Affiliate","https://www.twitch.tv/creatorcamp/","Earn from subs and bits while streaming.","WW"],
   ["Substack","https://substack.com","Paid newsletters you write yourself.","WW"],
   ["Ko-fi","https://ko-fi.com","Tips, memberships and shop for creators.","WW"],
   ["Buy Me a Coffee","https://buymeacoffee.com","One-off tips and memberships from your supporters.","WW"],
   ["Patreon","https://www.patreon.com","Monthly memberships from your fans.","WW"]
  ]}
 ]
},
{
 id: "deals", group: "Save", title: "Deals and price tracking", short: "Deal communities, price trackers and comparison",
 intro: "Never pay full price for something big. Check a deal community, then check the price history before you buy.",
 sections: [
  { h: "Deal communities", note: "Users post and vote on the best deals of the day.", items: [
   ["Dealabs","https://www.dealabs.com","France's biggest deal community.","FR",1],
   ["HotUKDeals","https://www.hotukdeals.com","UK deal community.","UK",1],
   ["Slickdeals","https://slickdeals.net","Biggest US deal community.","US",1],
   ["mydealz","https://www.mydealz.de","German deal community.","DE"],
   ["Chollometro","https://www.chollometro.com","Spain's biggest deal community.","EU"],
   ["Pepper.com NL","https://nl.pepper.com","Dutch deal community.","EU"],
   ["RedFlagDeals","https://www.redflagdeals.com","Canadian deals forum.","CA"],
   ["OzBargain","https://www.ozbargain.com.au","Australian deal community.","AU"],
   ["r/deals","https://www.reddit.com/r/deals/","Deals shared on Reddit.","WW"]
  ]},
  { h: "Price history and alerts", items: [
   ["Keepa","https://keepa.com","Amazon price history and drop alerts in every Amazon country.","WW",1],
   ["camelcamelcamel","https://camelcamelcamel.com","Free Amazon price tracker with email alerts.","WW"],
   ["Google Shopping","https://www.google.com/shopping","Compare prices across shops and track a product.","WW"]
  ]},
  { h: "Price comparison", items: [
   ["Idealo","https://www.idealo.fr","Price comparison in France, Germany and Europe.","FR DE EU",1],
   ["Ledenicheur","https://ledenicheur.fr","French price comparison with price history.","FR"],
   ["PriceRunner","https://www.pricerunner.com","Price comparison with price history in the UK and 20 European countries.","UK EU"],
   ["Geizhals","https://geizhals.de","Detailed German price comparison, great for tech.","DE"],
   ["PCPartPicker","https://pcpartpicker.com","Cheapest prices for PC parts in many countries.","WW"]
  ]},
  { h: "Refurbished and second-hand buying", items: [
   ["Back Market","https://www.backmarket.com","Refurbished phones and laptops with a warranty.","WW",1],
   ["Vinted","https://www.vinted.com","Second-hand clothes for a fraction of the price.","EU UK"],
   ["Leboncoin","https://www.leboncoin.fr","Second-hand everything in France.","FR"]
  ]}
 ]
},
{
 id: "food", group: "Save", title: "Food and groceries", short: "Anti-waste apps and cheaper groceries",
 intro: "Anti-waste apps sell unsold food from shops and restaurants at about a third of the price.",
 sections: [
  { h: "Anti-waste food", items: [
   ["Too Good To Go","https://www.toogoodtogo.com","Surprise bags of unsold food from shops and bakeries.","WW",1],
   ["Phenix","https://www.wearephenix.com","French anti-waste baskets from supermarkets and shops.","FR EU"],
   ["Karma","https://karma.life","Discounted surplus food from restaurants and shops, mainly in Sweden.","EU"],
   ["Flashfood","https://www.flashfood.com","Discounted groceries close to their best-before date.","US CA"],
   ["foodsharing","https://foodsharing.de","Non-profit network to collect and share surplus food for free in Germany, Austria and Switzerland.","DE EU"],
   ["Olio","https://olioapp.com","Neighbours and shops give away spare food for free.","UK WW"]
  ]},
  { h: "Grocery offers", items: [
   ["Shopmium","https://www.shopmium.com","Cashback on specific supermarket products, sometimes free.","FR UK US EU",1],
   ["Fetch","https://fetch.com","Points on every grocery receipt.","US"],
   ["Checkout 51","https://www.checkout51.com","Weekly grocery cashback offers.","US CA"],
   ["Flipp","https://flipp.com","All the weekly supermarket flyers in one app.","US CA"],
   ["Trolley.co.uk","https://www.trolley.co.uk","Free UK supermarket price comparison across 14+ stores.","UK"],
   ["Bonial","https://www.bonial.fr","Supermarket catalogues and promotions in France.","FR"],
   ["Lidl Plus","https://www.lidl.de/c/lidl-plus/s10007388","Free Lidl app with weekly coupons and personal discounts. The same app works in most European countries.","DE EU"],
   ["Lidl Plus UK","https://www.lidl.co.uk/lidl-plus","Lidl's free rewards app in the UK, with weekly coupons and personal offers.","UK"]
  ]}
 ]
},
{
 id: "travel", group: "Save", title: "Travel and transport", short: "Cheap flights, fuel prices and transport",
 intro: "Search wide, book late or early, and claim compensation when things go wrong.",
 sections: [
  { h: "Cheap flights", items: [
   ["Google Flights","https://www.google.com/travel/flights","Fast flight search with price tracking and date grids.","WW",1],
   ["Skyscanner","https://www.skyscanner.net","Search everywhere to find the cheapest destination.","WW"],
   ["Kayak","https://www.kayak.com","Flight, hotel and car comparison with price alerts.","WW"],
   ["Going","https://www.going.com","Cheap flight alerts by email, free plan available.","US"],
   ["Secret Flying","https://www.secretflying.com","Error fares and flash flight deals worldwide since 2014. Free plan.","WW"]
  ]},
  { h: "Fuel prices", items: [
   ["GasBuddy","https://www.gasbuddy.com","Cheapest gas near you.","US CA",1],
   ["Prix des carburants","https://www.prix-carburants.gouv.fr","Official French fuel price map.","FR",1],
   ["PetrolPrices","https://www.petrolprices.com","UK fuel price comparison.","UK"],
   ["clever-tanken","https://www.clever-tanken.de","German fuel prices.","DE"],
   ["PetrolSpy","https://petrolspy.com.au","Live fuel prices across Australia.","AU"]
  ]},
  { h: "Cheaper trips", items: [
   ["BlaBlaCar","https://www.blablacar.com","Share car rides and costs between cities.","EU UK WW",1],
   ["FlixBus","https://www.flixbus.com","Cheap long-distance buses.","EU US"],
   ["Trainline","https://www.thetrainline.com","Compare train tickets across Europe.","EU UK"],
   ["Omio","https://www.omio.com","Compare trains, buses, flights and ferries in one search, mainly in Europe and the US.","EU UK US"],
   ["Wanderu","https://www.wanderu.com","Compare bus and train prices from 400+ companies, including Greyhound, Amtrak and FlixBus.","US CA"],
   ["Couchers","https://couchers.org","Free, non-profit way to stay with locals while travelling.","WW"],
   ["Trusted Housesitters","https://www.trustedhousesitters.com","Free stays in exchange for looking after pets. The membership is paid.","WW"]
  ]},
  { h: "Compensation and refunds", items: [
   ["EU air passenger rights","https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm","Up to €600 for delays and cancellations. Claim from the airline for free.","EU UK",1],
   ["Rail passenger rights","https://europa.eu/youreurope/citizens/travel/passenger-rights/rail/index_en.htm","Refunds for delayed trains in the EU.","EU"]
  ]}
 ]
},
{
 id: "aid", group: "Save", title: "Bills and benefits", short: "Benefits you may be missing and lower bills",
 intro: "Official simulators tell you in minutes which benefits and aid you are entitled to. Millions of people never claim theirs.",
 sections: [
  { h: "Benefit checkers", note: "Official or charity tools. They are free.", items: [
   ["Mes droits sociaux","https://www.mesdroitssociaux.gouv.fr","Official French simulator for all social benefits.","FR",1],
   ["1jeune1solution","https://www.1jeune1solution.gouv.fr","French aid for under-30s: housing, jobs, training.","FR"],
   ["USAGov benefits","https://www.usa.gov/benefits","Official US benefit finder.","US",1],
   ["Turn2us","https://www.turn2us.org.uk","UK charity benefits calculator and grants search.","UK",1],
   ["entitledto","https://www.entitledto.co.uk","Free UK benefits calculator.","UK"],
   ["Benefits Finder Canada","https://www.canada.ca/en/services/benefits/finder.html","Official Canadian benefits finder.","CA"],
   ["Payment and Service Finder","https://www.servicesaustralia.gov.au/payment-and-service-finder","Official Australian tool to estimate Centrelink and family payments.","AU",1]
  ]},
  { h: "Lower your bills", items: [
   ["Energie-Info","https://www.energie-info.fr","Official French energy offer comparator.","FR",1],
   ["Ofgem","https://www.ofgem.gov.uk","Official UK advice on energy switching and help.","UK"],
   ["Uswitch","https://www.uswitch.com","Free UK comparison for energy, broadband and mobile deals.","UK"],
   ["CHECK24","https://www.check24.de","Free German comparison for electricity, gas and more.","DE"],
   ["Energy Made Easy","https://www.energymadeeasy.gov.au","Free official Australian energy plan comparison.","AU"],
   ["JustWatch","https://www.justwatch.com","See which streaming service has a film, so you keep only one subscription.","WW"]
  ]}
 ]
},
{
 id: "freestuff", group: "Free", title: "Free stuff", short: "Giveaways between neighbours, samples and product tests",
 intro: "People give away furniture, clothes, food and toys every day instead of throwing them away. Brands also send free products in exchange for honest reviews.",
 sections: [
  { h: "Free items from neighbours", items: [
   ["Geev","https://www.geev.com","Free objects and food from people near you. The reference in France.","FR",1],
   ["Donnons.org","https://donnons.org","French site for giving and getting objects for free.","FR"],
   ["Freecycle","https://www.freecycle.org","Local groups giving things away for free, worldwide.","WW",1],
   ["Trash Nothing","https://trashnothing.com","Easier app for Freecycle-style giveaway groups.","WW"],
   ["Buy Nothing","https://buynothingproject.org","Hyperlocal gift groups and app.","US CA AU UK"],
   ["Olio","https://olioapp.com","Free food and household items from neighbours.","UK WW"],
   ["Facebook Marketplace free","https://www.facebook.com/marketplace/","Filter by price 0 to see free items near you.","WW"]
  ]},
  { h: "Free samples", items: [
   ["PINCHme","https://www.pinchme.com","Free full-size and sample products in exchange for feedback.","US",1],
   ["Sampleo","https://www.sampleo.com","Free product tests from brands in France.","FR"],
   ["Latest Free Stuff","https://www.latestfreestuff.co.uk","UK freebies and samples, checked and updated every day.","UK"],
   ["r/freebies","https://www.reddit.com/r/freebies/","Daily free samples and offers posted by users.","WW"]
  ]},
  { h: "Product testing", items: [
   ["trnd","https://www.trnd.com","Test new products for free and share your opinion, in 14 European countries.","EU UK",1],
   ["BzzAgent","https://www.bzzagent.com","Free products to try and review.","US CA UK"],
   ["Influenster","https://www.influenster.com","Free product boxes for reviewers.","US CA"],
   ["Toluna product tests","https://www.toluna.com","Panel members are sometimes sent products to test at home.","WW"]
  ]},
  { h: "Free with a library card", items: [
   ["Libby","https://libbyapp.com","Free e-books and audiobooks from your local library.","US CA UK AU WW",1],
   ["Hoopla","https://www.hoopladigital.com","Free films, music and comics with a library card.","US CA AU"],
   ["Kanopy","https://www.kanopy.com","Free films with a library or university card.","US CA UK AU"],
   ["BorrowBox","https://www.borrowbox.com","Free e-books, audiobooks and magazines through many UK and Australian libraries.","UK AU"]
  ]}
 ]
},
{
 id: "freegames", group: "Free", title: "Free games", short: "Games to keep forever and alerts when they go free",
 intro: "Stores give away paid games every week. You only need to claim them while the offer runs, and they stay in your library for good.",
 sections: [
  { h: "Weekly giveaways", items: [
   ["Epic Games Store free games","https://store.epicgames.com/free-games","At least one free game to keep every week.","WW",1],
   ["Amazon Luna","https://luna.amazon.com","Free PC games to keep every month for Prime members, formerly Prime Gaming.","WW"],
   ["GOG giveaways","https://www.gog.com","Regular DRM-free giveaways on the home page.","WW"],
   ["Steam free to keep","https://store.steampowered.com/search/?maxprice=free&specials=1","Paid Steam games temporarily free.","WW"],
   ["IndieGala Freebies","https://freebies.indiegala.com","Free indie games to keep.","WW"],
   ["itch.io free games","https://itch.io/games/free","Thousands of free indie games.","WW"]
  ]},
  { h: "Alerts when a game goes free", note: "Follow one of these and you will never miss a giveaway.", items: [
   ["GamerPower","https://www.gamerpower.com","Tracks every game and loot giveaway, with alerts and a Discord bot.","WW",1],
   ["r/FreeGameFindings","https://www.reddit.com/r/FreeGameFindings/","Community posting every free game the moment it appears.","WW",1],
   ["IsThereAnyDeal","https://isthereanydeal.com","Giveaway list, price history and alerts for your wishlist.","WW",1],
   ["SteamDB free promotions","https://steamdb.info/upcoming/free/","Upcoming and current free Steam promotions.","WW"],
   ["LootScraper","https://github.com/eikowagenknecht/lootscraper","Free Telegram bot that posts new free games from every store.","WW"]
  ]},
  { h: "Deals on paid games", items: [
   ["r/GameDeals","https://www.reddit.com/r/GameDeals/","The best game discounts posted daily.","WW",1],
   ["Humble Bundle","https://www.humblebundle.com","Pay-what-you-want bundles of games and books.","WW"],
   ["Fanatical","https://www.fanatical.com","Official game key store with frequent bundles.","WW"]
  ]},
  { h: "Free-to-play and mobile", items: [
   ["FreeToGame","https://www.freetogame.com","Directory of the best free-to-play PC and browser games.","WW",1],
   ["r/googleplaydeals","https://www.reddit.com/r/googleplaydeals/","Paid Android apps and games temporarily free.","WW"],
   ["r/AppHookup","https://www.reddit.com/r/AppHookup/","iOS and Android app deals.","WW"]
  ]}
 ]
},
{
 id: "media", group: "Free", title: "Free films, music and books", short: "Legal free streaming, reading and software",
 intro: "All legal: ad-supported streaming, public broadcasters, public domain and open-source.",
 sections: [
  { h: "Free streaming", items: [
   ["Arte.tv","https://www.arte.tv","Free films, documentaries and series in six languages.","EU FR DE",1],
   ["france.tv","https://www.france.tv","French public TV on demand.","FR"],
   ["Pluto TV","https://pluto.tv","Free live channels and films with ads.","US UK FR DE EU",1],
   ["Tubi","https://tubitv.com","Large free film library with ads.","US CA AU UK"],
   ["Plex","https://www.plex.tv","Free ad-supported films and live TV.","WW"],
   ["Kanopy","https://www.kanopy.com","Free films with a library card.","US CA UK AU"],
   ["ITVX","https://www.itv.com/watch","Free British TV and films with ads.","UK"],
   ["ARD Mediathek","https://www.ardmediathek.de","German public TV on demand, free.","DE"],
   ["ZDF Mediathek","https://www.zdf.de","German public broadcaster ZDF on demand, free.","DE"],
   ["CBC Gem","https://gem.cbc.ca","Canadian public TV, free with ads.","CA"],
   ["ABC iview","https://iview.abc.net.au","Australian public TV on demand, free.","AU"],
   ["SBS On Demand","https://www.sbs.com.au/ondemand","Free Australian streaming of shows, films and sport.","AU"]
  ]},
  { h: "Free music", items: [
   ["Spotify Free","https://www.spotify.com","Free music with ads.","WW",1],
   ["Jamendo","https://www.jamendo.com","Free independent music.","WW"],
   ["Free Music Archive","https://freemusicarchive.org","Free, legal music downloads.","WW"]
  ]},
  { h: "Free books", items: [
   ["Project Gutenberg","https://www.gutenberg.org","Over 70,000 free public-domain e-books.","WW",1],
   ["Internet Archive","https://archive.org","Free library of books, films and software.","WW"],
   ["Libby","https://libbyapp.com","Borrow e-books and audiobooks with a library card.","WW"],
   ["Gallica","https://gallica.bnf.fr","The French national library's free digital collection.","FR"],
   ["LibriVox","https://librivox.org","Free public-domain audiobooks.","WW"],
   ["Standard Ebooks","https://standardebooks.org","Beautifully formatted public-domain e-books, free.","WW"]
  ]},
  { h: "Free software", items: [
   ["AlternativeTo","https://alternativeto.net","Find free alternatives to paid software.","WW",1],
   ["LibreOffice","https://www.libreoffice.org","Free office suite instead of Microsoft Office.","WW",1],
   ["GIMP","https://www.gimp.org","Free image editor instead of Photoshop.","WW"],
   ["DaVinci Resolve","https://www.blackmagicdesign.com/products/davinciresolve","Professional video editor, free version.","WW"],
   ["Canva","https://www.canva.com","Free design tool for posters and social posts.","WW"],
   ["Inkscape","https://inkscape.org","Free vector design tool instead of Illustrator.","WW"],
   ["Blender","https://www.blender.org","Free 3D modelling, animation and video editing.","WW"],
   ["Audacity","https://www.audacityteam.org","Free audio recorder and editor.","WW"],
   ["OBS Studio","https://obsproject.com","Free screen recording and live streaming.","WW"],
   ["VLC","https://www.videolan.org/vlc/","Free media player that plays almost any video or audio file.","WW"]
  ]}
 ]
},
{
 id: "learn", group: "Free", title: "Free learning", short: "Courses and certificates that raise your income",
 intro: "Learning a skill is the best long-term money move on this site. All of these have free options.",
 sections: [
  { h: "Online courses", items: [
   ["freeCodeCamp","https://www.freecodecamp.org","Learn to code for free, with certificates.","WW",1],
   ["Khan Academy","https://www.khanacademy.org","Free lessons from maths to economics.","WW",1],
   ["Coursera","https://www.coursera.org","University courses. You can preview many for free, and some courses are free in full without a certificate.","WW"],
   ["edX","https://www.edx.org","Free university courses to audit.","WW"],
   ["OpenClassrooms","https://openclassrooms.edu","French online courses, many free.","FR"],
   ["FUN MOOC","https://www.fun-mooc.fr","Free courses from French universities.","FR"],
   ["Google Skillshop","https://skillshop.withgoogle.com","Free Google Ads and Analytics certificates.","WW"],
   ["HubSpot Academy","https://academy.hubspot.com","Free marketing and sales certificates.","WW"],
   ["CS50","https://www.edx.org/cs50","Harvard's famous intro to computer science, free.","WW"],
   ["MIT OpenCourseWare","https://ocw.mit.edu","Free MIT course materials, no sign-up needed.","WW"],
   ["OpenLearn","https://www.open.edu/openlearn/","Hundreds of free short courses from the Open University, most with a free badge or certificate.","WW"],
   ["Microsoft Learn","https://learn.microsoft.com/training/","Free training for Microsoft and Azure certifications.","WW"]
  ]},
  { h: "Languages", items: [
   ["Duolingo","https://www.duolingo.com","Free language lessons.","WW",1],
   ["Tandem","https://www.tandem.net","Free language exchange with natives.","WW"],
   ["Language Transfer","https://www.languagetransfer.org","Free audio courses in Spanish, French, German, Italian, Greek, Arabic, Turkish and Swahili.","WW"],
   ["Anki","https://apps.ankiweb.net","Free flashcard app to remember vocabulary. Free on computer and Android.","WW"]
  ]}
 ]
},
{
 id: "tools", group: "Help", title: "Tools and guides", short: "Stay safe, organised and paid",
 intro: "A few free tools make beermoney safer and faster.",
 sections: [
  { h: "Safety and privacy", items: [
   ["SimpleLogin","https://simplelogin.io","Email aliases so reward sites never see your real address.","WW",1],
   ["addy.io","https://addy.io","Another free email alias service.","WW"],
   ["Bitwarden","https://bitwarden.com","Free password manager. Use a unique password per site.","WW",1],
   ["FTC: job scams","https://consumer.ftc.gov/articles/job-scams","How to spot fake job and task offers.","WW"],
   ["ScamAdviser","https://www.scamadviser.com","Check whether a website looks trustworthy.","WW"],
   ["Trustpilot","https://www.trustpilot.com","Read user reviews about payouts before you sign up.","WW"]
  ]},
  { h: "Getting paid", items: [
   ["PayPal","https://www.paypal.com","Most sites pay through PayPal.","WW",1],
   ["Wise","https://wise.com","Receive payments in foreign currencies with low fees.","WW",1],
   ["Payoneer","https://www.payoneer.com","Get paid by freelance platforms and foreign clients.","WW"],
   ["Toggl Track","https://toggl.com/track/","Time your tasks to know your real hourly rate.","WW"]
  ]},
  { h: "Communities and deal trackers", items: [
   ["r/beermoney","https://www.reddit.com/r/beermoney/","The main community for small online earnings.","WW",1],
   ["r/beermoneyglobal","https://www.reddit.com/r/beermoneyglobal/","Beermoney for people outside the US.","WW"],
   ["r/WorkOnline","https://www.reddit.com/r/WorkOnline/","Remote work and online jobs discussion.","WW"],
   ["Doctor of Credit","https://www.doctorofcredit.com","Bank bonuses and deals tracker.","US"],
   ["MoneySavingExpert","https://www.moneysavingexpert.com","Bank switching bonuses and money tips.","UK"]
  ]},
  { h: "Taxes", note: "Small online earnings can still be taxable. Check your own country's rules.", items: [
   ["IRS gig economy tax center","https://www.irs.gov/businesses/gig-economy-tax-center","US tax rules for side income.","US",1],
   ["HMRC trading allowance","https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income","UK £1,000 tax-free allowance for side income.","UK"],
   ["impots.gouv.fr: revenus des plateformes","https://www.impots.gouv.fr/particulier/questions/comment-declarer-mes-revenus-issus-de-leconomie-collaborative","French rules: occasional second-hand sales are usually tax-free, other platform income is not.","FR"],
   ["CRA: platform economy","https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy.html","Canadian tax rules for gig and platform income.","CA"],
   ["ATO: sharing economy","https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/sharing-economy-and-tax","Australian tax rules for gig and sharing income.","AU"]
  ]}
 ]
}
];

window.FMHY_AVOID = {
 patterns: [
  ["You have to pay to start","Real platforms pay you. A fee for training, a starter kit or unlocking tasks is the classic scam."],
  ["Tasks over WhatsApp or Telegram","Liking videos or rating products for a stranger who later asks you to deposit money to unlock earnings."],
  ["Reshipping or check cashing jobs","You receive parcels or checks and send money on. You become the money mule."],
  ["Apps promising $100 a day for watching ads","Payout thresholds are never reachable and the app earns from your attention."],
  ["Crypto mining apps and play-to-earn tokens","Rewards in tokens that crash, or pay-in schemes in disguise."],
  ["Selling your account, ID or bank details","Renting out your identity or bank account is illegal in most countries."],
  ["Recruiting is the main way to earn","That is a pyramid or multi-level marketing scheme."]
 ],
 graveyard: [
  ["Rakuten France","French marketplace with Rakuten Points rewards. Closed on 30 September 2026."],
  ["Scribie","Transcription site. In December 2026 it shows no way for new transcribers to sign up, and applications are reported as paused."],
  ["Sampler","Free samples app. Since 2024 many users report sample boxes that never ship, and there is little sign of activity."],
  ["Amazon Mechanical Turk","Microtask marketplace, closed for good on 30 September 2026."],
  ["Freecash","Removed from the App Store and Google Play in April 2026 for misleading marketing. Not listed while that stands."],
  ["Cashrewards","Australian cashback site, closed suddenly in September 2025."],
  ["Shopkick","Shopping rewards app, closed without warning in March 2026."],
  ["Dosh","Cashback app, closed on 28 February 2025."],
  ["Decluttr (US)","US buy-back service, shut down by its owner. musicMagpie still runs in the UK."],
  ["Streetbees","Sold in November 2025 and being rebuilt under a new name."],
  ["Field Agent","Rebranded as Storesight in 2025 and now sells to businesses."],
  ["Trymata and Testapic","Merged into QuestionPro and UserTesting."],
  ["Getaround (US)","Closed in the US in 2025. In Europe it merged with GoMore in 2026."],
  ["Remotasks","Task platform, wound down in 2024. Work moved to Outlier."],
  ["PayPal Honey","Not listed: accused in 2024 of taking creators' affiliate commissions."]
 ]
};

/* Changelog shown on the What's new page. Newest first. */
window.FMHY_NEWS = [
 ["2027-01-02","Added Macadam, a walk-to-earn app popular in France and Spain."],
 ["2027-01-01","Added OpinionWorld. Pass Culture now shows the current amounts: €50 at 17 and €150 at 18."],
 ["2026-12-31","Added VLC, Language Transfer and Anki. Coursera description updated: most courses now offer a free preview, not a full free audit. Rakuten France (closed 30 September 2026) added to the graveyard."],
 ["2026-12-30","Added Latest Free Stuff and BorrowBox. trnd now also shows for the UK."],
 ["2026-12-29","Added Lidl Plus (Germany, Europe and UK), Omio and Wanderu."],
 ["2026-12-28","Added ComeUp, Codeur.com and Buy Me a Coffee. Updated the Outschool link to its new teacher page."],
 ["2026-12-27","Added 8 second-hand marketplaces: Gumtree (UK and Australia), OfferUp, Kijiji, Wallapop, Marktplaats, Carousell and Vestiaire Collective. Gazelle now links straight to its trade-in page."],
 ["2026-12-26","Added Roamler, Shipt and Lyft. Removed Scribie: new transcribers cannot sign up at the moment."],
 ["2026-12-25","Mercor: added a note that some clients paused projects after a security incident in December 2026."],
 ["2026-12-24","Added Payment and Service Finder and Energy Made Easy (official Australian tools) and CHECK24 (Germany)."],
 ["2026-12-23","Added ZDF Mediathek (Germany) and OpenLearn (free Open University courses)."],
 ["2026-12-22","Added Kleinanzeigen (Germany), Stashbee (UK), Spacer (Australia) and Hygglo (UK and Nordics). Updated the Google Shopping link."],
 ["2026-12-21","Added Chollometro (Spain) and Pepper.com (Netherlands). Removed Sampler (sample boxes not arriving). Karma is now listed for Sweden only and Geev for France only."],
 ["2026-12-20","Added reBuy, Outschool and Uswitch. Achievement is now called Evidation. Updated selling fees for eBay UK and Depop, and countries for Peerspace and Pawshake."],
 ["2026-12-19","Added Swappa, World of Books Sell (formerly Ziffit), ecoATM, Airbnb hosting, Pond5, Instawork, Indeed Flex, Brigad, StaffMe, Stuvia and Patreon. ShopBack now also listed for the US."],
 ["2026-12-18","Added foodsharing (Germany, Austria, Switzerland) and Trolley.co.uk (UK supermarket price comparison). Added a warning that AI training projects can end suddenly."],
 ["2026-12-17","Added free TV services (ITVX, ARD Mediathek, CBC Gem, ABC iview, SBS On Demand), free software (Inkscape, Blender, Audacity, OBS Studio), free courses (CS50, MIT OpenCourseWare, Microsoft Learn) and Standard Ebooks. Updated the Caddle and OpenClassrooms links."],
 ["2026-12-16","Added Secret Flying, PetrolSpy (Australia), Payoneer and official tax guides for France, Canada and Australia. Fixed countries for Poshmark (now US and Canada only), Care.com and PriceRunner."],
 ["2026-12-15","Full review of the directory. Removed Amazon Mechanical Turk (closed 30 September 2026), Cashrewards (closed 2025), Freecash (pulled from app stores in April 2026), Decluttr US, Streetbees, Field Agent, Trymata, Testapic and Getaround US. Updated Appen Experts, Tryber, Airtime and TELUS links."],
 ["2026-12-15","New pages: Deals and price tracking, Food and groceries, Travel and transport, Bills and benefits, Free stuff, Free games, Free films, music and books, Free learning."]
];
