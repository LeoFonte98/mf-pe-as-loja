const STORAGE_PRODUCTS='mf_products_v2';
const STORAGE_ADMIN='mf_admin_v2';
const defaultProducts=[
{id:1,name:'Módulo de Injeção 51983786',code:'51983786',brand:'Multimarcas',category:'Módulos de Injeção',price:1290,stock:2,image:'',description:'Peça de injeção eletrônica com código para busca rápida.'},
{id:2,name:'Módulo de Injeção 51915359',code:'51915359',brand:'Multimarcas',category:'Módulos de Injeção',price:1290,stock:1,image:'',description:'Produto com preço sugerido e edição simples no painel.'},
{id:3,name:'Painel de Instrumento 5U0920820A',code:'7XNN69A9J',brand:'Volkswagen',category:'Painéis de Instrumento',price:990,stock:1,image:'',description:'Painel de instrumento com aplicação automotiva.'},
{id:4,name:'Módulo Air Bag 13589686',code:'13589686',brand:'Chevrolet',category:'Air Bag',price:890,stock:6,image:'',description:'Módulo air bag com procedência e estoque disponível.'},
{id:5,name:'Air Bag Novo 8200101441A',code:'550 56 90 00',brand:'AutoLiv',category:'Air Bag',price:1190,stock:4,image:'',description:'Air bag novo para venda consultiva.'},
{id:6,name:'Módulo ABS Volkswagen',code:'ABS-VW-002',brand:'Volkswagen',category:'ABS',price:1450,stock:2,image:'',description:'Produto ABS com preço sugerido.'},
{id:7,name:'Chave Presencial Automotiva',code:'KEY-FIAT-005',brand:'Multimarcas',category:'Chaves',price:690,stock:6,image:'',description:'Linha de chaves e sistemas presenciais.'},
{id:8,name:'Hard Disk Automotivo',code:'HD-007',brand:'Multimarcas',category:'Hard Disk',price:540,stock:5,image:'',description:'Hard disk e componentes eletrônicos.'}
];
function loadProducts(){const raw=localStorage.getItem(STORAGE_PRODUCTS);return raw?JSON.parse(raw):defaultProducts;}
function saveProducts(products){localStorage.setItem(STORAGE_PRODUCTS,JSON.stringify(products));}
function brl(v){return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(Number(v||0));}
let products=loadProducts();
const productsGrid=document.getElementById('productsGrid');
const adminProducts=document.getElementById('adminProducts');
const categoryFilter=document.getElementById('categoryFilter');
const searchInput=document.getElementById('search');
function syncCategories(){const cats=['Todas',...new Set(products.map(p=>p.category))];categoryFilter.innerHTML=cats.map(c=>`<option value="${c}">${c}</option>`).join('');}
function renderProducts(){const q=searchInput.value.toLowerCase().trim();const cat=categoryFilter.value;const filtered=products.filter(p=>{const okCat=cat==='Todas'||p.category===cat;const okQ=!q||[p.name,p.code,p.brand,p.category,p.description].join(' ').toLowerCase().includes(q);return okCat&&okQ;});productsGrid.innerHTML=filtered.map(p=>`<div class="card"><div class="card-media">${p.image?`<img src="${p.image}" alt="${p.name}">`:`<div><strong>Imagem em atualização</strong><br><small>${p.code}</small></div>`}</div><div class="card-body"><span class="badge">${p.category}</span><h3>${p.name}</h3><div class="code">Código: ${p.code} • ${p.brand}</div><div class="price">${brl(p.price)}</div><div class="stock">Estoque: ${p.stock}</div><p class="muted">${p.description||''}</p><div class="card-actions"><a class="btn" target="_blank" href="https://wa.me/5519995354522?text=${encodeURIComponent('Olá, tenho interesse na peça '+p.name+' - código '+p.code)}">WhatsApp</a></div></div></div>`).join('');}
function renderAdminList(){adminProducts.innerHTML=products.map(p=>`<div class="admin-item"><strong>${p.name}</strong><br><span class="muted">${p.code} • ${p.category} • ${brl(p.price)} • Estoque ${p.stock}</span><br><br><button class="btn btn-light" onclick="removeProduct(${p.id})">Excluir</button></div>`).join('');}
window.removeProduct=function(id){products=products.filter(p=>p.id!==id);saveProducts(products);syncCategories();renderProducts();renderAdminList();}
function initAdmin(){const logged=localStorage.getItem(STORAGE_ADMIN)==='1';document.getElementById('loginBox').classList.toggle('hidden',logged);document.getElementById('adminBox').classList.toggle('hidden',!logged);}
document.getElementById('loginBtn').onclick=()=>{const u=document.getElementById('adminUser').value;const p=document.getElementById('adminPass').value;if(u==='admin'&&p==='123456'){localStorage.setItem(STORAGE_ADMIN,'1');initAdmin();}else{alert('Usuário ou senha inválidos');}};
document.getElementById('logoutBtn').onclick=()=>{localStorage.removeItem(STORAGE_ADMIN);initAdmin();};
document.getElementById('saveBtn').onclick=()=>{const item={id:Date.now(),name:document.getElementById('name').value,code:document.getElementById('code').value,brand:document.getElementById('brand').value||'Multimarcas',category:document.getElementById('category').value,price:Number(document.getElementById('price').value||0),stock:Number(document.getElementById('stock').value||0),image:document.getElementById('image').value,description:document.getElementById('description').value};if(!item.name||!item.code){alert('Preencha nome e código');return;}products.unshift(item);saveProducts(products);syncCategories();renderProducts();renderAdminList();['name','code','brand','price','stock','image','description'].forEach(id=>document.getElementById(id).value='');};
searchInput.addEventListener('input',renderProducts);
categoryFilter.addEventListener('change',renderProducts);
syncCategories();renderProducts();renderAdminList();initAdmin();
