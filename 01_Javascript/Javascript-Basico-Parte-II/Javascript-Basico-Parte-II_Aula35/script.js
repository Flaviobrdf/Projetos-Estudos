const c1=document.querySelector("#c1")

const msg=()=>{
   alert("clicou")
}

/*
c1.addEventListener("click",(evt)=>{
   const el=evt.target
   el.classList.add("destaque")
   }
)*/

const cursos=[...document.querySelectorAll(".curso")]

cursos.map((el)=>{
      el.addEventListener("click",(evt)=>{
         const el=evt.target
         el.classList.add("destaque")
         console.log(el.innerHTML+ " foi clicado");
      })
})

cursos.map((el)=>{
   el.addEventListener("click",(evt)=>{
      const el=evt.target
      el.classList.add("destaque")
      console.log(el.id+ " foi clicado");
   })
})