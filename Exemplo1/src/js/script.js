function adicionarItem(){
    const ul = document.querySelector('#itemLista'); //Pega apenas o primeiro
    const li = document.createElement('li');

    li.textContent = `Novo Item ${ul.children.length + 1}`;
    ul.appendChild(li);
}

function removerItem(){
    const ul = document.querySelector('#itemLista'); 
    
    if(ul.lastElementChild){
        ul.removeChild(ul.lastElementChild)
    }
}