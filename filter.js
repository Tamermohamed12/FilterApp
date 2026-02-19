 let img= document.getElementById('imgg');
 let imgbox= document.querySelector('.img-bbox')

 let saturate= document.getElementById('saturate');
 let contrast= document.getElementById('contrast');
 let brightness= document.getElementById('brightness');
 let sepia= document.getElementById('sepia');
 let grayscalle= document.getElementById('grayscale');
 let blurr= document.getElementById("blurs");
 let huerotatee= document.getElementById("hue-rotate");

 let upload= document.getElementById('upload');
 let download= document.getElementById('download');
 let rest= document.querySelector('span');

//  window function
 window.onload=function(){
    download.style.display='none';
    rest.style.display='none'
    imgbox.style.display='none'
 }



//  rest value
 function restvalue(){
   img.style.filter= 'none'
   saturate.value ='100'
   contrast.value ='100'
   brightness.value ='100'
   blurr.value ='0'
   grayscalle.value ='0'
   sepia.value = '0'
   huerotatee.value ='0'
 }
 //  OnChange Function
 upload.onchange = function(){
   download.style.display='block';
   rest.style.display='block'
   imgbox.style.display='block';

   let file= new FileReader();
   file.readAsDataURL(upload.files[0])
   file.onload=function(){
       img.src=file.result
   }
}

  saturate.addEventListener('input' , function(){
   img.style.filter = ' saturate(' + saturate.value + '%)\n'
  }
  )
  contrast.addEventListener('input' , function(){
   img.style.filter = ' contrast(' + contrast.value + '%)\n'
  }
  )
  brightness.addEventListener('input' , function(){
   img.style.filter = ' brightness(' + brightness.value + '%)\n'
  }
  )
  sepia.addEventListener('input' , function(){
   img.style.filter = ` sepia(${sepia.value}%)\n`
  }
  )
  grayscalle.addEventListener('input' , function(){
   img.style.filter = 'grayscale(' + grayscale.value + ')\n'
  }
  )
  blurr.addEventListener('input' , function(){
   img.style.filter = 'blur(' + blurr.value + 'px)\n'
  }
  )
  huerotatee.addEventListener('input' , function(){
   img.style.filter = 'hue-rotate(' + huerotatee.value + 'deg)\n'
  }
  )

  download.onclick= function(){
   download.href=img.src
  }













  //  var filters = document.querySelectorAll('ul li input');

//   filters.forEach(filter =>  {
//       filter.addEventListener('input' , function(){
//          img.style.filter = `
//          saturate(${saturate.value}%)
//          contrast(${contrast.value}%)
//          brightness(${brightness.value}%)
//          sepia(${sepia.value}%)
//          grayscale(${grayscale.value})
//          blur(${blurr.value}px)
//          huerotate(${huerotatee.value}deg)
     
//         `})

//   })



 
   
 

