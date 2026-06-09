/*
=========================
CARREGA DADOS SALVOS
=========================
*/

let contas =
    JSON.parse(
        localStorage.getItem("contas")
    ) || [];

let movimentos =
    JSON.parse(
        localStorage.getItem("movimentos")
    ) || [];

/*
=========================
ABAS
=========================
*/

function mostrarAba(nome){

    document.getElementById("contas")
        .style.display = "none";

    document.getElementById("fluxo")
        .style.display = "none";

    document.getElementById(nome)
        .style.display = "block";
}

/*
=========================
ADICIONAR CONTA
=========================
*/

function adicionarConta(){

    const descricao =
        document.getElementById(
            "descricaoConta"
        ).value;

    const valor =
        Number(
            document.getElementById(
                "valorConta"
            ).value
        );

    const mes =
        document.getElementById(
            "mesSelecionado"
        ).value;

    if(!descricao || !valor){

        alert("Preencha todos os campos");
        return;

    }

    contas.push({

        descricao,
        valor,
        mes,
        pago:false

    });

    salvarContas();

    atualizarContas();

}

/*
=========================
SALVAR CONTAS
=========================
*/

function salvarContas(){

    localStorage.setItem(
        "contas",
        JSON.stringify(contas)
    );

}

/*
=========================
ATUALIZA CONTAS
=========================
*/

function atualizarContas(){

    const tabela =
        document.getElementById(
            "listaContas"
        );

    tabela.innerHTML = "";

    const mesAtual =
        document.getElementById(
            "mesSelecionado"
        ).value;

    const contasMes =
        contas.filter(
            conta =>
            conta.mes === mesAtual
        );

    let total = 0;
    let pago = 0;

    contasMes.forEach((conta,index)=>{

        total += conta.valor;

        if(conta.pago){

            pago += conta.valor;

        }

        tabela.innerHTML += `

        <tr>

            <td>${conta.descricao}</td>

            <td>
                R$ ${conta.valor.toFixed(2)}
            </td>

            <td>

                <input
                    type="checkbox"
                    ${conta.pago ? "checked" : ""}
                    onchange="alterarPagamento(${contas.indexOf(conta)})">

            </td>

            <td>

                <button
                    onclick="editarConta(${contas.indexOf(conta)})">

                    Editar

                </button>

                <button
                    onclick="excluirConta(${contas.indexOf(conta)})">

                    Excluir

                </button>

            </td>

        </tr>

        `;

    });

    let pendente =
        total - pago;

    document.getElementById(
        "totalContas"
    ).innerText =
        `Total: R$ ${total.toFixed(2)}`;

    document.getElementById(
        "totalPago"
    ).innerText =
        `Pago: R$ ${pago.toFixed(2)}`;

    document.getElementById(
        "totalPendente"
    ).innerText =
        `Pendente: R$ ${pendente.toFixed(2)}`;
}

/*
=========================
PAGO / NÃO PAGO
=========================
*/

function alterarPagamento(index){

    contas[index].pago =
        !contas[index].pago;

    salvarContas();

    atualizarContas();

}

/*
=========================
EDITAR CONTA
=========================
*/

function editarConta(index){

    let novoValor =
        prompt(
            "Novo valor:",
            contas[index].valor
        );

    if(novoValor){

        contas[index].valor =
            Number(novoValor);

        salvarContas();

        atualizarContas();

    }

}

/*
=========================
EXCLUIR CONTA
=========================
*/

function excluirConta(index){

    contas.splice(index,1);

    salvarContas();

    atualizarContas();

}

/*
=========================
ADICIONAR MOVIMENTO
=========================
*/

function adicionarMovimento(){

    const tipo =
        document.getElementById(
            "tipoMovimento"
        ).value;

    const descricao =
        document.getElementById(
            "descricaoMovimento"
        ).value;

    const valor =
        Number(
            document.getElementById(
                "valorMovimento"
            ).value
        );

    movimentos.push({

        tipo,
        descricao,
        valor

    });

    salvarMovimentos();

    atualizarFluxo();

}

/*
=========================
SALVAR MOVIMENTOS
=========================
*/

function salvarMovimentos(){

    localStorage.setItem(
        "movimentos",
        JSON.stringify(movimentos)
    );

}

/*
=========================
ATUALIZA FLUXO
=========================
*/

function atualizarFluxo(){

    const tabela =
        document.getElementById(
            "listaFluxo"
        );

    tabela.innerHTML = "";

    movimentos.forEach((mov,index)=>{

        tabela.innerHTML += `

        <tr>

            <td>${mov.tipo}</td>

            <td>${mov.descricao}</td>

            <td>
                R$ ${mov.valor.toFixed(2)}
            </td>

            <td>

                <button
                onclick="excluirMovimento(${index})">

                    Excluir

                </button>

            </td>

        </tr>

        `;

    });

    atualizarDashboard();

}

/*
=========================
EXCLUIR MOVIMENTO
=========================
*/

function excluirMovimento(index){

    movimentos.splice(index,1);

    salvarMovimentos();

    atualizarFluxo();

}

/*
=========================
DASHBOARD
=========================
*/

function atualizarDashboard(){

    let entradas = 0;
    let saidas = 0;

    movimentos.forEach(mov=>{

        if(mov.tipo === "entrada"){

            entradas += mov.valor;

        }
        else{

            saidas += mov.valor;

        }

    });

    let saldo =
        entradas - saidas;

    document.getElementById(
        "saldoDashboard"
    ).innerText =
        `R$ ${saldo.toFixed(2)}`;

    document.getElementById(
        "entradasDashboard"
    ).innerText =
        `R$ ${entradas.toFixed(2)}`;

    document.getElementById(
        "saidasDashboard"
    ).innerText =
        `R$ ${saidas.toFixed(2)}`;
}

/*
=========================
LIMPAR DADOS
=========================
*/

function limparDados(){

    if(confirm(
        "Deseja apagar tudo?"
    )){

        localStorage.clear();

        contas = [];
        movimentos = [];

        atualizarContas();
        atualizarFluxo();
        atualizarDashboard();

    }

}

/*
=========================
INICIALIZAÇÃO
=========================
*/

atualizarContas();
atualizarFluxo();
atualizarDashboard();m