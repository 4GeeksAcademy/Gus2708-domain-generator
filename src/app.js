import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  let pronoun = ['the', 'our'];
  let adjtv = ['great', 'big'];
  let nouns = ['jogger', 'racoon'];
  let exts = [".com", ".net", ".us", ".io"];



  
  const domainMixer = () => {
    for ( let pron of pronoun ) {
      for ( let adj of adjtv ) {
        for ( let noun of nouns ) {
          
          // Making extension with the nouns
          let extPosition = noun.length - 2;
          let nounExtensed = noun.slice(0, extPosition) + "." + noun.slice(extPosition);
          console.log(pron + adj + nounExtensed);

          for ( let ext of exts ) {
          console.log(pron + adj + noun + ext);
          };

        };
      };
    };
  };

  domainMixer();



};
