//Tüm elemenleri seçmek
const addButton = document.querySelector("#addButton"); // girilecek todoların yerini yakala
const addInput = document.querySelector("#todoName");//girilecek todo ları yakala
const todoList = document.querySelector(".list-group");//listelenecek todoları yakala 
const firstFormGroup = document.querySelector("#TodoAddForm"); //bilgilendirme yapmak için 
const ClearForm = document.querySelector(".list-group");
const clearButton = document.querySelector("#clearButton"); //clear buttonda silinenleri yakala
const filterInput=document.querySelector("#todoSearch");

let todos = [];

runEvent();


function runEvent() {
    addButton.addEventListener("click", addTodo); //submit type lı butona bastığında addTodo metodunu çağıran bir fonksiyon yazdık(submit eventi sadece form ögesine özgüdür div için click kullan)
    document.addEventListener("DOMContentLoaded", pageLoaded);// sayfa yüklendiğinde otomatik olarak(bir butona tıklanmadan) pageLoaded metodunu çağırır.
    todoList.addEventListener("click", clearTodoFromUI); // listedekileri temizlemek için todoliste bir event verdim bunu bir buton oluşturup vermeye gerek yok çünkü butonlar todolar eklendikçe dinamik olarak geliyor yani sabit bir buton eklemeye gerek yok
    todoList.addEventListener("click", clearTodoFromLocalStorage);// ara yüzden sildiğimiz todoları localstoage den de siler
    clearButton.addEventListener("click", clearAllFromUI);
    clearButton.addEventListener("click",clearAllFromLocalStorage);
    filterInput.addEventListener("keyup",filter);
 }
function pageLoaded() {
    checkStorage();// storage daki güncel verileri almak için tekrar bu metodu çalıştırdık
    todos.forEach(function (todo) {
        addTodoToUI(todo);//localstorage daki  her bir todo yu foreach ile yakalayıp arayüzde gösteririz böylece her sayfa yeniledndiğinde eklediklerimiz sayfada kalmaya devam eder
    });

}
function addTodo(e) {  //arayüze ve storage e ekleme yapamız gerek bunun için iki tane fonksiyon tanımlayacağız
    const inputText = addInput.value.trim(); // eklenen değerleri boşlukları kaldırarak bir değer atadık
    if (inputText == null || inputText == "") { //eğer eklenen todo boş ve null ise 
        showAlert("warning", "Lütfen boş bırakmayınız!");   //uyarı ver
    }
    else {//eğer değilse arayüze ve storage a ekle
        addTodoToUI(inputText);
        addTodoStorage(inputText);
        showAlert("success", "Todo Eklendi");

    }
    e.preventDefault();///submit  type lı butona basıldığında başka bir sayfa gidilmesini önler

}
function clearTodoFromUI(e) {
    if (e.target.className === "fa fa-remove") { // eğer üstüne tıkladığım nesne belirtilen sınıfı içeriyorsa(fa remove çarpı ikonunu gösteren bir sınıf )
        const li = e.target.parentElement.parentElement; //ait olduğu li  ye git 
        li.remove(); //  ve onu sadece arayüzden sil  
    }
    e.preventDefault();
}
function clearTodoFromLocalStorage() {
    checkStorage(); // güncel todoları kontrol eder
    todos.pop(); // istenilen todo kaldırılır
    localStorage.setItem("todos", JSON.stringify(todos)); // listenin güncel hali localstorage e yazdırılır
}
function addTodoToUI(newTodo) { // butona basıldığında addtodoui fonksiyonu çalıştırılır. eğer girilen input boş değilse listeye ekleme işlemi yapılır

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.textContent = newTodo;
    const a = document.createElement("a");
    a.href = "#";
    a.className = "delete-item";
    const i = document.createElement("i");
    i.className = "fa fa-remove"; //x iconu

    a.appendChild(i);
    li.appendChild(a);
    todoList.appendChild(li);

    addInput.value = "";// her todo girildiğinde input çubuğu temzilenir.

}

function addTodoStorage(newtodo) {
    checkStorage();
    todos.push(newtodo); // eklediğimiz todoları dizinin içine atıyoruz
    localStorage.setItem("todos", JSON.stringify(todos)); // oluşturduğumuz diziyi localstorage içine atıyoruz. set yaparken stringify get yaparken parse kullanılır
}

function checkStorage() { // eklediğimiz todolar eğer null değilse json.parse ile diziye dönüştürülüp geri döndürülür eğer boşsa boş olarak döndürülür yani varlığını kontrol ediyoruz

    if (localStorage.getItem("todos") == null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
}
function showAlert(type, message) {
    const div = document.createElement("div");
    div.className = "alert alert-" + type; // girilen type göre aleertin rengi belirlenir
    div.role = "alert";
    div.textContent = message; // girilen mesajı text content olara verir 
    firstFormGroup.appendChild(div); // uyarıyıyı ekle butonunun altına verir

    setTimeout(function () {
        div.remove(); // uyarı mesajı iki saniye sonra otomatik olarak silinir
    }, 2000);
}
function clearAllFromUI() {
     todoListesi=document.querySelectorAll(".list-group-item"); //tüm li değerlerini seçer ve bir listeye atar

    if (todoListesi.length == 0 || todoListesi==null) {
        showOtherAlert("danger", "Silinecek todo bulunamadı") //eğer liste boşsa uyarı verir

    }
     /* else {
            while (todoList.firstChild) { // todolist de firstchild kalana kadar
                todoList.firstChild.remove(); // döngü içinde hepsini kaldırır. todolist ul içinde tanımlı olduğu için foreach kullanarak yapamayız
            }
        }

    */
   
    else{
        todoListesi.forEach(function(item){  //listeynin içini gezer ve ögeleri kaldırır
            item.remove();
        });
    }
}
function clearAllFromLocalStorage() {
    let storedTodos= JSON.parse(localStorage.getItem("todos"));
    if ( storedTodos== null || storedTodos.length == "") {
        showOtherAlert("danger", " Localstorage' de silinecek todo bulunamadı")
    }
    else {
        
        todos=[];
        localStorage.setItem("todos",JSON.stringify(todos));
    }

}
function showOtherAlert(type, message) {
    const div = document.createElement("div");
    div.className = "alert alert-" + type; // girilen type göre aleertin rengi belirlenir
    div.role = "alert";
    div.textContent = message; // girilen mesajı text content olara verir 
    ClearForm.appendChild(div); // uyarıyıyı temizle butonunun altına verir

    setTimeout(function () {
        div.remove(); // uyarı mesajı iki saniye sonra otomatik olarak silinir
    }, 2000);
}
function filter(e){
    const input = e.target.value.toLowerCase().trim(); // girilen değeri belirli bir değişkene ata
    const filterList= document.querySelectorAll(".list-group-item"); // bütün girilen li leri bir listede topla

    if(filterList.length>0){ //listede item olduğu sürece
        filterList.forEach(function(item){ // item bir li  elemanı olduğu için foreach döngüsünü kullanamayız bu yüzden  içindeki text ile ilgilenmemiz gerekir
            if(item.textContent.toLowerCase().trim().includes(input)){  //eğer girilen inputu içeriyorsa 
                item.setAttribute("style","display:block"); //göster
            }
            else{
                 item.setAttribute("style","display:none !important"); //yoksa gösterme
            }

        });
    }
    else{
        showOtherAlert("danger","Aradığınız todo bulunamadı");
    }

}



