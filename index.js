let wiekKlienta = 28 ;
let miesięcznydochód = 4500;
let obecnezadłózenie = 800;
let stazpracywmies = 24;
let stazpracystaly=12;
let staztymczasowy=24;
let historiakredytowa = 720;
let statuszatrudnienia= "stałe";
let maksymalnezadłużenie = obecnezadłózenie/miesięcznydochód *100;
let maksymalnetrzydzieściprocent= obecnezadłózenie/miesięcznydochód*3;


if (wiekKlienta >= 21) {
wiekKlienta=true;
console.log("wiekklienta "+wiekKlienta);
    if(miesięcznydochód >=3000){
     miesięcznydochód = true;
     console.log("miesiecznydochod "+miesięcznydochód);
        if(maksymalnezadłużenie > maksymalnetrzydzieściprocent){
            maksymalnezadłużenie=true;
            console.log("maksymalnezadluzenie "+maksymalnezadłużenie)
            if(statuszatrudnienia = "stałe"){
                statuszatrudnienia=true;
                console.log("statuszatrudnienia "+statuszatrudnienia);
                if(stazpracywmies >= stazpracystaly){
                    stazpracystaly=true;
                    console.log("stazpracy "+stazpracystaly);
                    if(historiakredytowa >=600){
                        historiakredytowa=true;
                        console.log("historiakredytowa "+historiakredytowa);
                        console.log("KREDYT PRZYZNANY")
                    }



                }else{
                    statuszatrudnienia=false;
                    console.log("KREDYT ODRZUCONY "+ statuszatrudnienia);
                }





            }else if(statuszatrudnienia = "tymczasowe"){
                statuszatrudnienia=true;
                console.log("statuszatrudnienia "+statuszatrudnienia);
                if(stazpracywmies >= staztymczasowy){
                    staztymczasowy=true;
                    console.log("staztymczasowy "+staztymczasowy);
                    if(historiakredytowa >=600){
                        historiakredytowa=true;
                        console.log("historiakredytowa " +historiakredytowa);
                        console.log("KREDYT PRZYZNANY")

                    }else{
                        historiakredytowa=false;
                        console.log("KREDYT ODRZUCONY"+ historiakredytowa);
                    }


                }else{
                    statuszatrudnienia=false;
                    console.log("nie możesz wziąć kredytu " + statuszatrudnienia);
                }



            }else{
                statuszatrudnienia=false;
                console.log("nie możesz wziąć kredytu " + statuszatrudnienia);
            }






        }else{
            maksymalnezadłużenie=false
            console.log("nie możesz wziąć kredytu1 " + maksymalnezadłużenie)
        }




    }else{
        miesięcznydochód = false;
        console.log("nie możesz wziąć kredytu" + miesięcznydochód)
    }

}else{
    wiekKlienta=false;
    console.log("nie możesz wziąć kredytu" + wiekKlienta);

}
