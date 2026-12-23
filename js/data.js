/* OCEAN TYCOON – dữ liệu nội dung. Thêm cá / vùng biển / nhiệm vụ mới tại đây, không cần sửa engine. */
const RAR = [
  {n:'Phổ biến', e:'Common',   c:'#8fa9b3', w:100, xp:8},
  {n:'Ít gặp',   e:'Uncommon', c:'#3fbf6b', w:46,  xp:16},
  {n:'Hiếm',     e:'Rare',     c:'#2f9bff', w:17,  xp:38},
  {n:'Sử thi',   e:'Epic',     c:'#b45cff', w:5,   xp:95},
  {n:'Huyền thoại',e:'Legendary',c:'#ffb300',w:1.1,xp:260},
  {n:'Thần thoại', e:'Mythic', c:'#ff4d6d', w:.35, xp:650},
  {n:'Bí mật',   e:'Secret',   c:'#19e0c8', w:.22, xp:900},
];
const CATS = {small:'Cá nhỏ',meat:'Cá thịt',pred:'Cá săn mồi',shell:'Giáp xác, thân mềm',reef:'Cá cảnh',deep:'Biển sâu',myth:'Huyền bí'};
const BEH = {
  calm:{n:'Hiền lành',d:'Kéo đều tay là được.'},
  dart:{n:'Phóng nhanh',d:'Bứt tốc ngắn liên tục. Nhả dây đúng nhịp.'},
  zig:{n:'Lượn chữ chi',d:'Đổi hướng liên tục. Nghiêng cần ngược hướng cá.'},
  dive:{n:'Lao xuống đáy',d:'Khi nó chúi đầu, thả lỏng rồi kéo lại.'},
  jump:{n:'Nhảy khỏi mặt nước',d:'Gần mặt nước nó sẽ nhảy. Đang nhảy thì đừng kéo.'},
  fake:{n:'Giả chết',d:'Tưởng kiệt sức nhưng sẽ bùng lên bất ngờ.'},
  roll:{n:'Xoắn dây',d:'Cuộn mình làm mòn dây. Giữ lực trong vùng xanh.'},
  ink:{n:'Phun mực',d:'Mực che mất đồng hồ lực. Nghe tiếng dây mà đoán.'},
  shock:{n:'Phóng điện',d:'Khi nó lóe sáng, buông tay ngay kẻo cháy dây.'},
  puff:{n:'Phồng mình',d:'Phồng to làm lực tăng vọt. Kéo từng nhịp ngắn.'},
  heavy:{n:'Nặng như đá',d:'Chậm nhưng cực khỏe, kéo cả thuyền đi.'},
};
const BITE = {any:'Dễ tính',still:'Chỉ cắn khi mồi đứng yên',move:'Chỉ đuổi mồi đang chuyển động',bottom:'Chỉ cắn mồi sát đáy',top:'Chỉ cắn mồi gần mặt nước'};
const TIMES = {night:'Ban đêm',day:'Ban ngày',dawn:'Bình minh',dusk:'Hoàng hôn',twi:'Bình minh hoặc hoàng hôn',mid:'Nửa đêm (23h–2h)'};
const WX = {clear:'Trời quang',cloud:'Nhiều mây',rain:'Mưa',storm:'Bão',fog:'Sương mù'};

/* id,tên,độ hiếm,vùng,nhóm,[sâu],[cm],kg tối đa,giá,độ khó,kiểu vùng vẫy,kiểu cắn,mồi,giờ,thời tiết,hình,màu[thân,bụng,vây,hoa văn],hoa văn,mô tả */
const FISH_RAW = [
['moi','Cá mòi bạc',0,[0,1],'small',[.05,.4],[12,24],.2,9,.5,'calm','any','worm shrimp',0,0,'slim',['#7fb2c9','#eef7f8','#5a8aa3','#3d6c86'],'back','Đi thành đàn hàng nghìn con. Món đầu tay của mọi ngư dân.'],
['nuc','Cá nục',0,[0,1],'small',[.15,.55],[18,35],.6,12,.6,'dart','any','worm shrimp',0,0,'slim',['#5fa58f','#f2f6e8','#f2c14e','#2f6d63'],'lineH','Nhỏ con mà bơi như tên bắn. Kho với cà chua thì hết ý.'],
['doi','Cá đối',0,[0],'small',[.05,.35],[20,45],1.2,14,.7,'calm','top','worm algae',0,0,'torp',['#93a9ae','#f3f5ef','#6d868c','#5b757c'],'lineH','Hay ngoi lên mặt nước nhìn thuyền với vẻ tò mò.'],
['bong','Cá bống cát',0,[0,1],'small',[.75,1],[10,25],.3,13,.5,'calm','bottom','worm',0,0,'goby',['#d9b77e','#fbf0d9','#b98d4f','#8f6a37'],'spots','Nằm lì dưới cát, tin rằng không ai thấy mình.'],
['ghe','Ghẹ xanh',1,[0,1],'shell',[.8,1],[12,22],.6,34,.9,'roll','bottom','squidb worm',0,0,'crab',['#2f8fa8','#e8f4f2','#ff7f50','#cfeef0'],'spots','Hai càng giơ cao, sẵn sàng tranh luận với bất cứ ai.'],
['chem','Cá chẽm',1,[0,1],'pred',[.3,.7],[40,90],8,40,1.2,'dart','move','shrimp lure','twi',0,'torp',['#9aa77e','#f6f3df','#6c7a52','#5d6a47'],'scales','Săn mồi lúc mặt trời chạm biển. Chỉ đuổi mồi biết chạy.'],
['muc','Mực ống',1,[0,1,3],'shell',[.1,.5],[18,40],.9,38,1,'ink','any','squidb shrimp','night',0,'squid',['#ffb3a0','#fff0ea','#ff8d78','#e2614e'],'spots','Bật đèn lên là kéo tới cả đám. Giận thì phun mực.'],
['ngua','Cá ngựa đốm',2,[0,2],'reef',[.4,.8],[8,18],.05,115,1,'zig','still','algae',0,0,'seahorse',['#ffcf56','#fff3cf','#ff9f43','#d9822b'],'bands','Bơi thẳng đứng, ông bố mẫu mực nhất đại dương.'],
['than','Cá Thần Tài',4,[0],'myth',[.2,.6],[50,90],12,1900,2.2,'jump','top','golden shrimp','dawn','clear','koi',['#ffb300','#fff3c4','#ff5a36','#ffffff'],'koi','Chỉ hiện khi tia nắng đầu tiên chạm nước. Bắt được là phát tài.'],
['dep','Cá Dép Lào',6,[0],'myth',[.3,.9],[26,28],.4,3200,1.8,'fake','still','worm golden','day','rain','slipper',['#3aa0ff','#fff6c9','#ffd23f','#ffffff'],'none','Không ai biết đây là cá hay là chiếc dép ông nội làm rơi năm 1987.'],

['thu','Cá thu',0,[1,3],'pred',[.15,.5],[45,110],14,27,1.2,'dart','move','shrimp lure',0,0,'torp',['#3f7ca3','#eef4f3','#2c5b7a','#1f4762'],'waves','Hoa văn sóng trên lưng, tốc độ như tàu cao tốc.'],
['chuon','Cá chuồn',1,[1,3],'small',[0,.2],[20,40],.5,52,1.2,'jump','top','worm shrimp',0,0,'flying',['#4fa3e0','#f2fbff','#a5dcff','#2a6fa8'],'back','Chán bơi thì bay. Có thể tự nhảy vào thuyền.'],
['hong','Cá hồng',1,[1,2],'meat',[.4,.8],[35,80],9,60,1.5,'dive','any','shrimp squidb',0,0,'perch',['#ff6b5e','#ffe3d6','#d93f3f','#c73535'],'scales','Đỏ rực như đèn lồng Tết. Nhà hàng nào cũng thèm.'],
['noc','Cá nóc gai',1,[1,2],'reef',[.3,.7],[15,45],3,56,1.4,'puff','still','algae shrimp',0,0,'puffer',['#f2d16b','#fffbe8','#e0a93b','#8c6420'],'spots','Dễ dỗi. Dỗi là phồng. Tuyệt đối không ăn.'],
['mu','Cá mú cọp',2,[1,2],'meat',[.7,1],[50,120],35,165,2.1,'dive','bottom','squidb shrimp',0,0,'grouper',['#b08850','#f6e6c6','#84602f','#5b3d1b'],'spots','Trốn trong hang đá, cằn nhằn cả ngày.'],
['nguv','Cá ngừ vây vàng',2,[1,3],'meat',[.2,.6],[80,190],110,190,2.4,'heavy','move','lure squidb',0,0,'tuna',['#2d5f8f','#eef3f2','#ffd23f','#1c4468'],'back','Vua của món sashimi. Chưa bao giờ biết dừng lại.'],
['duoi','Cá đuối ó',2,[1,2],'reef',[.6,.95],[80,220],120,175,2.2,'heavy','bottom','squidb algae',0,0,'ray',['#5b6fa8','#f1f4fb','#42548a','#c9d6ff'],'spots','Lướt như tấm chăn biết bay.'],
['buom','Cá buồm',3,[1,3],'pred',[.05,.4],[170,320],95,620,3,'jump','move','lure blood','day',0,'sail',['#2b5fb3','#eaf2fb','#1b3f86','#7fd0ff'],'bands','Nhanh nhất đại dương: 110 km/h. Vây dựng lên như cánh buồm.'],

['he','Cá hề',0,[2],'reef',[.4,.8],[6,14],.1,42,1.1,'zig','any','algae worm',0,0,'disc',['#ff7a29','#ffd9b8','#ff9d4d','#ffffff'],'clown','Sống trong hải quỳ và kể chuyện cười không ai hiểu.'],
['buomc','Cá bướm vàng',0,[2],'reef',[.3,.7],[10,22],.3,46,1.2,'dart','any','algae shrimp','day',0,'disc',['#ffe04a','#fffbe0','#ffb52e','#23303a'],'eyeband','Luôn bơi có đôi. Bắt một con, con kia sẽ đợi.'],
['gai','Cá đuôi gai xanh',1,[2],'reef',[.3,.7],[15,31],.6,88,1.6,'zig','move','algae',0,0,'disc',['#2a62e8','#6ea2ff','#ffd93b','#122a66'],'tang','Trí nhớ không tệ như người ta đồn.'],
['mo','Cá mó cầu vồng',1,[2],'reef',[.35,.75],[30,70],7,95,1.8,'dive','any','algae shrimp','day',0,'perch',['#23b8a8','#ffd0e4','#ff6fa3','#ffb347'],'scales','Gặm san hô rồi thải ra cát trắng. Bãi biển đẹp nhờ nó.'],
['tien','Cá thần tiên',2,[2],'reef',[.3,.6],[15,40],1.2,270,2,'zig','still','algae','day','clear','angel',['#5b3fd6','#ffe27a','#ffcf3f','#35c3ff'],'stripesH','Quý tộc của rạn san hô, bơi như đang đi thảm đỏ.'],
['tom','Tôm hùm bông',2,[2,3],'shell',[.85,1],[25,60],5,290,2.2,'roll','bottom','squidb shrimp','night',0,'lobster',['#3c6fb0','#ffe7c2','#ff8a4c','#ffd98a'],'spots','Bò ra khỏi hang khi trời tối. Đắt xắt ra miếng.'],
['bach','Bạch tuộc',2,[2,5],'shell',[.7,1],[40,110],12,255,2.4,'ink','bottom','squidb',0,0,'octo',['#d9583f','#ffc9b0','#b53d2b','#ffe3d1'],'spots','Ba trái tim, chín bộ não, không cái nào thích bị câu.'],
['quy','Cá mặt quỷ',3,[2],'reef',[.9,1],[20,45],2.4,800,2.8,'fake','bottom','shrimp squidb','night',0,'grouper',['#8a5a5e','#d8b7a8','#5f3a42','#c66b5a'],'warts','Trông như cục đá xấu tính. Gai độc, thịt ngọt.'],
['rua','Rùa biển xanh',3,[1,2],'reef',[.1,.5],[70,130],150,0,2.4,'heavy','still','algae',0,0,'turtle',['#5fae6e','#f3edc7','#3c7f56','#8a6a3b'],'none','Loài được bảo vệ. Không ai mua, nhưng biển sẽ nhớ ơn bạn.',{prot:1}],
['oc','Ốc anh vũ',3,[2,5],'shell',[.5,.9],[14,27],1.4,860,2.6,'roll','still','squidb algae','night',0,'nautilus',['#fff1df','#ffffff','#e8703c','#c84f28'],'none','Sống sót 500 triệu năm nhờ không bao giờ vội.'],
['cau','Cá Cầu Vồng',4,[2],'myth',[.15,.5],[40,80],6,5200,3.6,'zig','top','golden algae','day','rain','koi',['#ff5f9e','#fff8d6','#43d9ff','#ffe14d'],'rainbow','Khi mưa rơi giữa ngày nắng, nó mang bảy sắc lên mặt nước.'],

['nham','Cá nhám',0,[3],'pred',[.4,.8],[60,130],22,120,2.4,'roll','any','squidb blood',0,0,'shark',['#8fa1a9','#f4f6f5','#6a7d86','#5c6d75'],'none','Cá mập cỡ bỏ túi, tự ái cỡ cá mập thật.'],
['nguxanh','Cá ngừ vây xanh',2,[3,4],'meat',[.3,.7],[150,300],450,640,3.8,'heavy','move','lure squidb',0,0,'tuna',['#1f3f73','#eaf0f3','#3f77b8','#132a50'],'back','Một con bằng cả chiếc xe máy, có con bằng cả căn nhà.'],
['bua','Cá mập đầu búa',2,[3],'pred',[.3,.7],[180,400],300,700,4,'zig','move','blood squidb',0,0,'hammer',['#7c97a5','#f3f6f5','#5b7684','#4c6572'],'none','Nhìn được 360 độ nhưng vẫn không thấy vô lý khi mang đầu búa.'],
['lsam','Lươn Sấm',2,[3],'deep',[.5,.9],[90,220],25,760,3.8,'shock','any','squidb glow',0,'storm','eel',['#3b4fb8','#c9e6ff','#ffe14d','#ffe14d'],'bolt','Tích điện từ mây bão. Đừng kéo khi nó lóe sáng.'],
['kiem','Cá kiếm',3,[3,4],'pred',[.3,.7],[200,450],540,1850,4.6,'jump','move','lure blood','night',0,'sword',['#46688c','#edf2f5','#2d4a69','#324f6f'],'back','Kiếm sĩ của biển đêm. Đấu tay đôi, không đánh lén.'],
['trang','Cá mặt trăng',3,[3,4],'meat',[.05,.4],[180,330],1500,1700,4.2,'heavy','still','algae squidb','day',0,'sun',['#9db4c0','#eaf1f3','#7892a0','#c7d6dc'],'spots','Nặng hơn một tấn, sống bằng cách trôi và ngạc nhiên.'],
['trangm','Cá mập trắng',3,[3],'pred',[.2,.7],[350,600],1900,2100,5,'heavy','move','blood',0,0,'shark',['#7f95a3','#ffffff','#5c7280','#50646f'],'none','Kẻ thống trị. Kéo ngược thuyền bạn như kéo diều.'],
['loi','Cá Lôi Thần',4,[3],'myth',[.2,.6],[120,220],160,12500,5.6,'shock','move','golden blood',0,'storm','koi',['#2a2f7a','#dff3ff','#ffe14d','#7ff0ff'],'bolt','Mỗi vảy là một tia sét. Chỉ trồi lên giữa tâm bão.'],

['tuyet','Cá tuyết',0,[4],'meat',[.5,.9],[60,140],40,210,3.2,'dive','any','shrimp squidb',0,0,'perch',['#a8a58a','#f7f5e6','#807d63','#6b684f'],'spots','Từng khiến hai quốc gia suýt đánh nhau. Thật đấy.'],
['trich','Cá trích băng',0,[4],'small',[.1,.5],[18,38],.7,190,2.8,'dart','any','worm shrimp',0,0,'slim',['#a9d8ec','#ffffff','#74b4d1','#5f9fc0'],'back','Máu chứa chất chống đông. Lúc nào cũng tỉnh táo.'],
['hoi','Cá hồi bạc',1,[4],'meat',[.05,.4],[60,120],20,330,3.6,'jump','top','shrimp lure',0,0,'torp',['#ff8f7a','#f4f5f2','#c75d52','#8a3f3f'],'spots','Nhớ đường về nhà dù đi nửa vòng trái đất.'],
['bon','Cá bơn khổng lồ',1,[4],'meat',[.9,1],[90,240],220,380,4,'heavy','bottom','squidb shrimp',0,0,'flat',['#9a8a6a','#f1ead5','#75674c','#d9c79a'],'spots','Hai mắt cùng một bên, vẫn nhìn đời rất thẳng.'],
['suab','Sứa băng',1,[4,5],'deep',[.2,.7],[30,90],8,360,3.2,'calm','still','glow algae','night',0,'jelly',['#aeeaff','#ffffff','#7fd4f5','#ffffff'],'glow','Trong như thủy tinh. Chạm vào mới biết là buốt.'],
['cuah','Cua hoàng đế',2,[4],'shell',[.9,1],[90,180],12,980,4.6,'roll','bottom','squidb blood',0,0,'crab',['#d8432f','#ffd9bf','#ff8a5c','#ffb58f'],'spikes','Sải chân gần hai mét. Bước đi như duyệt binh.'],
['bangt','Cá Băng Tinh',2,[4],'myth',[.3,.7],[30,60],3,1050,4.4,'dart','still','glow algae',0,'fog','perch',['#bff3ff','#ffffff','#6fdcff','#ffffff'],'crystal','Cơ thể kết tinh từ băng nghìn năm. Tan dưới nắng.'],
['klan','Kỳ lân biển',3,[4],'pred',[.2,.6],[300,480],1500,3300,5.6,'zig','move','squidb lure',0,0,'narwhal',['#9fb4c4','#ffffff','#7690a4','#5f788b'],'spots','Có sừng thật. Không ban điều ước.'],
['bach2','Bạch Kình',4,[4],'myth',[.1,.5],[500,900],9000,0,6.8,'heavy','still','algae golden','dawn',0,'whale',['#eef6fb','#ffffff','#c7dbe8','#b5cedd'],'none','Cá voi trắng của truyền thuyết. Thả nó đi, biển sẽ ban phúc.',{prot:1}],

['den','Cá đèn lồng',0,[5,6],'deep',[.3,.7],[8,20],.2,380,4.4,'dart','any','glow',0,0,'slim',['#30406e','#8fb3ff','#5f7ad1','#7ffcff'],'lights','Mỗi con một dãy đèn, cả đàn thành phố đêm.'],
['viper','Cá rắn viper',1,[5,6],'deep',[.4,.8],[25,60],2,640,5.2,'fake','move','glow squidb',0,0,'fang',['#2c5a6b','#7fc3c4','#1d3c4a','#7ffcff'],'lights','Răng dài đến mức không ngậm được miệng.'],
['giot','Cá giọt nước',1,[5],'deep',[.9,1],[25,38],4,600,4.4,'calm','bottom','glow squidb',0,0,'blob',['#f5b3b5','#ffdcd9','#dd8c93','#c9727c'],'none','Được bầu là loài xấu nhất thế giới. Nó biết, và nó buồn.'],
['can','Cá cần câu',2,[5,6],'deep',[.6,1],[30,100],25,1650,6,'fake','still','glow',0,0,'angler',['#4a3a5c','#8b7299','#2f2440','#9dffea'],'warts','Nó cũng đi câu. Hôm nay hai đồng nghiệp gặp nhau.'],
['mucma','Mực ma',2,[5,6],'deep',[.3,.7],[60,150],30,1750,6.2,'ink','move','glow squidb','night',0,'squid',['#7a2f5e','#c56b9b','#4e1a3d','#ff8ac8'],'lights','Mắt lớn nhất thế giới động vật so với thân mình.'],
['dumbo','Bạch tuộc tai voi',2,[5],'deep',[.7,1],[20,60],6,1600,5.2,'ink','still','glow algae',0,0,'dumbo',['#ff9ebb','#ffe2ea','#ff7fa5','#ffd0de'],'none','Vẫy tai mà bơi. Các nhà nghiên cứu đều mềm lòng.'],
['cheo','Cá mái chèo',3,[5],'deep',[.3,.8],[400,1100],270,4900,7,'zig','still','glow algae',0,0,'ribbon',['#cfdbe6','#f5fafc','#ff4d5e','#7d8fa3'],'spots','Dài mười một mét. Nguồn gốc của mọi chuyện rồng biển.'],
['vaytay','Cá vây tay',3,[5],'deep',[.8,1],[110,200],95,5400,6.6,'dive','bottom','squidb glow','night',0,'coela',['#3f5f8a','#a9c3df','#2b4467','#dfeaf5'],'spots','Tuyệt chủng 66 triệu năm trước. Nó không đồng ý.'],
['voisang','Cá Voi Phát Sáng',4,[5],'myth',[.2,.6],[600,1200],14000,26000,8.6,'heavy','still','golden glow','night',0,'whale',['#1f3a7a','#7ff0ff','#2f5fc0','#7ffcff'],'stars','Bài hát của nó làm nước biển phát quang.'],

['xuong','Cá xương ma',0,[6],'deep',[.2,.7],[30,70],2,900,6.2,'zig','any','glow blood',0,0,'bone',['#e9f2e6','#ffffff','#b9cbbd','#5e7a6b'],'none','Chỉ còn xương nhưng vẫn đói.'],
['bongt','Lươn bóng tối',1,[6],'deep',[.5,.9],[150,350],50,1350,7.4,'roll','bottom','glow blood',0,0,'eel',['#2a1f45','#6d56a3','#8f6cff','#b69bff'],'lights','Khoảng tối giữa hai tia đèn, nếu bạn nhìn đủ lâu.'],
['suah','Sứa hư không',2,[6,7],'deep',[.2,.6],[60,200],20,3600,7.2,'shock','still','glow',0,0,'jelly',['#7a3cff','#e0c9ff','#ff5fd2','#ffffff'],'glow','Bên trong nó có thể thấy những vì sao.'],
['tomp','Tôm pha lê',2,[6],'shell',[.9,1],[20,45],3,3500,7,'dart','bottom','glow algae',0,0,'lobster',['#8ff5ff','#ffffff','#ff7fd0','#ffffff'],'crystal','Vỏ bằng khoáng chất hiếm, kêu leng keng khi bước.'],
['yeu','Cá mập yêu tinh',3,[6],'pred',[.5,.9],[250,420],220,9800,9,'fake','move','blood',0,0,'goblin',['#e5a5ab','#ffe3e0','#b8747f','#a35d69'],'none','Hàm bắn ra như lò xo. Trông vậy chứ hay cười.'],
['mat','Cá Nghìn Mắt',3,[6],'myth',[.4,.8],[80,160],40,10500,9.2,'zig','still','glow myth','night',0,'grouper',['#41225e','#8c5bb3','#ff4d8d','#ffe14d'],'eyes','Nó nhìn thấy bạn trước khi bạn nghĩ đến nó.'],
['dongho','Cá Đồng Hồ',6,[6],'myth',[.3,.7],[45,50],8,58000,9.6,'dart','still','myth golden','mid','fog','clock',['#e0b04a','#fff2cc','#9b6b1f','#3a2508'],'none','Kim của nó quay ngược. Chỉ hiện khi thời gian bị sương mù che lấp.'],
['codai','Cá Voi Cổ Đại',5,[6],'myth',[.6,1],[1200,1800],52000,72000,12,'heavy','move','myth blood',0,0,'whale',['#4c5a4a','#c9cfa8','#33402f','#8fa37a'],'scars','Đã thức từ trước khi có con người. Bạn làm nó tò mò.'],

['phale','Cá Mây Trời',0,[7],'myth',[.05,.6],[30,60],1,2100,8.4,'dart','any','glow algae',0,0,'flying',['#c9b8ff','#ffffff','#ffd6f5','#ffffff'],'back','Nơi đây mặt biển và bầu trời đã quên ranh giới.'],
['rongb','Cá Rồng Biển Lá',2,[7],'myth',[.3,.7],[40,80],3,6200,9,'zig','still','algae myth',0,0,'seahorse',['#7fd86b','#fff7a8','#ffb347','#ff6fa3'],'leaf','Mỗi chiếc lá trên mình là một lời tiên tri.'],
['phuong','Cá Phượng Hoàng',3,[7],'myth',[.1,.5],[70,150],18,16500,10.5,'jump','move','myth lure','dusk',0,'betta',['#ff4b2b','#ffe08a','#ffb300','#ffef9f'],'flame','Rơi xuống biển lúc hoàng hôn, mọc lại lúc bình minh.'],
['nganha','Cá Ngân Hà',4,[7],'myth',[.3,.8],[150,300],120,42000,12,'zig','still','myth golden','night','clear','betta',['#1b1f5e','#8f7bff','#5b3fd6','#ffffff'],'stars','Cả một dải thiên hà bơi lặng lẽ dưới đáy thuyền.'],
['kimquy','Thần Kim Quy',5,[7],'myth',[.7,1],[300,500],4000,0,13,'heavy','bottom','myth','dawn',0,'turtle',['#e3b23c','#fff3c4','#b8862b','#7a4e12'],'none','Đến đòi lại thanh gươm. Hãy trả ngài về với biển.',{prot:1}],
['hoarong','Cá Chép Hóa Rồng',5,[7],'myth',[0,.4],[200,400],300,115000,14,'jump','top','myth golden',0,'rain','dragonkoi',['#ff3d3d','#ffe9a8','#ffb300','#fff5cf'],'koi','Vượt vũ môn thành công 99 lần. Lần thứ 100 gặp bạn.'],
['nhat','Cá Nhật Thực',6,[7],'myth',[.4,.8],[90,140],66,190000,15,'fake','still','myth','mid',0,'sun',['#15121f','#3a2a4a','#ff7a1a','#ffb84d'],'eclipse','Khi nó mở mắt, mặt trời nhắm lại.'],
];
const FISH = {}, FISH_LIST = FISH_RAW.map((r,i)=>{
  const [id,name,rar,reg,cat,dep,cm,kg,price,diff,beh,bite,baits,time,wx,shape,col,pat,desc,ex]=r;
  return FISH[id]=Object.assign({id,name,rar,reg,cat,dep,cm,kg,price,diff,beh,bite,baits:baits.split(' '),time:time||null,wx:wx||null,shape,col,pat,desc,i},ex||{});
});
const BOSSES = {
  shark:{name:'Vua Hàm Bão Tố',reg:3,lv:9,hp:100,rew:14000,xp:900,relic:'rang',desc:'Cá mập khổng lồ. Giáp dày, mũi cứng, nhưng không biết phanh.',how:'Dụ nó lao vào cột đá. Khi nó choáng, bắn lao hết cỡ.',col:['#5d7482','#f2f6f7','#3f5461','#c94a4a']},
  kraken:{name:'Mực Khổng Lồ Kraken',reg:5,lv:16,hp:100,rew:70000,xp:3000,relic:'xucTu',desc:'Sáu xúc tu, một con mắt, không chút kiên nhẫn.',how:'Tránh cú quật, bắn đứt xúc tu khi nó nằm trên mặt nước. Sau đó nhắm vào mắt đang mở.',col:['#a8324e','#ffb9a8','#7a1f3a','#ffd84d']},
  dragon:{name:'Hải Long Thái Cổ',reg:6,lv:20,hp:100,rew:180000,xp:6000,relic:'vayRong',desc:'Rồng biển cuộn quanh vực thẳm. Lao thường không xuyên nổi vảy.',how:'Nhặt đủ 3 long châu để nạp sét vào lao, rồi mới bắn.',col:['#1fa58c','#ffe9a8','#0f6b66','#ff6a3d']},
  levi:{name:'Leviathan',reg:7,lv:24,hp:100,rew:600000,xp:15000,relic:'timBien',desc:'Biển không chứa nó. Nó chứa biển.',how:'Lách qua khe sóng âm, bắn ba hạch sáng lúc nó hút nước, rồi câu nó lên bằng chính cần của bạn.',col:['#2b2a6b','#c8c2ff','#17164a','#7ffcff']},
};

const REG = [
 {id:0,n:'Bến Cảng Bình Minh',s:'Vùng nước lặng quê nhà',lv:1,fee:0,sea:0,dist:0,deep:40,danger:0,res:'go',wx:{clear:5,cloud:3,rain:2,fog:.6},
  c:{sea:'#1fa7b8',sea2:'#148a9f',foam:'#d9fff6',top:'#5fd4d6',bot:'#0c5a78',land:'#7cc25a',sand:'#f6dfa4',sky:['#8fe0f2','#fff1c9']},haz:{rock:7},prop:'palm',boss:null},
 {id:1,n:'Vịnh Nhiệt Đới',s:'Nắng vàng, đảo dừa, cá dữ hơn',lv:3,fee:180,sea:0,dist:7,deep:80,danger:1,res:'dua',wx:{clear:6,cloud:2,rain:3,storm:.4},
  c:{sea:'#12b5a6',sea2:'#0b9190',foam:'#e6fff2',top:'#4fe3cf',bot:'#07546b',land:'#58b84a',sand:'#ffe8ad',sky:['#6fdcf5','#ffe9b0']},haz:{rock:9,whirl:1},prop:'palm'},
 {id:2,n:'Rạn San Hô Cầu Vồng',s:'Mê cung san hô, cá cảnh đắt giá',lv:5,fee:900,sea:1,dist:12,deep:60,danger:1,res:'sanho',wx:{clear:5,cloud:2,rain:3,fog:.5},
  c:{sea:'#18b9cf',sea2:'#1590bb',foam:'#fff0fb',top:'#6ff0ea',bot:'#134a86',land:'#ff9f8a',sand:'#ffe3d0',sky:['#8fe6ff','#ffd9e6']},haz:{rock:18},prop:'coral'},
 {id:3,n:'Biển Bão Gầm',s:'Sét, lốc và những kẻ săn mồi',lv:8,fee:4000,sea:2,dist:19,deep:200,danger:3,res:'set',wx:{storm:5,rain:4,cloud:2,clear:.8},
  c:{sea:'#34677f',sea2:'#26506a',foam:'#dbe9ee',top:'#4f8ca3',bot:'#0f2438',land:'#6b7a72',sand:'#a8a596',sky:['#5b7488','#a9b7b4']},haz:{rock:10,strike:1,whirl:2},prop:'crag',boss:'shark'},
 {id:4,n:'Biển Băng Vĩnh Cửu',s:'Núi băng trôi và cực quang',lv:11,fee:14000,sea:3,dist:26,deep:260,danger:3,res:'bang',wx:{clear:3,cloud:3,fog:3,storm:1},
  c:{sea:'#4aa3c9',sea2:'#3585b1',foam:'#ffffff',top:'#8fd6ee',bot:'#143b66',land:'#f3fbff',sand:'#cfeaf6',sky:['#a9dcf2','#f4e9ff']},haz:{ice:16},prop:'ice'},
 {id:5,n:'Biển Sâu Thăm Thẳm',s:'Nơi ánh sáng bỏ cuộc',lv:15,fee:45000,sea:3,dist:34,deep:1200,danger:4,res:'mangan',wx:{clear:3,cloud:3,fog:2,storm:2},
  c:{sea:'#1c4f8f',sea2:'#153d74',foam:'#bfe0ff',top:'#2f6fb8',bot:'#060f2b',land:'#4b5f7f',sand:'#7f90a8',sky:['#5f8fc9','#d6d9f2']},haz:{rock:6,whirl:5},prop:'crag',boss:'kraken'},
 {id:6,n:'Vực Thẳm Câm Lặng',s:'Bóng tối có răng',lv:19,fee:130000,sea:4,dist:43,deep:6000,danger:5,res:'hac',wx:{fog:5,cloud:3,storm:2},
  c:{sea:'#2a2360',sea2:'#1f1a4b',foam:'#cdb8ff',top:'#46388f',bot:'#07051a',land:'#3a2f57',sand:'#5a4b80',sky:['#4b3f86','#a88fc9']},haz:{rock:9,strike:2,whirl:3},dark:1,prop:'spire',boss:'dragon'},
 {id:7,n:'Biển Huyền Thoại',s:'Ngoài rìa mọi tấm hải đồ',lv:23,fee:0,sea:5,dist:54,deep:9999,danger:5,res:'le',wx:{clear:4,rain:2,fog:2,storm:1},
  c:{sea:'#7a5fd0',sea2:'#5f49b8',foam:'#fff0ff',top:'#b48cff',bot:'#1b1250',land:'#ff9fd0',sand:'#ffe6a8',sky:['#b79bff','#ffd1e8']},haz:{rock:7,strike:3,whirl:3},prop:'myth',boss:'levi'},
];
const RES = {go:['Gỗ lũa','#a9743c'],dua:['Sợi dừa','#c9a25a'],sanho:['San hô đỏ','#ff6f61'],set:['Tinh thể sét','#ffe14d'],bang:['Lõi băng','#aeeaff'],mangan:['Quặng mangan','#7d8fb3'],hac:['Hắc tinh thạch','#7a4cff'],le:['Lệ Hải Thần','#ff9fe0']};
const BAIT = {
 worm:{n:'Giun biển',p:2,at:['small','meat'],luck:0,c:'#e0777d',d:'Rẻ, cá nhỏ mê.'},
 shrimp:{n:'Tôm tươi',p:5,at:['meat','pred','small'],luck:.05,c:'#ff9d76',d:'Đa dụng, hợp cá thịt.',q:1},
 squidb:{n:'Mực cắt khúc',p:10,at:['pred','shell','meat'],luck:.1,c:'#ffd0c2',d:'Mùi nồng, hợp cá đáy và giáp xác.',q:3},
 algae:{n:'Tảo thơm',p:12,at:['reef','shell'],luck:.1,c:'#5fcf80',d:'Cá cảnh khó cưỡng lại.',q:4},
 lure:{n:'Mồi giả bạc',p:18,at:['pred','meat'],luck:.15,c:'#cfe3ee',d:'Phải di chuyển liên tục mới hiệu quả.',q:5},
 blood:{n:'Mồi huyết',p:55,at:['pred'],luck:.3,c:'#c0263c',d:'Gọi những kẻ săn mồi lớn.',q:8},
 glow:{n:'Mồi phát quang',p:70,at:['deep'],luck:.3,c:'#7ffcff',d:'Thứ duy nhất nhìn thấy dưới biển sâu.',q:9},
 golden:{n:'Mồi vàng',p:380,at:['myth','reef','meat'],luck:1.3,c:'#ffc93c',d:'Tăng mạnh cơ hội gặp cá quý.',q:6},
 myth:{n:'Ngọc Long Vương',p:4200,at:['myth'],luck:2.2,c:'#ff6fe0',d:'Mồi của những sinh vật không có trong sách.',q:13},
};
const RODS = [
 {n:'Cần tre của ông',pow:1,ctl:0,luck:0,p:0},
 {n:'Cần gỗ sồi',pow:1.7,ctl:.03,luck:.05,p:160,r:{go:2},skill:'giat'},
 {n:'Cần sợi thủy tinh',pow:2.7,ctl:.05,luck:.12,p:1100,r:{dua:4}},
 {n:'Cần carbon',pow:4.2,ctl:.07,luck:.22,p:5200,r:{sanho:5},skill:'neo'},
 {n:'Cần Thiên Lôi',pow:6.2,ctl:.09,luck:.35,p:21000,r:{set:6}},
 {n:'Cần Hàn Băng',pow:8.8,ctl:.11,luck:.5,p:68000,r:{bang:8},skill:'bang'},
 {n:'Cần Vực Thẳm',pow:12,ctl:.13,luck:.7,p:190000,r:{hac:8}},
 {n:'Cần Hải Thần',pow:16,ctl:.16,luck:1,p:480000,r:{le:8},skill:'than'},
];
const SKILL = {
 giat:{n:'Giật mạnh',k:'Q',cd:9,d:'Rút ngay một phần thể lực của cá.'},
 neo:{n:'Neo dây',k:'W',cd:16,d:'3 giây dây không thể hỏng.'},
 bang:{n:'Đóng băng',k:'E',cd:24,d:'Cá đứng hình 2,5 giây.'},
 than:{n:'Triều Thần',k:'R',cd:38,d:'Sóng đẩy cá lên gần thuyền và hồi dây.'},
};
const LINES = [
 {n:'Dây gai cũ',str:1,wear:1,p:0},{n:'Dây nylon',str:1.8,wear:.9,p:110},{n:'Dây bện dừa',str:2.9,wear:.8,p:750,r:{dua:3}},
 {n:'Dây fluorocarbon',str:4.5,wear:.7,p:3400,r:{sanho:4}},{n:'Dây thép bện',str:6.8,wear:.58,p:13500,r:{set:4}},{n:'Dây tơ băng',str:9.6,wear:.46,p:46000,r:{bang:6}},
 {n:'Dây hắc tinh',str:13,wear:.36,p:140000,r:{hac:6}},{n:'Dây râu Hải Thần',str:17.5,wear:.25,p:360000,r:{le:6}},
];
const BOATS = [
 {n:'Thuyền gỗ của ông',spd:150,cap:12,fuel:42,hp:60,storm:0,sea:0,crew:0,p:0,c:['#a86b3c','#d9a066','#e9e2cf','#d94f3d'],len:62,d:'Cũ, dột, nhưng là cả gia tài.'},
 {n:'Xuồng Hải Âu',spd:185,cap:20,fuel:62,hp:100,storm:.15,sea:1,crew:1,p:850,c:['#2f8f9d','#e8d3a4','#fdf6e6','#ff6b4a'],len:74,d:'Nhanh nhẹn, vượt được sóng rạn.'},
 {n:'Tàu lưới Bão Biển',spd:200,cap:30,fuel:90,hp:170,storm:.4,sea:2,crew:2,p:4800,c:['#c8402f','#d9b27a','#fff3df','#2d4a5e'],len:88,d:'Mũi cao, thân thép, không ngại bão.'},
 {n:'Tàu phá băng Bắc Đẩu',spd:215,cap:42,fuel:125,hp:270,storm:.55,sea:3,crew:3,p:24000,c:['#e8702a','#c9b79a','#ffffff','#1f3a56'],len:100,d:'Nghiền băng như nhai đá bào.'},
 {n:'Tàu thám hiểm Hải Uyên',spd:240,cap:56,fuel:165,hp:400,storm:.7,sea:4,crew:4,p:115000,c:['#273b6b','#b8c3d9','#eef3fa','#ffd23f'],len:112,d:'Trang bị cho những nơi không có trên hải đồ.'},
 {n:'Kỳ hạm Long Vương',spd:275,cap:80,fuel:230,hp:620,storm:.85,sea:5,crew:5,p:420000,c:['#8f1f3f','#e6b85c','#fff4dd','#ffcf3f'],len:126,d:'Đầu rồng, buồm vàng. Biển phải tự rẽ lối.'},
];
const UP = { /* nâng cấp cộng dồn, áp dụng cho mọi thuyền */
 engine:{n:'Động cơ',ic:'engine',max:6,d:'+7% tốc độ mỗi cấp',p:[220,1300,6500,26000,90000,260000],r:['go','dua','set','bang','mangan','hac']},
 tank:{n:'Bình nhiên liệu',ic:'fuel',max:6,d:'+15% tầm hoạt động mỗi cấp',p:[160,950,4800,19000,70000,200000],r:['go','dua','sanho','bang','mangan','hac']},
 hull:{n:'Giáp thân',ic:'shield',max:6,d:'+18% độ bền và chống bão',p:[200,1200,6000,24000,85000,240000],r:['go','sanho','set','bang','mangan','hac']},
 radar:{n:'Radar',ic:'radar',max:5,d:'',p:[240,1500,8500,42000,150000],r:['go','dua','set','mangan','hac'],lv:['Chưa có radar','Dò đàn cá','Nhìn rõ loài và độ hiếm','Dò kho báu, tàu đắm','Dò sự kiện, sinh vật huyền thoại','Quét toàn vùng, hồi cực nhanh']},
 hold:{n:'Khoang lạnh',ic:'crate',max:6,d:'',p:[140,850,4200,17000,62000,180000],r:['go','dua','sanho','bang','bang','mangan'],lv:['Sọt tre','+4 chỗ, giảm 20% hao tươi','+8 chỗ, giảm 40% hao tươi','+13 chỗ, giảm 60% hao tươi','+19 chỗ, giảm 75% hao tươi','+26 chỗ, giảm 90% hao tươi','+35 chỗ, cá luôn tươi']},
 harpoon:{n:'Súng lao',ic:'harpoon',max:5,d:'+35% sát thương lên boss và cướp biển',p:[500,3500,16000,60000,180000],r:['go','sanho','set','mangan','hac']},
};
const PORT = {
 shop:{n:'Cửa hàng cá',max:5,p:[600,4000,18000,75000,260000],d:'+6% giá bán mỗi cấp. Từ cấp 2 bán thêm mồi hiếm.'},
 pier:{n:'Cầu cảng',max:5,p:[500,3500,16000,65000,220000],d:'+1 đơn hàng và +1 chỗ đội tàu mỗi cấp.'},
 ware:{n:'Kho lạnh cảng',max:5,p:[300,2200,10000,42000,150000],d:'+20 chỗ kho cảng mỗi cấp. Cá trong kho không mất độ tươi.'},
 aqua:{n:'Thủy cung',max:5,p:[900,5000,22000,85000,280000],d:'+4 bể trưng bày mỗi cấp. Bán vé mỗi ngày.'},
};
const NPC = {
 tu:{n:'Bà Tư Cảng',r:'Chủ cảng',skin:'#e8b58c',hair:'#e9e4da',hat:'nonla',top:'#8a4fa3',ex:'smile'},
 ba:{n:'Cô Ba Lái',r:'Thương lái',skin:'#f1c29b',hair:'#2a1b18',hat:'scarf',top:'#ff6b4a',ex:'wink'},
 lam:{n:'Tiến sĩ Lam',r:'Nhà nghiên cứu đại dương',skin:'#f3cba8',hair:'#3a4a7a',hat:'glasses',top:'#ffffff',ex:'smile'},
 bay:{n:'Chú Bảy Búa',r:'Thợ máy',skin:'#c98f63',hair:'#333',hat:'cap',top:'#3f6fb0',ex:'grin',beard:1},
 mai:{n:'Mai Phong',r:'Nhà thám hiểm',skin:'#d9a273',hair:'#8a3f1f',hat:'band',top:'#2f7f5f',ex:'grin'},
 jack:{n:'Hai Chột',r:'Thợ săn kho báu',skin:'#d29b70',hair:'#1f1f1f',hat:'pirate',top:'#7a2238',ex:'patch',beard:1},
 ghost:{n:'Thuyền trưởng Vô Danh',r:'???',skin:'#a9d9cf',hair:'#e6fff8',hat:'pirate',top:'#3a5f66',ex:'smile',beard:1},
 merch:{n:'Lái buôn Phù Sa',r:'Thương nhân đặc biệt',skin:'#b97b52',hair:'#1b1b1b',hat:'turban',top:'#c9912f',ex:'wink',beard:1},
};
const CREW = {
 ti:{n:'Tí Lực Sĩ',p:400,w:15,d:'+15% lực kéo',skin:'#d9a273',hair:'#222',hat:'band',top:'#ff6b4a',ex:'grin'},
 lan:{n:'Lan Đầu Bếp',p:900,w:25,d:'Cá giảm tươi chậm một nửa',skin:'#f1c29b',hair:'#5a2f1f',hat:'chef',top:'#ffffff',ex:'smile'},
 nam:{n:'Ông Năm Hoa Tiêu',p:2200,w:45,d:'+15% tốc độ, −25% nhiên liệu',skin:'#c98f63',hair:'#ddd',hat:'cap',top:'#2d4a5e',ex:'smile',beard:1},
 minh:{n:'Minh Tai Dơi',p:5000,w:90,d:'Radar rộng hơn và hồi nhanh gấp đôi',skin:'#f3cba8',hair:'#1f2a44',hat:'glasses',top:'#19a7a0',ex:'smile'},
 ha:{n:'Hà Xạ Thủ',p:12000,w:200,d:'+50% sát thương súng lao',skin:'#e8b58c',hair:'#7a1f3a',hat:'scarf',top:'#30364f',ex:'wink'},
 boi:{n:'Thầy Bói Biển',p:30000,w:450,d:'+35% may mắn gặp cá hiếm',skin:'#b97b52',hair:'#eee',hat:'turban',top:'#6b3fa0',ex:'patch',beard:1},
};
const RELIC = {
 laban:{n:'La bàn không kim',d:'−20% nhiên liệu'},chuong:{n:'Chuông tàu Hải Đăng',d:'Hồi 10% thân tàu mỗi 20 giây'},guong:{n:'Gương nàng tiên cá',d:'+15% may mắn'},
 tuong:{n:'Tượng ngư ông',d:'+10% giá bán'},khoa:{n:'Chìa khóa san hô',d:'Rương báu cho thêm 40%'},kinh:{n:'Kính thuyền trưởng',d:'Cửa sổ giật cần rộng hơn 25%'},
 dongt:{n:'Trống đồng biển',d:'+20% kinh nghiệm'},binh:{n:'Bình giữ triều',d:'Hệ sinh thái hồi nhanh gấp đôi'},
 rang:{n:'Răng Vua Hàm',d:'+10% lực kéo. Mảnh hải đồ cổ thứ nhất'},xucTu:{n:'Giác Kraken',d:'Dây bền hơn 15%. Mảnh hải đồ cổ thứ hai'},vayRong:{n:'Vảy Hải Long',d:'−25% sát thương lên tàu. Mảnh hải đồ cổ thứ ba'},timBien:{n:'Trái Tim Đại Dương',d:'+50% may mắn. Biển công nhận bạn'},
};
const CLIENT = {
 rest:{n:'Nhà hàng Sóng Vỗ',s:'Nhà hàng',d:'Cần cá tươi, giao nhanh',c:'#ff6b4a'},
 trader:{n:'Vựa cá Cô Ba',s:'Thương lái',d:'Mua số lượng lớn',c:'#19a7a0'},
 coll:{n:'Hội Sưu Tầm Vảy Bạc',s:'Nhà sưu tập',d:'Cá đẹp, cá to',c:'#8a5cff'},
 exo:{n:'Thương hội Minh Châu',s:'Thương nhân quý hiếm',d:'Chỉ nhận Sử thi trở lên',c:'#e0a100'},
 lab:{n:'Viện Hải Dương Lam',s:'Viện nghiên cứu',d:'Mẫu vật theo giờ và vùng',c:'#2f7fe0'},
};
const RANKS=[[0,'Ngư dân nghèo'],[40,'Thợ câu có nghề'],[120,'Chủ thuyền'],[280,'Lái cá có tiếng'],[600,'Nhà buôn hải sản'],[1200,'Chủ vựa vùng duyên hải'],[2200,'Đại gia đội tàu'],[3800,'Ông trùm đại dương'],[6000,'Hoàng đế biển cả']];

/* Nhiệm vụ chính. goal: s = bộ đếm (tính từ lúc nhận), f = giá trị tuyệt đối */
const QUEST = [
 {who:'tu',t:'Di sản của ông',say:['Con về rồi à? Ông con để lại chiếc thuyền gỗ ngoài kia. Dột một chút, nhưng nó từng thấy những thứ không ai tin.','Ra khơi thử đi. Tìm vùng nước có bóng cá, thả câu, đợi nó cắn thật mạnh rồi hãy giật.'],hint:'Ra khơi, lại gần bóng cá và thả câu. Bắt 1 con.',goal:{s:'caught',n:1},rew:{m:30,bait:['worm',10]}},
 {who:'tu',t:'Mẻ cá đầu tiên',say:['Tốt! Tay con giống hệt ông. Bắt thêm vài con rồi mang ra chợ bán.','Giá chợ lên xuống từng ngày, đừng bán khi người ta đang chê.'],hint:'Bán 4 con cá ở Chợ cá.',goal:{s:'sold',n:4},rew:{m:60,res:['go',2]},open:'Chợ cá'},
 {who:'bay',t:'Cần mới, đời mới',say:['Cái cần tre đó á? Tao xỉa răng còn ngại gãy.','Mang tiền với ít gỗ lũa trôi ngoài biển về đây, tao làm cho cây cần đàng hoàng.'],hint:'Nâng cấp cần câu tại Xưởng.',goal:{f:'rod',n:1},rew:{m:60,bait:['shrimp',12]},open:'Xưởng nâng cấp'},
 {who:'ba',t:'Khách quen đầu tiên',say:['Nghe nói có tay câu mới. Chị có khách đang cần hàng, trả hơn giá chợ nhiều.','Xem bảng đơn hàng, giao đúng loại đúng hạn là có tiền lẫn tiếng.'],hint:'Hoàn thành 1 đơn hàng.',goal:{s:'orders',n:1},rew:{m:120,bait:['shrimp',10]},open:'Đơn hàng'},
 {who:'mai',t:'Qua khỏi ngọn hải đăng',say:['Cậu chỉ loanh quanh cửa cảng thôi sao? Ngoài kia là Vịnh Nhiệt Đới.','Mua giấy phép ở hải đồ rồi đi với tôi. Nhớ nhìn đồng hồ nhiên liệu.'],hint:'Mở Hải đồ và tới Vịnh Nhiệt Đới (cấp 3).',goal:{f:'reg1',n:1},rew:{m:150,bait:['squidb',8]},open:'Hải đồ'},
 {who:'lam',t:'Cuốn sổ của Tiến sĩ',say:['Chào anh! Tôi đang lập bách khoa sinh vật biển, mà tôi say sóng...','Anh ghi nhận giúp 10 loài nhé. Tôi tặng anh chiếc radar tự chế.'],hint:'Ghi nhận 10 loài vào Bách khoa.',goal:{f:'dex',n:10},rew:{m:200,up:'radar'},open:'Radar'},
 {who:'jack',t:'Thứ nằm dưới đáy',say:['Suỵt. Ông mày từng vớt được rương vàng, có biết không?','Tìm bóng xác tàu dưới nước rồi thả móc xuống. Coi chừng sứa.'],hint:'Trục vớt 1 xác tàu hoặc rương báu.',goal:{s:'salvage',n:1},rew:{m:300,map:1},open:'Bản đồ kho báu'},
 {who:'bay',t:'Tạm biệt chiếc thuyền dột',say:['Cái thuyền gỗ để tao treo lên làm kỷ niệm. Mày cần con tàu thật.','Đóng xong tao giới thiệu cho mấy đứa thuyền viên.'],hint:'Mua Xuồng Hải Âu tại Xưởng tàu.',goal:{f:'boats',n:2},rew:{m:200,bait:['algae',10]},open:'Quán thuyền viên'},
 {who:'lam',t:'Sắc màu của rạn',say:['Rạn San Hô Cầu Vồng! Tôi mơ về nó từ bé.','Hãy bắt 3 loài hiếm trở lên. Tôi sẽ xin phép mở thủy cung ở cảng để mọi người cùng xem.'],hint:'Tới Rạn San Hô và bắt 3 con Hiếm trở lên.',goal:{s:'rare',n:3},rew:{m:900,port:'aqua'},open:'Thủy cung'},
 {who:'mai',t:'Trong lòng bão',say:['Có một nơi sét đánh không ngừng. Người ta tránh, còn cá lớn thì tụ về.','Bắt cho tôi 5 con giữa mưa hoặc bão. Đừng dừng thuyền trong vòng tròn sáng.'],hint:'Bắt 5 con khi trời mưa hoặc bão tại Biển Bão Gầm.',goal:{s:'stormcatch',n:5},rew:{m:2500,bait:['blood',8]}},
 {who:'jack',t:'Vua Hàm Bão Tố',say:['Nó là đứa lấy con mắt của tao.','Tìm vùng nước đỏ xoáy ở Biển Bão. Nó khỏe nhưng ngu: dụ nó đâm vào đá!'],hint:'Đánh bại Vua Hàm ở Biển Bão Gầm (cấp 9, nên có súng lao).',goal:{f:'boss_shark',n:1},rew:{m:4000,map:1},open:'Đội tàu'},
 {who:'lam',t:'Thư gửi từ băng',say:['Phía bắc có những loài mà máu không đóng băng. Khoa học cần chúng!','Ghi nhận 5 loài ở Biển Băng giúp tôi.'],hint:'Ghi nhận 5 loài của Biển Băng Vĩnh Cửu.',goal:{f:'dexreg4',n:5},rew:{m:9000,bait:['glow',12]}},
 {who:'ba',t:'Từ sạp cá thành cảng cá',say:['Em biết không, khách nước ngoài hỏi tên cảng mình rồi đó.','Nâng cấp cảng cho ra dáng đi. Hàng xịn mà bến ọp ẹp thì ai tin.'],hint:'Tổng cấp công trình cảng đạt 7.',goal:{f:'portlv',n:7},rew:{m:12000,bait:['golden',4]}},
 {who:'mai',t:'Con mắt dưới vực',say:['Các thủy thủ kể rằng ở Biển Sâu, có thứ gì đó đang nhìn lên.','Mảnh hải đồ cổ thứ hai nằm trong tay nó. Tám cánh tay thì đúng hơn.'],hint:'Đánh bại Kraken ở Biển Sâu (cấp 16).',goal:{f:'boss_kraken',n:1},rew:{m:30000,bait:['myth',1]}},
 {who:'tu',t:'Lời ông để lại',say:['Đến lúc con cần biết rồi. Ông con không mất tích vì bão. Ông đi tìm Biển Huyền Thoại.','Muốn đi theo, con phải là người đã nhìn tận mắt một sinh vật huyền thoại.'],hint:'Bắt 1 sinh vật Huyền thoại trở lên.',goal:{f:'legend',n:1},rew:{m:40000,bait:['golden',5]}},
 {who:'jack',t:'Hải Long Thái Cổ',say:['Mảnh cuối cùng. Con rồng ở Vực Thẳm. Lao thường gãy hết trên vảy nó.','Nhưng nó làm rơi long châu. Ba viên là đủ gọi sét.'],hint:'Đánh bại Hải Long ở Vực Thẳm (cấp 20).',goal:{f:'boss_dragon',n:1},rew:{m:90000,bait:['myth',2]}},
 {who:'mai',t:'Ngoài rìa hải đồ',say:['Ba mảnh ghép lại... Nhìn này. Có một vùng biển thứ tám.','Tôi đi khắp nơi rồi mà tay vẫn run. Đi thôi.'],hint:'Tới Biển Huyền Thoại (cấp 23, Kỳ hạm Long Vương).',goal:{f:'reg7',n:1},rew:{m:100000,bait:['myth',2]}},
 {who:'ghost',t:'Người đi trước',say:['...Cháu có đôi mắt của bà nhà ta. Vậy là chiếc thuyền gỗ vẫn nổi được.','Ta ở lại đây canh nó. Leviathan. Giúp ta khép câu chuyện này lại đi, cháu.'],hint:'Chinh phục Leviathan (cấp 24).',goal:{f:'boss_levi',n:1},rew:{m:300000}},
 {who:'tu',t:'Đế chế đại dương',say:['Con đã làm được điều ông con không làm được: đi tới tận cùng, và quay về.','Giờ thì xây nên đế chế của con đi. Bà chờ xem.'],hint:'Tổng thu 3.000.000 xu và ghi nhận 60 loài.',goal:{f:'empire',n:2},rew:{m:1000000}},
];
/* Nhiệm vụ riêng của từng vùng biển */
const SIDE = [
 {id:'s0',reg:0,who:'tu',t:'Ánh đèn của bà',d:'Bà Tư thèm mực nướng. Bắt 3 con Mực ống vào ban đêm.',goal:{s:'c_muc',n:3},rew:{m:180,bait:['squidb',8]}},
 {id:'s0b',reg:0,who:'lam',t:'Vịnh sạch',d:'Vớt 8 vật trôi nổi ở bất kỳ vùng nào.',goal:{s:'pick',n:8},rew:{m:150,res:['go',4]}},
 {id:'s1',reg:1,who:'ba',t:'Tiệc cưới bên vịnh',d:'Cần 3 con Cá hồng đỏ cho mâm cỗ.',goal:{s:'c_hong',n:3},rew:{m:450,bait:['shrimp',15]}},
 {id:'s2',reg:2,who:'lam',t:'Trả lại màu xanh',d:'Thả về biển 6 con cá để rạn san hô hồi sinh.',goal:{s:'released',n:6},rew:{m:900,bait:['golden',2]}},
 {id:'s3',reg:3,who:'bay',t:'Săn sét',d:'Tao cần tinh thể sét để thử máy. Vớt 6 viên ở Biển Bão.',goal:{s:'r_set',n:6},rew:{m:3500,res:['set',4]}},
 {id:'s4',reg:4,who:'mai',t:'Bữa tối ở Bắc Cực',d:'Bắt 2 con Cua hoàng đế.',goal:{s:'c_cuah',n:2},rew:{m:7500,bait:['blood',10]}},
 {id:'s5',reg:5,who:'lam',t:'Người bạn xấu xí',d:'Bắt 3 con Cá giọt nước. Chúng cần được yêu thương.',goal:{s:'c_giot',n:3},rew:{m:15000,bait:['glow',15]}},
 {id:'s6',reg:6,who:'jack',t:'Kho báu câm lặng',d:'Trục vớt 3 kho báu ở Vực Thẳm.',goal:{s:'salv6',n:3},rew:{m:60000,bait:['myth',2]}},
 {id:'s7',reg:7,who:'ghost',t:'Lời tiên tri của lá',d:'Bắt 3 Cá Rồng Biển Lá.',goal:{s:'c_rongb',n:3},rew:{m:120000,bait:['myth',3]}},
];
const ACH = [
 ['a1','Con cá đầu tiên','Bắt 1 con cá','caught',1,50],['a2','Tay câu chăm chỉ','Bắt 100 con cá','caught',100,1500],['a3','Bậc thầy cần câu','Bắt 500 con cá','caught',500,20000],
 ['a4','Lấp lánh','Bắt cá Hiếm đầu tiên','rareAll',1,150],['a5','Sử thi','Bắt 10 con Sử thi trở lên','epic',10,8000],['a6','Chạm vào huyền thoại','Bắt sinh vật Huyền thoại trở lên','legend',1,10000],
 ['a7','Bí mật của biển','Bắt một loài Bí mật','secret',1,20000],['a8','Nhà sưu tập','Ghi nhận 25 loài','dex',25,3000],['a9','Bách khoa sống','Ghi nhận 50 loài','dex',50,40000],['a10','Biển không còn bí mật','Ghi nhận toàn bộ loài','dex',FISH_LIST.length,1000000],
 ['a11','Nghìn xu đầu tay','Tổng thu 1.000 xu','earned',1000,100],['a12','Trăm nghìn','Tổng thu 100.000 xu','earned',100000,5000],['a13','Triệu phú','Tổng thu 1.000.000 xu','earned',1000000,50000],
 ['a14','Thuyền trưởng thực thụ','Sở hữu 3 con tàu','boats',3,2000],['a15','Kỳ hạm','Sở hữu Kỳ hạm Long Vương','flag',1,60000],['a16','Nhà thám hiểm','Mở 4 vùng biển','regions',4,2500],['a17','Khắp bốn bể','Mở toàn bộ vùng biển','regions',8,100000],
 ['a18','Thợ săn quái vật','Đánh bại một boss','bosses',1,8000],['a19','Kẻ diệt thần','Đánh bại cả 4 boss','bosses',4,300000],['a20','Mò vàng','Trục vớt 10 kho báu','salvage',10,6000],['a21','Bảo tàng gia đình','Có 6 di vật','relics',6,30000],
 ['a22','Uy tín vàng','Hoàn thành 25 đơn hàng','orders',25,12000],['a23','Bạn của biển','Thả 20 con cá','released',20,4000],['a24','Giật chuẩn','30 lần giật cần Hoàn hảo','perfect',30,3000],['a25','Xuyên bão','Bắt 20 con giữa mưa bão','stormcatch',20,7000],
 ['a26','Chủ hạm đội','Nhận hàng 10 chuyến đội tàu','fleetTrips',10,20000],['a27','Dọn cướp','Đánh chìm 3 tàu cướp biển','pirates',3,6000],['a28','Đại lực','Bắt cá nặng trên 1 tấn','ton',1,9000],
];
