let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let mood = 'create';
let tmp;

console.log(title,price,taxes,ads,discount,total,count,category,submit)
// get total
function getTotal()   
{
   // console.log('done')  
   if(price.value !=''){
    let result = (+price.value + +taxes.value +  +ads.value) -  +discount.value;
    total.innerHTML = result;     
    total.style.background = 'green';
    }else{
        total.innerHTML = '';
        total.style.background = ' #a00d02';
    }

   

}



// creat product
let dataPro;

if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product);
}else{
    dataPro =[];
}

// let dataPro = [];


submit.onclick = function(){
    let newPro = {
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),
    }
    // console.log(newPro)   // هنا عشان اتأكد ان الكود اشتغل


    //count
    if(mood === 'create'){
        if(newPro.count > 1){
        for(let i = 0; i < newPro.count;i++){
            dataPro.push(newPro);   
        }
     }else{
        dataPro.push(newPro);
     }
        
    }else{
        dataPro[ tmp  ] = newPro; 
        mood = 'create'; // create ل mood هنا انا بقله بعد ما تعدل رجع بقى ال
        submit.innerHTML = 'create';  // مكتوب create هنا بأكد انه يكون 
        count.style.display = 'block';  // تظهر count  و ارجع ال
    }

   
    
    // dataPro.push(newPro);
    // save localstorage


    localStorage.setItem('product' , JSON.stringify(dataPro) ) ;  
    console.log(dataPro)
    clearData()
    showData()
}
// clear inputs   

function clearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';  // input مش total عشان ال
    count.value = '';
    category.value = '';


}
// read

function showData()
{
    getTotal()
    let table = '';
    for(let i = 0; i< dataPro.length;i++){
       
        table +=`
          <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                         <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>

                    </tr>

                    
        `;
    }


    document.getElementById('tbody').innerHTML = table;
    let btnDelete = document.getElementById('deleteAll');
    if(dataPro.length > 0){
        btnDelete.innerHTML = `
        <button onclick="deleteAll()" >delete All (${dataPro.length})</button>
        
        `
    }else{
        btnDelete.innerHTML = '';

    }
}
showData()



// delete

function deleteData(i)
{
    // console.log(i)
    dataPro.splice(i,1);
    localStorage.product = JSON.stringify(dataPro); 
    showData()

}
function deleteAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData()
}

// update

function updateData(i){
    // console.log(i)
       title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal() ;
    count.style.display = 'none';   
    category.value = dataPro[i].category;
    submit.innerHTML = 'update';
    mood = 'update';
    tmp = i; 
    scroll({      
        top: 0,
        behavior: 'smooth' 
    })
}

// search

let searchMood = 'title';

function getSearchMood(id)
{
    // console.log(id)  
    let search = document.getElementById('search');
    if(id == 'searchTitle'){
        searchMood = 'title';
        search.placeholder = 'Search By Title';
    }else{
        searchMood = 'category';
        search.placeholder = 'Search By Category';
    }
    search.focus()
    
}

function searchData(value)
{
    let table ='';
    
    if(searchMood == 'title')
    {

        for(let i = 0;i<dataPro.length;i++){
            if(dataPro[i].title.includes(value.toLowerCase())){
                // console.log(i)
                table +=`
          <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                         <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>

                    </tr>                  
                 `;
            }
        }




    }
    
    
    else{

         for(let i = 0;i<dataPro.length;i++){
            if(dataPro[i].category.includes(value.toLowerCase())){
                // console.log(i)
                table +=`
          <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                         <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>

                    </tr>                  
                 `;
            }
        }

        
        

    }
    document.getElementById('tbody').innerHTML = table;

}









