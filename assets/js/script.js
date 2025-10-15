'use strict';

/**
 * Demo des promesse
 * @param {any} nb 
 * @returns {Promise<number>}
 */
function demoPromise(nb) {

  //! Renvoi l'objet de type "Promise"
  return new Promise((resolve, reject) => {

    setTimeout(() => {

      //! Test de garde
      if (isNaN(nb)) {
        // Promesse rejeté
        reject(new Error('Boum 💣'));
        return;
      }

      // Promesse tenu
      resolve(nb * 2);
    }, 2_000);

  });
}

/******************************************************************/
// Méthode pour simuler un "Task.wait(...)"
async function delay(seconde) {
  await (new Promise(resolve => setTimeout(resolve, seconde * 1_000)));
}

// Café
async function allumerMachineCafe() {
  await delay(0.5);
  console.log("Machine à café allumé");
}
async function preparerCafe() {
  await delay(10);
  console.log("Café prêt !");
}
async function servirCafe() {
  await delay(2);
  console.log("Café est servi !");
}

// Food
async function apporterBiscuit() {
  await delay(5);
  console.log("Voici les biscuits");
}
async function apporterFuit() {
  await delay(6);
  console.log("Voici le panier de fruit !");
}

// Utilisation
async function utilisation01() {
  await allumerMachineCafe();
  await preparerCafe();
  await servirCafe();
  await apporterBiscuit();
  await apporterFuit();

  console.log('C\'est prêt !');
}
// utilisation01();


async function cafe() {
  await allumerMachineCafe();
  await preparerCafe();
  await servirCafe();
}

async function utilisation02() {
  const p1 = cafe()
  const p2 = apporterBiscuit();
  const p3 = apporterFuit();

  await Promise.all([p1, p2, p3]);
  console.log('C\'est prêt !');
}
utilisation02();