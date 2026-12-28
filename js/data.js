/* 蓝梦宠物用品有限公司官网 · 站点数据（商品、品类、图片，静态写死，无数据库） */

/* ========== 图片与商品数据（静态写死，无数据库） ========== */
var MEDIA = 'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/';
var IMG = {
  hero: MEDIA + 'Bw4EbsicsoKtgyxl9Wac7mUFnRb',
  bed: MEDIA + 'JLaub5DeIoxjF8xX3JzcVUkonYe',
  mat: MEDIA + 'Ed3DbPSzYoVtLGxdGlpcAnv5nHg',
  rope: MEDIA + 'KBFvbpwdDohVLTx7vs3cZvPanzg',
  ball: MEDIA + 'MjVjbPQl2orvCvxJpDucV77fn5h',
  hoodie: MEDIA + 'SZi9bA8ZToWF5XxxpGScf6UNn1e',
  harness: MEDIA + 'K6cSbL0Hnof9gRxGptEcN4vvnPh',
  bottle: MEDIA + 'I4HnbF3eNodq8cx5GQpcrRgcnfc',
  backpack: MEDIA + 'RXSZbVrx5o9iZZxjgXWcq6gtnXg',
  workshop: MEDIA + 'I2u5bVoLOoWezRxKYKgc0WfinIc',
  bowl: MEDIA + 'RmM3bPL4foD7NkxCcyFch2izn8d'
};

var PRODUCTS = [
  {id:1, cat:'窝垫寝具', name:'记忆棉护颈宠物窝', price:169, img:IMG.bed, featured:true,
   desc:'加厚环形围边，记忆棉内芯贴合颈肩，柔软绒面适合秋冬休憩。',
   points:['加厚围边可依偎','记忆棉内芯','外套可拆洗'],
   specs:[['材质','聚酯纤维绒面 + 记忆棉'],['适用','中小型犬猫'],['清洗','外套可拆洗'],['规格','直径约 55cm']]},
  {id:2, cat:'窝垫寝具', name:'四季通用透气垫', price:89, img:IMG.mat, featured:false,
   desc:'双面绗缝面料，透气不闷热，可整垫机洗，四季通用。',
   points:['双面绗缝','整垫机洗','四季通用'],
   specs:[['材质','纯棉绗缝面料'],['适用','犬猫通用'],['清洗','整垫机洗'],['规格','60 × 45cm']]},
  {id:3, cat:'宠物玩具', name:'耐咬绳结玩具', price:29, img:IMG.rope, featured:true,
   desc:'高密度棉绳手工编织，磨牙洁齿，适合互动拔河与独处啃咬。',
   points:['高密度棉绳','手工编织打结','互动磨牙'],
   specs:[['材质','天然棉绳'],['适用','中小型犬'],['清洗','水洗晾干'],['规格','长约 30cm']]},
  {id:4, cat:'宠物玩具', name:'发声弹力球', price:19, img:IMG.ball, featured:false,
   desc:'高弹橡胶内置发声器，抛掷回弹，激发追逐与啃咬兴趣。',
   points:['内置发声','高弹回弹','表面防滑纹理'],
   specs:[['材质','天然橡胶'],['适用','犬猫'],['清洗','湿布擦拭'],['规格','直径 6.5cm']]},
  {id:5, cat:'宠物服饰', name:'秋冬保暖连帽卫衣', price:79, img:IMG.hoodie, featured:true,
   desc:'加绒内里，连帽设计，腹部留空方便如厕，秋冬外出保暖。',
   points:['加绒内里','腹部留空设计','连帽保暖'],
   specs:[['材质','棉 + 摇粒绒'],['适用','小型犬猫'],['清洗','手洗'],['规格','S / M / L / XL']]},
  {id:6, cat:'宠物服饰', name:'牵引胸背带套装', price:69, img:IMG.harness, featured:false,
   desc:'透气网布胸背，分散拉力不勒颈，含牵引绳，出行更安心。',
   points:['透气网布','分散拉力','含牵引绳'],
   specs:[['材质','透气网布 + 尼龙织带'],['适用','小型犬猫'],['清洗','手洗'],['规格','S / M / L']]},
  {id:7, cat:'外出用品', name:'便携随行饮水壶', price:49, img:IMG.bottle, featured:false,
   desc:'单手一键出水，余水可回流，瓶身带牵引扣，遛宠随时补水。',
   points:['一键出水','余水回流','自带挂扣'],
   specs:[['材质','食品级瓶身 + 硅胶饮水槽'],['容量','350ml'],['清洗','可拆洗'],['规格','约 22cm']]},
  {id:8, cat:'外出用品', name:'透气折叠外出背包', price:159, img:IMG.backpack, featured:true,
   desc:'大面积透气网 + 透明观察窗，可折叠收纳，适合短途出行与就医。',
   points:['透气网面','透明观察窗','可折叠收纳'],
   specs:[['材质','牛津布 + 透气网'],['适用','8kg 内犬猫'],['清洗','湿布擦拭'],['规格','42 × 30 × 28cm']]},
  {id:9, cat:'外出用品', name:'便携陶瓷宠物食盆', price:39, img:IMG.bowl, featured:false,
   desc:'圆润陶瓷盆体，底部防滑圈，居家防打翻，外出也便携。',
   points:['高温陶瓷','防滑底圈','易清洗'],
   specs:[['材质','高温陶瓷 + 硅胶防滑底'],['容量','400ml'],['清洗','可机洗'],['规格','直径 14cm']]}
];
var CATS = [
  {name:'窝垫寝具', sub:'柔软安睡', img:IMG.bed},
  {name:'宠物玩具', sub:'快乐互动', img:IMG.rope},
  {name:'宠物服饰', sub:'温暖出行', img:IMG.hoodie},
  {name:'外出用品', sub:'轻松出门', img:IMG.backpack}
];
