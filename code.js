var flavor;
var user;
var birthday;
var layers;
var Scale;

//When done button is clicked on homeScreen it will change the screen to the flavor selected
onEvent("doneButton", "click", function( ) {
  playSound("assets/category_app/app_button_3.mp3", false);
  flavor = getText("flavorOption");
  birthday = getText("birthdayOption");
  if (flavor == "Chocolate" && birthday == "Yes") {
    setScreen("birthdayChocolateScale");
    showElement("birthdayChocolateCandle");
  } else if (flavor == "Chocolate" && birthday == "No") {
    setScreen("birthdayChocolateScale");
    hideElement("birthdayChocolateCandle");
  } else if (flavor == "Strawberry" && birthday == "Yes") {
    setScreen("birthdayStrawberryScale");
    showElement("birthdayStrawberryCandle");
  } else if (flavor == "Strawberry" && birthday == "No") {
    setScreen("birthdayStrawberryScale");
    hideElement("birthdayStrawberryCandle");
  } else if (flavor == "Vanilla" && birthday == "Yes") {
    setScreen("birthdayVanillaScale");
    showElement("birthdayVanillaCandle");
  } else {
    setScreen("birthdayVanillaScale");
    hideElement("birthdayVanillaCandle");
  }
});

//The slider goes from 0 to 100 depending on how much they like that flavor it gives a different cake depending on layer and birthday option gives candle
onEvent("birthdayChocolateButton", "click", function( ) {
  playSound("assets/category_app/app_button_3.mp3", false);
  layers = getText("layersOption");
  user = getText("username");
  Scale = getNumber("birthdayChocolateSlider");
  birthday = getText("birthdayOption");
  if (birthday == "Yes") {
    if (layers == 1 && Scale <= 33) {
      showElement("chocolateLOW1Candle");
      setScreen("chocolateLOW1");
      setReceipt();
    } else if (layers==2 && Scale <= 33) {
      showElement("chocolateLOW2Candle");
      setScreen("chocolateLOW2");
      setReceipt();
    } else if (layers==1 && Scale >= 33 && Scale <= 66) {
      showElement("chocolateMID1Candle");
      setScreen("chocolateMID1");
      setReceipt();    
    } else if (layers==2 && Scale >= 33 && Scale <= 66) {
      showElement("chocolateMID2Candle");
      setScreen("chocolateMID2");
      setReceipt();
    } else if (layers==1 && Scale >= 66) {
      showElement("chocolateHIGH1Candle");
      setScreen("chocolateHIGH1");
      setReceipt();
    } else {
      showElement("chocolateHIGH2Candle");
      setScreen("chocolateHIGH2");
      setReceipt();  
    }
  } else {
    if (layers == 1 && Scale <= 33) {
      hideElement("chocolateLOW1Candle");
      setScreen("chocolateLOW1");
      setReceipt();
    } else if (layers==2 && Scale <= 33) {
      hideElement("chocolateLOW2Candle");
      setScreen("chocolateLOW2");
      setReceipt();
    } else if (layers==1 && Scale >= 33 && Scale <= 66) {
      hideElement("chocolateMID1Candle");
      setScreen("chocolateMID1");
      setReceipt();    
    } else if (layers==2 && Scale >= 33 && Scale <= 66) {
      hideElement("chocolateMID2Candle");
      setScreen("chocolateMID2");
      setReceipt();
    } else if (layers==1 && Scale >= 66) {
      hideElement("chocolateHIGH1Candle");
      setScreen("chocolateHIGH1");
      setReceipt();
    } else {
      hideElement("chocolateHIGH2Candle");
      setScreen("chocolateHIGH2");
      setReceipt();  
    }
  }
});


//strawberry slider for birthday option gives candle
onEvent("birthdayStrawberryButton", "click", function( ) {
  playSound("assets/category_app/app_button_3.mp3", false);
  layers = getText("layersOption");
  user = getText("username");
  Scale = getNumber("birthdayStrawberrySlider");
  birthday = getText("birthdayOption");
  if (birthday == "Yes") {
    if (layers == 1 && Scale <= 33) {
      showElement("strawberryLOW1Candle");
      setScreen("strawberryLOW1");
      setReceipt();   
    } else if (layers==2 && Scale <= 33) {
      showElement("strawberryLOW2Candle");
      setScreen("strawberryLOW2");
      setReceipt();     
    } else if (layers==1 && Scale >= 33 && Scale <= 66) {
      showElement("strawberryMID1Candle");
      setScreen("strawberryMID1");
      setReceipt(); 
    } else if (layers==2 && Scale >= 33 && Scale <= 66) {
      showElement("strawberryMID2Candle");
      setScreen("strawberryMID2");
      setReceipt();  
    } else if (layers==1 && Scale >= 66) {
      showElement("strawberryHIGH1Candle");
      setScreen("strawberryHIGH1");
      setReceipt(); 
    } else {
      showElement("strawberryHIGH2Candle");
      setScreen("strawberryHIGH2");
      setReceipt(); 
    }
  } else {
    if (layers == 1 && Scale <= 33) {
      hideElement("strawberryLOW1Candle");
      setScreen("strawberryLOW1");
      setReceipt();   
    } else if (layers==2 && Scale <= 33) {
      hideElement("strawberryLOW2Candle");
      setScreen("strawberryLOW2");
      setReceipt();     
    } else if (layers==1 && Scale <= 66) {
      hideElement("strawberryMID1Candle");
      setScreen("strawberryMID1");
      setReceipt(); 
    } else if (layers==2 && Scale <= 66) {
      hideElement("strawberryMID2Candle");
      setScreen("strawberryMID2");
      setReceipt();  
    } else if (layers==1) {
      hideElement("strawberryHIGH1Candle");
      setScreen("strawberryHIGH1");
      setReceipt(); 
    } else {
      hideElement("strawberryHIGH2Candle");
      setScreen("strawberryHIGH2");
      setReceipt(); 
    }
  }
});

//goes to vanilla slider with candle for birthday option
onEvent("birthdayVanillaButton", "click", function( ) {
  playSound("assets/category_app/app_button_3.mp3", false);
  layers = getText("layersOption");
  user = getText("username");
  Scale = getNumber("birthdayVanillaSlider");
  birthday = getText("birthdayOption");
  if (birthday=="Yes") {
    if (layers == 1 && Scale <= 33) {
      showElement("vanillaLOW1Candle");
      setScreen("vanillaLOW1");
      setReceipt();
    } else if (layers==2 && Scale <= 33) {
      showElement("vanillaLOW2Candle");
      setScreen("vanillaLOW2");
      setReceipt();
    } else if (layers==1 && Scale <= 66) {
      showElement("vanillaMID1Candle");
      setScreen("vanillaMID1");
      setReceipt();    
    } else if (layers==2 && Scale <= 66) {
      showElement("vanillaMID2Candle");
      setScreen("vanillaMID2");
      setReceipt();
    } else if (layers==1) {
      showElement("vanillaHIGH1Candle");
      setScreen("vanillaHIGH1");
      setReceipt();
    } else {
      showElement("vanillaHIGH2Candle");
      setScreen("vanillaHIGH2");
      setReceipt();  
    }
  } else {
    if (layers == 1 && Scale <= 33) {
      hideElement("vanillaLOW1Candle");
      setScreen("vanillaLOW1");
      setReceipt();
    } else if (layers==2 && Scale <= 33) {
      hideElement("vanillaLOW2Candle");
      setScreen("vanillaLOW2");
      setReceipt();
    } else if (layers==1 && Scale <= 66) {
      hideElement("vanillaMID1Candle");
      setScreen("vanillaMID1");
      setReceipt();    
    } else if (layers==2 && Scale <= 66) {
      hideElement("vanillaMID2Candle");
      setScreen("vanillaMID2");
      setReceipt();
    } else if (layers==1) {
      hideElement("vanillaHIGH1Candle");
      setScreen("vanillaHIGH1");
      setReceipt();
    } else {
      hideElement("vanillaHIGH2Candle");
      setScreen("vanillaHIGH2");
      setReceipt();  
    }
  }
});


onEvent("backChocolateHigh1", "click", home);
onEvent("backChocolateHigh2", "click", home);
onEvent("backChocolateMid1", "click", home);
onEvent("backChocolateMid2", "click", home);
onEvent("backChocolateLow1", "click", home);
onEvent("backChocolateLow2", "click", home);

onEvent("backStrawberryHigh1", "click", home);
onEvent("backStrawberryHigh2", "click", home);
onEvent("backStrawberryMid1", "click", home);
onEvent("backStrawberryMid2", "click", home);
onEvent("backStrawberryLow1", "click", home);
onEvent("backStrawberryLow2", "click", home);

onEvent("backVanillaHigh1", "click", home);
onEvent("backVanillaHigh2", "click", home);
onEvent("backVanillaMid1", "click", home);
onEvent("backVanillaMid2", "click", home);
onEvent("backVanillaLow1", "click", home);
onEvent("backVanillaLow2", "click", home);

//Random screen button goes to homescreen
onEvent("backRandom", "click", function( ) {
  setScreen("homeScreen");
  playSound("assets/category_app/app_button_3.mp3", false);
});



//RANDOM CAKE LIST
onEvent("makeCakeButton", "click", function( ){
  hideElement("randomCandle");
  showElement("oneLayerLeft");
  showElement("twoLayerLeft"); 
  showElement("oneLayerRight");
  showElement("twoLayerRight");
  showElement("oneLayerDoneButton");
  hideElement("receipt");
  hideElement("backRandom");
  setScreen("layerRandom");
  playSound("assets/category_app/app_button_3.mp3", false);
});

var bottomLayerList = [];
var bottomIndex = 0;
var topLayerList = [];
var topIndex = 0;

fillLists();
updateScreen();

onEvent("oneLayerLeft","click",function(){
  if(bottomIndex > 0){
    bottomIndex = bottomIndex - 1;
  }
  playSound("assets/category_app/app_button_3.mp3", false);
  updateScreen();
});

onEvent("oneLayerRight","click",function(){
  if(bottomIndex < bottomLayerList.length-1){
    bottomIndex = bottomIndex + 1;
  }
  playSound("assets/category_app/app_button_3.mp3", false);
  updateScreen();
});

onEvent("twoLayerLeft","click",function(){
  if(topIndex > 0){
    topIndex = topIndex - 1;
  }
  playSound("assets/category_app/app_button_3.mp3", false);
  updateScreen();
});

onEvent("twoLayerRight","click",function(){
  if(topIndex < topLayerList.length - 1){
    topIndex = topIndex + 1;
  }
  playSound("assets/category_app/app_button_3.mp3", false);
  updateScreen();
});

function updateScreen(){
  var currentBottom = bottomLayerList[bottomIndex];
  var currentTop = topLayerList[topIndex];
  setProperty("bottomImage","image",currentBottom);
  setProperty("topImage","image",currentTop);
}

function fillLists(){
  appendItem(bottomLayerList, "29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(7).png");
  appendItem(bottomLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(6).png");
  appendItem(bottomLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(3).png");
  appendItem(topLayerList, "29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(5).png");
  appendItem(topLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(4).png");
  appendItem(topLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(2).png");
 
  appendItem(bottomLayerList, "29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(9).png");
  appendItem(bottomLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(12).png");
  appendItem(bottomLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(11).png");
  appendItem(topLayerList, "29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(8).png");
  appendItem(topLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(13).png");
  appendItem(topLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(10).png");

  appendItem(bottomLayerList, "29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(15).png");
  appendItem(bottomLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(18).png");
  appendItem(bottomLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(20).png");
  appendItem(topLayerList, "29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(14).png");
  appendItem(topLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(17).png");
  appendItem(topLayerList,"29a62f00-9dc1-4bab-8557-5927f6d82287.sketchpad-(19).png");
}

onEvent("oneLayerDoneButton", "click", function( ) {
  birthday = getText("birthdayOption");
    if (birthday == "Yes"){
    showElement("randomCandle");
    }
  hideElement("oneLayerLeft");
  hideElement("twoLayerLeft"); 
  hideElement("oneLayerRight");
  hideElement("twoLayerRight");
  hideElement("oneLayerDoneButton");
  showElement("receipt");
  showElement("backRandom");
  user = getText("username");
  setProperty("randomLabel", "text", user);
  playSound("assets/category_app/app_button_3.mp3", false);
});

function setReceipt() {
   user = getText("username");
   for (var i = 0; i <= 17; i++) {
    setProperty("usernamePaper"+i, "text", user);
  }
}

function home(){
  setScreen("homeScreen");
  playSound("assets/category_app/app_button_3.mp3", false);
}