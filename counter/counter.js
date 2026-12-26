let counterLabel = document.querySelector('#count');
let nilaiSekarang = Number(counterLabel.textContent);
const tombolKurang = document.querySelector('#decrease');
const tombolReset = document.querySelector('#reset');
const tombolTambah = document.querySelector('#increase');

tombolTambah.addEventListener('click', function(){
    nilaiSekarang++;
    counterLabel.textContent = nilaiSekarang;
});

tombolKurang.addEventListener('click', function(){
    if(nilaiSekarang > 0){
        nilaiSekarang--;
        counterLabel.textContent = nilaiSekarang;
    }

});

tombolReset.addEventListener('click', function(){
    nilaiSekarang = 0;
    counterLabel.textContent = nilaiSekarang;
});