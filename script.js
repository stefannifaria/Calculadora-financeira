function mascaraMoeda(campo){
    campo.addEventListener("input",e=>{
        let valor=e.target.value.replace(/\D/g,"");

        valor=(Number(valor)/100).toLocaleString(
            "pt-BR",
            {minimumFractionDigits:2}
        );

        e.target.value=valor;
    });
}

document
.querySelectorAll(".dinheiro")
.forEach(mascaraMoeda);

function pegarNumero(id){
    return Number(
        document
        .getElementById(id)
        .value
        .replace(/\./g,"")
        .replace(",",".")
    );
}

function pegarTaxa(id){
    return Number(
        document
        .getElementById(id)
        .value
        .replace(",",".")
    )/100;
}

function dinheiro(valor){
    return valor.toLocaleString(
        "pt-BR",
        {
            style:"currency",
            currency:"BRL"
        }
    );
}

function serieAntecipada(){
    let V=pegarNumero("va");
    let i=pegarTaxa("ia");
    let n=Number(na.value);

    let parcela=
    (V*i)/
    ((1-Math.pow(1+i,-n))*(1+i));

    resAntecipada.innerHTML=dinheiro(parcela);
}

function seriePostecipada(){
    let V=pegarNumero("vp");
    let i=pegarTaxa("ip");
    let n=Number(np.value);

    let parcela=
    (V*i)/
    (1-Math.pow(1+i,-n));

    resPostecipada.innerHTML=dinheiro(parcela);
}

function calcularDesconto(){

    let V=pegarNumero("V");
    let i=pegarTaxa("i");
    let n=Number(document.getElementById("n").value);

    let D=
    (V*i*n)/(1+i*n);

    resDesconto.innerHTML=dinheiro(D);

}

function valorNominal(){
    let D=pegarNumero("D2");
    let i=pegarTaxa("i2");
    let n=Number(n2.value);

    let V=
    (D*(1+i*n))/
    (i*n);

    resValor.innerHTML=dinheiro(V);
}

function taxaJuros(){
    let D=pegarNumero("D3");
    let V=pegarNumero("V3");
    let n=Number(n3.value);

    let i=
    D/
    (n*(V-D));

    resTaxa.innerHTML=
    (i*100).toFixed(2)+"%";
}

function periodo(){
    let D=pegarNumero("D4");
    let V=pegarNumero("V4");
    let i=pegarTaxa("i4");

    let n=
    D/
    (i*(V-D));

    resPeriodo.innerHTML=
    n.toFixed(2)+" meses";
}