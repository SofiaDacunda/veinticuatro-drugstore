const productos = [
  {
    nombre: "Papas Lays",
    precio: 7500,
    categoria: "snack",
    imagen: "img/lays.png",
  },
  {
    nombre: "Cerveza Schneider",
    precio: 2000,
    categoria: "bebida",
    imagen: "img/schneider.png",
  },
  {
    nombre: "RedBull",
    precio: 3000,
    categoria: "energizante",
    imagen: "img/redbull.png",
  },
  {
    nombre: "Maní salado",
    precio: 1800,
    categoria: "snack",
    imagen: "img/mani.png",
  },
  {
    nombre: "Agua Villa del Sur",
    precio: 1800,
    categoria: "bebida",
    imagen: "img/villadelsur.png",
  },
  {
    nombre: "Coca-Cola 500ml",
    precio: 1500,
    categoria: "bebida",
    imagen: "img/coca.png",
  },
  {
    nombre: "Monster Energy",
    precio: 3000,
    categoria: "energizante",
    imagen: "img/monster.png",
  },
  {
    nombre: "Alfajor Gula Blanco",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/gulablanco.png",
  },
  {
    nombre: "Alfajor Gula Negro",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/gulanegro.png",
  },
  {
    nombre: "Alfajor Gulero",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/gulero.png",
  },
  {
    nombre: "Alfajor Rasta Blanco",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/rastablanco.png",
  },
  {
    nombre: "Alfajor Rasta Negro",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/rastanegro.png",
  },
  {
    nombre: "Alfajor Maradona Blanco",
    precio: 1100,
    categoria: "golosinas",
    imagen: "img/maradonablanco.png",
  },
  {
    nombre: "Alfajor Maradona Negro",
    precio: 1100,
    categoria: "golosinas",
    imagen: "img/maradonanegro.png",
  },
  {
    nombre: "Alfajor Oreo x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/alfajororeo.png",
  },
  {
    nombre: "Alfajor Milka Mousse Blanco",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/milkamousseblanco.png",
  },
  {
    nombre: "Alfajor Pepitos x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/alfajorpepitos.png",
  },
  {
    nombre: "Alfajor Fantoche Triple Blanco",
    precio: 1100,
    categoria: "golosinas",
    imagen: "img/fantocheblanco.png",
  },
  {
    nombre: "Alfajor Fantoche Triple Negro",
    precio: 1100,
    categoria: "golosinas",
    imagen: "img/fantochenegro.png",
  },
  {
    nombre: "Alfajor Guaymallen Blanco 38gr",
    precio: 400,
    categoria: "golosinas",
    imagen: "img/guaymallen38gr.png",
  },
  {
    nombre: "Alfajor Guaymallen Negro 70gr",
    precio: 600,
    categoria: "golosinas",
    imagen: "img/guaymallen70gr.png",
  },
  {
    nombre: "Alfajor Guaymallen Membrillo 70gr",
    precio: 600,
    categoria: "golosinas",
    imagen: "img/guaymallenmembrillo70gr.png",
  },
  {
    nombre: "Mantecol Clasico",
    precio: 9000,
    categoria: "golosinas",
    imagen: "img/mantecol.png",
  },
  {
    nombre: "Tatin Negro",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/tatinnegro.png",
  },
  {
    nombre: "Tatin Blanco",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/tatinblanco.png",
  },
  {
    nombre: "Tatin Blanco x3",
    precio: 900,
    categoria: "golosinas",
    imagen: "img/tatinx3blanco.png",
  },
  {
    nombre: "Tatin Negro x3",
    precio: 900,
    categoria: "golosinas",
    imagen: "img/tatinx3negro.png",
  },
  {
    nombre: "ByN Negro x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/bynnegro.png",
  },
  {
    nombre: "ByN Blanco x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/bynblanco.png",
  },
  {
    nombre: "Alfajor Chocotorta",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/alfajorchocotorta.png",
  },
  {
    nombre: "Alfajor Aguila Brownie",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/aguilabrownie.png",
  },
  {
    nombre: "Alfajor Aguila Clasico",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/aguilaclasico.png",
  },
  {
    nombre: "Alfajor Aguila Coco",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/aguilacoco.png",
  },
  {
    nombre: "Alfajor Block x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/alfajorblockx3.png",
  },
  {
    nombre: "Alfajor Bon o Bon x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/alfajorbonobonx3.png",
  },
  {
    nombre: "Alfajor Toffi Negro x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/toffinegrox3.png",
  },
  {
    nombre: "Alfajor Toffi Blanco x3",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/toffiblancox3.png",
  },
  {
    nombre: "Bon o Bon Relleno 160gr",
    precio: 7500,
    categoria: "golosinas",
    imagen: "img/bonobonrelleno.png",
  },
  {
    nombre: "Bon o Bon Blanco",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/bonobonblanco.png",
  },
  {
    nombre: "Bon o Bon Negro",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/bonobonnegro.png",
  },
  {
    nombre: "Bon o Bon Coco",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/bonoboncoco.png",
  },
  {
    nombre: "Bon o Bon Aguila",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/bonobonaguila.png",
  },
  {
    nombre: "Cofler Air Blanco 55gr",
    precio: 3500,
    categoria: "golosinas",
    imagen: "img/coflerblanco55g.png",
  },
  {
    nombre: "Cofler Air Blanco 100gr",
    precio: 5500,
    categoria: "golosinas",
    imagen: "img/coflerblanco100g.png",
  },
  {
    nombre: "Cofler Air Leche 100gr",
    precio: 5500,
    categoria: "golosinas",
    imagen: "img/coflerleche100g.png",
  },
  {
    nombre: "Cofler Air Leche 55gr",
    precio: 3500,
    categoria: "golosinas",
    imagen: "img/coflerleche55g.png",
  },
  {
    nombre: "Cofler Air Mixto 55gr",
    precio: 3500,
    categoria: "golosinas",
    imagen: "img/coflermixto55g.png",
  },
  {
    nombre: "Cofler Air Mixto 100gr",
    precio: 5500,
    categoria: "golosinas",
    imagen: "img/coflermixto100g.png",
  },
  {
    nombre: "Cofler Air Alemdras 55gr",
    precio: 3500,
    categoria: "golosinas",
    imagen: "img/cofleralmendras55g.png",
  },
  {
    nombre: "Cofler Air Almendras 100gr",
    precio: 5500,
    categoria: "golosinas",
    imagen: "img/cofleralmendras100g.png",
  },
  {
    nombre: "Cofler Air Bon o Bon 55gr",
    precio: 3500,
    categoria: "golosinas",
    imagen: "img/coflerbonobon55g.png",
  },
  {
    nombre: "Cofler Rocklet 55gr",
    precio: 3000,
    categoria: "golosinas",
    imagen: "img/coflerrocklet.png",
  },
  {
    nombre: "Cofler Yogurt Frutilla 55gr",
    precio: 3000,
    categoria: "golosinas",
    imagen: "img/cofleryogurt.png",
  },
  {
    nombre: "Cofler Blanco Chocolinas 55gr",
    precio: 3000,
    categoria: "golosinas",
    imagen: "img/coflerchocolinas.png",
  },
  {
    nombre: "Cofler Tres Placeres 55gr",
    precio: 3000,
    categoria: "golosinas",
    imagen: "img/cofler3placeres.png",
  },
  {
    nombre: "Block Negro 38gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/blockn38g.png",
  },
  {
    nombre: "Block Blanco 38gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/blockb38g.png",
  },
  {
    nombre: "Block Negro 110gr",
    precio: 4500,
    categoria: "golosinas",
    imagen: "img/blockn110g.png",
  },
  {
    nombre: "Block Mani con Chocolate 40gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/blockm40g.png",
  },
  {
    nombre: "Block Negro 170gr",
    precio: 8000,
    categoria: "golosinas",
    imagen: "img/block170g.png",
  },
  {
    nombre: "Block Miti Miti 170gr",
    precio: 8000,
    categoria: "golosinas",
    imagen: "img/blockm170g.png",
  },
  {
    nombre: "Block Negro 300",
    precio: 14000,
    categoria: "golosinas",
    imagen: "img/block300.png",
  },
  {
    nombre: "Aguila Negro",
    precio: 5700,
    categoria: "golosinas",
    imagen: "img/aguilan.png",
  },
  {
    nombre: "Aguila 60% Cacao",
    precio: 9000,
    categoria: "golosinas",
    imagen: "img/aguila60c.png",
  },
  {
    nombre: "Aguila 80% Cacao",
    precio: 11000,
    categoria: "golosinas",
    imagen: "img/aguila80c.png",
  },
  {
    nombre: "Aguila Blanco",
    precio: 5000,
    categoria: "golosinas",
    imagen: "img/aguilab.png",
  },
  {
    nombre: "Aguila 60% Cacao con Naranja",
    precio: 7500,
    categoria: "golosinas",
    imagen: "img/aguila60n.png",
  },
  {
    nombre: "Arcor Chocolate Crispy",
    precio: 4000,
    categoria: "golosinas",
    imagen: "img/arcorcrispy.png",
  },
  {
    nombre: "Arcor Chocolate Blanco y Mani",
    precio: 4000,
    categoria: "golosinas",
    imagen: "img/arcorbym.png",
  },
  {
    nombre: "Tofi Negro 27gr",
    precio: 1600,
    categoria: "golosinas",
    imagen: "img/tofin.png",
  },
  {
    nombre: "Tofi Blanco 27gr",
    precio: 1600,
    categoria: "golosinas",
    imagen: "img/tofib.png",
  },
  {
    nombre: "Cofler Cubanitos sabor Chocolate",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/coflercc.png",
  },
  {
    nombre: "Cofler Cubanitos sabor Avellanas",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/coflerca.png",
  },
  {
    nombre: "Cofler Cubanitos sabor Dark",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/coflercd.png",
  },
  {
    nombre: "Arcor Milk 20gr",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/arcormilk.png",
  },
  {
    nombre: "Arcor Negro",
    precio: 1200,
    categoria: "golosinas",
    imagen: "img/arcorn.png",
  },
  {
    nombre: "Arcor Blanco",
    precio: 1200,
    categoria: "golosinas",
    imagen: "img/arcorb.png",
  },
  {
    nombre: "Barra Bon o Bon Blanco",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/barrabb.png",
  },
  {
    nombre: "Barra Bon o Bon Negro",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/barrabn.png",
  },
  {
    nombre: "Barra Block XL",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/blockxl.png",
  },
  {
    nombre: "Barra Block Max",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/blockmax.png",
  },
  {
    nombre: "Rocklets 40gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/rocklet40g.png",
  },
  {
    nombre: "Rocklets Mani 40gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/rockletm40.png",
  },
  {
    nombre: "Rocklets Bolls 40gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/rockletbolls.png",
  },
  {
    nombre: "Rocklets 20gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/rocklet40g.png",
  },
  {
    nombre: "Rocklets Extreme 20gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/rocklete.png",
  },
  {
    nombre: "Rocklets Picante 20gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/rockletp.png",
  },
  {
    nombre: "Cereal Mix Almendras, Semillas de Girasol y Mani",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/cerealmixaym.png",
  },
  {
    nombre: "Cereal Mix Balance Yogurt y Frutilla",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/cerealmixyyf.png",
  },
  {
    nombre: "Cereal Mix Original",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/cerealmixo.png",
  },
  {
    nombre: "Cereal Mix Chocolate 48% Cacao, Almendras y Mani",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/cerealmix48.png",
  },
  {
    nombre: "Cereal Mix Chocolate y Almendras",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/cerealmixcya.png",
  },
  {
    nombre: "Mogul Jelly Beans 50gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/moguljb.png",
  },
  {
    nombre: "Mogul Extreme Picante Palotes 48gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/mogulep.png",
  },
  {
    nombre: "Mogul Extreme Acido/Dulce 45gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/mogulea.png",
  },
  {
    nombre: "Mogul Conitos 80gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/mogulc.png",
  },
  {
    nombre: "Mogul Jelly Buttons 80gr",
    precio: 1800,
    categoria: "golosinas",
    imagen: "img/moguljb80.png",
  },
  {
    nombre: "Mogul Eucaliptus 50gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/mogule.png",
  },
  {
    nombre: "Mogul Moras 50gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/mogulm.png",
  },
  {
    nombre: "Mogul Rodajas Acidas 50gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/mogulra.png",
  },
  {
    nombre: "Mogul Tutti-Frutti 50gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/mogultf.png",
  },
  {
    nombre: "Mogul Bananitas 30gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/mogulb.png",
  },
  {
    nombre: "Mogul Ositos 30gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/mogulo.png",
  },
  {
    nombre: "Mogul Piecitos 30gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/mogulp.png",
  },
  {
    nombre: "Mogul Cerebritos Rellenos 30gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/mogulcr.png",
  },
  {
    nombre: "Mogul Tiraboncitos 30gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/mogult.png",
  },
  {
    nombre: "Mogul Extreme Picante 30gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/mogulep30.png",
  },
  {
    nombre: "Mogul Frutales",
    precio: 500,
    categoria: "golosinas",
    imagen: "img/mogulf.png",
  },
  {
    nombre: "Mogul Extreme Tubitos 15gr",
    precio: 700,
    categoria: "golosinas",
    imagen: "img/mogulet.png",
  },
  {
    nombre: "Mogul Viboritas 30gr",
    precio: 800,
    categoria: "golosinas",
    imagen: "img/mogulv.png",
  },
  {
    nombre: "Mogul Bañadas 80gr",
    precio: 2300,
    categoria: "golosinas",
    imagen: "img/mogulbañadas.png",
  },
  {
    nombre: "Rhodesia",
    precio: 1200,
    categoria: "golosinas",
    imagen: "img/rhodesia.png",
  },
  {
    nombre: "Tita",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/tita.png",
  },
  {
    nombre: "Bananita Dolca 14gr",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/dolca14.png",
  },
  {
    nombre: "Bananita Dolca 30gr",
    precio: 1500,
    categoria: "golosinas",
    imagen: "img/dolca30.png",
  },
  {
    nombre: "Kinder Bueno Negro",
    precio: 3000,
    categoria: "golosinas",
    imagen: "img/kinderbn.png",
  },
  {
    nombre: "Kinder Bueno Blanco",
    precio: 3000,
    categoria: "golosinas",
    imagen: "img/kinderbb.png",
  },
  {
    nombre: "KitKat Clasico",
    precio: 2000,
    categoria: "golosinas",
    imagen: "img/kitkatc.png",
  },
  {
    nombre: "KitKat Dark",
    precio: 2000,
    categoria: "golosinas",
    imagen: "img/kitkatd.png",
  },
  {
    nombre: "KitKat White",
    precio: 2000,
    categoria: "golosinas",
    imagen: "img/kitkatw.png",
  },
  {
    nombre: "KitKat Triple Chocolate",
    precio: 2000,
    categoria: "golosinas",
    imagen: "img/kitkattc.png",
  },
  {
    nombre: "Kinder Huevo",
    precio: 2600,
    categoria: "golosinas",
    imagen: "img/kinderh.png",
  },
  {
    nombre: "Kinder Barrita",
    precio: 1000,
    categoria: "golosinas",
    imagen: "img/kinderbarrita.png",
  },
  {
    nombre: "Quento Papas Clasicas",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentopc.png",
  },
  {
    nombre: "Quento Papas sabor Queso Crema y Ciboukette",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentopcyc.png",
  },
  {
    nombre: "Quento Papas sabor Ketchup",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentok.png",
  },
  {
    nombre: "Quento Papas sabor Salame",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentos.png",
  },
  {
    nombre: "Quento Papas sabor Queso Cheddar",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentoc.png",
  },
  {
    nombre: "Quento Nachos sabor Queso",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quenton.png",
  },
  {
    nombre: "Quento Papas sabor Jamon Serrano",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentojs.png",
  },
  {
    nombre: "Quento Papas sabor Asado Criollo",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentoac.png",
  },
  {
    nombre: "Quento Batatas",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentob.png",
  },
  {
    nombre: "Quento Papas sabor Mostaza",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentom.png",
  },
  {
    nombre: "Quento Mega Queso",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentomq.png",
  },
  {
    nombre: "Quento Papas sabor BBQ",
    precio: 2500,
    categoria: "snack",
    imagen: "img/quentobbq.png",
  },
  {
    nombre: "Yerba Mañanita 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/mañanita.png",
  },
  {
    nombre: "Yerba Nobleza Gauchca 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/nobleza.png",
  },
  {
    nombre: "Yerba Rosamonte 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/rosamonte.png",
  },
  {
    nombre: "Yerba Playadito 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/playadito.png",
  },
  {
    nombre: "Yerba Don Basilio 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/donbasilio.png",
  },
  {
    nombre: "Yerba Sinceridad 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/sinceridad.png",
  },
  {
    nombre: "Yerba Taragui 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/taragui.png",
  },
  {
    nombre: "Yerba Aguantadora 500gr",
    precio: 2800,
    categoria: "yerbas",
    imagen: "img/aguantadora.png",
  },
  {
    nombre: "Galletitas Oreo 118gr",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/oreo.png",
  },
  {
    nombre: "Galletitas Don Satur Bizcocho salado",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/saturbs.png",
  },
  {
    nombre: "Galletitas Don Satur Bizcocho dulce",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/saturb.png",
  },
  {
    nombre: "Galletitas Don Satur Bizcocho negrito",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/saturt.png",
  },
  {
    nombre: "Galletitas Mellizas",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/mellizas.png",
  },
  {
    nombre: "Galletitas Rumba",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/rumba.png",
  },
  {
    nombre: "Galletitas Pepitos",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/pepitos.png",
  },
  {
    nombre: "Galletitas Diversion",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/diversion.png",
  },
  {
    nombre: "Galletitas Surtidas",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/surtidas.png",
  },
  {
    nombre: "Galletitas Tia Maruca Naranjitas",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/tmn.png",
  },
  {
    nombre: "Galletitas Tia Maruca Coockies con Chips",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/tmc.png",
  },
  {
    nombre: "Galletitas Tia Maruca Palmeritas",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/tmp.png",
  },
  {
    nombre: "9 de Oro Agridulce",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/9deoroa.png",
  },
  {
    nombre: "9 de Oro Clasicas",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/9deoroc.png",
  },
  {
    nombre: "9 de Oro Azucaradas",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/9deoroaz.png",
  },
  {
    nombre: "9 de Oro con Membrillo",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/9deorop.png",
  },
  {
    nombre: "Opera",
    precio: 1800,
    categoria: "masitas",
    imagen: "img/opera.png",
  },
];

// Asignar id único
productos.forEach((producto, index) => (producto.id = index));

let carrito = [];
const cantidades = {}; // 🧮 Cantidades temporales por producto

// 🖼️ Mostrar productos
function mostrarProductos(productosFiltrados) {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";

  productosFiltrados.forEach((producto) => {
    cantidades[producto.id] = 1; // Valor inicial

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
    tarjeta.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio}</p>
      <div class="cantidad-control">
        <button class="restar" data-id="${producto.id}">−</button>
        <span id="cant-${producto.id}">1</span>
        <button class="sumar" data-id="${producto.id}">+</button>
      </div>
      <button class="agregar-btn" data-id="${producto.id}">Agregar al carrito</button>
    `;
    contenedor.appendChild(tarjeta);
  });
}

// 🧼 Filtrar productos
function filtrar(categoria) {
  if (categoria === "todos") {
    mostrarProductos(productos);
  } else {
    const filtrados = productos.filter((p) => p.categoria === categoria);
    mostrarProductos(filtrados);
  }
}

// 🛒 Agregar al carrito
function agregarAlCarrito(producto, cantidad) {
  const existente = carrito.find((item) => item.nombre === producto.nombre);

  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({ ...producto, cantidad });
  }

  actualizarCarritoVisual();
}

// 👂 Escuchar botones
document.addEventListener("click", function (e) {
  const id = parseInt(e.target.getAttribute("data-id"));

  // + cantidad
  if (e.target.classList.contains("sumar")) {
    cantidades[id] = (cantidades[id] || 1) + 1;
    document.getElementById(`cant-${id}`).textContent = cantidades[id];
  }

  // − cantidad
  if (e.target.classList.contains("restar")) {
    cantidades[id] = Math.max(1, (cantidades[id] || 1) - 1);
    document.getElementById(`cant-${id}`).textContent = cantidades[id];
  }

  // Agregar al carrito
  if (e.target.classList.contains("agregar-btn")) {
    const producto = productos.find((p) => p.id === id);
    const cantidad = cantidades[id] || 1;
    agregarAlCarrito(producto, cantidad);

    cantidades[id] = 1;
    document.getElementById(`cant-${id}`).textContent = 1;

    // Agregar al carrito visualmente
    e.target.classList.add("animado");
    setTimeout(() => {
      e.target.classList.remove("animado");
    }, 400);
  }

  // ❌ Eliminar del carrito
  if (e.target.classList.contains("eliminar-btn")) {
    const index = parseInt(e.target.getAttribute("data-index"));
    carrito.splice(index, 1);
    actualizarCarritoVisual();
  }
});

// 🧾 Mostrar carrito visual
function actualizarCarritoVisual() {
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";

  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.cantidad} x ${item.nombre} – $${subtotal}
      <button class="eliminar-btn" data-index="${index}">❌</button>
    `;
    lista.appendChild(li);
  });

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );
  document.getElementById("total").textContent = `Total: $${total}`;
}

// ✅ Finalizar pedido
function finalizarPedido() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío, Sofi.");
    return;
  }

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );
  alert(`💖 ¡Gracias por tu compra, Sofi!\nTotal a pagar: $${total}`);
  carrito = [];
  actualizarCarritoVisual();
}

// Mostrar todos al iniciar
mostrarProductos(productos);
