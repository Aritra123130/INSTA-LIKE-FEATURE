let img = document.querySelector('img');
let lk = document.querySelector('i');

img.addEventListener('dblclick',function(){
    lk.style.opacity =1;
    lk.style.transform = 'translate(-50%,-50%) scale(1)';
      setTimeout(function(){
        lk.style.transform = 'translate(-50%,-500%) scale(1) rotate(60deg)';
      },800);
        setTimeout(function(){
        lk.style.opacity = 0;
         
      },1000);
        setTimeout(function(){
       
         lk.style.transform = 'translate(-50%,-50%) scale(0) rotate(60deg)';
      },1000);

})