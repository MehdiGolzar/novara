assert.equal(defaults.blocks.length,15);
assert.equal(Object.keys(kinds).length,16);
output('home',notice.innerHTML+head.innerHTML+app.innerHTML+foot.innerHTML+bar.innerHTML);
let cards=app.innerHTML.match(/<article /g).length;
assert(cards>10);assert(app.innerHTML.includes('heroControl'));
for(let i=0;i<3;i++){slides[0]=i;output('hero'+i,hero(active.blocks[0],0));output('note'+i,noteBar(active,i));output('entry'+i,noteFields(active.messages[i]))}
assert.equal(noteFields(announcements[0]).match(/data-field=/g).length,5);
assert(!hero({...active.blocks[0],autoSlide:false},0).includes('heroControl'));
assert.equal(intervals.filter(a=>a[1]===250).length,1);
let timer=intervals.find(a=>a[1]===250)[0];
let testFeature={dataset:{start:Date.now()-5010,slide:'2'},querySelector:()=>null,closest:()=>({dataset:{idx:'0'}})};
const move=moveHero;let slidesSeen=[];
moveHero=(i,k)=>slidesSeen.push(i);
document.querySelectorAll=sel=>sel.includes('feature')?[testFeature]:[];
timer();assert.deepEqual(slidesSeen,[0]);active.blocks[0].delay=25;timer();assert.deepEqual(slidesSeen,[0]);active.blocks[0].delay=5;pauses[0]=true;timer();assert.equal(slidesSeen.length,1);pauses={};moveHero=move;document.querySelectorAll=()=>[];
let sw=switchNote,seen=0;switchNote=()=>seen++;
document.querySelector=sel=>sel==='.noticeSkin'?{dataset:{start:Date.now()-6010,pause:'0'},querySelector:()=>null}:null;timer();assert.equal(seen,1);document.querySelector=()=>null;switchNote=sw;
for(let g=0;g<4;g++)output('menu'+g,menuPanel(g));
for(const b of branches){
 list(b.id);assert(poolNow().length>0);output('branch'+b.id,app.innerHTML);
 for(const id of poolNow())for(const k of keysFor(b.id))assert(values(id,k).length>0,'missing '+id+' '+k)
}
list(8);assert(facetKeys(poolNow()).includes('lining'));assert(!facetKeys(poolNow()).includes('hood'));
F={color:['خاکستری'],wear:['XL'],stock:true};assert(!accepts(1,F));F.wear=['L'];assert(accepts(1,F));
browse(9);assert.equal(F.color[0],'خاکستری');assert(facetKeys(poolNow()).includes('hood'));
browse(5);assert(!F.wear);assert(facetKeys(poolNow()).includes('shoe'));
list(17);F={battery:['۴۰ ساعت']};assert.deepEqual(poolNow().filter(i=>accepts(i,F)),[10]);filterPop();output('filters',dlg.innerHTML);dlg.close();
find('پالتو');assert.deepEqual(poolNow(),[1]);list(-2);assert.equal(poolNow().length,10);
for(let i=0;i<12;i++){
 product(i);output('detail'+i,app.innerHTML);assert(app.innerHTML.includes('class=score'));assert(app.innerHTML.includes(n(reviews[i].length)+' دیدگاه'));
}
const scoreBefore=JSON.stringify(scores);active.ratings=false;assert(!card(1).includes('class=score'));assert(!detail(1).includes('class=score'));assert(detail(1).includes('۳ دیدگاه'));active.ratings=true;assert.equal(JSON.stringify(scores),scoreBefore);
console.log('PASS home, timings, announcements, category tree, inherited filters, stock, scores & reviews');
go('account');output('phone',app.innerHTML);
get('identity').value='۰۹۱۲۱۲۳۴۵۶۷';authenticate(event);assert.equal(authStep,1);output('code',app.innerHTML);
get('secretCode').value='123';authenticate(event);assert(!logged);get('secretCode').value='۱۲۳۴۵۶';authenticate(event);assert(logged);
add(1,0,1);output('side',dlg.innerHTML);assert(dlg.innerHTML.includes('حذف از سبد'));qty('1-0-1',1);assert(!dlg.innerHTML.includes('حذف از سبد'));qty('1-0-1',-1);qty('1-0-1',-1);assert.equal(Object.keys(bag).length,0);
add(1,1,1);qty('1-1-1',1);add(2,1,0);go('cart');output('cart',app.innerHTML);
assert.equal(totals().due,11840);go('checkout');selectBalance(false);output('checkout',app.innerHTML);
sampleReceiver();get('rc_zip').value='123';finish(event);assert.equal(historyList.length,0);
get('rc_zip').value='۱۲۳۴۵۶۷۸۹۰';get('rc_first').value='A<B';
for(let p=0;p<6;p++){shipping=80;choosePayment(p);output('summary'+p,get('checkoutDetails').innerHTML);assert.equal(totals(p,80).due,2*unit(1,p)+unit(2,p)+80);assert.equal(get('rc_zip').value,'۱۲۳۴۵۶۷۸۹۰')}
assert.equal(totals(2,80).due,12440);assert.equal(totals(3,80).due,12240);
finish(event);assert.equal(historyList.length,1);assert(historyList[0].body.includes('تارا'));assert(!historyList[0].body.includes('A<B'));assert.equal(method,0);assert.equal(shipping,0);output('success',app.innerHTML);track();output('track',app.innerHTML);
console.log('PASS phone login, cart controls, validation, all six payment methods, delivery and demo order');
editBlock(0);output('heroEdit',dlg.innerHTML);assert(dlg.innerHTML.includes('slideDelay'));
let refresh=refreshStudio;refreshStudio=()=>{};toggleRatings();assert.equal(draft.ratings,false);assert.equal(active.ratings,true);undoLayout();assert(draft.ratings);assert(stored[key]);refreshStudio=refresh;
console.log('PASS hero editor, settings isolation, storage, undo');

assert.equal(linkFor(6),'product(0)');assert.equal(linkFor(18),'list(4)');assert.deepEqual(selected({...active.blocks[6],source:'17'}),[0,10]);
list(9);F={color:['قرمز'],stock:true};catalog();output('activeFacets',app.innerHTML);removeFilter('color',0);assert(!F.color);
add(0,0,0);go('cart');mini();qty('0-0-0',1);assert(app.innerHTML.includes('۶٬۴۸۰٬۰۰۰'));assert(dlg.innerHTML.includes('۶٬۴۸۰٬۰۰۰'));go('checkout');sampleReceiver();mini();qty('0-0-0',-1);assert(get('checkoutDetails').innerHTML.includes('۳٬۲۴۰٬۰۰۰'));qty('0-0-0',-1);assert.equal(page,'cart');assert(!dlg.open);
console.log('PASS subcategory destinations and sources, active filters and side cart synchronization');
let ref=refreshStudio;refreshStudio=()=>{};
editBlock(0);get('autoSlide').checked=false;get('slideDelay').value='13';get('blockTitle').value='نمونه';get('position').value='0';get('enabled').checked=true;get('device').value='both';get('audience').value='all';saveBlock(event);assert.equal(draft.blocks[0].delay,13);assert.equal(draft.blocks[0].autoSlide,false);
undoLayout();
let samples=announcements.map(m=>({querySelector:selector=>{const key=({msg:'text',skin:'style',effect:'effect',badge:'icon',dest:'link'})[selector.split('"')[1]];return {value:m[key]}}}));
get('noteRows').children=samples;editNotice();output('noteEdit',dlg.innerHTML);get('noteOn').checked=true;get('noteHeight').value='64';get('noteDelay').value='9';get('config').onsubmit(event);assert.equal(draft.noteHeight,64);assert.equal(draft.noteDelay,9);assert.deepEqual(draft.messages,announcements);assert.equal(active.noteHeight,36);assert(noteBar(draft).includes('roomy'));undoLayout();refreshStudio=ref;
console.log('PASS hero & notice settings submission and restoration');


assert(logged);memberPage();output('profile',app.innerHTML);output('top',head.innerHTML);
let drop={hidden:true,innerHTML:''};accountMenu({nextElementSibling:drop,setAttribute(){}});output('dropdown',drop.innerHTML);
assert.equal(drop.hidden,false);assert.equal(member.phone,'09121234567');
editProfile();output('editProfile',dlg.innerHTML);get('mb_first').value='نازنین';get('mb_last').value='نمونه';get('mb_phone').value='۰۹۱۲۹۹۹۰۰۰۱';
saveProfile(event);output('newPhone',dlg.innerHTML);assert.equal(member.first,'سارا');assert.equal(member.phone,'09121234567');
get('secretCode').value='999999';verifyChange(event);assert.equal(member.phone,'09121234567');get('secretCode').value='123456';verifyChange(event);
assert.equal(member.phone,'09129990001');assert.equal(member.first,'نازنین');assert(!accounts.has('09121234567'));assert.equal(member,accounts.get('09129990001'));
get('mb_first').value='الهه';saveProfile(event);assert.equal(member.first,'الهه');
console.log('PASS profile and phone verification including rejected OTP')
for(let k=0;k<=3;k++){memberPage('orders',k);output('orders'+k,app.innerHTML);assert.equal(app.innerHTML.split('memberTile orderCard').length-1,orderSet().filter(x=>!k||x.state===k).length)}
orderDetails(0);output('orderDetail',app.innerHTML);orderDetails(2);output('sampleOrder',app.innerHTML);dlg.close();
memberPage('addresses');addressForm();fill4('mb',sample4());output('newAddress',dlg.innerHTML);
get('mb_title').value='آدرس نو';get('mb_address').value='یک آدرس با <متن>';get('mb_zip').value='۳۴';
saveAddress(event,-1);assert.equal(member.addresses.length,1);
get('mb_zip').value='۳۴۵۶۷۸۹۰۱۲';saveAddress(event,-1);assert.equal(member.addresses.length,2);
assert(app.innerHTML.includes('&lt;متن&gt;'));output('addresses',app.innerHTML);
get('mb_title').value='محل کار';saveAddress(event,1);assert.equal(member.addresses[1].title,'محل کار');useAddress(1);assert.equal(get('rc_zip').value,'3456789012');
const askOriginal=ask;ask=(title,text,button,fn)=>fn();deleteAddress(1);assert.equal(member.addresses.length,1);
product(1);like(1,get('heart'));memberPage('likes');output('userLikes',app.innerHTML);assert(app.innerHTML.includes(names[1]));like(1,get('heart'));assert.equal(member.likes.length,0);output('userLikesEmpty',app.innerHTML);
product(1);reviewForm(1);output('reviewForm',dlg.innerHTML);get('reviewText').value='با کیفیت و زیبا';submitReview(event,1);assert(feedback(1).includes('۴ دیدگاه'));memberPage('comments');output('comments',app.innerHTML);
get('reviewText').value='<تست>';submitReview(event,1);assert.equal(member.comments.length,1);assert(app.innerHTML.includes('&lt;تست&gt;'));removeReview(1);assert.equal(member.comments.length,0);ask=askOriginal;
console.log('PASS order statuses, addresses, favorite and comment synchronization')
memberPage('wallet');output('wallet',app.innerHTML);
add(1,0,1);go('checkout');useAddress(0);selectBalance(true);assert.equal(splitPayment().left,3830);assert(!get('checkoutDetails').innerHTML.includes('قسط'));
assert(!paymentOptions().includes('خرید اقساطی'));assert.equal(unit(1,6),price[1]);output('walletCheckout',cart(2));
const prevCount=historyList.length;assert.equal(historyList.length,prevCount);assert.equal(member.balance,650);
walletForm();get('walletAmount').value='۴٬۰۰۰٬۰۰۰';creditWallet(event);assert.equal(member.balance,4650);assert(!get('checkoutDetails').innerHTML.includes('کافی نیست'));
finish(event);assert.equal(historyList.length,prevCount+1);assert.equal(member.balance,170);assert.equal(member.ledger.at(0).value,-4480);assert.equal(member.orders[0].state,1);
openAlerts();output('alerts',dlg.innerHTML);readAlert(0);assert.equal(page,'track');readAlert(-1);assert(!alertsNow().some(x=>!x.read));dlg.close();
const prevMember=member;logOut();assert(!logged);assert(!paymentOptions().includes('کیف پول'));assert(!historyList.length);
go('account');get('identity').value='09129990001';authenticate(event);get('secretCode').value='123456';authenticate(event);assert.equal(member,prevMember);assert.equal(member.balance,170);
console.log('PASS wallet top-up, full wallet, actual demo debit and history, alerts, returning account')
assert(!descriptionFor(8));assert(descriptionFor(1).includes('</p><p>'));assert.equal(descriptionFor(2).split('<p>').length,2);
product(1);selectPhoto(2);openGallery(1);output('lightbox',dlg.innerHTML+get('lightThumbs').innerHTML);assert.equal(selectedPhoto,2);lightStep(1);assert.equal(selectedPhoto,0);lightStep(-1);assert.equal(selectedPhoto,2);
zoomPhoto(6);assert.equal(lightbox.zoom,4);zoomPhoto(-1);assert.equal(lightbox.zoom,3);lightStep(1);assert.equal(lightbox.zoom,1);assert.equal(selectedPhoto,0);
dlg.close();refreshStudio=()=>{};productEditor(1);output('productEditor',dlg.innerHTML);get('editorText').value='  ';editorMedia.photos.push(pics[2],pics[3],pics[4]);saveProductMedia(event);assert.equal(draft.productMedia[1].photos.length,3);assert.equal(photoList(1).length,3);preview=true;
assert.equal(photoList(1).length,4);assert(!descriptionFor(1));assert.equal(photoList(1)[1].src,pics[2]);product(1);openGallery(1);lightStep(-1);assert.equal(selectedPhoto,3);assert.equal(get('lightPhoto').src,pics[4]);dlg.close();preview=false;undoLayout();refreshStudio=ref;
console.log('PASS description variants, selected gallery image, cycling, zoom bounds, custom images, preview and undo')


dlg.close(); bag={'1-1-0':1}; shipping=0;method=0;useBalance=true;member.balance=650;go('checkout');sampleReceiver();choosePayment(2);
assert.equal(splitPayment().left,4030);assert.equal(splitPayment().part,650);
assert(get('checkoutDetails').innerHTML.includes('۱٬۰۰۷٬۵۰۰'));output('mixed',get('paymentGroup').innerHTML+get('checkoutDetails').innerHTML);
selectBalance(false);assert.equal(splitPayment().left,4680);selectBalance(true);setShipping(80);assert.equal(splitPayment().left,4110);
let count3=historyList.length;finish(event);assert.equal(member.balance,0);assert.equal(historyList.length,count3+1);assert.equal(historyList[0].wallet,650);assert.equal(historyList[0].remaining,4110);assert.equal(historyList[0].provider,2);
assert(paymentOptions().includes('disabled'));
bag={'1-1-0':1};member.balance=4480;go('checkout');sampleReceiver();assert(splitPayment().full);choosePayment(2);assert.equal(splitPayment().left,4680);selectBalance(true);setShipping(80);assert.equal(splitPayment().left,280);setShipping(0);assert(splitPayment().full);
let testCases3=0;
for(const i of all)for(const fee of [0,80])for(let p=0;p<WALLET;p++)for(const value of [0,0.001,650.001,price[i]-0.001,price[i],price[i]+fee,30000])for(const use of [false,true]){
 bag={[i+'-0-0']:1};member.balance=value;shipping=fee;
 const q=splitPayment(p,use);
 assert.equal(tomans(q.left)+tomans(q.part),tomans(q.t.due));assert(q.left>=0&&q.part>=0&&q.part<=value);
 assert.equal(q.full,use&&value>=price[i]+fee);assert.equal(q.t.due,(q.full?price[i]:unit(i,p))+fee);
 if(!use)assert.equal(q.part,0);if(q.full)assert.equal(q.left,0);testCases3++;
}
console.log('PASS',testCases3,'payment splits, history, opt-out, delivery changes');
list();F.sort='rating';browse(2);assert.equal(F.sort,'rating');assert(app.innerHTML.includes('value="rating" selected'));
for(const k of Object.keys(sortChoices)){
 const seq=sortedProducts(all,k);assert.equal(seq.length,12);assert(seq.every((id,i)=>i===0||sortValue(seq[i-1],k)<=sortValue(id,k)))
}
product(1);fav=[0,1,2];comp=[0,2];
for(const state of [false,true]){
 active.ratings=state;catalog();
 for(const markup of [app.innerHTML,home(),detail(1),favoritesGrid(true),favoritesGrid(false),comparisonView()]){
 assert.equal(markup.includes('بیشترین امتیاز'),state);assert(markup.includes('بیشترین تخفیف'));
 }
}
console.log('PASS sort options and ratings visibility');


let accountA=member;
const login4=phone=>{get('identity').value=phone;authenticate(event);get('secretCode').value='123456';authenticate(event);assert(logged);assert.equal(member.phone,phone)};

assert(memberLinks().includes('دیدگاه‌ها'));assert(!memberLinks().includes('نظرات من'));
for(const id of all){
 product(id);assert(!app.innerHTML.includes('ثبت امتیاز'));assert(!app.innerHTML.includes('productRating'));assert(app.innerHTML.includes('ثبت دیدگاه'));
 col(id).forEach((name,j)=>{color=j;assert(choices(id).includes('رنگ: '+name));assert(swatchValues[name]);assert.equal((colorPicker(id).match(/aria-pressed="true"/g)||[]).length,1)})
}
memberPage('orders',2); const deliveredIdx=orderSet().findIndex(o=>o.state===2);
orderDetails(deliveredIdx);assert.equal(page,'order');assert(app.innerHTML.includes('مشاهده فاکتور'));assert.equal((app.innerHTML.match(/class=starPicker/g)||[]).length,2);
assert.equal(openOrder.due,8000);viewInvoice();output('invoice',dlg.innerHTML);assert(dlg.innerHTML.includes('۸٬۰۰۰٬۰۰۰'));dlg.close();
ratePurchased(0,2);assert.equal(member.ratings[0],2);assert.equal(ratingStats(0).count,11);ratePurchased(0,1);assert.equal(ratingStats(0).count,11);assert.equal(sortedProducts([0,3],'rating')[0],3);
ratePurchased(6,1);assert(!member.ratings[6]);active.ratings=false;assert(!orderView(openOrder).includes('class=starPicker'));ratePurchased(0,5);assert.equal(member.ratings[0],1);active.ratings=true;
reviewForm(0);get('reviewText').value='بدون مشکل';submitReview(event,0);assert.equal(page,'order');assert(orderView(openOrder).includes('دیدگاه ثبت شد'));const ownKey=myReview(0).key;
exitOrder();assert.equal(orderFilter,2);orderDetails(0);assert(!app.innerHTML.includes('class=starPicker'));assert.equal(openOrder.wallet,650);assert.equal(openOrder.remaining,4110);assert.equal(openOrder.fee,80);assert.equal(openOrder.receiver.zip,'1234567890');assert(app.innerHTML.includes('اسنپ‌پی'));output('combination',app.innerHTML);
orderDetails(orderSet().findIndex(o=>o.state===3));assert(app.innerHTML.includes('بازگشت وجه'));assert(!app.innerHTML.includes('class=starPicker'));output('refund',app.innerHTML);
product(0);assert(!feedback(0).includes('ویرایش'));assert(!feedback(0).includes('ثبت دیدگاه'));reviewForm(0);assert(!dlg.open);get('reviewText').value='ویرایش ممنوع';submitReview(event,0);assert.equal(myReview(0).text,'بدون مشکل');
logOut();product(0);voteReview(0,ownKey,1);login4('09123333336');assert.equal(votesFor(ownKey)[1],1);voteReview(0,ownKey,-1);assert.equal(votesFor(ownKey)[-1],1);assert.equal(votesFor(ownKey)[1],0);
logOut();product(0);reviewForm(0);login4(accountA.phone);assert(!dlg.open);assert.equal(page,'detail');assert(!feedback(0).includes('ویرایش'));
memberPage('comments');reviewForm(0);assert(dlg.open);get('reviewText').value='متن اصلاح شد';submitReview(event,0);assert.equal(votesFor(myReview(0).key)[-1],1);
ask=(a,b,c,fn)=>fn();removeReview(0);assert.equal(votesFor(ownKey)[-1],0);assert.equal(reviewList(0).length,2);
console.log('PASS profile-only editing, order reviews, delivered-only rating, invoice, refund, tracking, mixed receipts, OTP, colors, votes');


// Exercise edition 5.2 with a fresh account.
logOut();bag={};ask=askOriginal;
window.location={protocol:'file:',href:'file:///demo/Novara-Signature-5.2-R7.html'};window.navigator={};
demo52();output('demo52',dlg.innerHTML);
for(let z=0;z<5;z++){simulate52(z);output('state'+z,app.innerHTML)}
demoOrders52();assert.equal(afterLogin.type,'orders');assert(!app.innerHTML.includes('undefined'));login4('09121112222');assert.equal(sectionKey,'orders');
assert.equal(orderSet().length,4);let shipIdx=orderSet().findIndex(o=>o.shipped);
orderDetails(shipIdx);assert(app.innerHTML.includes('رهگیری مرسوله'));assert(!app.innerHTML.includes('لغو سفارش'));showTracking52();output('tracking',dlg.innerHTML);moveOrder52();assert(!dlg.innerHTML.includes('mv_address'));
memberPage('orders');orderDetails(0);moveOrder52();fill4('mv',openOrder.receiver);output('move',dlg.innerHTML);get('mv_address').value='نشانی دوم';get('mv_zip').value='۱۲';saveMove52(event);assert(get('moveError52').textContent);get('mv_zip').value='۱۲۳۴۵۶۷۸۹۰';saveMove52(event);assert.equal(member.samples[0].receiver.address,'نشانی دوم');
ask=(a,b,c,f)=>f();cancelOrder52();assert.equal(member.samples[0].state,4);assert(!app.innerHTML.includes('تغییر آدرس'));output('cancel',app.innerHTML);refund52();output('cancelRefund',dlg.innerHTML);
memberPage('orders');orderDetails(orderSet().findIndex(o=>o.state===2));buyAgain52();output('again',dlg.innerHTML);repeatLines52();assert.equal(bag['0-0-0'],1);assert.equal(bag['1-0-1'],1);
memberPage('orders');orderDetails(orderSet().findIndex(o=>o.state===2));returnOrder52();output('returnForm',dlg.innerHTML);
let reForm={elements:{reason:{value:'آسیب‌دیدگی کالا'},note:{value:'نمونه'}},querySelectorAll:()=>[]};
let reEvent={...event,currentTarget:reForm};requestReturn52(reEvent);assert(get('returnIssue52').textContent);reForm.querySelectorAll=()=>[{value:'0'}];requestReturn52(reEvent);assert.equal(openOrder.returnRequest.sum,3360);assert.equal(openOrder.state,3);output('returnPending',app.innerHTML);output('returnTimeline',dlg.innerHTML);dlg.close();
console.log('PASS processing, cancellation, shipped tracking, repurchase, partial returns, pending and completed refund states');
logOut();product(11);assert(choices(11).includes('موجود شد خبرم کن'));watchVariant(11,0,0);login4('09122222222');assert(member.watch.includes('11-0-0'));watchVariant(11,0,0);assert(!member.watch.length);
watchVariant(11,0,0);watchManager();output('watch',dlg.innerHTML);restock52(11,0,0);assert.equal(member.watch.length,0);assert(member.alerts[0].variant);readAlert(0);assert.equal(current,11);assert.equal(stock(11),true);assert(!available(11,1,1));assert(hasStock(11));
product(8);assert(colorPicker(8).includes('disabled'));chooseAlert(8);output('optionsAlert',dlg.innerHTML);dlg.close();
product(1);app.querySelector=sel=>get(sel.replace('#',''));changeColor(1);assert(choices(1).includes('ناموجود'));changeSize(2);assert.equal(size,0);
product(0);changeColor(3);assert.equal(photoList(0).length,3);assert.equal(variantCover(0,3),headset52[6]);openGallery(0);lightStep(1);assert.equal(get('lightPhoto').src,headset52[7]);dlg.close();shareProduct(0);output('fileShare',dlg.innerHTML);assert(dlg.innerHTML.includes('Novara-Signature-5.2-R7.html#product-0-3-0'));find('Novara-Signature-5.2-R7.html#product-0-3-0');assert.equal(color,3);
window.location={protocol:'https:',href:'https://demo.example/shop?x=1#test'};shareProduct(0);output('webShare',dlg.innerHTML);assert(dlg.innerHTML.includes('https://demo.example/shop#product-0-3-0'));assert(!readProductRoute('#product-0-99-0'));dlg.close();
refreshStudio=()=>{};productEditor(3);changeAlbum(1);editorMedia.photos.push(pics[2],pics[7]);changeAlbum(0);editorMedia.photos.push(pics[1]);saveProductMedia(event);preview=true;
assert.equal(photoList(3,1)[0].src,pics[2]);assert.equal(photoList(3,0)[1].src,pics[1]);preview=false;undoLayout();refreshStudio=ref;
console.log('PASS unavailable variant, restock after login, notification, variant galleries, zoom, editor, code/link navigation');
memberPage('orders');orderDetails(orderSet().findIndex(o=>o.state===2));ratePurchased(0,4);product(0);reviewForm(0);
photoDraft=[headset52[2]];drawUploads();get('reviewText').value='تست عکس';submitReview(event,0);const key52=myReview(0).key;
let c52=reviewList(0)[0];assert(c52.verified&&c52.score===4&&c52.images.length===1);
manageReplies(0);output('manageReplies',dlg.innerHTML);saveReply52({...event,currentTarget:{elements:{reply:{value:'پاسخ <آزمون>'}},querySelector:()=>get('response')}},key52);assert(feedback(0).includes('&lt;آزمون&gt;'));dlg.close();reviewsMode='helpful';assert.equal(reviewList(0)[0].key,'s0_1');output('helpful',feedback(0));
active.ratings=false;assert(!feedback(0).includes('امتیاز کاربر'));active.ratings=true;assert(feedback(0).includes('امتیاز کاربر'));memberPage('comments');removeReview(0);assert(!replies52[key52]);assert(!myReview(0));
console.log('PASS review pictures, buyer verification, store reply, sorting and moderation');
bag={'0-2-0':1,'1-0-0':1};method=2;useBalance=true;go('checkout');sampleReceiver();let quote52=splitPayment().t.due;
priceChange52();output('priceAlert',dlg.innerHTML);acceptPrice52(0);assert.equal(splitPayment().t.due,quote52+50);assert.equal(get('rc_zip').value,'1234567890');
stockChange52();output('stockAlert',dlg.innerHTML);assert(stockIssue52());assert(!available(0,2,0));finish(event);assert(!historyList.length);fixBag52();assert(!bag['0-2-0']&&bag['1-0-0']);assert.equal(page,'checkout');
finish(event,"failed");assert.equal(member.balance,650);assert.equal(historyList.length,1);again5(historyList[0].id,1,"paid");assert.equal(member.balance,0);assert.equal(historyList.length,1);assert.equal(historyList[0].remaining,4030);
orderDetails(0);cancelOrder52();cancelOrder52();assert.equal(member.balance,650);assert.equal(orderSet()[0].state,4);assert.equal(member.ledger.filter(l=>l.value===650).length,1);output('cancelledMixed',app.innerHTML);
console.log('PASS price review, stock recheck, failed payment, retry and exactly one wallet credit');

;(async()=>{
 product(0);reviewForm(0);
 document.createElement=()=>({getContext:()=>({drawImage(){}}),toDataURL:()=>headset52[2]});
 window.createImageBitmap=async()=>({width:1100,height:500,close(){}});
 const file={size:1200,type:'image/webp'};
 await loadPhotos52({files:[file,file,file,file]});
 assert.equal(photoDraft.length,3);assert.equal(get('attach52').disabled,true);
 photoDraft=[];await loadPhotos52({files:[{size:1024,type:'text/plain'}]});assert(get('editWarning').textContent);assert.equal(photoDraft.length,0);
 let shares=[];navigator.share=async x=>shares.push(x);get('shareLink52').value='https://demo.example/shop#product-0-0-0';await nativeShare52(0);assert.equal(shares[0].url,get('shareLink52').value);
 console.log('PASS attachment count and invalid types, share payload (simulated APIs)');
})()

.then(function supplyAndCheckoutTests(){
 logOut();bag={};lockedStock.clear();
 openVariant(0,3,0);
 assert.equal(statusR(0,3,0).mode,'ask');
 assert(!choices(0).includes('افزودن به سبد خرید')); add(0,3,0); assert(!bag['0-3-0']);
 quick(0);assert.equal(countLeft(0,3,0),0);dlg.close();
 openOrder={state:2,lines:[{i:0,c:3,s:0,v:2}]}; repeatLines52();assert.equal(Object.keys(bag).length,0);
 bag={'0-3-0':1};go('checkout');assert.notEqual(page,'checkout');assert(stockIssue52());fixBag52();assert.equal(Object.keys(bag).length,0);
 product(9);assert.equal(statusR(9,0,0).mode,'stop');assert(!choices(9).includes('موجود شد خبرم کن'));
 console.log('PASS unavailable, stopped and unapproved combinations blocked, including repeat and stale cart');
 openVariant(0,3,0);get('reqQty').value='2';submitR(event,0,3,0);
 const ref=requestsR[0];assert.equal(ref.qty,2);assert.equal(statusR(0,3,0).mode,'pending');
 decideR(ref.id,true);assert.equal(countLeft(0,3,0),2);assert.equal(ref.days,4);
 add(0,3,0);qty('0-3-0',1);qty('0-3-0',1);assert.equal(bag['0-3-0'],2);
 add(0,1,0);assert.equal(statusR(0,1,0).mode,'direct');assert(cart(1).includes('۴ روز کاری'));
 console.log('PASS confirmed request, quantity cap, direct sale and slowest item shipping lead time');
 recipient.first='سارا';recipient.address='نمونه';recipient.phone='09121110000';
 const before=JSON.stringify(bag);go('checkout');assert.equal(page,'account');assert.equal(afterLogin.type,'checkout');assert(app.innerHTML.includes('سبد شما حفظ می‌شود'));
 get('identity').value='۰۹۱۲۰۰۰۰۰۰۰';authenticate(event);get('secretCode').value='000000';authenticate(event);
 assert(!logged);assert.equal(JSON.stringify(bag),before);assert.equal(page,'account');assert.equal(recipient.first,'سارا');
 get('secretCode').value='123456';authenticate(event);assert(logged);assert.equal(page,'checkout');assert.equal(JSON.stringify(bag),before);assert.equal(ref.owner,member.phone);assert.equal(recipient.phone,'09121110000');assert.equal(recipient.address,'نمونه');
 sampleReceiver();finish(event);assert.equal(ref.status,'used');assert.equal(countLeft(0,3,0),0);assert.equal(historyList.length,1);assert.equal(page,'success');
 console.log('PASS guest, wrong OTP, return to checkout with exact draft and cart, approval consumed');
 openVariant(7,0,0);get('reqQty').value='1';submitR(event,7,0,0);decideR(requestsR[0].id,false);assert.equal(countLeft(7,0,0),0);
 submitR(event,7,0,0);decideR(requestsR[0].id,null);assert.equal(statusR(7,0,0).mode,'ask');
 get('ruleProduct').value='7';get('ruleModel').value='7-0-0';get('ruleMode').value='direct';get('ruleDays').value='6';saveRuleR(event);assert.equal(statusR(7,0,0).days,6);assert.equal(statusR(7,0,1).mode,'ask');
 get('ruleMode').value='stop';get('ruleModel').value='all';saveRuleR(event);assert(!canChooseR(7));
 console.log('PASS decline, cancel, variant and product level policies');
})

.then(function R3(){
 app.querySelector=sel=>get(sel.replace("#",""));logOut();bag={};lockedStock.clear();requestsR.length=0;beforeRates.clear();init3();F={};studio.hidden=true;
 const black=variant(0,0,0),white=variant(0,1,0),lilac=variant(0,2,0),blue=variant(0,3,0);
 assert.equal(black.cash,3240000);assert.equal(white.cash,3490000);assert.equal(lilac.cash,3390000);
 assert.equal(countLeft(0,0,0),3);assert.equal(countLeft(0,1,0),2);assert.equal(countLeft(0,2,0),1);
 assert.equal(new Set([...skuBook.values()].map(skuName)).size,skuBook.size);
 assert(card(0).includes('از '));assert.equal(shown3(0,{color:['سفید']}).c,1);
 assert(!accepts(5,{cost:['۶ میلیون و بیشتر'],[optionKey(5)]:['۱۰ برگ']}));
 assert(accepts(5,{cost:['۶ میلیون و بیشتر'],[optionKey(5)]:['۲۰ برگ']}));
 assert(!accepts(0,{stock:true,color:['سفید']}));assert.equal(shown3(0,{color:['آبی روشن']}).state.mode,'ask');
 assert(readProductRoute('Novara-Signature-5.2-R2.html#product-1-1-2'));assert.equal(size,2);assert(!choices(1).includes('افزودن به سبد خرید'));assert(!choices(1).includes(String.fromCharCode(35)+'{'));
 assert.equal(skuBook.size,all.reduce((a,i)=>a+col(i).length*options(i).length,0));
 console.log('PASS R3 unique SKUs, color, size, price and stock filters, exact links and unavailable combinations');
 product(0);changeColor(1);assert(choices(0).includes('۳٬۴۹۰٬۰۰۰'));assert.equal(variantCover(0,1,0),headset52[0]);assert.notEqual(variantCover(0,1,0),variantCover(0,0,0));
 product(5);changeSize(1);assert.equal(size,1);assert(choices(5).includes('۶٬۰۹۰٬۰۰۰'));assert.equal(rawQty(5,0,1),3);
 product(0);add(0,0,0);qty(black.key,1);add(0,1,0);add(0,2,0);qty(lilac.key,1);
 assert.equal(bag[lilac.key],1);assert.equal(Object.keys(bag).length,3);assert.equal(totals().due,13360);
 assert.equal(totals(2,80).due,14080);assert.equal(totals().lines[1].sku,skuName(white));
 assert.equal(totals().lines[1].each,3490);
 console.log('PASS R3 different model price, picture, ceiling, multiple lines and exact cash and installment totals');
 go('checkout');get('identity').value='09124443322';authenticate(event);get('secretCode').value='123456';authenticate(event);
 assert.equal(page,'checkout');sampleReceiver();choosePayment(2);let prior=splitPayment().t.due;
 priceChange52();assert(dlg.innerHTML.includes('مشکی'));assert(!dlg.innerHTML.includes('سفید'));acceptPrice52(0,0,0);
 assert.equal(black.cash,3290000);assert.equal(white.cash,3490000);
 assert.equal(splitPayment().t.due,prior+100);assert.equal(diff3().length,0);
 const b=member.balance,was=historyList.length;update3(white,{...white,rates:[3700001,null,3890000,null]});
 finish(event);assert.equal(historyList.length,was);assert.equal(member.balance,b);assert(dlg.innerHTML.includes('سفید'));assert(!dlg.innerHTML.includes('مشکی'));approveChanges3();
 const pay=splitPayment();assert.equal(tomans(pay.left)+tomans(pay.part),tomans(pay.t.due));assert.equal(tomans(pay.t.due),2*3450000+3700001+3550000);
 finish(event);assert.equal(page,'success');assert.equal(black.qty,5);assert.equal(white.qty,3);assert.equal(lilac.qty,1);
 const order=historyList[0];assert.equal(order.lines[1].each,3700.001);assert.equal(order.lines[0].each,3450);
 assert(order.body.includes('۳٬۷۰۰٬۰۰۱'));assert.equal(order.lines[1].cover,headset52[0]);
 console.log('PASS R3 only changed SKU repriced, explicit acceptance before debit, wallet split and deduction by variant');
 openOrder=order;update3(white,{...white,cash:3711000,cover:pics[4]});assert.notEqual(variantCover(0,1,0),order.lines[1].cover);
 assert(orderView(order).includes('۳٬۷۰۰٬۰۰۱'));assert(orderView(order).includes(headset52[0]));viewInvoice();assert(dlg.innerHTML.includes('۳٬۷۰۰٬۰۰۱'));assert(dlg.innerHTML.includes(skuName(white)));
 order.state=2;buyAgain52();assert(dlg.innerHTML.includes('۳٬۷۱۱٬۰۰۰'));repeatLines52();assert.equal(totals().lines[1].each,3711);assert.equal(order.lines[1].each,3700.001);
 order.state=1;ask=(_a,_b,_c,ok)=>ok();cancelOrder52();cancelOrder52();assert.equal(black.qty,7);assert.equal(white.qty,4);assert.equal(lilac.qty,2);
 console.log('PASS R3 immutable unit price and image on prior receipt, current repurchase, one-time inventory restoration');
 bag={};openVariant(0,3,0);get('reqQty').value='1';submitR(event,0,3,0);decideR(requestsR[0].id,true);assert.equal(countLeft(0,3,0),1);
 update3(lilac,{...lilac,cash:3340000});assert.equal(statusR(0,3,0).mode,'ok');update3(blue,{...blue,cash:3700000});assert.equal(countLeft(0,3,0),0);
 variantEditor3(5,'5-0-1');get('vCash').value='۰';get('vQty').value='۲';get('vCap').value='۱';saveVariant3(event);assert(get('vErr').textContent);assert.equal(variant(5,0,1).cash,6090000);
 get('vCash').value='۶٬۲۰۰٬۰۰۱';get('vRate0').value='۶۵۰۰۰۰۰';get('vRate1').value='';get('vRate2').value='';get('vRate3').value='';
 variantDraft.cover=pics[4];saveVariant3(event);
 assert.equal(countLeft(5,0,1),1);assert.equal(rawQty(5,0,1),2);assert.equal(variant(5,0,0).cash,4950000);assert.equal(variantCover(5,0,1),pics[4]);assert.equal(unit(5,2,0,1),6500);assert.equal(unit(5,3,0,1),6200.001);
 console.log('PASS R3 supply approvals scoped to SKU, Persian amounts, custom cover, gateway fallback, validation');
 let runs=0;
 for(const r of skuBook.values())for(const p of [0,1,2,3,4,5])for(const balance of [0,10.001,90000])for(const fee of [0,80]){
  bag={[r.key]:2};member.balance=balance;shipping=fee;
  const split=splitPayment(p,true),amount=2*rate3(r,split.full?0:p)+tomans(fee);
  assert.equal(tomans(split.t.due),amount);assert.equal(tomans(split.part)+tomans(split.left),amount);runs++
 }
 console.log('PASS R3',runs,'variant payment calculations on',skuBook.size,'combinations');
})

.then(function R4(){
 logOut();lockedStock.clear();beforeRates.clear();init3();bag={'0-1-0':1,'0-2-0':1};
 const basket=JSON.stringify(bag);
 recipient={...sample4('09127770000'),unit:'',city:'شهر آزمایشی',province:'یزد',zip:'0567000400'};
 const originalDraft=copy(recipient);
 go('checkout');get('identity').value='۰۹۱۲۷۶۵۴۳۲۱';authenticate(event);
 get('secretCode').value='۰۰۰۰۰۰';authenticate(event);
 assert.equal(page,'account');assert.deepEqual(recipient,originalDraft);assert.equal(JSON.stringify(bag),basket);
 get('secretCode').value='۱۲۳۴۵۶';authenticate(event);
 assert.equal(page,'checkout');assert(app.innerHTML.includes('شهر آزمایشی'));assert.equal(JSON.stringify(bag),basket);
 fill4('rc',recipient);rememberReceiver();assert.deepEqual(recipient,originalDraft);
 useAddress(0);assert.equal(saved4,0);assert.equal(recipient.city,'تهران');useAddress(-1);
 assert.deepEqual(recipient,originalDraft);assert.equal(get('rc_city').value,'*');
 console.log('PASS R4 wrong and correct OTP, hand-typed town, guest draft, saved address switch and restoration');
 assert.equal(Object.keys(towns4).length,31);
 let allTowns=0,fastTowns=0;
 for(const [province,list] of Object.entries(towns4)){
  for(const city of list){
   const a={...sample4(),province,city,unit:''};
   fill4('rc',a);const parsed=read4('rc');assert.deepEqual(parsed,a);
   assert(validate4('rc',parsed));assert(coverage4(a,false).ok);assert(!coverage4(a,true).ok);
   if(coverage4(a,false).fast)fastTowns++;
   allTowns++
  }
 }
 assert.equal(fastTowns,5);get('rc_province').value='گیلان';region4('rc');
 assert.equal(get('rc_city').value,'');assert.equal(recipient.city,'');assert(!coverage4().ok);
 get('rc_city').value='*';town4('rc');assert(!get('rc_custom').hidden);
 get('rc_custom').value='روستای نمونه';destination4();assert.equal(recipient.city,'روستای نمونه');assert(coverage4().ok);
 setShipping(80);assert.equal(shipping,0);
 console.log('PASS R4 all 31 regions,',allTowns,'listed cities, 5 express options, cascading reset and custom village');
 sampleReceiver();get('rc_phone').value='٠٩١٢١٢٣٤٥٦٧';get('rc_zip').value='۱۲۳';get('rc_unit').value='';get('rc_plaque').value='';
 finish(event);assert(get('rc_zip_err').textContent);assert(get('rc_plaque_err').textContent);assert.equal(member.balance,650);assert.equal(historyList.length,0);
 get('rc_plaque').value='۱۲ الف';get('rc_zip').value='۰۱۲۳۴۵۶۷۸۹';rememberReceiver();assert(validate4('rc',recipient));
 assert.equal(recipient.plaque,'12 الف');assert.equal(recipient.zip,'0123456789');assert.equal(recipient.phone,'09121234567');
 assert(!location4(recipient).includes('واحد'));assert.equal(JSON.stringify(bag),basket);
 go('cart');go('checkout');assert(app.innerHTML.includes('0123456789'));assert.equal(get('rc_zip').value,'۰۱۲۳۴۵۶۷۸۹');
 console.log('PASS R4 independent validation errors, optional unit, Arabic and Persian digits, leading zero, cart round trip');
 const normal=splitPayment();assert.equal(normal.t.due,6880);assert.equal(normal.left,6230);
 assert.equal(journey4(normal.t.lines,0).eta,'۶ تا ۸ روز کاری');
 setShipping(80);assert.equal(splitPayment().t.due,6960);assert.equal(splitPayment().left,6310);
 assert.equal(journey4(normal.t.lines,80).eta,'۴ روز کاری');
 get('rc_city').value='شهریار';town4('rc');assert.equal(shipping,0);assert.equal(splitPayment().left,6230);
 assert(get('shipping4').innerHTML.includes('ارسال عادی انتخاب شد'));assert(!coverage4().fast);
 get('rc_city').value='تهران';town4('rc');setShipping(80);member.balance=6880;assert.equal(splitPayment().left,80);
 setShipping(0);assert(splitPayment().full);member.balance=650;
 console.log('PASS R4 one parcel, slowest lead, delivery window, automatic fallback and wallet boundary');
 const beforeQty=variant(0,1,0).qty;
 simulateZone4();assert(!coverage4().ok);assert(shipAction4().includes('disabled'));assert(!get('paymentGroup').innerHTML.includes('walletSelect'));
 finish(event);assert.equal(historyList.length,0);assert.equal(member.balance,650);assert.equal(variant(0,1,0).qty,beforeQty);
 assert.equal(JSON.stringify(bag),basket);assert.equal(get('rc_zip').value,'۰۱۲۳۴۵۶۷۸۹');simulateZone4(false);assert(coverage4().ok);
 console.log('PASS R4 unsupported destination blocks submission and preserves wallet, inventory, basket and address');
 setShipping(80);get('save4').checked=true;get('alias4').value='کار';toggleSave4();finish(event);
 assert.equal(page,'success');assert.equal(member.addresses.length,2);
 const order=historyList[0];assert.equal(order.fee,80);assert.equal(order.due,6960);assert.equal(order.journey.title,'ارسال سریع');
 assert.equal(order.journey.lead,3);assert.equal(order.receiver.phone,'09121234567');assert.equal(order.receiver.zip,'0123456789');
 assert.equal(member.addresses[1].title,'کار');assert.equal(order.receiver.unit,'');assert(order.body.includes('پلاک ۱۲ الف'));
 member.addresses[1].address='نشانی تازه در پروفایل';assert.notEqual(order.receiver.address,member.addresses[1].address);
 assert.equal(recipient.province,'');assert(!keep4);
 console.log('PASS R4 opt-in address book, immutable recipient snapshot, delivery and payment totals');
 openOrder=order;moveOrder52();fill4('mv',{...order.receiver,city:'شهریار'});saveMove52(event);assert(get('moveError52').textContent);assert.equal(order.receiver.city,'تهران');
 fill4('mv',{...order.receiver,province:'البرز',city:'کرج'});saveMove52(event);assert.equal(order.receiver.city,'کرج');assert.equal(order.fee,80);
 assert(recipientBlock(order).includes('البرز، کرج'));assert.equal(member.addresses[1].city,'تهران');
 openOrder=order;order.shipped=true;fill4('mv',sample4());saveMove52(event);assert.equal(order.receiver.city,'کرج');
 console.log('PASS R4 compatible delivery address edit, price protection, no mutation after shipment');
})
.then(function R4Shortcut(){
 logOut();bag={};lockedStock.clear();beforeRates.clear();init3();
 tryDelivery4();assert.equal(page,'account');assert.equal(afterLogin.type,'checkout');assert.equal(totals().due,6880);
 get('identity').value='09120888000';authenticate(event);get('secretCode').value='123456';authenticate(event);
 assert.equal(page,'checkout');assert(app.innerHTML.includes('۶ تا ۸ روز کاری'));assert(app.innerHTML.includes('۶٬۲۳۰٬۰۰۰'));
 bag={'0-0-0':1};recipient.city='ری';tryDelivery4();assert.equal(recipient.city,'ری');assert.deepEqual(bag,{'0-0-0':1});
 console.log('PASS R4 first-use shipping shortcut, post-login totals and preservation of existing basket and address');
})

.then(function R5(){
 logOut();bag={};lockedStock.clear();init3();tryDelivery4();
 get('identity').value='09120007788';authenticate(event);get('secretCode').value='123456';authenticate(event);
 fill4('rc',recipient);gateway5();assert(dlg.innerHTML.includes('انصراف از پرداخت'));setShipping(80);
 let stock=variant(0,1,0).qty;
 finish(event,'wait');const o=historyList[0],id=o.id;
 assert.equal(o.result,'wait');assert.equal(o.remaining,6310);assert.equal(member.balance,650);assert.equal(free5(),0);
 assert.equal(variant(0,1,0).qty,stock-1);assert(!app.innerHTML.includes('پرداخت مجدد'));assert(orderContent().includes('در انتظار تأیید'));
 track();assert(!app.innerHTML.includes('مشاهده فاکتور'));assert(!app.innerHTML.includes('لغو سفارش'));assert(!app.innerHTML.includes('پرداخت موفق'));
 again5(id,1,'paid');finish(event);assert.equal(historyList.length,1);assert.equal(o.attempts.length,1);assert.equal(o.result,'wait');
 console.log('PASS R5 pending holds, profile and tracking, retry and double submission blocked');
 inquiry5(id);resolve5(id,'paid',10,1);assert(o.mismatch);assert.equal(o.result,'wait');assert.equal(member.balance,650);
 resolve5(id,'paid',6310000,1);resolve5(id,'failed',6310000,1);resolve5(id,'paid',6310000,1);
 assert.equal(o.result,'paid');assert.equal(member.balance,0);assert.equal(variant(0,1,0).qty,stock-1);assert.equal(member.ledger.filter(l=>l.value===-650).length,1);
 console.log('PASS R5 amount mismatch, late success and repeated callback settle only once');
 bag={'0-0-0':1};member.balance=650;go('checkout');sampleReceiver();choosePayment(2);
 let q=variant(0,0,0).qty;finish(event,'abort');const x=historyList[0];
 assert.equal(x.result,'abort');assert.equal(variant(0,0,0).qty,q);assert.equal(free5(),650);
 again5(x.id,1,'failed');again5(x.id,1,'paid');assert.equal(x.result,'failed');assert.equal(x.attempts.length,2);
 again5(x.id,2,'wait');assert.equal(free5(),0);resolve5(x.id,'paid',tomans(x.remaining),1);assert.equal(x.result,'wait');resolve5(x.id,'failed',tomans(x.remaining),3);assert.equal(free5(),650);assert.equal(variant(0,0,0).qty,q);
 again5(x.id,3,'paid');assert.equal(historyList.length,2);assert.equal(x.attempts.length,4);assert.equal(x.result,'paid');assert.equal(variant(0,0,0).qty,q-1);
 console.log('PASS R5 cancellation, failure, late failure release, same-ID retry, stale attempt ignored');
 bag={'0-0-0':1};go('checkout');sampleReceiver();finish(event,'failed');const y=historyList[0];variant(0,0,0).cash+=1000;
 again5(y.id,1,'paid');assert.equal(y.result,'failed');assert.equal(y.attempts.length,1);assert(dlg.innerHTML.includes('پرداخت متوقف شد'));
 console.log('PASS R5 changed price blocks old quote');
})

.then(function R6(){
 logOut();init3();bag={};lockedStock.clear();beforeRates.clear();
 assert.equal(keys6.length,9);assert(!route6('#help-unknown'));
 for(const k of keys6){
  assert(foot.innerHTML.includes('#help-'+k));assert(route6('#help-'+k));
  assert(help6.open);output('guide '+k,help6.innerHTML);
  assert(help6.innerHTML.includes('محتوای نمونه'));assert(help6.innerHTML.includes(guides6[k][0]));close6()
 }
 console.log('PASS R6 nine direct guide routes, footer coverage, sample labels and unknown target');
 openVariant(0,1,0);assert(app.innerHTML.includes('#help-returns'));
 const before=app.innerHTML;guide6('returns');guide6('refund');close6();
 assert.equal(color,1);assert.equal(app.innerHTML,before);assert.equal(page,'detail');
 console.log('PASS R6 product and selected variant remain intact across related guides');
 tryDelivery4();get('identity').value='09124242424';authenticate(event);get('secretCode').value='123456';authenticate(event);
 fill4('rc',recipient);setShipping(80);choosePayment(2);get('rc_zip').value='۰۱۲۳۴۵۶۷۸۹';rememberReceiver();
 const state=()=>JSON.stringify([page,recipient,bag,shipping,method,useBalance,splitPayment().left,app.innerHTML]);
 const initial=state();
 for(const k of ['shipping','cancel','returns','refund','buying','privacy','contact']){
  assert(app.innerHTML.includes('#help-'+k));guide6(k);assert(help6.innerHTML.includes('بازگشت به تسویه‌حساب'));assert.equal(state(),initial)
 }
 close6();assert.equal(state(),initial);assert.equal(get('rc_zip').value,'۰۱۲۳۴۵۶۷۸۹');
 console.log('PASS R6 all seven checkout links retain postal code, express service, provider, wallet and basket');
 finish(event,'wait');const o=historyList[0];support5(o.id);assert.equal(contact6.id,faPhone(o.id));
 get('topic6').value='3';get('topic6').selectedOptions=[{textContent:'پرداخت و بازگشت وجه'}];get('number6').value='ABC';get('message6').value='پیگیری <متن>';
 preview6(event);assert(!get('output6').innerHTML.includes('id=copy6'));get('number6').value=faPhone(o.id);preview6(event);
 assert(get('output6').innerHTML.includes('&lt;متن&gt;'));assert(get('output6').innerHTML.includes('ارسال نشده'));
 guide6('privacy');guide6('contact');assert(help6.innerHTML.includes('&lt;متن&gt;'));close6();assert.equal(o.result,'wait');assert.equal(o.attempts.length,1);
 console.log('PASS R6 order context, message draft, escaping and local preview without payment mutation');
})
.then(function R7(){
 logOut();init3();bag={'0-1-0':2,'5-0-1':1};const before=JSON.stringify(bag);
 for(const mode of [0,1]){
  go('cart');if(!mode)mini();
  const html=mode?app.innerHTML:dlg.innerHTML;
  const links=[...html.matchAll(/<a class="cartLink7 (photo7|title7)" href="(#product-[0-9-]+)"[^>]*onclick="([^"]+)">/g)];
  assert.equal(links.length,4);
  for(const [idx,[,cls,hash,js]] of links.entries()){
   const key=Object.keys(bag)[Math.floor(idx/2)];
   assert.equal(hash,'#product-'+key);assert.equal(cls,idx%2?'title7':'photo7');
   go('cart');if(!mode)mini();
   Function('event',js)(event);
   assert.equal(page,'detail');assert(!dlg.open);assert.equal([current,color,size].join('-'),key);assert.equal(JSON.stringify(bag),before)
  }
  console.log('PASS R7',mode?'full cart':'side cart','photo and title links preserve exact color, size, quantities and close drawer')
 }
 assert(!rowsFor(totals(),true).includes('cartLink7'));
})
