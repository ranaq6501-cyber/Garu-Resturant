/* =====================================================
   GURU PALACE – Complete JavaScript v3.0
   ===================================================== */
'use strict';

/* ── DATA ────────────────────────────────────────── */
const DISHES = [
  {id:1,name:'Butter Chicken',desc:'Tender chicken in a silky tomato-cream sauce with aromatic spices.',price:'$18.99',category:'chef-specials',img:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80',badges:['chef','pop'],spice:2,tags:['Chef Pick','GF']},
  {id:2,name:'Garlic Naan',desc:'Pillowy bread baked in the tandoor with garlic butter.',price:'$4.99',category:'breads',img:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80',badges:['pop'],spice:0,tags:['Veg']},
  {id:3,name:'Chicken Biryani',desc:'Aromatic basmati rice layered with spiced chicken, saffron & herbs.',price:'$16.99',category:'biryani',img:'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500&q=80',badges:['chef','pop'],spice:2,tags:['GF']},
  {id:4,name:'Palak Paneer',desc:'Fresh cottage cheese in a velvety spiced spinach gravy.',price:'$14.99',category:'vegetarian',img:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80',badges:['veg'],spice:1,tags:['Veg','GF']},
  {id:5,name:'Tandoori Chicken',desc:'Marinated chicken slow-roasted to perfection in a clay oven.',price:'$17.99',category:'tandoor',img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80',badges:['pop'],spice:2,tags:['GF']},
  {id:6,name:'Samosa (2 pcs)',desc:'Crispy pastry pockets filled with spiced potatoes and peas.',price:'$7.99',category:'appetizers',img:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80',badges:['veg'],spice:1,tags:['Veg','Vegan']},
];

const MENU_DATA = {
  appetizers:{icon:'🥗',title:'Appetizers',desc:'Start your journey with our vibrant starters',items:[
    {name:'Samosa (2 pcs)',desc:'Crispy pastry filled with spiced potatoes & peas. Served with mint & tamarind chutneys.',price:'$7.99',img:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=220&q=80',tags:['Veg','Vegan']},
    {name:'Fish Amritsari',desc:'Battered fish marinated in Indian spices, fried golden — a Guru Palace signature.',price:'$14.99',img:'https://images.unsplash.com/photo-1578020190125-f4f7c18bc9cb?w=220&q=80',tags:['Chef Pick']},
    {name:'Chicken Pakora',desc:'Boneless chicken in seasoned gram flour batter, fried to crispy perfection.',price:'$12.99',img:'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=220&q=80',tags:[]},
    {name:'Vegetable Pakora',desc:'Mixed vegetables in seasoned gram flour batter, deep-fried. Served with chutneys.',price:'$9.99',img:'https://images.unsplash.com/photo-1606755456206-b25206cde27e?w=220&q=80',tags:['Veg','Vegan']},
    {name:'Paneer Tikka',desc:'Homemade cottage cheese marinated in yogurt spices, grilled in the tandoor.',price:'$13.99',img:'https://images.unsplash.com/photo-1567188040759-fb8a254b4169?w=220&q=80',tags:['Veg','GF']},
    {name:'Pani Puri',desc:'Crispy hollow shells filled with tangy tamarind water, chickpeas & potatoes.',price:'$8.99',img:'https://images.unsplash.com/photo-1630409351241-e90e7a7a3a8e?w=220&q=80',tags:['Veg','Vegan']},
  ]},
  tandoor:{icon:'🔥',title:'Tandoor Specials',desc:'Baked in our traditional imported clay oven from India',items:[
    {name:'Tandoori Chicken',desc:'Whole chicken marinated in yogurt and spices, slow-roasted in the tandoor.',price:'$17.99',img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=220&q=80',tags:['GF','Chef Pick']},
    {name:'Chicken Tikka',desc:'Boneless chicken pieces marinated and grilled to tender, charred perfection.',price:'$15.99',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=220&q=80',tags:['GF']},
    {name:'Seekh Kebab',desc:'Minced lamb blended with herbs and spices, skewered and cooked in the tandoor.',price:'$16.99',img:'https://images.unsplash.com/photo-1555126634-323283e090fa?w=220&q=80',tags:['GF']},
    {name:'Fish Tikka',desc:'Fresh fish marinated in delicate spices, slowly cooked in the tandoor.',price:'$18.99',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=220&q=80',tags:['GF']},
    {name:'Mixed Grill Platter',desc:'Tandoori chicken, chicken tikka, seekh kebab & shrimp — the ultimate sharing platter.',price:'$22.99',img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=220&q=80',tags:['Chef Pick','GF']},
    {name:'Tandoori Wings',desc:'Juicy chicken wings marinated in yogurt, ginger, garlic, and Indian spices.',price:'$13.99',img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=220&q=80',tags:[]},
  ]},
  curries:{icon:'🫕',title:'Meat & Seafood Curries',desc:'Rich, aromatic gravies slow-cooked with traditional spices',items:[
    {name:'Butter Chicken',desc:'The Indian classic — tender chicken in a velvety, buttery tomato cream sauce.',price:'$18.99',img:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=220&q=80',tags:['GF','Popular']},
    {name:'Chicken Tikka Masala',desc:'Grilled chicken tikka in a rich, creamy tomato-based sauce with fenugreek.',price:'$16.99',img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=220&q=80',tags:['GF','Chef Pick']},
    {name:'Lamb Rogan Josh',desc:'Slow-cooked boneless lamb with ginger, garlic, tomatoes, and aromatic spices.',price:'$18.99',img:'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=220&q=80',tags:['GF']},
    {name:'Chicken Vindaloo',desc:'A fiery Goan classic — chicken in a bold, tangy sauce with potatoes and chili.',price:'$15.99',img:'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=220&q=80',tags:['GF']},
    {name:'Shrimp Curry',desc:'Fresh shrimp cooked in a tangy, coconut-infused spiced gravy.',price:'$19.99',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=220&q=80',tags:['GF']},
    {name:'Goat Masala',desc:'Bone-in goat pieces slow-cooked in a rich, onion-based spiced sauce.',price:'$19.99',img:'https://images.unsplash.com/photo-1555126634-323283e090fa?w=220&q=80',tags:['GF','Chef Pick']},
  ]},
  vegetarian:{icon:'🌿',title:'Vegetarian Dishes',desc:'Vibrant plant-based dishes bursting with flavor',items:[
    {name:'Palak Paneer',desc:'Velvety spinach curry with homemade paneer cubes, cream, and aromatic spices.',price:'$14.99',img:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=220&q=80',tags:['Veg','GF']},
    {name:'Chana Masala',desc:'Hearty chickpeas cooked with onions, tomatoes, and bold spices.',price:'$13.99',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=220&q=80',tags:['Veg','Vegan','GF']},
    {name:'Dal Makhani',desc:'Slow-cooked black lentils in a rich, buttery tomato gravy.',price:'$13.99',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=220&q=80',tags:['Veg','GF','Chef Pick']},
    {name:'Aloo Gobi',desc:'Potatoes and cauliflower cooked with ginger, garlic, and Indian herbs.',price:'$12.99',img:'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=220&q=80',tags:['Veg','Vegan','GF']},
    {name:'Malai Kofta',desc:'Soft veggie and cheese balls in a delicate, mildly spiced cream sauce.',price:'$14.99',img:'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=220&q=80',tags:['Veg']},
    {name:'Shahi Paneer',desc:'Cubes of paneer in a royal cashew-cream gravy with gentle spices.',price:'$14.99',img:'https://images.unsplash.com/photo-1567188040759-fb8a254b4169?w=220&q=80',tags:['Veg','GF']},
  ]},
  'chef-specials':{icon:'⭐',title:"Chef's Specials",desc:"Executive Chef's most celebrated creations",items:[
    {name:'Butter Chicken Supreme',desc:'Our legendary butter chicken with an extra-rich, house-spiced tomato cream sauce.',price:'$19.99',img:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=220&q=80',tags:['GF','#1 Best Seller']},
    {name:'Lamb Pasanda Nawabi',desc:'Boneless lamb in a royal almond and cream-based sauce — a Mughlai masterpiece.',price:'$21.99',img:'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=220&q=80',tags:['GF']},
    {name:'Paneer Tikka Masala',desc:'Tandoor-kissed paneer in a rich, aromatic tomato-cream gravy.',price:'$16.99',img:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=220&q=80',tags:['Veg','GF']},
    {name:'Pepper Chicken Dry',desc:'Bold, dry-fried chicken with cracked black pepper and South Indian spices.',price:'$17.99',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=220&q=80',tags:['GF','Chef Pick']},
  ]},
  biryani:{icon:'🍚',title:'Biryani & Rice',desc:'Fragrant basmati rice dishes slow-cooked to perfection',items:[
    {name:'Chicken Biryani',desc:'Aromatic basmati with spiced chicken, saffron, fried onions & fresh mint.',price:'$16.99',img:'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=220&q=80',tags:['GF','Chef Pick']},
    {name:'Lamb Biryani',desc:'Slow-cooked tender lamb with saffron basmati, caramelized onions & spices.',price:'$19.99',img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=220&q=80',tags:['GF']},
    {name:'Vegetable Biryani',desc:'Fresh vegetables and basmati rice cooked with whole spices and saffron.',price:'$14.99',img:'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=220&q=80',tags:['Veg','Vegan','GF']},
    {name:'Goat Biryani',desc:'Bone-in goat meat with saffron basmati, herbs, and aromatic spices.',price:'$21.99',img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=220&q=80',tags:['GF']},
    {name:'Shrimp Biryani',desc:'Tender shrimp with aromatic basmati rice, coastal spices, and herbs.',price:'$20.99',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=220&q=80',tags:['GF']},
    {name:'Zeera Rice',desc:'Fragrant basmati with cumin seeds and subtle spices — a perfect side.',price:'$5.99',img:'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=220&q=80',tags:['Veg','Vegan','GF']},
  ]},
  breads:{icon:'🫓',title:'Tandoori Breads',desc:'Fresh breads baked daily in our tandoor oven',items:[
    {name:'Garlic Naan',desc:'The crowd favourite — fluffy leavened bread with garlic butter from the tandoor.',price:'$4.99',img:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=220&q=80',tags:['Veg','Popular']},
    {name:'Plain Naan',desc:'Classic Indian leavened bread, soft and pillowy, baked in the clay oven.',price:'$3.49',img:'https://images.unsplash.com/photo-1555126634-323283e090fa?w=220&q=80',tags:['Veg']},
    {name:'Keema Naan',desc:'Fresh naan stuffed with minced lamb and herbs — a real treat.',price:'$6.99',img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=220&q=80',tags:['Chef Pick']},
    {name:'Aloo Paratha',desc:'Multi-layered whole wheat bread stuffed with spiced mashed potato.',price:'$5.99',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=220&q=80',tags:['Veg','Vegan']},
    {name:'Paneer Naan',desc:'Soft naan stuffed with creamy homemade paneer and spices.',price:'$5.99',img:'https://images.unsplash.com/photo-1567188040759-fb8a254b4169?w=220&q=80',tags:['Veg']},
    {name:'Roti',desc:'Traditional whole wheat bread cooked in the tandoor — light and healthy.',price:'$2.99',img:'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=220&q=80',tags:['Veg','Vegan']},
  ]},
  desserts:{icon:'🍮',title:'Desserts',desc:'Sweet endings to your perfect Indian feast',items:[
    {name:'Gulab Jamun',desc:'Soft milk-solid dumplings soaked in rose-flavored sugar syrup. A timeless classic.',price:'$5.99',img:'https://images.unsplash.com/photo-1614564538485-4716e6e8e73b?w=220&q=80',tags:['Veg']},
    {name:'Rasmalai',desc:'Delicate paneer patties in saffron-infused, cardamom-scented milk cream.',price:'$6.99',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=220&q=80',tags:['Veg','Chef Pick']},
    {name:'Mango Kulfi',desc:'Traditional Indian ice cream with vibrant Alphonso mango flavour.',price:'$6.99',img:'https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?w=220&q=80',tags:['Veg','GF']},
    {name:'Kheer',desc:'Creamy basmati rice pudding with almonds, pistachios, cardamom & rose water.',price:'$5.99',img:'https://images.unsplash.com/photo-1536304993881-ff86e0c9b3aa?w=220&q=80',tags:['Veg','GF']},
  ]},
  beverages:{icon:'🥤',title:'Beverages',desc:'Refreshing drinks to complement your meal',items:[
    {name:'Mango Lassi',desc:'Thick, creamy yogurt smoothie blended with ripe Alphonso mangoes.',price:'$5.99',img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=220&q=80',tags:['Veg','Popular']},
    {name:'Sweet Lassi',desc:'Chilled homemade yogurt blended with sugar and rose water.',price:'$4.99',img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=220&q=80',tags:['Veg']},
    {name:'Masala Chai',desc:'Aromatic spiced tea brewed with ginger, cardamom, and milk.',price:'$3.99',img:'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=220&q=80',tags:['Veg']},
    {name:'Rose Sharbat',desc:'Refreshing chilled drink made with rose syrup and basil seeds.',price:'$4.49',img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=220&q=80',tags:['Veg','Vegan']},
  ]},
};

const REVIEWS = [
  {name:'Digesh K.',init:'DK',rating:5,text:'A great place to have an event; twice we hosted here, and it was excellent both times. The food is good, the service is good, and the staff is also very welcoming.',date:'2 months ago',plat:'Google'},
  {name:'Shraddha S.',init:'SS',rating:5,text:'The place is amazing, the main course is far better than the starters. Kadhai paneer needs a special mention. The staff is very friendly, helpful, and softly spoken.',date:'1 month ago',plat:'Yelp'},
  {name:'Maria H.',init:'MH',rating:5,text:"Great food. Super fast service. We had the place to ourselves. Looks like a catering hall. Pretty glitzy decor! The butter chicken was absolutely divine!",date:'3 months ago',plat:'Google'},
  {name:'Rushit B.',init:'RB',rating:5,text:'Beyond compare! We attended a multi-day wedding here and were very impressed. Great staff with extremely attentive service made the event unforgettable!',date:'4 months ago',plat:'TripAdvisor'},
  {name:'Moni M.',init:'MM',rating:5,text:"I have been ordering from Guru for almost 12 plus years — never been disappointed. The food was fresh and very tasty. The team here is simply a gem!",date:'2 weeks ago',plat:'Google'},
  {name:'Pranay G.',init:'PG',rating:5,text:'Went for food tasting for an upcoming event. Great food and service!! Lots of parking and nice restaurant with a range of attached banquet halls.',date:'1 month ago',plat:'Google'},
];

const GALLERY_ITEMS = [
  {src:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=80',cat:'food',cap:'Butter Chicken'},
  {src:'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700&q=80',cat:'food',cap:'Chicken Biryani'},
  {src:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80',cat:'ambiance',cap:'Restaurant Interior'},
  {src:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80',cat:'food',cap:'Samosas'},
  {src:'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700&q=80',cat:'events',cap:'Banquet Hall'},
  {src:'https://images.unsplash.com/photo-1567188040759-fb8a254b4169?w=700&q=80',cat:'food',cap:'Paneer Dishes'},
  {src:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700&q=80',cat:'food',cap:'Tandoori Chicken'},
  {src:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=700&q=80',cat:'food',cap:'Garlic Naan'},
  {src:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=80',cat:'food',cap:'Palak Paneer'},
  {src:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80',cat:'ambiance',cap:'Dining Room'},
  {src:'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=700&q=80',cat:'events',cap:'Wedding Event'},
  {src:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=700&q=80',cat:'food',cap:'Mango Lassi'},
  {src:'https://images.unsplash.com/photo-1614564538485-4716e6e8e73b?w=700&q=80',cat:'food',cap:'Gulab Jamun'},
  {src:'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80',cat:'events',cap:'Guru Hall'},
  {src:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80',cat:'food',cap:'Chef Specials'},
  {src:'https://images.unsplash.com/photo-1544025162-d76694265947?w=700&q=80',cat:'chefs',cap:'Mixed Grill'},
];

const FAQS = [
  {q:'What are you known for?',a:'We are renowned for our Garlic Naan, Butter Chicken, Chicken Tikka Masala, Lamb Biryani, Dal Makhani, Tandoori Chicken, and Gulab Jamun. Our dishes are prepared with fresh, authentic ingredients and traditional recipes.'},
  {q:'Do you offer delivery and takeout?',a:'Yes! We offer Dine-In, Takeout, and Delivery. You can order online through our website, call us at (732) 398-9022, or order through DoorDash and Uber Eats.'},
  {q:'Are there vegetarian and vegan options?',a:'Absolutely! We have an extensive vegetarian and vegan menu including Palak Paneer, Chana Masala, Dal Makhani, Vegetable Biryani, and much more. Our staff can help guide dietary preferences.'},
  {q:'Can you accommodate large events and weddings?',a:'Yes! Guru Palace specializes in events from intimate gatherings of 40 guests to grand celebrations of 300+ people. We have three banquet halls: Guru Hall (50–100), Shagun Hall (100–250), and Crystal Room (40–80 guests).'},
  {q:'What are your hours of operation?',a:'Monday–Thursday: 11am–3pm, 5–10pm. Friday: 11am–10pm. Saturday: 11am–10pm. Sunday: 11am–10pm. Hours may vary on public holidays.'},
  {q:'Do you have a rewards program?',a:'Yes! Join the Guru Palace Rewards program to earn points with every online order. Redeem points for free food, discounts, and exclusive member benefits.'},
  {q:'Can you cater for dietary restrictions?',a:'Yes! We accommodate vegetarian, vegan, gluten-free, nut-free, and halal dietary needs. Please inform us of any allergies when placing your order or making a reservation.'},
  {q:'How far in advance should I make a reservation?',a:'We recommend reserving at least 24 hours in advance. For large groups (10+), please call us at least 2–3 days ahead. For events and catering, contact us as early as possible.'},
];

/* ── CART ────────────────────────────────────────── */
let cart = JSON.parse(localStorage.getItem('gp_cart') || '[]');

function saveCart(){ localStorage.setItem('gp_cart', JSON.stringify(cart)); }

function updateCartUI(){
  const cnt = cart.reduce((s,i)=>s+i.qty,0);
  const total = cart.reduce((s,i)=>s+(parseFloat(i.price.replace('$',''))*i.qty),0);
  const cntEl = document.getElementById('cartCnt');
  const totEl = document.getElementById('cartTotal');
  const bodyEl = document.getElementById('cartBody');
  const footEl = document.getElementById('cartFoot');
  if(cntEl) cntEl.textContent = cnt || '';
  if(totEl) totEl.textContent = '$'+total.toFixed(2);
  if(bodyEl){
    if(!cart.length){
      bodyEl.innerHTML = '<div class="cart-empty"><i class="fas fa-utensils"></i><p>Your cart is empty</p></div>';
      if(footEl) footEl.style.display='none';
    } else {
      bodyEl.innerHTML = cart.map((item,idx)=>`
        <div class="c-item">
          <img class="c-img" src="${item.img}" alt="${item.name}" loading="lazy"/>
          <div class="c-det">
            <div class="c-name">${item.name}</div>
            <div class="c-price">${item.price}</div>
            <div class="c-ctrl">
              <button class="c-qb" onclick="changeQty(${idx},-1)">−</button>
              <span class="c-q">${item.qty}</span>
              <button class="c-qb" onclick="changeQty(${idx},1)">+</button>
              <span class="c-rm" onclick="removeItem(${idx})"><i class="fas fa-trash"></i></span>
            </div>
          </div>
        </div>`).join('');
      if(footEl) footEl.style.display='block';
    }
  }
}

window.changeQty = function(idx,d){
  cart[idx].qty = Math.max(0, cart[idx].qty+d);
  if(!cart[idx].qty) cart.splice(idx,1);
  saveCart(); updateCartUI();
};
window.removeItem = function(idx){
  cart.splice(idx,1); saveCart(); updateCartUI();
};

function addToCart(item){
  const ex = cart.find(c=>c.id===item.id);
  if(ex) ex.qty++;
  else cart.push({...item,qty:1});
  saveCart(); updateCartUI();
  showToast('✅ '+item.name+' added to cart!','ok');
}

/* ── UTILITIES ───────────────────────────────────── */
function showToast(msg, type=''){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.className = 'toast '+(type||'')+' show';
  clearTimeout(t._to);
  t._to = setTimeout(()=>t.classList.remove('show'), 3400);
}

function animCount(el, end, dur=1800){
  let v=0, step=end/(dur/16);
  const iv = setInterval(()=>{
    v = Math.min(v+step, end);
    el.textContent = Math.floor(v).toLocaleString();
    if(v>=end) clearInterval(iv);
  },16);
}

function qs(sel,ctx=document){ return ctx.querySelector(sel); }
function qsa(sel,ctx=document){ return [...ctx.querySelectorAll(sel)]; }

/* ── PRELOADER ───────────────────────────────────── */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const p = document.getElementById('preloader');
    if(p) p.classList.add('hidden');
  },700);
});

/* ── NAVBAR ──────────────────────────────────────── */
(function(){
  const nav = document.getElementById('navbar');
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('mobOverlay');
  const closeBtn = document.getElementById('mobClose');
  if(nav) window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>50),{passive:true});
  if(burger&&overlay){
    burger.addEventListener('click',()=>overlay.classList.add('active'));
    overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.classList.remove('active');});
    if(closeBtn) closeBtn.addEventListener('click',()=>overlay.classList.remove('active'));
  }
  // Cart sidebar
  const fab=document.getElementById('cartFab');
  const side=document.getElementById('cartSide');
  const cartOv=document.getElementById('cartOv');
  const cartClose=document.getElementById('cartClose');
  if(fab&&side){
    fab.addEventListener('click',()=>{side.classList.add('open');if(cartOv)cartOv.classList.add('active');});
    if(cartClose) cartClose.addEventListener('click',()=>{side.classList.remove('open');if(cartOv)cartOv.classList.remove('active');});
    if(cartOv) cartOv.addEventListener('click',()=>{side.classList.remove('open');cartOv.classList.remove('active');});
  }
  updateCartUI();
})();

/* ── ANNOUNCEMENT CLOSE ──────────────────────────── */
const annX = document.getElementById('annClose');
if(annX) annX.addEventListener('click',()=>{
  const b = document.querySelector('.ann-bar');
  if(!b) return;
  b.style.overflow='hidden';
  b.style.transition='max-height .3s ease,padding .3s ease';
  b.style.maxHeight = b.offsetHeight+'px';
  requestAnimationFrame(()=>{ b.style.maxHeight='0'; b.style.padding='0'; setTimeout(()=>b.remove(),310); });
});

/* ── BACK TO TOP ─────────────────────────────────── */
const btt = document.getElementById('btt');
if(btt){
  window.addEventListener('scroll',()=>btt.classList.toggle('show',scrollY>400),{passive:true});
  btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}

/* ── AOS ─────────────────────────────────────────── */
function initAOS(){
  const els = qsa('[class*="aos-"]');
  if(!els.length) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const delay = +( e.target.dataset.delay||0 );
        setTimeout(()=>e.target.classList.add('anim'), delay);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -30px 0px'});
  els.forEach(el=>io.observe(el));
}
document.addEventListener('DOMContentLoaded', initAOS);

/* ── HERO SLIDER ─────────────────────────────────── */
(function(){
  const slides = qsa('.hs');
  const dots = qsa('#heroDots .hdot');
  if(!slides.length) return;
  let cur=0, timer;
  function go(n){
    slides[cur].classList.remove('active');
    if(dots[cur]) dots[cur].classList.remove('active');
    cur=(n+slides.length)%slides.length;
    slides[cur].classList.add('active');
    if(dots[cur]) dots[cur].classList.add('active');
  }
  function play(){ timer=setInterval(()=>go(cur+1),5500); }
  play();
  const prev=document.getElementById('hPrev'), next=document.getElementById('hNext');
  if(prev) prev.addEventListener('click',()=>{clearInterval(timer);go(cur-1);play();});
  if(next) next.addEventListener('click',()=>{clearInterval(timer);go(cur+1);play();});
  dots.forEach((d,i)=>d.addEventListener('click',()=>{clearInterval(timer);go(i);play();}));
})();

/* ── COUNT-UP ANIMATION ──────────────────────────── */
(function(){
  const els = qsa('[data-count]');
  if(!els.length) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        animCount(e.target, +e.target.dataset.count);
        io.unobserve(e.target);
      }
    });
  },{threshold:.5});
  els.forEach(el=>io.observe(el));
})();

/* ── SPICE BARS ──────────────────────────────────── */
(function(){
  const bars = qsa('.sp-bar');
  if(!bars.length) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('anim'); io.unobserve(e.target); }
    });
  },{threshold:.5});
  bars.forEach(b=>io.observe(b));
})();

/* ── SIGNATURE DISHES (homepage) ────────────────── */
(function(){
  const grid = document.getElementById('dishesGrid');
  if(!grid) return;
  grid.innerHTML = DISHES.map(d=>`
    <div class="dish-card" data-cat="${d.category}">
      <div class="dc-img-wrap">
        <img class="dc-img" src="${d.img}" alt="${d.name}" loading="lazy"/>
        <div class="dc-ov">
          <button class="btn-gold" onclick="addToCart(${JSON.stringify(d).replace(/"/g,'&quot;')})">Add to Order</button>
        </div>
        <div class="dc-badges">
          ${d.badges.includes('chef')?'<span class="dc-badge badge-chef">⭐ Chef\'s Pick</span>':''}
          ${d.badges.includes('veg')?'<span class="dc-badge badge-veg">🌿 Veg</span>':''}
          ${d.badges.includes('new')?'<span class="dc-badge badge-new">New</span>':''}
          ${d.badges.includes('pop')?'<span class="dc-badge badge-pop">Popular</span>':''}
        </div>
      </div>
      <div class="dc-info">
        <div class="dc-name">${d.name}</div>
        <div class="dc-desc">${d.desc}</div>
        <div class="dc-foot">
          <span class="dc-price">${d.price}</span>
          <div class="dc-spice">
            ${[1,2,3].map(i=>`<span class="spice-dot${i<=d.spice?' on':''}"></span>`).join('')}
          </div>
        </div>
      </div>
    </div>`).join('');
})();

/* ── TESTIMONIALS ────────────────────────────────── */
(function(){
  const track = document.getElementById('testiTrack');
  const dotsC = document.getElementById('tcDots');
  if(!track) return;
  track.innerHTML = REVIEWS.map(r=>`
    <div class="tc-card">
      <div class="tc-stars">${'★'.repeat(r.rating)}</div>
      <div class="tc-text">"${r.text}"</div>
      <div class="tc-author">
        <div class="tc-av">${r.init}</div>
        <div>
          <div class="tc-name">${r.name}</div>
          <div class="tc-meta">${r.plat} · ${r.date}</div>
        </div>
      </div>
    </div>`).join('');
  if(dotsC) dotsC.innerHTML = REVIEWS.map((_,i)=>`<span class="hdot${i===0?' active':''}"></span>`).join('');
  let cur=0;
  const cards = qsa('.tc-card', track);
  const tcDots = qsa('.hdot', dotsC||document.createElement('div'));
  const perView = ()=> window.innerWidth<600?1:window.innerWidth<900?2:3;
  function goT(n){
    const max = Math.max(0, cards.length - perView());
    cur = Math.min(Math.max(0,n), max);
    const w = (track.firstElementChild?.offsetWidth||280)+24;
    track.style.transform=`translateX(-${cur*w}px)`;
    tcDots.forEach((d,i)=>d.classList.toggle('active',i===cur));
  }
  const prev=document.getElementById('tPrev'), next=document.getElementById('tNext');
  if(prev) prev.addEventListener('click',()=>goT(cur-1));
  if(next) next.addEventListener('click',()=>goT(cur+1));
  tcDots.forEach((d,i)=>d.addEventListener('click',()=>goT(i)));
  window.addEventListener('resize',()=>goT(0),{passive:true});
})();

/* ── MENU PAGE ───────────────────────────────────── */
(function(){
  const content = document.getElementById('menuContent');
  if(!content) return;

  let activeFilter='all', searchVal='';

  function tagClass(t){
    if(t==='Veg'||t==='Vegetarian') return 'veg';
    if(t==='GF'||t==='Gluten-Free') return 'gf';
    return '';
  }

  function matchFilter(item){
    const text = (item.name+' '+item.desc+' '+item.tags.join(' ')).toLowerCase();
    const sv = searchVal.toLowerCase();
    if(sv && !text.includes(sv)) return false;
    if(activeFilter==='all') return true;
    if(activeFilter==='veg') return item.tags.some(t=>t==='Veg'||t==='Vegetarian');
    if(activeFilter==='vegan') return item.tags.includes('Vegan');
    if(activeFilter==='gf') return item.tags.some(t=>t==='GF'||t==='Gluten-Free');
    if(activeFilter==='chef') return item.tags.some(t=>t==="Chef Pick"||t==='#1 Best Seller');
    return true;
  }

  function render(){
    let html='', hasAny=false;
    Object.entries(MENU_DATA).forEach(([key,cat])=>{
      const filtered = cat.items.filter(matchFilter);
      if(!filtered.length) return;
      hasAny=true;
      html+=`<div class="menu-cat" id="sec-${key}">
        <div class="mcat-head">
          <span class="mcat-ico">${cat.icon}</span>
          <div><h2>${cat.title}</h2><div class="mcat-desc">${cat.desc}</div></div>
        </div>
        <div class="mitems-grid">
          ${filtered.map(item=>`
            <div class="mi-card">
              <img class="mi-img" src="${item.img}" alt="${item.name}" loading="lazy"/>
              <div class="mi-info">
                <div class="mi-top">
                  <div class="mi-name">${item.name}</div>
                  <div class="mi-price">${item.price}</div>
                </div>
                <div class="mi-desc">${item.desc}</div>
                <div class="mi-tags-row">
                  ${item.tags.map(t=>`<span class="mi-tag ${tagClass(t)}">${t}</span>`).join('')}
                  <button class="mi-add" title="Add to cart" onclick="addToCart({id:${Math.random().toString(36).slice(2)},name:'${item.name.replace(/'/g,"\\'")}',price:'${item.price}',img:'${item.img}'})">+</button>
                </div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
    });
    if(!hasAny) html=`<div class="no-results"><i class="fas fa-search"></i><p>No dishes found. Try different search terms.</p></div>`;
    content.innerHTML = html;
    initAOS();
  }

  render();

  // Search
  const searchEl = document.getElementById('menuSearch');
  if(searchEl) searchEl.addEventListener('input',e=>{ searchVal=e.target.value; render(); });

  // Diet filter
  qsa('.diet-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      qsa('.diet-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.f;
      render();
    });
  });

  // Cat nav scroll spy
  const catNav = document.getElementById('catNav');
  if(catNav){
    window.addEventListener('scroll',()=>{
      const cats = qsa('.menu-cat');
      let cur='';
      cats.forEach(c=>{ if(c.getBoundingClientRect().top<=150) cur=c.id; });
      qsa('.cat-a',catNav).forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
    },{passive:true});
  }
})();

/* ── GALLERY PAGE ────────────────────────────────── */
(function(){
  const grid = document.getElementById('galGrid');
  if(!grid) return;

  let activeCat='all';
  let lbIdx=0;
  let visItems=[];

  function renderGal(){
    visItems = GALLERY_ITEMS.filter(i=>activeCat==='all'||i.cat===activeCat);
    grid.innerHTML = visItems.map((item,i)=>`
      <div class="gal-item" data-idx="${i}" data-cat="${item.cat}">
        <img src="${item.src}" alt="${item.cap}" loading="lazy"/>
        <div class="gal-ov"><i class="fas fa-expand-alt"></i></div>
      </div>`).join('');
    qsa('.gal-item',grid).forEach(el=>{
      el.addEventListener('click',()=>openLB(+el.dataset.idx));
    });
  }
  renderGal();

  qsa('.gf-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      qsa('.gf-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      activeCat=btn.dataset.g;
      renderGal();
    });
  });

  // Lightbox
  const lb=document.getElementById('lightbox');
  const lbImg=document.getElementById('lbImg');
  const lbCap=document.getElementById('lbCap');
  const lbBg=document.getElementById('lbBg');
  if(!lb) return;

  function openLB(idx){ lbIdx=idx; lb.classList.add('active'); updateLB(); document.body.style.overflow='hidden'; }
  function closeLB(){ lb.classList.remove('active'); document.body.style.overflow=''; }
  function updateLB(){ const item=visItems[lbIdx]; if(!item) return; lbImg.src=item.src; if(lbCap) lbCap.textContent=item.cap; }

  if(lbBg) lbBg.addEventListener('click',closeLB);
  document.getElementById('lbClose')?.addEventListener('click',closeLB);
  document.getElementById('lbPrev')?.addEventListener('click',()=>{ lbIdx=(lbIdx-1+visItems.length)%visItems.length; updateLB(); });
  document.getElementById('lbNext')?.addEventListener('click',()=>{ lbIdx=(lbIdx+1)%visItems.length; updateLB(); });
  document.addEventListener('keydown',e=>{ if(!lb.classList.contains('active')) return; if(e.key==='Escape') closeLB(); if(e.key==='ArrowLeft'){ lbIdx=(lbIdx-1+visItems.length)%visItems.length; updateLB(); } if(e.key==='ArrowRight'){ lbIdx=(lbIdx+1)%visItems.length; updateLB(); } });
})();

/* ── FAQ PAGE ────────────────────────────────────── */
(function(){
  const list = document.getElementById('faqList');
  if(!list) return;
  list.innerHTML = FAQS.map((f,i)=>`
    <div class="faq-item" id="faq-${i}">
      <button class="faq-q" onclick="toggleFAQ(${i})">
        <span>${f.q}</span><i class="fas fa-chevron-down"></i>
      </button>
      <div class="faq-a">${f.a}</div>
    </div>`).join('');
})();

window.toggleFAQ = function(i){
  const item = document.getElementById('faq-'+i);
  if(!item) return;
  const isOpen = item.classList.contains('open');
  qsa('.faq-item').forEach(el=>el.classList.remove('open'));
  if(!isOpen) item.classList.add('open');
};

/* ── FORMS ───────────────────────────────────────── */
window.handleRes = function(e){
  e.preventDefault();
  showToast('🎉 Reservation confirmed! Check your email shortly.','ok');
  e.target.reset();
};
window.handleContact = function(e){
  e.preventDefault();
  showToast('✅ Message sent! We\'ll be in touch soon.','ok');
  e.target.reset();
};
window.handleNL = function(e){
  e.preventDefault();
  showToast('🎊 Subscribed! Welcome to Guru Palace.','ok');
  const el=document.getElementById('nlEmail');
  if(el) el.value='';
};

/* ── SET MIN DATE on reservation form ────────────── */
(function(){
  const d = document.getElementById('resDate');
  if(d){ const t=new Date(); d.min=t.toISOString().split('T')[0]; }
})();