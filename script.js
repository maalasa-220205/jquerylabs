$(document).ready(function(){

/* =====================
   SELECTORS EXAMPLE
===================== */

$("#selectorBtn").click(function(){

$("p:first").css("color","red");
$("p:last").css("color","blue");
$("p:even").css("background","lightyellow");
$("p:odd").css("background","lightgreen");

});


/* =====================
   ATTRIBUTE METHODS
===================== */

$("#changeImg").click(function(){

$("#myImg").attr("src","https://picsum.photos/200");

});

$("#disableCheck").click(function(){

$("#check").prop("disabled",true);

});

$("#getValue").click(function(){

alert($("#nameInput").val());

});


/* =====================
   EVENT HANDLING
===================== */

$("#clickBtn").click(function(){

alert("Button Clicked");

});

$("#hoverBox").mouseenter(function(){

$(this).css("background","yellow");

});

$("#hoverBox").mouseleave(function(){

$(this).css("background","lightblue");

});

$("#nameInput").keyup(function(){

console.log("Key released");

});


/* =====================
   STYLE METHODS
===================== */

$("#addClassBtn").click(function(){

$("#styleText").addClass("highlight");

});

$("#removeClassBtn").click(function(){

$("#styleText").removeClass("highlight");

});

$("#toggleClassBtn").click(function(){

$("#styleText").toggleClass("highlight");

});


/* =====================
   DOM TRAVERSING
===================== */

$("#parentBtn").click(function(){

$("#childItem").parent().css("border","3px solid red");

});

$("#childrenBtn").click(function(){

$("#parentList").children().css("background","lightyellow");

});

$("#siblingsBtn").click(function(){

$("#item2").siblings().css("color","blue");

});


/* =====================
   EFFECTS
===================== */

$("#hideBtn").click(function(){

$("#effectBox").hide();

});

$("#showBtn").click(function(){

$("#effectBox").show();

});

$("#fadeBtn").click(function(){

$("#effectBox").fadeToggle();

});

$("#slideBtn").click(function(){

$("#effectBox").slideToggle();

});


/* =====================
   ANIMATION
===================== */

$("#animateBtn").click(function(){

$("#effectBox").animate({
left:'200px',
opacity:'0.5',
height:'150px',
width:'150px'
});

});


});