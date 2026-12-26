const house={
 clips:{kitchen:null,fire:null,steam:null}, // Optional [full, mobile] MP4 URLs
 zone:'Asia/Kolkata',
 // Sunday first. Set a day to null to close.
 hours:[['11:30','23:30'],null,...Array(5).fill(['12:00','23:30'])],
 sections:['To start','From the wok','From the roast','Noodles & rice','Something sweet','Bar & tea','Tasting'],
 // Name, price, chapter, vegetarian, Chinese name, description
 food:[
 ['Truffle Xiao Long Bao',595,0,false,'小笼包','Six delicate soup dumplings with black truffle and a rich chicken broth.'],
 ['Red Oil Wontons',475,0,false,'红油抄手','Silky chicken wontons in chilli oil with black vinegar and crushed peanuts.'],
 ['Kung Pao Prawns',895,1,false,'宫保虾球','Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.'],
 ['Fire-Tossed Greens',395,1,true,'蒜蓉青菜','Baby pak choi with golden garlic, dried chilli and a smoky char.'],
 ['Cantonese Roast Duck',1285,2,false,'广式烧鸭','Lacquered duck, crisp cucumber, spring onion and house plum sauce.'],
 ['Dan Dan Noodles',545,3,false,'担担面','Wheat noodles with minced chicken, roasted peanuts and chilli sesame sauce.'],
 ['Wok Fried Rice',595,3,false,'虾仁炒饭','Jasmine rice, prawns, egg and scallions finished with a spoonful of XO sauce.'],
 ['Mango Pomelo Sago',345,4,true,'杨枝甘露','Chilled mango cream with pomelo, sago pearls and fresh mint.'],
 ['Crispy Spring Rolls',345,0,true,'春卷','Cabbage, carrot and shiitake with sweet chilli dip.','c0'],
 ['Pan-Seared Gyoza',485,0,false,'煎饺','Chicken and chive dumplings with ginger soy.','steam'],
 ['Sichuan Chicken',645,1,false,'辣子鸡','Crisp chicken, dry red chillies and peppercorns.','c2'],
 ['Roast Duck Feast',2750,2,false,'烤鸭套餐','Half duck, fried rice and two coolers.','c1'],
 ['Garlic Chilli Noodles',445,3,true,'蒜香面','Hand-pulled noodles with toasted garlic and chilli oil.','p7'],
 ['Dim Sum Party Box',1690,6,false,'点心拼盘','Four baskets, two dips and tea for two.','c0'],
 ['Wok & Spritz for Two',2190,6,false,'双人套餐','Two wok mains, noodles and two spritzes.','c2'],
 ['Sunset Table for Six',6990,6,false,'六人套餐','Hotpot, eight mains and a sharing pitcher.','c3'],
 ['Jasmine Tea',195,5,true,'茉莉花茶','A pot of fragrant green tea.','steam']
 ],
 combos:[[13,"Chef’s pick",2180,4.9],[11,'Signature',3450,4.8],[14,'Date night',2690,4.9],[15,'Group',8100,5]],
 dining:[['Roast duck','c1'],['Dim sum','steam'],['Wok station','p4'],['Hand-pulled noodles','p7'],['Oolong service','p2'],['Sichuan pantry','c2'],['Dumpling bar','p5'],['The bar','p8'],['Long tables','p9']],
 drinks:['Lychee Mist','Neon Sour','Jasmine Negroni','Oolong Fashioned','Yuzu Sunset','Crimson Tide','Pearl Spritz','Golden Hour'],
 barPrice:695,
 offers:[['Hand-folded','Dim Sum Brunch Feast','Saturday & Sunday','Save 30%',0],['At the bar','Happy Hour','Tuesday to Friday · 5–7 pm','2 for 1', 'p0'],['Family style','Roast Duck Sundays','Sunday · from noon','Save 20%',4]],
 nights:[['Sunset Sessions','Tuesday','Acoustic sets on the deck as the sun dips into the sea.','p11'],['Ladies Night','Wednesday','Lychee spritzes and a guest DJ in the lounge.','n0'],['Live Sets','Thursday','Local musicians take over the bar from 8 pm.','n1'],['Neon Fridays','Friday','Late-night house music and our signature Neon Sour.','b0'],['Red Room','Saturday','Small plates and cocktails under the red lanterns.','p10'],['Lazy Sundays','Sunday','A long lunch on the terrace with friends.','n2']],
 seats:['Bar counter','Terrace','Lounge','Sunset deck'],
 news:['Dim sum brunch · Saturday & Sunday','Sunset tables open from 5:45 pm','Private beach cabanas for celebrations','Tea pairing menu now pouring','Live wok station every evening']
}
