export const id = 146;
export const ids = [146];
export const modules = {
  40830: (NN, nN, eN) => {
    function tN(NN, nN, eN, tN) {
      return !(eN && !NN.aimable) && (!nN || NN.gun && "head" !== tN)
    }

    function ON(NN) {
      return Math.max(.1 * NN, 1)
    }

    function VN(NN, nN) {
      return !NN && nN
    }
    eN.d(nN, {
      c: () => VN,
      f: () => ON,
      i: () => tN
    })
  },
  40834: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      i: () => uN
    });
    let tN = null;
    const ON = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      VN = {
        crosshairAccuracy: NN => {
          const nN = ON.crosshairAccuracy.at(-1);
          nN ? nN.hook(NN) : tN = NN
        },
        turnDamageIndicators: NN => {
          var nN;
          null === (nN = ON.turnDamageIndicators.at(-1)) || void 0 === nN || nN.hook(NN)
        },
        turnSoundCues: NN => {
          var nN;
          null === (nN = ON.turnSoundCues.at(-1)) || void 0 === nN || nN.hook(NN)
        }
      };

    function uN(NN, nN) {
      const eN = {
          hook: nN
        },
        uN = ON[NN];
      if (uN.push(eN), "crosshairAccuracy" === NN && null !== tN) {
        const NN = tN;
        tN = null, VN.crosshairAccuracy(NN)
      }
      return () => {
        const NN = uN.indexOf(eN); - 1 !== NN && uN.splice(NN, 1)
      }
    }

    function KN() {
      return VN
    }
  },
  37347: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      i: () => ON
    });
    var tN = eN(21);

    function ON(NN, nN) {
      return NN && !nN
    }

    function VN() {
      return ON(tN.d.get("isTouchScreen"), tN.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  42023: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => rN,
      f: () => uN
    });
    var tN = eN(12167),
      ON = eN(12141),
      VN = eN(448);
    const uN = {
      "Maple Door": {
        positions: [{
          block: "Maple Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot1|open": {
        positions: [{
          block: "Maple Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|closed": {
        positions: [{
          block: "Maple Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|open": {
        positions: [{
          block: "Maple Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|closed": {
        positions: [{
          block: "Maple Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|open": {
        positions: [{
          block: "Maple Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|closed": {
        positions: [{
          block: "Maple Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|open": {
        positions: [{
          block: "Maple Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door": {
        positions: [{
          block: "Pine Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot1|open": {
        positions: [{
          block: "Pine Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|closed": {
        positions: [{
          block: "Pine Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|open": {
        positions: [{
          block: "Pine Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|closed": {
        positions: [{
          block: "Pine Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|open": {
        positions: [{
          block: "Pine Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|closed": {
        positions: [{
          block: "Pine Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|open": {
        positions: [{
          block: "Pine Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door": {
        positions: [{
          block: "Plum Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot1|open": {
        positions: [{
          block: "Plum Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|closed": {
        positions: [{
          block: "Plum Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|open": {
        positions: [{
          block: "Plum Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|closed": {
        positions: [{
          block: "Plum Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|open": {
        positions: [{
          block: "Plum Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|closed": {
        positions: [{
          block: "Plum Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|open": {
        positions: [{
          block: "Plum Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door": {
        positions: [{
          block: "Cedar Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot1|open": {
        positions: [{
          block: "Cedar Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|closed": {
        positions: [{
          block: "Cedar Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|open": {
        positions: [{
          block: "Cedar Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|closed": {
        positions: [{
          block: "Cedar Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|open": {
        positions: [{
          block: "Cedar Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|closed": {
        positions: [{
          block: "Cedar Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|open": {
        positions: [{
          block: "Cedar Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door": {
        positions: [{
          block: "Aspen Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot1|open": {
        positions: [{
          block: "Aspen Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|closed": {
        positions: [{
          block: "Aspen Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|open": {
        positions: [{
          block: "Aspen Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|closed": {
        positions: [{
          block: "Aspen Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|open": {
        positions: [{
          block: "Aspen Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|closed": {
        positions: [{
          block: "Aspen Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|open": {
        positions: [{
          block: "Aspen Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door": {
        positions: [{
          block: "Jungle Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot1|open": {
        positions: [{
          block: "Jungle Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|closed": {
        positions: [{
          block: "Jungle Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|open": {
        positions: [{
          block: "Jungle Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|closed": {
        positions: [{
          block: "Jungle Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|open": {
        positions: [{
          block: "Jungle Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|closed": {
        positions: [{
          block: "Jungle Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|open": {
        positions: [{
          block: "Jungle Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door": {
        positions: [{
          block: "Palm Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot1|open": {
        positions: [{
          block: "Palm Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|closed": {
        positions: [{
          block: "Palm Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|open": {
        positions: [{
          block: "Palm Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|closed": {
        positions: [{
          block: "Palm Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|open": {
        positions: [{
          block: "Palm Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|closed": {
        positions: [{
          block: "Palm Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|open": {
        positions: [{
          block: "Palm Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door": {
        positions: [{
          block: "Pear Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot1|open": {
        positions: [{
          block: "Pear Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|closed": {
        positions: [{
          block: "Pear Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|open": {
        positions: [{
          block: "Pear Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|closed": {
        positions: [{
          block: "Pear Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|open": {
        positions: [{
          block: "Pear Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|closed": {
        positions: [{
          block: "Pear Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|open": {
        positions: [{
          block: "Pear Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door": {
        positions: [{
          block: "Cherry Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot1|open": {
        positions: [{
          block: "Cherry Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|closed": {
        positions: [{
          block: "Cherry Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|open": {
        positions: [{
          block: "Cherry Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|closed": {
        positions: [{
          block: "Cherry Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|open": {
        positions: [{
          block: "Cherry Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|closed": {
        positions: [{
          block: "Cherry Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|open": {
        positions: [{
          block: "Cherry Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door": {
        positions: [{
          block: "Spectral Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot1|open": {
        positions: [{
          block: "Spectral Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|closed": {
        positions: [{
          block: "Spectral Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|open": {
        positions: [{
          block: "Spectral Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|closed": {
        positions: [{
          block: "Spectral Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|open": {
        positions: [{
          block: "Spectral Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|closed": {
        positions: [{
          block: "Spectral Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|open": {
        positions: [{
          block: "Spectral Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door": {
        positions: [{
          block: "Mango Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot1|open": {
        positions: [{
          block: "Mango Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|closed": {
        positions: [{
          block: "Mango Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|open": {
        positions: [{
          block: "Mango Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|closed": {
        positions: [{
          block: "Mango Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|open": {
        positions: [{
          block: "Mango Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|closed": {
        positions: [{
          block: "Mango Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|open": {
        positions: [{
          block: "Mango Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Bed": {
        positions: [{
          block: "White Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Bed|meta|rot2": {
        positions: [{
          block: "White Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Bed|meta|rot3": {
        positions: [{
          block: "White Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Bed|meta|rot4": {
        positions: [{
          block: "White Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed": {
        positions: [{
          block: "Orange Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Bed|meta|rot2": {
        positions: [{
          block: "Orange Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed|meta|rot3": {
        positions: [{
          block: "Orange Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Bed|meta|rot4": {
        positions: [{
          block: "Orange Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed": {
        positions: [{
          block: "Magenta Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Bed|meta|rot2": {
        positions: [{
          block: "Magenta Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed|meta|rot3": {
        positions: [{
          block: "Magenta Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Bed|meta|rot4": {
        positions: [{
          block: "Magenta Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed": {
        positions: [{
          block: "Light Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Bed|meta|rot2": {
        positions: [{
          block: "Light Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed|meta|rot3": {
        positions: [{
          block: "Light Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Bed|meta|rot4": {
        positions: [{
          block: "Light Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed": {
        positions: [{
          block: "Yellow Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Bed|meta|rot2": {
        positions: [{
          block: "Yellow Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed|meta|rot3": {
        positions: [{
          block: "Yellow Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Bed|meta|rot4": {
        positions: [{
          block: "Yellow Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed": {
        positions: [{
          block: "Lime Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Bed|meta|rot2": {
        positions: [{
          block: "Lime Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed|meta|rot3": {
        positions: [{
          block: "Lime Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Bed|meta|rot4": {
        positions: [{
          block: "Lime Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed": {
        positions: [{
          block: "Pink Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Bed|meta|rot2": {
        positions: [{
          block: "Pink Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed|meta|rot3": {
        positions: [{
          block: "Pink Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Bed|meta|rot4": {
        positions: [{
          block: "Pink Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed": {
        positions: [{
          block: "Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Bed|meta|rot2": {
        positions: [{
          block: "Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed|meta|rot3": {
        positions: [{
          block: "Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Bed|meta|rot4": {
        positions: [{
          block: "Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed": {
        positions: [{
          block: "Light Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Bed|meta|rot2": {
        positions: [{
          block: "Light Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed|meta|rot3": {
        positions: [{
          block: "Light Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Bed|meta|rot4": {
        positions: [{
          block: "Light Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed": {
        positions: [{
          block: "Cyan Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Bed|meta|rot2": {
        positions: [{
          block: "Cyan Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed|meta|rot3": {
        positions: [{
          block: "Cyan Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Bed|meta|rot4": {
        positions: [{
          block: "Cyan Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed": {
        positions: [{
          block: "Purple Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Bed|meta|rot2": {
        positions: [{
          block: "Purple Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed|meta|rot3": {
        positions: [{
          block: "Purple Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Bed|meta|rot4": {
        positions: [{
          block: "Purple Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed": {
        positions: [{
          block: "Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Bed|meta|rot2": {
        positions: [{
          block: "Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed|meta|rot3": {
        positions: [{
          block: "Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Bed|meta|rot4": {
        positions: [{
          block: "Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed": {
        positions: [{
          block: "Brown Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Bed|meta|rot2": {
        positions: [{
          block: "Brown Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed|meta|rot3": {
        positions: [{
          block: "Brown Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Bed|meta|rot4": {
        positions: [{
          block: "Brown Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed": {
        positions: [{
          block: "Green Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Bed|meta|rot2": {
        positions: [{
          block: "Green Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed|meta|rot3": {
        positions: [{
          block: "Green Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Bed|meta|rot4": {
        positions: [{
          block: "Green Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed": {
        positions: [{
          block: "Red Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Bed|meta|rot2": {
        positions: [{
          block: "Red Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed|meta|rot3": {
        positions: [{
          block: "Red Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Bed|meta|rot4": {
        positions: [{
          block: "Red Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed": {
        positions: [{
          block: "Black Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Bed|meta|rot2": {
        positions: [{
          block: "Black Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed|meta|rot3": {
        positions: [{
          block: "Black Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Bed|meta|rot4": {
        positions: [{
          block: "Black Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Tall Grass": {
        positions: [{
          block: "Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Tall Grass": {
        positions: [{
          block: "Jungle Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Jungle Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Strongbed": {
        positions: [{
          block: "White Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Strongbed|meta|rot2": {
        positions: [{
          block: "White Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Strongbed|meta|rot3": {
        positions: [{
          block: "White Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Strongbed|meta|rot4": {
        positions: [{
          block: "White Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed": {
        positions: [{
          block: "Orange Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Strongbed|meta|rot2": {
        positions: [{
          block: "Orange Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed|meta|rot3": {
        positions: [{
          block: "Orange Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Strongbed|meta|rot4": {
        positions: [{
          block: "Orange Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed": {
        positions: [{
          block: "Magenta Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Strongbed|meta|rot2": {
        positions: [{
          block: "Magenta Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed|meta|rot3": {
        positions: [{
          block: "Magenta Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Strongbed|meta|rot4": {
        positions: [{
          block: "Magenta Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed": {
        positions: [{
          block: "Light Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed": {
        positions: [{
          block: "Yellow Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Strongbed|meta|rot2": {
        positions: [{
          block: "Yellow Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed|meta|rot3": {
        positions: [{
          block: "Yellow Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Strongbed|meta|rot4": {
        positions: [{
          block: "Yellow Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed": {
        positions: [{
          block: "Lime Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Strongbed|meta|rot2": {
        positions: [{
          block: "Lime Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed|meta|rot3": {
        positions: [{
          block: "Lime Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Strongbed|meta|rot4": {
        positions: [{
          block: "Lime Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed": {
        positions: [{
          block: "Pink Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Strongbed|meta|rot2": {
        positions: [{
          block: "Pink Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed|meta|rot3": {
        positions: [{
          block: "Pink Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Strongbed|meta|rot4": {
        positions: [{
          block: "Pink Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed": {
        positions: [{
          block: "Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed": {
        positions: [{
          block: "Light Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed": {
        positions: [{
          block: "Cyan Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Strongbed|meta|rot2": {
        positions: [{
          block: "Cyan Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed|meta|rot3": {
        positions: [{
          block: "Cyan Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Strongbed|meta|rot4": {
        positions: [{
          block: "Cyan Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed": {
        positions: [{
          block: "Purple Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Strongbed|meta|rot2": {
        positions: [{
          block: "Purple Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed|meta|rot3": {
        positions: [{
          block: "Purple Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Strongbed|meta|rot4": {
        positions: [{
          block: "Purple Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed": {
        positions: [{
          block: "Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed": {
        positions: [{
          block: "Brown Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Strongbed|meta|rot2": {
        positions: [{
          block: "Brown Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed|meta|rot3": {
        positions: [{
          block: "Brown Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Strongbed|meta|rot4": {
        positions: [{
          block: "Brown Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed": {
        positions: [{
          block: "Green Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Strongbed|meta|rot2": {
        positions: [{
          block: "Green Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed|meta|rot3": {
        positions: [{
          block: "Green Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Strongbed|meta|rot4": {
        positions: [{
          block: "Green Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed": {
        positions: [{
          block: "Red Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Strongbed|meta|rot2": {
        positions: [{
          block: "Red Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed|meta|rot3": {
        positions: [{
          block: "Red Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Strongbed|meta|rot4": {
        positions: [{
          block: "Red Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed": {
        positions: [{
          block: "Black Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Strongbed|meta|rot2": {
        positions: [{
          block: "Black Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed|meta|rot3": {
        positions: [{
          block: "Black Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Strongbed|meta|rot4": {
        positions: [{
          block: "Black Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed": {
        positions: [{
          block: "Leaf Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Leaf Bed|meta|rot2": {
        positions: [{
          block: "Leaf Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed|meta|rot3": {
        positions: [{
          block: "Leaf Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Leaf Bed|meta|rot4": {
        positions: [{
          block: "Leaf Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Vending Machine": {
        positions: [{
          block: "Vending Machine",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot2": {
        positions: [{
          block: "Vending Machine|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot3": {
        positions: [{
          block: "Vending Machine|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot4": {
        positions: [{
          block: "Vending Machine|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      ...KN("White"),
      ...KN("Orange"),
      ...KN("Magenta"),
      ...KN("Light Blue"),
      ...KN("Yellow"),
      ...KN("Lime"),
      ...KN("Pink"),
      ...KN("Gray"),
      ...KN("Light Gray"),
      ...KN("Cyan"),
      ...KN("Purple"),
      ...KN("Blue"),
      ...KN("Brown"),
      ...KN("Green"),
      ...KN("Red"),
      ...KN("Black"),
      ...KN("Draugr"),
      ...KN("Skull"),
      ...KN("Rainbow"),
      ...HN("Sheep"),
      ...HN("Cow"),
      ...HN("Pig"),
      ...HN("Horse"),
      ...HN("Camel"),
      ...HN("Wolf"),
      ...HN("Deer"),
      ...HN("Wildcat"),
      ...FN("Radar"),
      ...FN("Inactive Radar"),
      ...FN("Active Radar"),
      ...fN("Magenta"),
      ...fN("Light Gray"),
      ...fN("Red"),
      ...fN("White"),
      ...fN("Orange"),
      ...fN("Light Blue"),
      ...fN("Yellow"),
      ...fN("Lime"),
      ...fN("Pink"),
      ...fN("Gray"),
      ...fN("Cyan"),
      ...fN("Purple"),
      ...fN("Blue"),
      ...fN("Brown"),
      ...fN("Green"),
      ...fN("Black"),
      "Auto Miner": {
        positions: [{
          block: "Auto Miner",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body",
          x: 0,
          y: 1,
          z: -1
        }, {
          block: "_Auto Miner Drill Front",
          x: 0,
          y: 1,
          z: -2
        }, {
          block: "_Auto Miner Drill Back",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front",
          x: 0,
          y: 0,
          z: -2
        }]
      },
      "Auto Miner|meta|rot2": {
        positions: [{
          block: "Auto Miner|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot2",
          x: -1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot2",
          x: -2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot2",
          x: -2,
          y: 0,
          z: 0
        }]
      },
      "Auto Miner|meta|rot3": {
        positions: [{
          block: "Auto Miner|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot3",
          x: 0,
          y: 1,
          z: 1
        }, {
          block: "_Auto Miner Drill Front|meta|rot3",
          x: 0,
          y: 1,
          z: 2
        }, {
          block: "_Auto Miner Drill Back|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot3",
          x: 0,
          y: 0,
          z: 2
        }]
      },
      "Auto Miner|meta|rot4": {
        positions: [{
          block: "Auto Miner|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot4",
          x: 1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot4",
          x: 2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot4",
          x: 2,
          y: 0,
          z: 0
        }]
      },
      ... function() {
        const NN = "Lunite Auto Miner";
        return {
          [NN]: {
            positions: [{
              block: NN,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body",
              x: 0,
              y: 1,
              z: -1
            }, {
              block: "_Lunite Auto Miner Drill Front",
              x: 0,
              y: 1,
              z: -2
            }, {
              block: "_Lunite Auto Miner Drill Back",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front",
              x: 0,
              y: 0,
              z: -2
            }]
          },
          [`${NN}|meta|rot2`]: {
            positions: [{
              block: `${NN}|meta|rot2`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot2",
              x: -1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot2",
              x: -2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot2",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot2",
              x: -2,
              y: 0,
              z: 0
            }]
          },
          [`${NN}|meta|rot3`]: {
            positions: [{
              block: `${NN}|meta|rot3`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot3",
              x: 0,
              y: 1,
              z: 1
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot3",
              x: 0,
              y: 1,
              z: 2
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot3",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot3",
              x: 0,
              y: 0,
              z: 2
            }]
          },
          [`${NN}|meta|rot4`]: {
            positions: [{
              block: `${NN}|meta|rot4`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot4",
              x: 1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot4",
              x: 2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot4",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot4",
              x: 2,
              y: 0,
              z: 0
            }]
          }
        }
      }(),
      ... function() {
        const NN = {
            1: NN => ({
              x: 0,
              z: NN
            }),
            2: NN => ({
              x: NN,
              z: 0
            }),
            3: NN => ({
              x: 0,
              z: -NN
            }),
            4: NN => ({
              x: -NN,
              z: 0
            })
          },
          nN = {};
        for (let eN = 1; eN <= 4; eN++) {
          const ON = 1 === eN ? "" : `|meta|rot${eN}`;
          nN[`${tN.c[0].block}${ON}`] = {
            positions: tN.c.map((nN => {
              let {
                block: tN,
                y: VN,
                z: uN
              } = nN;
              return {
                block: `${tN}${ON}`,
                y: VN,
                ...NN[eN](uN)
              }
            }))
          }
        }
        return nN
      }(),
      ... function() {
        const NN = {};
        for (let nN = 1; nN <= tN.n; nN++) {
          const eN = (0, tN.uc)(nN),
            ON = tN.q[nN - 1],
            VN = [{
              block: eN,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const NN of tN.h)
            for (let nN = 1; nN <= ON; nN++) {
              if ("southwest" === NN && 1 === nN) continue;
              const {
                x: eN,
                z: ON
              } = tN.k[NN];
              VN.push({
                block: (0, tN.qc)(NN, nN),
                x: eN,
                y: nN - 1,
                z: ON
              })
            }
          NN[eN] = {
            positions: VN
          }
        }
        return NN
      }(),
      "Solar Panel": {
        positions: [{
          block: "Solar Panel",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NE",
          x: 1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot2": {
        positions: [{
          block: "Solar Panel|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot2",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NW|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot2",
          x: -1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot3": {
        positions: [{
          block: "Solar Panel|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot3",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NE|meta|rot3",
          x: -1,
          y: 0,
          z: 1
        }]
      },
      "Solar Panel|meta|rot4": {
        positions: [{
          block: "Solar Panel|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot4",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NW|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot4",
          x: 1,
          y: 0,
          z: 1
        }]
      },
      "Homestead Core": {
        positions: [{
          block: "Homestead Core",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Homestead Core Mid",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Homestead Core Top",
          x: 0,
          y: 2,
          z: 0
        }]
      }
    };

    function KN(NN) {
      return {
        [`${NN} Banner`]: {
          positions: [{
            block: `${NN} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${NN} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${NN} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${NN} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${NN} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${NN} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${NN} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${NN} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${NN} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${NN} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${NN} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${NN} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${NN} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${NN} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function HN(NN) {
      const nN = (0, VN.Bc)(NN);
      return {
        [nN]: {
          positions: [{
            block: nN,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${nN} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${nN} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${nN} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${nN}|meta|rot2`]: {
          positions: [{
            block: `${nN}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${nN} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${nN} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${nN} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${nN}|meta|rot3`]: {
          positions: [{
            block: `${nN}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${nN} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${nN} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${nN} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${nN}|meta|rot4`]: {
          positions: [{
            block: `${nN}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${nN} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${nN} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${nN} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function FN(NN) {
      const nN = `_${NN} Back`,
        eN = `_${NN} Dish`;
      return {
        [NN]: {
          positions: [{
            block: NN,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: nN,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: eN,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${NN}|meta|rot2`]: {
          positions: [{
            block: `${NN}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${nN}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${eN}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${NN}|meta|rot3`]: {
          positions: [{
            block: `${NN}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${nN}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${eN}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${NN}|meta|rot4`]: {
          positions: [{
            block: `${NN}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${nN}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${eN}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function fN(NN) {
      const nN = `Small ${NN} Pod`;
      return {
        [nN]: {
          positions: [{
            block: nN,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${NN} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${NN} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const dN in uN) {
      for (const NN of uN[dN].positions)
        if (NN.id = ON.j[NN.block].id, dN === NN.block && (0 !== NN.x || 0 !== NN.y || 0 !== NN.z)) throw new Error(`Multiblock "${dN}" has main block "${NN.block}" at non-origin position (${NN.x}, ${NN.y}, ${NN.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      uN[ON.j[dN].id] = uN[dN]
    }
    const rN = {};
    for (const dN in uN)
      for (const {
          block: NN,
          x: nN,
          y: eN,
          z: tN
        }
        of uN[dN].positions) {
        const VN = {
          mainMultiblock: dN,
          compX: nN,
          compY: eN,
          compZ: tN
        };
        rN[NN] = VN, rN[ON.j[NN].id] = VN
      }
  },
  42419: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      g: () => KN
    });
    var tN = eN(12141),
      ON = eN(12198),
      VN = eN(12203);
    const uN = ON.t.map((NN => {
      let {
        dx: nN,
        dz: eN
      } = NN;
      return [nN, 0, eN]
    }));

    function KN(NN) {
      const nN = tN.j[NN];
      return !!nN && NN !== tN.e && !nN.model && !nN.IL && !1 !== nN.solid && !nN.GT
    }
    class HN {
      constructor(NN) {
        this.model = NN, this.reshapeOffsets = [...uN, [0, -1, 0]]
      }
      handles(NN) {
        const nN = tN.j[NN];
        return (null === nN || void 0 === nN ? void 0 : nN.model) === this.model && void 0 !== nN.attachedTop
      }
      affects(NN) {
        return this.handles(NN) || KN(NN) || (0, VN.w)(tN.j[NN])
      }
      shape(NN, nN, eN, uN, HN) {
        let FN = this.handles(NN(nN, eN + 1, uN)) ? ON.j : 0;
        return ON.t.forEach(((HN, fN) => {
          let {
            dx: rN,
            dz: dN
          } = HN;
          const LN = NN(nN + rN, eN, uN + dN);
          (this.handles(LN) || KN(LN) || function(NN, nN) {
            const eN = tN.j[NN];
            return (0, VN.w)(eN) && (0, VN.s)(eN.meta.rot) === (0 !== ON.t[nN].dx)
          }(LN, fN)) && (FN |= 1 << fN)
        })), (0, tN.m)((0, ON.k)(tN.j[HN].meta.rootName, FN))
      }
    }
  },
  42214: (NN, nN, eN) => {
    function tN(NN, nN) {
      var eN;
      nN || (nN = {});
      const tN = null !== (eN = nN.customAttributes) && void 0 !== eN ? eN : {};
      var ON, VN, uN;
      "Gun" === (null === NN || void 0 === NN ? void 0 : NN.type) && (tN.shotsLeft = null !== (ON = null !== (VN = tN.shotsLeft) && void 0 !== VN ? VN : null === (uN = tN.gunStats) || void 0 === uN ? void 0 : uN.clipSize) && void 0 !== ON ? ON : NN.clipSize);
      if (tN.enchantmentTier && (tN.enchantmentTier = tN.enchantmentTier.toString()), tN.enchantments)
        for (const rN in tN.enchantments) {
          const NN = tN.enchantments[rN];
          if ("number" !== typeof NN) {
            const nN = parseInt(NN);
            isNaN(nN) || nN < 0 ? tN.enchantments[rN] = void 0 : tN.enchantments[rN] = nN > 1e9 ? 1e9 : nN
          }
        }
      if (tN.enchantmentData)
        for (const rN in tN.enchantmentData) {
          const NN = tN.enchantmentData[rN];
          if (!NN) continue;
          if ("object" !== typeof NN) {
            tN.enchantmentData[rN] = void 0;
            continue
          }
          const nN = NN.icon,
            eN = NN.description;
          var KN, HN, FN, fN;
          if ("string" !== typeof nN) tN.enchantmentData[rN].icon = null !== (KN = null === nN || void 0 === nN || null === (HN = nN.toString) || void 0 === HN ? void 0 : HN.call(nN)) && void 0 !== KN ? KN : void 0;
          if ("string" !== typeof eN) tN.enchantmentData[rN].description = null !== (FN = null === eN || void 0 === eN || null === (fN = eN.toString) || void 0 === fN ? void 0 : fN.call(eN)) && void 0 !== FN ? FN : void 0
        }
      return nN.customAttributes = tN, nN
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  42416: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => iN,
      e: () => hN,
      i: () => HN,
      m: () => rN,
      p: () => wN
    });
    var tN = eN(12141),
      ON = eN(12181),
      VN = eN(42419);
    const uN = (0, tN.m)("Noticeboard"),
      KN = (0, tN.m)("Standing Noticeboard|meta|rot4|lrud");

    function HN(NN) {
      return uN <= NN && NN <= KN
    }
    const FN = new Uint8Array(KN - uN + 1);
    for (let ZN = uN; ZN <= KN; ZN++) FN[ZN - uN] = (0, ON.t)(tN.j[ZN].meta.metaStr);
    const fN = 64,
      rN = fN * fN,
      [dN, LN, BN, jN] = [0, 1, 2, 3];

    function TN(NN) {
      var nN, eN;
      return "string" === typeof(null === NN || void 0 === NN || null === (nN = NN.persisted) || void 0 === nN || null === (eN = nN.shared) || void 0 === eN ? void 0 : eN.text)
    }

    function hN(NN) {
      return TN(NN) && "" !== NN.persisted.shared.text.trim()
    }

    function RN(NN, nN) {
      let [eN, , tN] = nN;
      const [VN, , uN] = ON.z[NN][LN];
      return eN * VN + tN * uN
    }

    function XN(NN, nN, eN) {
      return eN[1] - nN[1] || RN(NN, nN) - RN(NN, eN)
    }

    function YN(NN, nN, eN, VN, KN) {
      var HN;
      let fN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NN(nN[0], nN[1], nN[2]);
      if (!(FN[fN - uN] & 1 << eN)) return null;
      const [rN, dN, LN] = ON.z[KN][eN], BN = [nN[0] + rN, nN[1] + dN, nN[2] + LN], jN = NN(BN[0], BN[1], BN[2]), TN = null === (HN = tN.j[jN]) || void 0 === HN ? void 0 : HN.meta;
      return (null === TN || void 0 === TN ? void 0 : TN.rootId) === VN && TN.rot === KN && FN[jN - uN] & 1 << (1 ^ eN) ? BN : null
    }

    function gN(NN, nN, eN, VN) {
      const uN = NN(nN, eN, VN);
      if (!HN(uN)) return null;
      const {
        rootId: KN,
        rot: FN
      } = tN.j[uN].meta, rN = (nN, eN) => {
        let tN = nN,
          ON = 1;
        for (let VN = YN(NN, tN, eN, KN, FN); VN && ON < fN; VN = YN(NN, tN, eN, KN, FN)) tN = VN, ON++;
        return {
          end: tN,
          cells: ON
        }
      }, TN = rN(rN([nN, eN, VN], dN).end, BN).end, hN = rN(TN, LN).cells, [RN, , XN] = ON.z[FN][LN];
      let gN = 1;
      NN: for (; gN < fN; gN++)
        for (let nN = 0; nN < hN; nN++)
          if (!YN(NN, [TN[0] + RN * nN, TN[1] - gN + 1, TN[2] + XN * nN], jN, KN, FN)) break NN;
      return {
        anchor: TN,
        rootId: KN,
        rot: FN,
        width: hN,
        height: gN
      }
    }

    function JN(NN, nN) {
      for (const eN of function(NN) {
          let {
            anchor: nN,
            rot: eN,
            width: tN,
            height: VN
          } = NN;
          const [uN, , KN] = ON.z[eN][LN], HN = [];
          for (let ON = 0; ON < VN; ON++)
            for (let NN = 0; NN < tN; NN++) HN.push([nN[0] + uN * NN, nN[1] - ON, nN[2] + KN * NN]);
          return HN
        }(NN))
        if (TN(nN(eN[0], eN[1], eN[2]))) return eN;
      return null
    }

    function iN(NN, nN, eN, ON, VN) {
      const uN = NN(eN, ON, VN);
      if (!HN(uN)) return null;
      const {
        rootId: KN,
        rot: FN
      } = tN.j[uN].meta, fN = [
        [eN, ON, VN]
      ], dN = new Set([fN[0].join()]);
      let LN = fN[0],
        BN = null;
      for (let tN = 0; tN < fN.length; tN++) {
        const eN = fN[tN];
        if (XN(FN, eN, LN) < 0 && (LN = eN), TN(nN(eN[0], eN[1], eN[2]))) {
          const nN = gN(NN, eN[0], eN[1], eN[2]);
          (!BN || XN(FN, nN.anchor, BN.anchor) < 0) && (BN = nN)
        }
        for (let nN = 0; nN < 4 && fN.length < rN; nN++) {
          const tN = YN(NN, eN, nN, KN, FN);
          tN && !dN.has(tN.join()) && (dN.add(tN.join()), fN.push(tN))
        }
      }
      return BN ??= gN(NN, LN[0], LN[1], LN[2]), {
        cells: fN,
        topLeft: LN,
        rect: BN,
        textCell: JN(BN, nN)
      }
    }

    function wN(NN, nN, eN, uN, KN) {
      if (null !== eN && HN(eN)) {
        const {
          rootName: NN,
          rot: nN
        } = tN.j[eN].meta;
        if (ON.z[nN].some((NN => {
            let [nN, eN, tN] = NN;
            return nN === uN[0] && eN === uN[1] && tN === uN[2]
          }))) return {
          root: NN,
          rot: nN
        }
      }
      const [FN, fN] = ON.o[KN], rN = NN(nN[0] - FN, nN[1], nN[2] - fN);
      return {
        root: (0, VN.g)(rN) ? ON.E : ON.C,
        rot: KN
      }
    }
  },
  41839: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ZN,
      c: () => wN,
      e: () => cN,
      d: () => sN,
      h: () => oN,
      j: () => bN,
      m: () => CN,
      o: () => yN
    });
    var tN = eN(8931),
      ON = eN(41842),
      VN = eN(448);
    const uN = {
        aF: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(VN.Yc.map((NN => [NN, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(VN.Yc.map((NN => [NN, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      KN = {
        [tN.f.WOOD]: {},
        [tN.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [tN.f.SPEED]: {
          fluidSpeedMultiplier: 60,
          airSpeedMultiplier: 56,
          movementForceMultiplier: .07,
          steering: {
            turnRate: 1.6,
            corneringSpeedDamping: .2,
            gripStrength: 4.5,
            gripInFluid: !0
          },
          horizontalBounciness: .2,
          fluidDragVertical: 1,
          fluidSkip: {
            minSpeed: 11,
            launchSpeedFraction: .4,
            launchApproachRate: 25
          }
        }
      },
      HN = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      FN = {
        aF: 2.5,
        fluidDrag: 1,
        fluidDragHorizontal: 1,
        fluidDragVertical: 0,
        gravityMultiplier: 3,
        width: .25,
        height: 1.1,
        canRun: !1,
        jumpMultiplier: 2.25,
        canAutoStep: !0,
        riderOffset: [0, .25, -.5],
        pose: "driving",
        effect: {
          name: "Driving",
          icon: "Red Kart"
        },
        speedMultiplier: 12,
        fluidSpeedMultiplier: .4 / 12,
        movementForceMultiplier: .5,
        maxPushDistance: 10,
        standingFriction: 2,
        disableFootstepSounds: !0,
        horizontalBounciness: .6,
        steering: HN
      },
      fN = {
        ...HN,
        gripStrength: 5,
        turnRate: 2.2
      },
      rN = {
        aF: 3,
        gravityMultiplier: 4,
        jumpMultiplier: 3,
        speedMultiplier: 10,
        fluidSpeedMultiplier: .04,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Off Roader"
        },
        horizontalBounciness: .3,
        verticalBounciness: .4,
        steering: fN,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function dN(NN, nN) {
      return {
        ...rN,
        speedMultiplier: nN,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: NN
        },
        horizontalBounciness: 0,
        steering: {
          ...fN,
          turnRate: 1.65
        }
      }
    }
    const LN = {
      [tN.h.KART]: {},
      [tN.h.OFF_ROADER]: rN,
      [tN.h.CAR]: {
        aF: 2.75,
        gravityMultiplier: 3.5,
        jumpMultiplier: 2.625,
        speedMultiplier: 11,
        fluidSpeedMultiplier: .0367,
        riderOffset: [0, 0, -.25],
        effect: {
          name: "Driving",
          icon: "Light Blue Car"
        },
        horizontalBounciness: .45,
        steering: {
          ...HN,
          gripStrength: 7.5,
          turnRate: 2.6
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .0125,
          maxIntensity: .25,
          durationMs: 250
        },
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((NN => [NN, .6])))
      },
      [tN.h.GOLD_MINING_DRILL]: dN("Gold Mining Drill", 5),
      [tN.h.IRON_MINING_DRILL]: dN("Iron Mining Drill", 4),
      [tN.h.DIAMOND_MINING_DRILL]: dN("Diamond Mining Drill", 6),
      [tN.h.MOONSTONE_MINING_DRILL]: dN("Moonstone Mining Drill", 7),
      [tN.h.ARMORED_CAR]: {
        aF: 4.5,
        gravityMultiplier: 4,
        jumpMultiplier: 2.5,
        speedMultiplier: 9,
        fluidSpeedMultiplier: .4 / 9,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Armored Car"
        },
        standingFriction: 1.6,
        horizontalBounciness: .15,
        verticalBounciness: .15,
        steering: {
          ...HN,
          gripStrength: 6,
          turnRate: 1.6,
          corneringSpeedDamping: .35
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .03,
          maxIntensity: .5,
          durationMs: 300
        }
      }
    };

    function BN(NN) {
      return {
        model: "cameraDirection",
        maxSpeed: NN,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const jN = {
        gravityMultiplier: 0,
        width: .5,
        height: 1.4,
        canRun: !0,
        canAutoStep: !0,
        pose: "gliding",
        effect: {
          name: "Gliding",
          icon: "Gliding"
        },
        airborneMode: {
          activeMovementType: tN.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: BN(13)
      },
      TN = {
        [tN.k.WOOD]: {},
        [tN.k.IRON]: {
          airborneMovement: BN(17)
        },
        [tN.k.GOLD]: {
          airborneMovement: BN(21)
        },
        [tN.k.DIAMOND]: {
          airborneMovement: BN(25)
        }
      },
      hN = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...XN("Red"),
        airborneMode: {
          activeMovementType: tN.m.FLOATING,
          durationMs: 16e3,
          exitsVehicleOnEnd: !0
        },
        airborneMovement: {
          model: "heading"
        },
        airborneFallSpeedLimit: {
          maxFallSpeed: 3,
          slowDownSeconds: .15,
          compensateGravity: !0
        }
      },
      RN = {
        [tN.b.YELLOW]: XN("Yellow"),
        [tN.b.WHITE]: XN("White"),
        [tN.b.RED]: XN("Red"),
        [tN.b.PURPLE]: XN("Purple"),
        [tN.b.PINK]: XN("Pink"),
        [tN.b.ORANGE]: XN("Orange"),
        [tN.b.MAGENTA]: XN("Magenta"),
        [tN.b.LIME]: XN("Lime"),
        [tN.b.LIGHT_GRAY]: XN("Light Gray"),
        [tN.b.LIGHT_BLUE]: XN("Light Blue"),
        [tN.b.GREEN]: XN("Green"),
        [tN.b.GRAY]: XN("Gray"),
        [tN.b.CYAN]: XN("Cyan"),
        [tN.b.BROWN]: XN("Brown"),
        [tN.b.BLUE]: XN("Blue"),
        [tN.b.BLACK]: XN("Black")
      };

    function XN(NN) {
      return {
        effect: {
          name: "Floating",
          icon: `${NN} Balloon`,
          duration: 16e3
        }
      }
    }
    const YN = {
      [tN.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [tN.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [tN.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [tN.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var gN = eN(12141),
      JN = function(NN) {
        return NN[NN.Unset = 0] = "Unset", NN[NN.Off = 1] = "Off", NN[NN.On = 2] = "On", NN
      }(JN || {});
    class iN {
      constructor(NN, nN) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...ON.g,
          ...NN
        };
        const eN = {};
        for (const ON in nN) {
          const NN = Number(ON);
          eN[NN] = {
            ...this.baseSettings,
            ...nN[NN]
          }
        }
        this.tierSettings = {
          ...eN
        };
        const tN = {},
          VN = {};
        for (const ON in this.baseSettings) {
          const NN = this.baseSettings[ON];
          if ("number" !== typeof NN) continue;
          let nN = NN,
            eN = NN;
          for (const tN in this.tierSettings) {
            const NN = this.tierSettings[tN][ON];
            "number" === typeof NN && (NN > eN && (eN = NN), NN < nN && (nN = NN))
          }
          tN[ON] = nN, VN[ON] = eN
        }
        this.minSettings = {
          ...tN
        }, this.maxSettings = {
          ...VN
        };
        const uN = this.buildTierLookups((NN => NN.speedMultiplierByBlock), wN),
          KN = this.buildTierLookups((NN => NN.canAutoStepByBlock), ZN);
        this.baseBlockLookups = {
          speedMultiplier: uN.base,
          canAutoStep: KN.base
        };
        const HN = {};
        for (const ON in this.tierSettings) {
          const NN = Number(ON);
          HN[NN] = {
            speedMultiplier: uN.tiers[NN],
            canAutoStep: KN.tiers[NN]
          }
        }
        this.tierBlockLookups = HN
      }
      getAllSettingsForTier(NN) {
        return null === NN ? this.baseSettings : this.tierSettings[NN]
      }
      getBlockLookupsForTier(NN) {
        return null === NN ? this.baseBlockLookups : this.tierBlockLookups[NN]
      }
      getMinSetting(NN) {
        return this.minSettings[NN]
      }
      getMaxSetting(NN) {
        return this.maxSettings[NN]
      }
      buildTierLookups(NN, nN) {
        const eN = NN(this.baseSettings),
          tN = nN(eN),
          ON = {};
        for (const VN in this.tierSettings) {
          const uN = Number(VN),
            KN = NN(this.tierSettings[uN]);
          ON[uN] = KN === eN ? tN : nN(KN)
        }
        return {
          base: tN,
          tiers: ON
        }
      }
    }

    function wN(NN) {
      return (0, VN.bd)(NN) ? null : (0, VN.ib)(gN.q, (nN => {
        var eN;
        return null !== (eN = NN[(0, gN.h)(nN)]) && void 0 !== eN ? eN : 1
      }), Float64Array)
    }

    function ZN(NN) {
      return (0, VN.bd)(NN) ? null : (0, VN.ib)(gN.q, (nN => {
        const eN = NN[(0, gN.h)(nN)];
        return void 0 === eN ? JN.Unset : eN ? JN.On : JN.Off
      }), Uint8Array)
    }

    function bN(NN, nN, eN) {
      if (NN) {
        let eN = !1;
        for (let tN = 0; tN < nN.length; tN++) {
          const ON = NN[nN[tN]];
          if (ON === JN.On) return !0;
          ON === JN.Off && (eN = !0)
        }
        if (eN) return !1
      }
      return eN
    }
    const GN = {
      [tN.p.DEFAULT]: new iN(ON.g, {}),
      [tN.p.BOAT]: new iN(uN, KN),
      [tN.p.GLIDER]: new iN(jN, TN),
      [tN.p.BALLOON]: new iN(hN, RN),
      [tN.p.SLEEPING]: new iN({
        canRun: !1,
        jumpMultiplier: 0,
        speedMultiplier: 0,
        pose: "sleeping",
        effect: {
          name: "Sleeping",
          icon: "Red Bed"
        },
        movementForceMultiplier: 0,
        disableBaseMovement: !0
      }, YN),
      [tN.p.RIDING_MOB]: new iN({
        aF: 1,
        fluidDrag: 4,
        gravityMultiplier: 6,
        canRun: !0,
        jumpMultiplier: 1,
        canAutoStep: !0,
        height: 1.5,
        pose: "riding",
        effect: {
          name: "Riding",
          icon: "Riding"
        },
        speedMultiplier: 2.25,
        movementForceMultiplier: .9
      }, {}),
      [tN.p.CAR]: new iN(FN, LN),
      [tN.p.HOVERCRAFT]: new iN({
        aF: .5,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 3,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: .7,
        canAutoStep: !0,
        riderOffset: [0, .25, -.25],
        pose: "driving",
        effect: {
          name: "Hovering",
          icon: "Hovercraft"
        },
        speedMultiplier: 9,
        movementForceMultiplier: .11,
        maxPushDistance: 6,
        standingFriction: .4,
        disableFootstepSounds: !0
      }, {})
    };

    function sN(NN) {
      return GN[NN]
    }

    function cN(NN, nN) {
      return GN[NN].getAllSettingsForTier(nN)
    }

    function* oN() {
      for (const NN in GN) {
        const nN = Number(NN);
        yield nN
      }
    }

    function yN(NN, nN, eN) {
      const tN = nN ? NN.fluidSpeedMultiplier : eN ? NN.landSpeedMultiplier : NN.airSpeedMultiplier;
      return NN.speedMultiplier * tN
    }

    function CN(NN, nN, eN) {
      return null !== NN.fixedHeading ? NN.fixedHeading : NN.steering ? nN : eN
    }
  },
  41850: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(456),
      ON = eN.n(tN),
      VN = eN(2378);
    let uN;
    var KN, HN, FN, fN, rN, dN, LN, BN, jN;
    const TN = [153, 0, 1, 35, "c", "a", 9, "g", 5, 220, 108, 8, 255, "length", "b", 83, 27, "e", "undefined", void 0, 2, "d", 126, 63, 6, "fromCodePoint", 7, 12, "push", 66, "i", 91, 147, 8191, 88, 13, 14, 41, 3, 103, "f", 178, !1, 74, 15, 72, 70, 30, 31, "h", 157, 48, 144, 33554432, 67108864, 28, 53, 140, 4, 131, 105, 124, 84, 60, 99, 110, 111, 112, null, 106, 107, 109, 113, 114, 115, 125, 127, 128, 129, 130, 36, 90, 187, 226, "cj", 65, 175, 118, 236, 203, 64, 205, 160, 67, 33, 134, 10, !0, 100, 42, 148, 218, 248, 176, "s", 145, 243, "=", ";", "on"];

    function hN(...NN) {
      return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = function(...NN) {
        for (sN(NN[TN[13]] = TN[2], NN[TN[5]] = 'fIHOGL.+Rv@8En*u/P2DN?g5C_F#`m6:!xqBbo~0i[)&Kka<Xl;Adp^}]tM1>w4Z{UYh$crS9J=,%TyjzVQ|es"W3(7', NN[TN[0]] = "" + (NN[TN[1]] || ""), NN[TN[4]] = NN[TN[0]].length, NN[TN[10]] = [], NN[TN[8]] = TN[1], NN[-TN[9]] = TN[1], NN[TN[7]] = -TN[2]), NN[-TN[3]] = TN[1]; NN[-TN[3]] < NN[TN[4]]; NN[-TN[3]]++)
          if (NN[TN[6]] = NN[TN[5]].indexOf(NN[TN[0]][NN[-TN[3]]]), NN[TN[6]] !== -TN[2])
            if (NN[TN[7]] < TN[1]) NN[TN[7]] = NN[TN[6]];
            else {
              sN(NN[TN[7]] += NN[TN[6]] * TN[31], NN[TN[8]] |= NN[TN[7]] << NN[-TN[9]], NN[-TN[9]] += (NN[TN[7]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
              do {
                sN(NN[TN[10]].push(NN[TN[8]] & TN[12]), NN[TN[8]] >>= TN[11], NN[-TN[9]] -= TN[11])
              } while (NN[-TN[9]] > TN[26]);
              NN[TN[7]] = -TN[2]
            } return NN[TN[7]] > -TN[2] && NN[TN[10]].push((NN[TN[8]] | NN[TN[7]] << NN[-TN[9]]) & TN[12]), RN(NN[TN[10]])
      }(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
    }

    function RN(...NN) {
      return NN[TN[13]] = TN[2], typeof fN !== TN[18] && fN ? (new fN).decode(new rN(NN[TN[1]])) : typeof dN !== TN[18] && dN ? dN.from(NN[TN[1]]).toString("utf-8") : jN(NN[TN[1]])
    }

    function XN() {}
    sN(KN = {}, HN = ["mazl~o+clt!P&QwP[SJR6S2b.", "5F3^arPcG", "71K=3|Fd{>n6h*FbbA(.5%Ed]nj](zk#YXv#%=yi}{raC#:PG^MAil0D>*A", 'MNKm}q]"~MI9I', "/t|;vccAKpkGt9xo", "X^,FMA_[2v4ZAQ])g=I#`i!HfvGvl9:5RBbmG}za#NY8hrt[nip+@tf", '}1SJ/V$a&]%R]u?q"r0.by`dbthY]uH23f', "8ZiJW%xBGtvOT9<0AS{l^0PBP^>!I", "?=@A%X:[jEEQ>O", "pS]J~okclubjUnY2x=g+", 'dX<.!S1cXERNK<x:Po"G', "J]YRz|cc6Y0`v>L_k&G;Mp([:E?.B~P#MvSd2tVARU@w5HAi", "Yk=mP4{6{289%bt[|ow+fjzaJM*6:Q7/n$W%DSk+FUz]X|.", '9keFMqD+cM/NVCG6r4m+>M"=H>wJE>cDKARA)Qj[+Nk', "ZXZGAQ3dDtypWH", 'RS"GKo.6]M_NI', "YP?+^pcI&*8N.L~o<StA24`R1P;*(>([q^OLIatBcMGNFL}mNI", "h4I.)lUc=*^:#Q$61FN@!d(sYEZ+;_!m6oH", "b&xA1p)CltZ`M_Ob@tT`?cSmc^3rYnegyk$:>qA,>4jG4nL~$k;p5<[tv}K", "V1{vVbQqMU?%@L", '^FG;.XAZBvQra_H6.&f64pIp~D{2"V`)kSk:jkzCM4B%I', "F&9ln;QqGDojDFDi", "s_I^Ci$6JNbq>uVqBAy:Q4VnU^7rWBBoY:YAscidUZ89nV>6$X3.U9JI", "v&3vKQqCzujV{#P##UP^W|^d}{zbeuL2~=)AE={CZ>A%jHG~5>P6xJGCy]^", "=)`=C<q2PZQR9OZCs**dL=%d`4w2PXE", "A^udAl?m1USz)o6m1^.:hp1,htu,KXG&9kH", "LtyJ;ltZz2@A3O@:$^^}B<c+7U3Ez#&_VX/^]9@R3NkYMlt[pAOm*", '%kG@ATXa?npZwX#BZ:"ScqtI', '~SgG_J!"ZpdB=c2qcf', 'e`P,ilw<M4mqao"/wi}Jk]Y6xYInyVmP', '{:5JjtpIFUY_U9@_U.^:wM!2dt!%=F.~2mF!"x0Dw*I#!OU:', "@$glqzKd,Uoq0~J0hA^vn", "s`zvP~VsT8mX|HxCqEh!}0,[ypSaql%0", '@mI6|V"z11H,4n5mvZi.5c.2=48}3S[:', ";:HA{0adqZ5%+u%F,N}dHX^a}{Z*qn:6ESO", 'OZfvs|]a?no9RSR~$^8@Ibz"XYq', "|k}lh9fb<E", '`qV.qJK2uu+//|,D*&a}Vx7"LDSG,~e`Xi0lM9NHpMd', "W`Rx`~O[RnSa0H#P=:emAah[yu2cf/O_;vG@n", 'gU3._1ODM*FCT9qCUv"+', ">XaJJX3q{>6chr)~XA?+aT/C41vw&H", '*GU.c=3d628.eB9~0^6:O"/C41f.|r)~u^>+', "<UR.]jsI%P!P31}[B&rG^0]aJNKX31:6@i~`||mtn*fNI>KFj1;RUbXi1Up", 'gvQAm|NC$vR6fu"i+Sy+A,/r3MsL9#4b.>!#/V`"#1_', 'V`SlP|vZDv"_ZQ{CDas;7J|mV2zGOFU)zk|Rn}:tK]In(XBPKF|m+>*HtN', "d:F,Up_ck8[OFo>B^*SJnXqCkRs2AMn0", "gU]lD~TcxuD6j~%0(NCx$Xf", "5^$@>aiim2/jHV.okA`T%b1BQDJJ(c6Cdqy:n|f", "b$v!*%3aG{p_yc~oaSil4=iiyp^d*V5q{JJ^_sCH", "z84d|tSm&UVLcX7)", ')i|phj)6%]}B"lYC=AI.ec4MZRM?,~cDlNp=*V1B:?l', "z:G;1TM61R|TJ>zFTf", 'y*o@Yb@MMN`N)nO6ASb=Za9"RMvO$O]qe0!vvbPB@UJ_yl@N6oO', "uli,*;bb@N?%4_I:h5a+.jEMhvCUvXz#z4C,%|f", "_$^vwqQi8Pw", "9.Wl,VKEZEO,AOEDAt0v>Ann2Z%ab<#[2Ar`D", "XFk@*=IBiUkPI", "AX_!DV;2!>p_OF@:K&y%z}?<E*H/JXY6DF5GAoSn<uX8$OCq8lYTpof", "9*3l.}6bk*I/Lbz01FH", "VO_A:JInUE", "ZOi^.>RR:Z5.N<6b/SS.F1lBNn5j%SHPq.`=;,`baR#qf#@:L=O", ".>x^_igM(Mp2G#Z6~N6+z48I", "J1p@(S;iJUt*t992b>e+~w=2Hu", "]$n+F%8nU27LYnS_QUI", "6U|!ZT]2RNrr2oE~C^WlklNd>]Nn{1)_0EH", "2m}dUpIn!ush!#1mlNg`Q%f", "!o{v|xOp)8x%?oEN_FX^VVbHO^hr%|P#wi&mC<f", "ft)A*b+I", "r5q#8Vu_kY|T(_R", "loWvl]nIsMzau~CqBtS^_iHC%*B#MVX0TPgG", "]$U.H9(+[MH.|~q6utjvP", "t^K:<rv[k2WTK/+", '[Ng`@>q"UZV]#Q!5', ")SW^#t46BEtJ5F0~).Sd0<>C]MyIZ*Z5/af^wTf", '#Uw:P%0<@}!*fOSoB&"%arG6qEi@u;6Cq&P,MpZmjZVhR9oCDm5x(x1I', "RZ<dHVLDQ>VljHQ#4vv^XAP[@}a*!O8_t$GmV|7$cnw", 'Bo^}Ia$.K*w2"leq_i0l/t(t&*bcHF1P*FH', 'wUx9$q]H]PNC/O"i:$)T0JeaBv,aC<M)N.2AE=7qf2;2NObP%]H', '%4TG4eQdGt@5)_L&/F_#:1jmIvG^Ml])?iv^!^?pE1uNMo1)"Pzvfakshv', "HlR,=V)EbnPUT>?#BA:.", 'hqYRe|Pn{uBC!SDqw4^%$X/aVu;4Z*W`T4S%+">2QZP#;wwP#>ydY47=vU<JI', "v$:d~ifz%RSaI", "r4t.yVNz/Y+MG#hoz.AR:<KE2E", "[Pm}ATsn%P|h:;h2VU_!Jj_[/Y::I", "N2rdL>MH", "Ve}rdPU7eAj>vu00lD~&}}{gUG5S:<C", ']!ubT7f""9w', "*ZxpaM$(", "uQ6:/:pl", "&ql:^)Ll", "VTV{D_xo", "YA~:TVNH", "V,6=z?D4", "v5Le", '"Q6e$*T', "v,%&", "Tw[!4h/Z", ";HdV|W~Z", "~H}XmPg3", "+flc}BJ", "]9m5C+%Z", "q92<kA%Z", "99u5", "]9H^p`,K2", "?%(uN$6W2", '""Sc9$KQ2', "]9H^%+4Z", "b/m5qW~Z", "*3I8VA]Z", "WbIVVG*Z", "B0,V:^]Z", ">0A+^Q4Z", "</^$1HfZ", "d32<?W4Z", "V;A+}^O{", "EwwVy", "#9m5", "u9H$K", '3"dV#', "<s60mL=Z", ",}Xcy", "]9H^p`*Z", "x9_+%+4Z", "b/H^iGLZ", 'V"~^4', "d30Vt&CZ", "Vc08#AJ", "d30VyGqZ", 'b/IVi+"{', "</gVjWsZ", "#;A+}^J", "_}g8", "drkp", "CqaT", "#|kp", "O~]0W_oP", "%|mbc", "XOxT", "?9Sh", "k9~^GQ3Z", "D%2!v=i{", "{v.5=ERZ", "q%B+QQ%Z", "gch8", "Y3Xc", '>"0VYHfZ', ",$h8", 'q"hV`+6W|~', "e|!^,AOp2K", 's3WcN$"N[', "R5p}t93m", "6=p:", "o9zn]J]6", "Tt*lw{n6", "8rv?e)3", "1+j@)!Dm", "(lp}?dSm", "u6S#w}@w", "8~VPPz)m", "/=~:.$2", "Qtf=R09C", "!~L4|", "&0A+^Q4Z", 'q"hVg^@Z']), sN(FN = function(...NN) {
      sN(NN[TN[13]] = TN[1], NN[-TN[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], NN[TN[14]] = TN[19], NN[TN[15]] = []);
      try {
        sN(NN[TN[14]] = Object, NN[TN[15]][TN[28]]("".__proto__.constructor.name))
      } catch (HN) {}
      NN: for (NN[TN[6]] = TN[1]; NN[TN[6]] < NN[-TN[16]][TN[13]]; NN[TN[6]]++) try {
        for (NN[TN[14]] = NN[-TN[16]][NN[TN[6]]](), NN[TN[17]] = TN[1]; NN[TN[17]] < NN[TN[15]][TN[13]]; NN[TN[17]]++)
          if (typeof NN[TN[14]][NN[TN[15]][NN[TN[17]]]] === TN[18]) continue NN;
        return NN[TN[14]]
      } catch (HN) {}
      return NN[TN[14]] || this
    }() || {}, fN = FN.TextDecoder, rN = FN.Uint8Array, dN = FN.Lr, LN = FN.String || String, BN = FN.Array || Array, jN = function(...NN) {
      return sN(NN[TN[13]] = TN[1], NN[-TN[29]] = new BN(TN[77]), NN[TN[17]] = LN[TN[25]] || LN.fromCharCode, NN[TN[20]] = []),
        function(...nN) {
          for (sN(nN[TN[13]] = TN[2], nN[TN[2]] = TN[19], nN[TN[20]] = TN[19], nN[TN[22]] = nN[TN[1]][TN[13]], NN[TN[20]][TN[13]] = TN[1]), nN[TN[21]] = TN[1]; nN[TN[21]] < nN[TN[22]];) sN(nN[TN[20]] = nN[TN[1]][nN[TN[21]]++], nN[TN[20]] <= TN[76] ? nN[TN[2]] = nN[TN[20]] : nN[TN[20]] <= 223 ? nN[TN[2]] = (nN[TN[20]] & TN[48]) << TN[24] | nN[TN[1]][nN[TN[21]]++] & TN[23] : nN[TN[20]] <= 239 ? nN[TN[2]] = (nN[TN[20]] & TN[44]) << TN[27] | (nN[TN[1]][nN[TN[21]]++] & TN[23]) << TN[24] | nN[TN[1]][nN[TN[21]]++] & TN[23] : LN[TN[25]] ? nN[TN[2]] = (nN[TN[20]] & TN[26]) << 18 | (nN[TN[1]][nN[TN[21]]++] & TN[23]) << TN[27] | (nN[TN[1]][nN[TN[21]]++] & TN[23]) << TN[24] | nN[TN[1]][nN[TN[21]]++] & TN[23] : (nN[TN[2]] = TN[23], nN[TN[21]] += TN[38]), NN[TN[20]][TN[28]](NN[-TN[29]][nN[TN[2]]] || (NN[-TN[29]][nN[TN[2]]] = NN[TN[17]](nN[TN[2]]))));
          return NN[TN[20]].join("")
        }
    }()), hN(TN[62]) in XN && (module.exports = async (NN = (...NN) => {
      function nN(...NN) {
        for (sN(NN[TN[13]] = TN[2], NN[TN[5]] = 'Z8OtuVx74&],CzMy~A"5^Y?+Tq*s@6ldoRF9Xvf0Bk:eL_ar$<.S>[=w#D|Hh/jmpG2%)1KPQW!UJ`}c(3{;NEgiInb', NN[TN[14]] = "" + (NN[TN[1]] || ""), NN[TN[4]] = NN[TN[14]].length, NN[-TN[37]] = [], NN[-TN[32]] = TN[1], NN[TN[24]] = TN[1], NN[TN[26]] = -TN[2]), NN[TN[11]] = TN[1]; NN[TN[11]] < NN[TN[4]]; NN[TN[11]]++)
          if (NN[TN[30]] = NN[TN[5]].indexOf(NN[TN[14]][NN[TN[11]]]), NN[TN[30]] !== -TN[2])
            if (NN[TN[26]] < TN[1]) NN[TN[26]] = NN[TN[30]];
            else {
              sN(NN[TN[26]] += NN[TN[30]] * TN[31], NN[-TN[32]] |= NN[TN[26]] << NN[TN[24]], NN[TN[24]] += (NN[TN[26]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
              do {
                sN(NN[-TN[37]].push(NN[-TN[32]] & TN[12]), NN[-TN[32]] >>= TN[11], NN[TN[24]] -= TN[11])
              } while (NN[TN[24]] > TN[26]);
              NN[TN[26]] = -TN[2]
            } return NN[TN[26]] > -TN[2] && NN[-TN[37]].push((NN[-TN[32]] | NN[TN[26]] << NN[TN[24]]) & TN[12]), RN(NN[-TN[37]])
      }

      function eN(...NN) {
        return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = nN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
      }
      throw NN[TN[13]] = TN[1], new Error(eN(85))
    }) => {
      function nN(...NN) {
        for (sN(NN[TN[13]] = TN[2], NN[TN[5]] = 'N0(+@G]L=HpxDz_f|{B95}ZSm`&E32XkbJ<8#!$l[Tshj4~U6aeAi"nwORCPv)1VyW%KMQ,?q.:F>g*;7uI/dYor^ct', NN[TN[14]] = "" + (NN[TN[1]] || ""), NN[TN[38]] = NN[TN[14]].length, NN[TN[41]] = [], NN[TN[8]] = TN[1], NN[TN[40]] = TN[1], NN[TN[7]] = -TN[2]), NN[TN[11]] = TN[1]; NN[TN[11]] < NN[TN[38]]; NN[TN[11]]++)
          if (NN[-TN[39]] = NN[TN[5]].indexOf(NN[TN[14]][NN[TN[11]]]), NN[-TN[39]] !== -TN[2])
            if (NN[TN[7]] < TN[1]) NN[TN[7]] = NN[-TN[39]];
            else {
              sN(NN[TN[7]] += NN[-TN[39]] * TN[31], NN[TN[8]] |= NN[TN[7]] << NN[TN[40]], NN[TN[40]] += (NN[TN[7]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
              do {
                sN(NN[TN[41]].push(NN[TN[8]] & TN[12]), NN[TN[8]] >>= TN[11], NN[TN[40]] -= TN[11])
              } while (NN[TN[40]] > TN[26]);
              NN[TN[7]] = -TN[2]
            } return NN[TN[7]] > -TN[2] && NN[TN[41]].push((NN[TN[8]] | NN[TN[7]] << NN[TN[40]]) & TN[12]), RN(NN[TN[41]])
      }

      function eN(...NN) {
        return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = nN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
      }
      const tN = new Set(process.argv.slice(TN[20]));
      if (!tN.has(eN(86))) {
        if (tN.size !== TN[2]) return TN[42];
        if (!tN.has("-v")) return TN[42]
      }
      return await (async (nN, eN) => {
        function tN(...NN) {
          for (sN(NN[TN[13]] = TN[2], NN[TN[5]] = 'IDlQ6TiHCbaBLmrPcZjhpMqVkfXGEAoJUOnFWeRYx3KNS"s%d9>(t+yzg.8{/*w4v,`!?)1~_[27|:&#<0=u^$;]}5@', NN[-TN[43]] = "" + (NN[TN[1]] || ""), NN[-TN[46]] = NN[-TN[43]].length, NN[-TN[44]] = [], NN[TN[8]] = TN[1], NN[TN[24]] = TN[1], NN[TN[26]] = -TN[2]), NN[-TN[45]] = TN[1]; NN[-TN[45]] < NN[-TN[46]]; NN[-TN[45]]++)
            if (NN[TN[47]] = NN[TN[5]].indexOf(NN[-TN[43]][NN[-TN[45]]]), NN[TN[47]] !== -TN[2])
              if (NN[TN[26]] < TN[1]) NN[TN[26]] = NN[TN[47]];
              else {
                sN(NN[TN[26]] += NN[TN[47]] * TN[31], NN[TN[8]] |= NN[TN[26]] << NN[TN[24]], NN[TN[24]] += (NN[TN[26]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                do {
                  sN(NN[-TN[44]].push(NN[TN[8]] & TN[12]), NN[TN[8]] >>= TN[11], NN[TN[24]] -= TN[11])
                } while (NN[TN[24]] > TN[26]);
                NN[TN[26]] = -TN[2]
              } return NN[TN[26]] > -TN[2] && NN[-TN[44]].push((NN[TN[8]] | NN[TN[26]] << NN[TN[24]]) & TN[12]), RN(NN[-TN[44]])
        }

        function ON(...NN) {
          return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = tN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
        }
        return eN === await NN() ? ON(89) + "l)" : ""
      })(), TN[97]
    });
    const YN = ON()[hN(TN[31])](),
      gN = ON()[hN(TN[31])](),
      JN = ON()[hN(TN[31])](),
      iN = ON()[hN(TN[31])](),
      wN = ON()[hN(TN[31])](),
      ZN = ON()[hN(TN[31])](),
      bN = ON()[hN(TN[31])](),
      GN = (...NN) => {
        function nN(...NN) {
          return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = function(...NN) {
            for (sN(NN[TN[13]] = TN[2], NN[TN[5]] = 'Tk4mwqR)eQ&AhE!il_K1p%;0/7UvIY$(=cDC.V`F|xa,3{Bz9r#6tu@n><]^:HP2"sM[?g}*yG58J~o+dOfLXNWZjSb', NN[TN[14]] = "" + (NN[TN[1]] || ""), NN[TN[55]] = NN[TN[14]].length, NN[TN[57]] = [], NN[TN[17]] = TN[1], NN[TN[56]] = TN[1], NN[TN[26]] = -TN[2]), NN[TN[11]] = TN[1]; NN[TN[11]] < NN[TN[55]]; NN[TN[11]]++)
              if (NN[TN[6]] = NN[TN[5]].indexOf(NN[TN[14]][NN[TN[11]]]), NN[TN[6]] !== -TN[2])
                if (NN[TN[26]] < TN[1]) NN[TN[26]] = NN[TN[6]];
                else {
                  sN(NN[TN[26]] += NN[TN[6]] * TN[31], NN[TN[17]] |= NN[TN[26]] << NN[TN[56]], NN[TN[56]] += (NN[TN[26]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                  do {
                    sN(NN[TN[57]].push(NN[TN[17]] & TN[12]), NN[TN[17]] >>= TN[11], NN[TN[56]] -= TN[11])
                  } while (NN[TN[56]] > TN[26]);
                  NN[TN[26]] = -TN[2]
                } return NN[TN[26]] > -TN[2] && NN[TN[57]].push((NN[TN[17]] | NN[TN[26]] << NN[TN[56]]) & TN[12]), RN(NN[TN[57]])
          }(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
        }
        NN[TN[13]] = TN[38];
        const eN = ZN;
        return ON()[nN(92) + nN(93)](eN, NN[TN[20]]), ON()[nN(94)](NN[TN[1]], eN, ON()[nN(95)](eN, NN[TN[2]]))
      };

    function sN() {
      sN = function() {}
    }
    uN = (...NN) => {
      function nN(...NN) {
        return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = function(...NN) {
          for (sN(NN[TN[13]] = TN[2], NN[TN[5]] = 'J{Zwvu2[8c5z%Nx9Co]K~mMk@y3,4p#_V?fdq>*D/j|"1b=YRaL0!.s<n;Pg}r:UX7FIH&BAlt$O+^GSWQEh(`)Tei6', NN[TN[20]] = "" + (NN[TN[1]] || ""), NN[TN[38]] = NN[TN[20]].length, NN[TN[58]] = [], NN[TN[17]] = TN[1], NN[-TN[59]] = TN[1], NN[TN[7]] = -TN[2]), NN[TN[49]] = TN[1]; NN[TN[49]] < NN[TN[38]]; NN[TN[49]]++)
            if (NN[TN[30]] = NN[TN[5]].indexOf(NN[TN[20]][NN[TN[49]]]), NN[TN[30]] !== -TN[2])
              if (NN[TN[7]] < TN[1]) NN[TN[7]] = NN[TN[30]];
              else {
                sN(NN[TN[7]] += NN[TN[30]] * TN[31], NN[TN[17]] |= NN[TN[7]] << NN[-TN[59]], NN[-TN[59]] += (NN[TN[7]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                do {
                  sN(NN[TN[58]].push(NN[TN[17]] & TN[12]), NN[TN[17]] >>= TN[11], NN[-TN[59]] -= TN[11])
                } while (NN[-TN[59]] > TN[26]);
                NN[TN[7]] = -TN[2]
              } return NN[TN[7]] > -TN[2] && NN[TN[58]].push((NN[TN[17]] | NN[TN[7]] << NN[-TN[59]]) & TN[12]), RN(NN[TN[58]])
        }(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
      }
      NN[TN[13]] = TN[11], nN(96);
      const eN = NN[TN[1]][nN(TN[64])][nN(TN[98]) + nN(101) + nN(102)](NN[TN[2]]);
      NN[TN[11]] = NN[TN[1]][nN(TN[64])][nN(TN[39]) + nN(104) + nN(TN[60]) + TN[104]](eN);
      const tN = NN[TN[11]] === TN[68] ? NN[TN[1]][nN(TN[64])][nN(TN[69]) + nN(TN[70]) + nN(TN[10]) + nN(TN[71])](NN[TN[2]], nN(TN[65]) + nN(TN[66]) + nN(TN[67]) + TN[17]) : NN[TN[11]][nN(TN[65]) + nN(TN[66]) + nN(TN[67]) + TN[17]],
        uN = NN[TN[11]] === TN[68] ? NN[TN[1]][nN(TN[64])][nN(TN[69]) + nN(TN[70]) + nN(TN[10]) + nN(TN[71])](NN[TN[2]], nN(TN[72]) + nN(TN[73]) + nN(TN[74])) : NN[TN[11]][nN(TN[72]) + nN(TN[73]) + nN(TN[74])];
      sN(ON()[nN(116)](YN, TN[1], TN[1], NN[TN[8]]), ON().RT(YN, YN, ON()[nN(117)], NN[TN[38]].heading), ON()[nN(TN[87])](bN, NN[TN[58]].oT), bN[TN[2]] = TN[1]);
      const FN = NN[TN[20]][nN(119) + nN(120)]();
      if (sN(NN[TN[11]] = NN[TN[1]][nN(TN[64])][nN(121) + nN(122) + nN(123) + nN(TN[61])](eN), NN[TN[94]] = NN[TN[11]] === TN[68] ? NN[TN[1]][nN(TN[64])][nN(TN[69]) + nN(TN[70]) + nN(TN[10]) + nN(TN[71])](NN[TN[2]], nN(TN[75]) + nN(TN[22])) : NN[TN[11]][nN(TN[75]) + nN(TN[22])]), !FN && ON()[TN[84]](bN) && (NN[TN[11]] === TN[68] ? NN[TN[1]][nN(TN[64])][nN(TN[69]) + nN(TN[70]) + nN(TN[10]) + nN(TN[71])](NN[TN[2]], nN(TN[76]) + nN(TN[77]) + nN(TN[78]) + nN(TN[79])) : NN[TN[11]][nN(TN[76]) + nN(TN[77]) + nN(TN[78]) + nN(TN[79])])) {
        function BN(...NN) {
          for (sN(NN[TN[13]] = TN[2], NN[-TN[82]] = ';XfLOmFshpT<91}rJQ&bHaudo4|CK?i{(2I:"l!En0GqV[Z#)g=/`xMjvWBy6e+Dk@,*Y^_U~R>Sct$%8zw3.P7]N5A', NN[-TN[80]] = "" + (NN[TN[1]] || ""), NN[TN[4]] = NN[-TN[80]].length, NN[TN[21]] = [], NN[TN[17]] = TN[1], NN[TN[24]] = TN[1], NN[-TN[83]] = -TN[2]), NN[-TN[46]] = TN[1]; NN[-TN[46]] < NN[TN[4]]; NN[-TN[46]]++)
            if (NN[TN[81]] = NN[-TN[82]].indexOf(NN[-TN[80]][NN[-TN[46]]]), NN[TN[81]] !== -TN[2])
              if (NN[-TN[83]] < TN[1]) NN[-TN[83]] = NN[TN[81]];
              else {
                sN(NN[-TN[83]] += NN[TN[81]] * TN[31], NN[TN[17]] |= NN[-TN[83]] << NN[TN[24]], NN[TN[24]] += (NN[-TN[83]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                do {
                  sN(NN[TN[21]].push(NN[TN[17]] & TN[12]), NN[TN[17]] >>= TN[11], NN[TN[24]] -= TN[11])
                } while (NN[TN[24]] > TN[26]);
                NN[-TN[83]] = -TN[2]
              } return NN[-TN[83]] > -TN[2] && NN[TN[21]].push((NN[TN[17]] | NN[-TN[83]] << NN[TN[24]]) & TN[12]), RN(NN[TN[21]])
        }

        function jN(...NN) {
          return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = BN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
        }
        sN(GN(gN, YN, bN), GN(JN, bN, YN), ON()[nN(TN[59])](iN, bN, JN));
        const hN = ON()[jN(132)](bN),
          ZN = ON()[jN(133)](YN, bN) / NN[TN[8]] / hN,
          cN = Math[jN(TN[95])](ZN, TN[1]) + TN[2];
        if (NN[TN[8]] * NN[TN[8]] < ON()[TN[84]](JN)) {
          function oN(...NN) {
            for (sN(NN[TN[13]] = TN[2], NN[TN[88]] = '(dPhamH9D0b^SuR|otJ56;Z%vE?Kcn=WTk/MLx[}<>!lF*O_317`+fe.qs,NCr:GyAwiIUz@$4QYXj&#{B8g)V2]~p"', NN[-TN[85]] = "" + (NN[TN[1]] || ""), NN[-TN[86]] = NN[-TN[85]].length, NN[TN[89]] = [], NN[TN[17]] = TN[1], NN[TN[40]] = TN[1], NN[TN[77]] = -TN[2]), NN[TN[11]] = TN[1]; NN[TN[11]] < NN[-TN[86]]; NN[TN[11]]++)
              if (NN[-TN[87]] = NN[TN[88]].indexOf(NN[-TN[85]][NN[TN[11]]]), NN[-TN[87]] !== -TN[2])
                if (NN[TN[77]] < TN[1]) NN[TN[77]] = NN[-TN[87]];
                else {
                  sN(NN[TN[77]] += NN[-TN[87]] * TN[31], NN[TN[17]] |= NN[TN[77]] << NN[TN[40]], NN[TN[40]] += (NN[TN[77]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                  do {
                    sN(NN[TN[89]].push(NN[TN[17]] & TN[12]), NN[TN[17]] >>= TN[11], NN[TN[40]] -= TN[11])
                  } while (NN[TN[40]] > TN[26]);
                  NN[TN[77]] = -TN[2]
                } return NN[TN[77]] > -TN[2] && NN[TN[89]].push((NN[TN[17]] | NN[TN[77]] << NN[TN[40]]) & TN[12]), RN(NN[TN[89]])
          }

          function yN(...NN) {
            return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = oN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
          }

          function CN(...NN) {
            sN(NN[TN[13]] = TN[1], NN[TN[93]] = function(...NN) {
              for (sN(NN[TN[13]] = TN[2], NN[TN[91]] = NN[TN[1]].length, NN[TN[31]] = [], NN[TN[92]] = TN[1], NN[TN[58]] = TN[1], NN[TN[1]].sort(((NN, nN) => NN - nN))), NN[-TN[90]] = TN[1]; NN[-TN[90]] < NN[TN[91]]; NN[-TN[90]]++)
                if (!(NN[-TN[90]] > TN[1] && NN[TN[1]][NN[-TN[90]]] === NN[TN[1]][NN[-TN[90]] - TN[2]]))
                  for (sN(NN[TN[92]] = NN[-TN[90]] + TN[2], NN[TN[58]] = NN[TN[91]] - TN[2]); NN[TN[92]] < NN[TN[58]];)
                    if (NN[TN[1]][NN[-TN[90]]] + NN[TN[1]][NN[TN[92]]] + NN[TN[1]][NN[TN[58]]] < TN[1]) NN[TN[92]]++;
                    else if (NN[TN[1]][NN[-TN[90]]] + NN[TN[1]][NN[TN[92]]] + NN[TN[1]][NN[TN[58]]] > TN[1]) NN[TN[58]]--;
              else {
                for (NN[TN[31]].push([NN[TN[1]][NN[-TN[90]]], NN[TN[1]][NN[TN[92]]], NN[TN[1]][NN[TN[58]]]]); NN[TN[92]] < NN[TN[58]] && NN[TN[1]][NN[TN[92]]] === NN[TN[1]][NN[TN[92]] + TN[2]];) NN[TN[92]]++;
                for (; NN[TN[92]] < NN[TN[58]] && NN[TN[1]][NN[TN[58]]] === NN[TN[1]][NN[TN[58]] - TN[2]];) NN[TN[58]]--;
                sN(NN[TN[92]]++, NN[TN[58]]--)
              }
              return NN[TN[31]]
            }, console.log(NN[TN[93]]))
          }
          yN(135) + "r" in XN && CN(), ON()[yN(136)](YN, YN, JN, cN)
        }
        sN(NN[TN[94]] = (TN[1], VN.v)(NN[TN[94]], 1, Math[jN(TN[95])](TN[2], Math[jN(137)](TN[1], -ZN, TN[2] - hN / NN[TN[8]]))), ON()[jN(138)](YN, YN, iN))
      }
      const fN = wN;
      if (sN(ON()[nN(TN[59])](fN, YN, bN), fN[TN[2]] = TN[1], NN[TN[96]] = ON()[nN(139)](fN)), !FN) {
        function MN(...NN) {
          NN[TN[13]] = TN[1];
          const nN = require("big-integer");
          sN(NN[TN[96]] = class {
            static randomPrime(...NN) {
              NN[TN[13]] = TN[2];
              const eN = nN.one.shiftLeft(NN[TN[1]] - TN[2]),
                tN = nN.one.shiftLeft(NN[TN[1]]).prev();
              for (; TN[97];) {
                let NN = nN.randBetween(eN, tN);
                if (NN.isProbablePrime(256)) return NN
              }
            }
            static generate(...NN) {
              NN[TN[13]] = TN[2];
              const eN = nN(65537);
              let tN, ON;
              NN[TN[5]] = TN[19];
              do {
                sN(tN = this.randomPrime(NN[TN[1]] / TN[20]), ON = this.randomPrime(NN[TN[1]] / TN[20]), NN[TN[5]] = nN.lcm(tN.prev(), ON.prev()))
              } while (nN.gcd(eN, NN[TN[5]]).notEquals(TN[2]) || tN.minus(ON).abs().shiftRight(NN[TN[1]] / TN[20] - TN[98]).isZero());
              return {
                e: eN,
                n: tN.multiply(ON),
                d: eN.modInv(NN[TN[5]])
              }
            }
            static encrypt(...NN) {
              return NN[TN[13]] = TN[38], nN(NN[TN[1]]).modPow(NN[TN[20]], NN[TN[2]])
            }
            static decrypt(...NN) {
              return NN[TN[13]] = TN[38], nN(NN[TN[1]]).modPow(NN[TN[2]], NN[TN[20]])
            }
            static encode(...NN) {
              NN[TN[13]] = TN[2];
              const eN = NN[TN[1]].split("").map((NN => NN.charCodeAt())).join("");
              return nN(eN)
            }
            static decode(...NN) {
              NN[TN[13]] = TN[2];
              const nN = NN[TN[1]].toString();
              NN[TN[5]] = "";
              for (let eN = TN[1]; eN < nN.length; eN += TN[20]) {
                let tN = Number(nN.substr(eN, TN[20]));
                tN <= TN[47] ? (NN[TN[5]] += String.fromCharCode(Number(nN.substr(eN, TN[38]))), eN++) : NN[TN[5]] += String.fromCharCode(tN)
              }
              return NN[TN[5]]
            }
          }, module.exports = NN[TN[96]])
        }
        nN(TN[57]) + TN[4] in XN && MN(), NN[TN[96]] *= NN[TN[94]]
      }
      const rN = NN[TN[24]][nN(141) + nN(142) + nN(143)],
        dN = rN ? Math[nN(TN[52])](rN, NN[TN[96]]) : NN[TN[96]];
      ON()[nN(TN[105]) + nN(146)](fN, fN);
      const LN = NN[TN[26]] !== TN[68] && NN[TN[26]] !== void TN[1] ? NN[TN[26]] : NN[TN[24]][nN(TN[32]) + nN(TN[100]) + nN(149)];
      if (dN > TN[1]) {
        function DN(...NN) {
          for (sN(NN[TN[13]] = TN[2], NN[TN[2]] = '2CmBhWgQ:=@V<jO+u,v{S]L#A|l*71.4}E)TRwDa3&i5Yqtrb9N~o(M[_G?knZF6/I^;sx8$P%yKzd!efHXpU0`>J"c', NN[TN[20]] = "" + (NN[TN[1]] || ""), NN[TN[10]] = NN[TN[20]].length, NN[TN[58]] = [], NN[TN[17]] = TN[1], NN[TN[24]] = TN[1], NN[-TN[99]] = -TN[2]), NN[TN[77]] = TN[1]; NN[TN[77]] < NN[TN[10]]; NN[TN[77]]++)
            if (NN[TN[6]] = NN[TN[2]].indexOf(NN[TN[20]][NN[TN[77]]]), NN[TN[6]] !== -TN[2])
              if (NN[-TN[99]] < TN[1]) NN[-TN[99]] = NN[TN[6]];
              else {
                sN(NN[-TN[99]] += NN[TN[6]] * TN[31], NN[TN[17]] |= NN[-TN[99]] << NN[TN[24]], NN[TN[24]] += (NN[-TN[99]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                do {
                  sN(NN[TN[58]].push(NN[TN[17]] & TN[12]), NN[TN[17]] >>= TN[11], NN[TN[24]] -= TN[11])
                } while (NN[TN[24]] > TN[26]);
                NN[-TN[99]] = -TN[2]
              } return NN[-TN[99]] > -TN[2] && NN[TN[58]].push((NN[TN[17]] | NN[-TN[99]] << NN[TN[24]]) & TN[12]), RN(NN[TN[58]])
        }

        function pN(...NN) {
          return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = DN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
        }
        let vN = NN[TN[20]][pN(150) + pN(151)] * LN;
        if (!FN) {
          function SN(...NN) {
            for (sN(NN[TN[13]] = TN[2], NN[TN[2]] = '3+60A|b(Oz?qhkGXIY!o>BQR1wt5v9F=l`PTCrcW[,@ifa"yEmD*]7n;}jd:4U8Z%_g.V&J/$<pKs#{Ne)x~2LuSHM^', NN[TN[20]] = "" + (NN[TN[1]] || ""), NN[TN[100]] = NN[TN[20]].length, NN[TN[58]] = [], NN[TN[8]] = TN[1], NN[TN[40]] = TN[1], NN[-TN[101]] = -TN[2]), NN[TN[49]] = TN[1]; NN[TN[49]] < NN[TN[100]]; NN[TN[49]]++)
              if (NN[TN[30]] = NN[TN[2]].indexOf(NN[TN[20]][NN[TN[49]]]), NN[TN[30]] !== -TN[2])
                if (NN[-TN[101]] < TN[1]) NN[-TN[101]] = NN[TN[30]];
                else {
                  sN(NN[-TN[101]] += NN[TN[30]] * TN[31], NN[TN[8]] |= NN[-TN[101]] << NN[TN[40]], NN[TN[40]] += (NN[-TN[101]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                  do {
                    sN(NN[TN[58]].push(NN[TN[8]] & TN[12]), NN[TN[8]] >>= TN[11], NN[TN[40]] -= TN[11])
                  } while (NN[TN[40]] > TN[26]);
                  NN[-TN[101]] = -TN[2]
                } return NN[-TN[101]] > -TN[2] && NN[TN[58]].push((NN[TN[8]] | NN[-TN[101]] << NN[TN[40]]) & TN[12]), RN(NN[TN[58]])
          }

          function kN(...NN) {
            return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = SN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
          }

          function UN(...NN) {
            sN(NN[TN[13]] = TN[1], NN[TN[14]] = function(nN, eN) {
              return NN[TN[4]]({}, nN, eN)
            }, NN[TN[4]] = function(...nN) {
              if (sN(nN[TN[13]] = TN[38], nN[TN[38]] = {}), nN[TN[1]][nN[TN[2]] + nN[TN[20]]] !== TN[19]) return nN[TN[1]][nN[TN[2]] + nN[TN[20]]];
              if (nN[TN[2]] === nN[TN[20]]) return TN[97];
              for (nN[TN[14]] = TN[1]; nN[TN[14]] < nN[TN[2]].length; nN[TN[14]]++) nN[TN[38]][nN[TN[2]][nN[TN[14]]]] === TN[19] && (nN[TN[38]][nN[TN[2]][nN[TN[14]]]] = TN[1]), nN[TN[38]][nN[TN[20]][nN[TN[14]]]] === TN[19] && (nN[TN[38]][nN[TN[20]][nN[TN[14]]]] = TN[1]), sN(nN[TN[38]][nN[TN[2]][nN[TN[14]]]]++, nN[TN[38]][nN[TN[20]][nN[TN[14]]]]--);
              for (nN[TN[8]] in nN[TN[38]])
                if (nN[TN[38]][nN[TN[8]]] !== TN[1]) return nN[TN[1]][nN[TN[2]] + nN[TN[20]]] = TN[42], TN[42];
              for (nN[-TN[102]] = TN[2]; nN[-TN[102]] < nN[TN[2]].length; nN[-TN[102]]++)
                if (NN[TN[4]](nN[TN[1]], nN[TN[2]].substr(TN[1], nN[-TN[102]]), nN[TN[20]].substr(TN[1], nN[-TN[102]])) && NN[TN[4]](nN[TN[1]], nN[TN[2]].substr(nN[-TN[102]]), nN[TN[20]].substr(nN[-TN[102]])) || NN[TN[4]](nN[TN[1]], nN[TN[2]].substr(TN[1], nN[-TN[102]]), nN[TN[20]].substr(nN[TN[20]].length - nN[-TN[102]])) && NN[TN[4]](nN[TN[1]], nN[TN[2]].substr(nN[-TN[102]]), nN[TN[20]].substr(TN[1], nN[TN[20]].length - nN[-TN[102]]))) return nN[TN[1]][nN[TN[2]] + nN[TN[20]]] = TN[97], TN[97];
              return nN[TN[1]][nN[TN[2]] + nN[TN[20]]] = TN[42], TN[42]
            }, console.log(NN[TN[14]]))
          }
          kN(152) + "R" in XN && UN(), vN *= NN[TN[20]][kN(TN[0]) + kN(154)]
        }
        let IN = NN[TN[20]][pN(155) + pN(156) + "ss"] * dN;
        if (dN < .3) {
          function QN(...NN) {
            for (sN(NN[TN[13]] = TN[2], NN[TN[74]] = 'twZvEo#?HudjKa3p)n](/ebY{hCgz*ODXirMmPVIkfFqNcQBSsAUlLTJ~084"+1_GyW|x!%6&<[:=,$@9.72>`}^5;R', NN[TN[14]] = "" + (NN[TN[1]] || ""), NN[TN[4]] = NN[TN[14]].length, NN[TN[80]] = [], NN[-TN[103]] = TN[1], NN[TN[24]] = TN[1], NN[TN[26]] = -TN[2]), NN[TN[49]] = TN[1]; NN[TN[49]] < NN[TN[4]]; NN[TN[49]]++)
              if (NN[TN[30]] = NN[TN[74]].indexOf(NN[TN[14]][NN[TN[49]]]), NN[TN[30]] !== -TN[2])
                if (NN[TN[26]] < TN[1]) NN[TN[26]] = NN[TN[30]];
                else {
                  sN(NN[TN[26]] += NN[TN[30]] * TN[31], NN[-TN[103]] |= NN[TN[26]] << NN[TN[24]], NN[TN[24]] += (NN[TN[26]] & TN[33]) > TN[34] ? TN[35] : TN[36]);
                  do {
                    sN(NN[TN[80]].push(NN[-TN[103]] & TN[12]), NN[-TN[103]] >>= TN[11], NN[TN[24]] -= TN[11])
                  } while (NN[TN[24]] > TN[26]);
                  NN[TN[26]] = -TN[2]
                } return NN[TN[26]] > -TN[2] && NN[TN[80]].push((NN[-TN[103]] | NN[TN[26]] << NN[TN[24]]) & TN[12]), RN(NN[TN[80]])
          }

          function lN(...NN) {
            return NN[TN[13]] = TN[2], typeof KN[NN[TN[1]]] === TN[18] ? KN[NN[TN[1]]] = QN(HN[NN[TN[1]]]) : KN[NN[TN[1]]]
          }

          function xN(...NN) {
            sN(NN[TN[13]] = TN[1], NN[TN[5]] = function(...NN) {
              for (sN(NN[TN[13]] = TN[2], NN[TN[5]] = TN[1], NN[TN[14]] = {}, NN[TN[4]] = TN[1], NN[TN[21]] = TN[1], NN[-TN[106]] = TN[1], NN[TN[40]] = NN[TN[1]].length), NN[-TN[61]] = TN[1]; NN[-TN[61]] < NN[TN[40]]; NN[-TN[61]]++) {
                for (sN(NN[TN[14]] = {}, NN[TN[4]] = TN[1], NN[TN[21]] = TN[2]), NN[-TN[105]] = NN[-TN[61]] + TN[2]; NN[-TN[105]] < NN[TN[40]]; NN[-TN[105]]++) NN[TN[1]][NN[-TN[61]]].x !== NN[TN[1]][NN[-TN[105]]].x || NN[TN[1]][NN[-TN[61]]].y !== NN[TN[1]][NN[-TN[105]]].y ? (NN[TN[1]][NN[-TN[61]]].y === NN[TN[1]][NN[-TN[105]]].y ? NN[-TN[106]] = Number.MAX_SAFE_INTEGER : NN[-TN[106]] = (NN[TN[1]][NN[-TN[61]]].x - NN[TN[1]][NN[-TN[105]]].x) / (NN[TN[1]][NN[-TN[61]]].y - NN[TN[1]][NN[-TN[105]]].y), NN[TN[14]][NN[-TN[106]]] || (NN[TN[14]][NN[-TN[106]]] = TN[1]), sN(NN[TN[14]][NN[-TN[106]]]++, NN[TN[4]] = Math.max(NN[TN[4]], NN[TN[14]][NN[-TN[106]]]))) : NN[TN[21]]++;
                sN(NN[TN[4]] += NN[TN[21]], NN[TN[5]] = Math.max(NN[TN[5]], NN[TN[4]]))
              }
              return NN[TN[5]]
            }, console.log(NN[TN[5]]))
          }
          lN(TN[50]) + TN[104] in XN && xN(), IN *= dN
        }
        if (vN > IN) {
          function aN(...NN) {
            NN[TN[13]] = TN[1]
          }
          pN(158) + "0" in XN && aN(), vN = IN
        }
        sN(ON()[pN(159)](fN, fN, vN), NN[TN[58]][pN(TN[92]) + pN(161)](fN))
      }
      NN[TN[58]][nN(162) + TN[109]] = NN[TN[20]][nN(163) + nN(TN[66]) + TN[109]] * (FN ? tN : uN)
    }
  },
  41842: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      g: () => KN
    });
    var tN = eN(41850),
      ON = eN(2378);
    const VN = 2,
      uN = 1,
      KN = {
        aF: 1,
        fluidDrag: -1,
        fluidDragHorizontal: -1,
        fluidDragVertical: -1,
        gravityMultiplier: 2,
        width: .5,
        height: 1.8,
        canRun: !0,
        jumpMultiplier: 1,
        upwardImpulseOnUse: 0,
        canAutoStep: !0,
        canAutoStepByBlock: {},
        riderOffset: [0, 0, 0],
        pose: "standing",
        effect: null,
        standingFriction: 5,
        maxPushDistance: 0,
        movementForceMultiplier: 1,
        disableBaseMovement: !1,
        speedMultiplier: 1,
        landSpeedMultiplier: 1,
        fluidSpeedMultiplier: 1,
        airSpeedMultiplier: 1,
        speedMultiplierByBlock: {},
        disableFootstepSounds: !1,
        horizontalBounciness: 0,
        verticalBounciness: 0,
        minHorizontalSpeedToBounce: 0,
        minVerticalSpeedToBounce: 0,
        horizontalImpactCameraShake: null,
        verticalImpactCameraShake: null,
        steering: null,
        fixedHeading: null,
        fluidSkip: null,
        airborneMode: null,
        airborneMovement: null,
        airborneFallSpeedLimit: null
      };

    function HN(NN, nN, eN, KN, HN, FN, fN) {
      if (HN.speed) return (0, tN.c)(nN, eN, KN, HN, FN, fN, NN), void(HN.ticksToReachMaxIdleFriction = VN);
      const rN = KN.isOnGround(),
        dN = nN.bloxd.getSyncedClientOptions(nN.bloxd.getPlayerReader(eN)),
        LN = null === dN ? nN.bloxd.getClientPredictedOption(eN, "groundFrictionScale") : dN.groundFrictionScale,
        BN = null === dN ? nN.bloxd.getClientPredictedOption(eN, "airFrictionScale") : dN.airFrictionScale,
        jN = rN ? LN : BN,
        TN = Math.max(uN, jN),
        hN = HN.ticksToReachMaxIdleFriction / VN,
        RN = (0, ON.v)(TN, jN, hN);
      FN.friction = NN.standingFriction * ((null === dN ? nN.bloxd.getClientPredictedOption(eN, "airMomentumConservation") : dN.airMomentumConservation) ? RN : jN), HN.ticksToReachMaxIdleFriction > 0 && HN.ticksToReachMaxIdleFriction--
    }
  },
  42414: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => BN,
      e: () => XN,
      f: () => iN,
      i: () => JN,
      m: () => bN,
      n: () => GN,
      q: () => TN,
      t: () => LN,
      w: () => jN,
      y: () => sN,
      z: () => cN
    });
    var tN = eN(8931),
      ON = eN(41215),
      VN = eN(12141),
      uN = eN(41839);
    const KN = (0, VN.m)("Water"),
      HN = (0, VN.m)("Lava"),
      FN = (0, VN.m)("Air"),
      fN = {
        physicsState: {
          type: tN.p.CAR,
          tier: tN.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      rN = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function dN(NN, nN, eN) {
      return {
        meshItemName: `INTERNAL_MESH_${NN}`,
        physicsState: {
          type: tN.p.CAR,
          tier: nN
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }],
        settings: {
          effect: {
            name: "Driving",
            icon: NN
          },
          ...eN
        }
      }
    }
    const LN = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: tN.p.BOAT,
            tier: tN.f.WOOD
          },
          validBlockIds: [KN, HN],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: tN.p.BOAT,
            tier: tN.f.OBSIDIAN
          },
          validBlockIds: [KN, HN],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: tN.p.BOAT,
            tier: tN.f.SPEED
          },
          validBlockIds: [KN],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: tN.p.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...fN,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: tN.p.CAR,
            tier: tN.h.OFF_ROADER
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null,
          seats: [{
            role: "driver",
            localOffset: [0, .25, -.2]
          }, {
            role: "passenger",
            localOffset: [0, .25, -1.2]
          }]
        },
        "Gold Mining Drill": {
          ...rN,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: tN.p.CAR,
            tier: tN.h.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...rN,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: tN.p.CAR,
            tier: tN.h.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...rN,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: tN.p.CAR,
            tier: tN.h.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...rN,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: tN.p.CAR,
            tier: tN.h.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: tN.p.CAR,
            tier: tN.h.ARMORED_CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null,
          seats: [{
            role: "driver",
            localOffset: [0, .25, -.2]
          }, {
            role: "passenger",
            localOffset: [0, .25, -1.2]
          }]
        },
        "Light Blue Car": {
          meshItemName: "INTERNAL_MESH_Car",
          physicsState: {
            type: tN.p.CAR,
            tier: tN.h.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": dN("City Mini", tN.h.CAR),
        "Muscle Car": dN("Muscle Car", tN.h.CAR),
        "Police Car": dN("Police Car", tN.h.CAR),
        "F1 Racer": dN("F1 Racer", tN.h.KART),
        Truck: dN("Truck", tN.h.ARMORED_CAR),
        "Monster Truck": dN("Monster Truck", tN.h.OFF_ROADER),
        "Amphibious Buggy": {
          ...dN("Amphibious Buggy", tN.h.OFF_ROADER, {
            aF: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, uN.e)(tN.p.CAR, tN.h.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: dN("Motorcycle", tN.h.KART)
      },
      BN = Object.values(LN).map((NN => NN.meshItemName));

    function jN(NN) {
      for (const nN of ON.b)
        if (LN[nN].meshItemName === NN) return nN;
      return null
    }

    function TN(NN, nN) {
      const eN = NN.validBlockIds;
      if (Array.isArray(eN)) return eN.includes(nN);
      if (nN === FN) return !1;
      if ("solidBlocks" === eN) return !0 !== VN.j[nN].IL;
      if ("solidBlocksOrFluid" === eN) return !0;
      throw new Error(`Unsupported validBlockIds for ${nN}: ${JSON.stringify(eN)}`)
    }
    const hN = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      RN = {
        "Yellow Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.YELLOW
          }
        },
        "White Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.WHITE
          }
        },
        "Red Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.RED
          }
        },
        "Purple Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.PURPLE
          }
        },
        "Pink Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.PINK
          }
        },
        "Orange Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.ORANGE
          }
        },
        "Magenta Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.MAGENTA
          }
        },
        "Lime Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.LIME
          }
        },
        "Light Gray Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.GREEN
          }
        },
        "Gray Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.GRAY
          }
        },
        "Cyan Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.CYAN
          }
        },
        "Brown Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.BROWN
          }
        },
        "Blue Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.BLUE
          }
        },
        "Black Balloon": {
          ...hN,
          physicsState: {
            type: tN.p.BALLOON,
            tier: tN.b.BLACK
          }
        }
      };

    function XN(NN) {
      var nN;
      return null === NN || void 0 === NN ? null : null !== (nN = RN[NN]) && void 0 !== nN ? nN : null
    }
    const YN = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      gN = {
        "Wood Hang Glider": {
          ...YN,
          physicsState: {
            type: tN.p.GLIDER,
            tier: tN.k.WOOD
          }
        },
        "Iron Hang Glider": {
          ...YN,
          physicsState: {
            type: tN.p.GLIDER,
            tier: tN.k.IRON
          }
        },
        "Gold Hang Glider": {
          ...YN,
          physicsState: {
            type: tN.p.GLIDER,
            tier: tN.k.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...YN,
          physicsState: {
            type: tN.p.GLIDER,
            tier: tN.k.DIAMOND
          }
        }
      };

    function JN(NN, nN) {
      return null === NN ? `none:${nN}` : `${NN.physicsState.type}:${NN.physicsState.tier}:${nN}`
    }

    function iN(NN) {
      var nN;
      return null === NN || void 0 === NN ? null : null !== (nN = gN[NN]) && void 0 !== nN ? nN : null
    }
    const wN = new Set(Object.values(RN).map((NN => NN.physicsState.type))),
      ZN = new Set(Object.values(gN).map((NN => NN.physicsState.type)));

    function bN(NN) {
      return wN.has(NN)
    }

    function GN(NN) {
      return ZN.has(NN)
    }

    function sN(NN) {
      return NN === tN.p.DEFAULT || function(NN) {
        return wN.has(NN) || ZN.has(NN)
      }(NN)
    }

    function cN(NN) {
      return !sN(NN) && NN !== tN.p.SLEEPING
    }
  },
  8931: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => ON,
      h: () => HN,
      k: () => VN,
      m: () => FN,
      p: () => tN,
      r: () => KN
    });
    let tN = function(NN) {
        return NN[NN.DEFAULT = 0] = "DEFAULT", NN[NN.BOAT = 1] = "BOAT", NN[NN.GLIDER = 2] = "GLIDER", NN[NN.BALLOON = 3] = "BALLOON", NN[NN.SLEEPING = 4] = "SLEEPING", NN[NN.RIDING_MOB = 5] = "RIDING_MOB", NN[NN.CAR = 6] = "CAR", NN[NN.HOVERCRAFT = 7] = "HOVERCRAFT", NN
      }({}),
      ON = function(NN) {
        return NN[NN.WOOD = 0] = "WOOD", NN[NN.OBSIDIAN = 1] = "OBSIDIAN", NN[NN.SPEED = 2] = "SPEED", NN
      }({}),
      VN = function(NN) {
        return NN[NN.WOOD = 0] = "WOOD", NN[NN.IRON = 1] = "IRON", NN[NN.GOLD = 2] = "GOLD", NN[NN.DIAMOND = 3] = "DIAMOND", NN
      }({}),
      uN = function(NN) {
        return NN[NN.YELLOW = 0] = "YELLOW", NN[NN.WHITE = 1] = "WHITE", NN[NN.RED = 2] = "RED", NN[NN.PURPLE = 3] = "PURPLE", NN[NN.PINK = 4] = "PINK", NN[NN.ORANGE = 5] = "ORANGE", NN[NN.MAGENTA = 6] = "MAGENTA", NN[NN.LIME = 7] = "LIME", NN[NN.LIGHT_GRAY = 8] = "LIGHT_GRAY", NN[NN.LIGHT_BLUE = 9] = "LIGHT_BLUE", NN[NN.GREEN = 10] = "GREEN", NN[NN.GRAY = 11] = "GRAY", NN[NN.CYAN = 12] = "CYAN", NN[NN.BROWN = 13] = "BROWN", NN[NN.BLUE = 14] = "BLUE", NN[NN.BLACK = 15] = "BLACK", NN
      }({}),
      KN = function(NN) {
        return NN[NN.ROTATION_1 = 0] = "ROTATION_1", NN[NN.ROTATION_2 = 1] = "ROTATION_2", NN[NN.ROTATION_3 = 2] = "ROTATION_3", NN[NN.ROTATION_4 = 3] = "ROTATION_4", NN
      }({}),
      HN = function(NN) {
        return NN[NN.KART = 0] = "KART", NN[NN.OFF_ROADER = 1] = "OFF_ROADER", NN[NN.CAR = 2] = "CAR", NN[NN.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", NN[NN.ARMORED_CAR = 4] = "ARMORED_CAR", NN[NN.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", NN[NN.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", NN[NN.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", NN
      }({});
    tN.DEFAULT, tN.BOAT, ON.SPEED, tN.GLIDER, VN.DIAMOND, tN.BALLOON, uN.BLACK, tN.SLEEPING, KN.ROTATION_4, tN.RIDING_MOB, tN.CAR, HN.MOONSTONE_MINING_DRILL, tN.HOVERCRAFT;
    let FN = function(NN) {
      return NN[NN.NORMAL = 0] = "NORMAL", NN[NN.GLIDING = 1] = "GLIDING", NN[NN.FLOATING = 2] = "FLOATING", NN
    }({})
  },
  42422: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => uN,
      h: () => ON,
      k: () => KN
    });
    var tN = eN(454);
    const ON = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...eN(740).y.map((NN => `${NN} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...tN.i, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      VN = ["Obby RPG"];

    function uN(NN) {
      const nN = NN.indexOf("|");
      return -1 === nN ? {
        item: NN,
        clientPredictedThrower: null
      } : {
        item: NN.slice(0, nN),
        clientPredictedThrower: NN.slice(nN + 1)
      }
    }
    const KN = [...ON, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);