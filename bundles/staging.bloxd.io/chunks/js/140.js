export const id = 140;
export const ids = [140];
export const modules = {
  39997: (UU, uU, FU) => {
    function tU(UU, uU, FU, tU) {
      return !(FU && !UU.aimable) && (!uU || UU.gun && "head" !== tU)
    }

    function aU(UU) {
      return Math.max(.1 * UU, 1)
    }

    function gU(UU, uU) {
      return !UU && uU
    }
    FU.d(uU, {
      e: () => gU,
      i: () => aU,
      m: () => tU
    })
  },
  40004: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU,
      d: () => pU
    });
    let tU = null;
    const aU = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      gU = {
        crosshairAccuracy: UU => {
          const uU = aU.crosshairAccuracy.at(-1);
          uU ? uU.hook(UU) : tU = UU
        },
        turnDamageIndicators: UU => {
          var uU;
          null === (uU = aU.turnDamageIndicators.at(-1)) || void 0 === uU || uU.hook(UU)
        },
        turnSoundCues: UU => {
          var uU;
          null === (uU = aU.turnSoundCues.at(-1)) || void 0 === uU || uU.hook(UU)
        }
      };

    function pU(UU, uU) {
      const FU = {
          hook: uU
        },
        pU = aU[UU];
      if (pU.push(FU), "crosshairAccuracy" === UU && null !== tU) {
        const UU = tU;
        tU = null, gU.crosshairAccuracy(UU)
      }
      return () => {
        const UU = pU.indexOf(FU); - 1 !== UU && pU.splice(UU, 1)
      }
    }

    function nU() {
      return gU
    }
  },
  36680: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => aU
    });
    var tU = FU(22);

    function aU(UU, uU) {
      return UU && !uU
    }

    function gU() {
      return aU(tU.d.get("isTouchScreen"), tU.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41137: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => oU,
      f: () => pU
    });
    var tU = FU(11335),
      aU = FU(11314),
      gU = FU(384);
    const pU = {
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
      ...nU("White"),
      ...nU("Orange"),
      ...nU("Magenta"),
      ...nU("Light Blue"),
      ...nU("Yellow"),
      ...nU("Lime"),
      ...nU("Pink"),
      ...nU("Gray"),
      ...nU("Light Gray"),
      ...nU("Cyan"),
      ...nU("Purple"),
      ...nU("Blue"),
      ...nU("Brown"),
      ...nU("Green"),
      ...nU("Red"),
      ...nU("Black"),
      ...nU("Draugr"),
      ...nU("Skull"),
      ...nU("Rainbow"),
      ...NU("Sheep"),
      ...NU("Cow"),
      ...NU("Pig"),
      ...NU("Horse"),
      ...NU("Camel"),
      ...NU("Wolf"),
      ...NU("Deer"),
      ...NU("Wildcat"),
      ...dU("Radar"),
      ...dU("Inactive Radar"),
      ...dU("Active Radar"),
      ...AU("Magenta"),
      ...AU("Light Gray"),
      ...AU("Red"),
      ...AU("White"),
      ...AU("Orange"),
      ...AU("Light Blue"),
      ...AU("Yellow"),
      ...AU("Lime"),
      ...AU("Pink"),
      ...AU("Gray"),
      ...AU("Cyan"),
      ...AU("Purple"),
      ...AU("Blue"),
      ...AU("Brown"),
      ...AU("Green"),
      ...AU("Black"),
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
        const UU = "Lunite Auto Miner";
        return {
          [UU]: {
            positions: [{
              block: UU,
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
          [`${UU}|meta|rot2`]: {
            positions: [{
              block: `${UU}|meta|rot2`,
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
          [`${UU}|meta|rot3`]: {
            positions: [{
              block: `${UU}|meta|rot3`,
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
          [`${UU}|meta|rot4`]: {
            positions: [{
              block: `${UU}|meta|rot4`,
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
        const UU = {
            1: UU => ({
              x: 0,
              z: UU
            }),
            2: UU => ({
              x: UU,
              z: 0
            }),
            3: UU => ({
              x: 0,
              z: -UU
            }),
            4: UU => ({
              x: -UU,
              z: 0
            })
          },
          uU = {};
        for (let FU = 1; FU <= 4; FU++) {
          const aU = 1 === FU ? "" : `|meta|rot${FU}`;
          uU[`${tU.d[0].block}${aU}`] = {
            positions: tU.d.map((uU => {
              let {
                block: tU,
                y: gU,
                z: pU
              } = uU;
              return {
                block: `${tU}${aU}`,
                y: gU,
                ...UU[FU](pU)
              }
            }))
          }
        }
        return uU
      }(),
      ... function() {
        const UU = {};
        for (let uU = 1; uU <= tU.n; uU++) {
          const FU = (0, tU.mc)(uU),
            aU = tU.r[uU - 1],
            gU = [{
              block: FU,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const UU of tU.h)
            for (let uU = 1; uU <= aU; uU++) {
              if ("southwest" === UU && 1 === uU) continue;
              const {
                x: FU,
                z: aU
              } = tU.j[UU];
              gU.push({
                block: (0, tU.jc)(UU, uU),
                x: FU,
                y: uU - 1,
                z: aU
              })
            }
          UU[FU] = {
            positions: gU
          }
        }
        return UU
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

    function nU(UU) {
      return {
        [`${UU} Banner`]: {
          positions: [{
            block: `${UU} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${UU} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${UU} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${UU} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function NU(UU) {
      const uU = (0, gU.fc)(UU);
      return {
        [uU]: {
          positions: [{
            block: uU,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${uU} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${uU} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${uU} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${uU}|meta|rot2`]: {
          positions: [{
            block: `${uU}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${uU} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${uU} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${uU} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${uU}|meta|rot3`]: {
          positions: [{
            block: `${uU}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${uU} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${uU} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${uU} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${uU}|meta|rot4`]: {
          positions: [{
            block: `${uU}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${uU} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${uU} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${uU} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function dU(UU) {
      const uU = `_${UU} Back`,
        FU = `_${UU} Dish`;
      return {
        [UU]: {
          positions: [{
            block: UU,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: uU,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: FU,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${UU}|meta|rot2`]: {
          positions: [{
            block: `${UU}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${uU}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${FU}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${UU}|meta|rot3`]: {
          positions: [{
            block: `${UU}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${uU}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${FU}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${UU}|meta|rot4`]: {
          positions: [{
            block: `${UU}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${uU}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${FU}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function AU(UU) {
      const uU = `Small ${UU} Pod`;
      return {
        [uU]: {
          positions: [{
            block: uU,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${UU} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${UU} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const WU in pU) {
      for (const UU of pU[WU].positions)
        if (UU.id = aU.j[UU.block].id, WU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${WU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      pU[aU.j[WU].id] = pU[WU]
    }
    const oU = {};
    for (const WU in pU)
      for (const {
          block: UU,
          x: uU,
          y: FU,
          z: tU
        }
        of pU[WU].positions) {
        const gU = {
          mainMultiblock: WU,
          compX: uU,
          compY: FU,
          compZ: tU
        };
        oU[UU] = gU, oU[aU.j[UU].id] = gU
      }
  },
  41559: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU,
      f: () => nU
    });
    var tU = FU(11314),
      aU = FU(11367),
      gU = FU(11370);
    const pU = aU.s.map((UU => {
      let {
        dx: uU,
        dz: FU
      } = UU;
      return [uU, 0, FU]
    }));

    function nU(UU) {
      const uU = tU.j[UU];
      return !!uU && UU !== tU.e && !uU.model && !uU.ZK && !1 !== uU.solid && !uU.ke
    }
    class NU {
      constructor(UU) {
        this.model = UU, this.reshapeOffsets = [...pU, [0, -1, 0]]
      }
      handles(UU) {
        const uU = tU.j[UU];
        return (null === uU || void 0 === uU ? void 0 : uU.model) === this.model && void 0 !== uU.attachedTop
      }
      affects(UU) {
        return this.handles(UU) || nU(UU) || (0, gU.y)(tU.j[UU])
      }
      shape(UU, uU, FU, pU, NU) {
        let dU = this.handles(UU(uU, FU + 1, pU)) ? aU.i : 0;
        return aU.s.forEach(((NU, AU) => {
          let {
            dx: oU,
            dz: WU
          } = NU;
          const KU = UU(uU + oU, FU, pU + WU);
          (this.handles(KU) || nU(KU) || function(UU, uU) {
            const FU = tU.j[UU];
            return (0, gU.y)(FU) && (0, gU.r)(FU.meta.rot) === (0 !== aU.s[uU].dx)
          }(KU, AU)) && (dU |= 1 << AU)
        })), (0, tU.l)((0, aU.k)(tU.j[NU].meta.rootName, dU))
      }
    }
  },
  41342: (UU, uU, FU) => {
    function tU(UU, uU) {
      var FU;
      uU || (uU = {});
      const tU = null !== (FU = uU.customAttributes) && void 0 !== FU ? FU : {};
      var aU, gU, pU;
      "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (tU.shotsLeft = null !== (aU = null !== (gU = tU.shotsLeft) && void 0 !== gU ? gU : null === (pU = tU.gunStats) || void 0 === pU ? void 0 : pU.clipSize) && void 0 !== aU ? aU : UU.clipSize);
      if (tU.enchantmentTier && (tU.enchantmentTier = tU.enchantmentTier.toString()), tU.enchantments)
        for (const oU in tU.enchantments) {
          const UU = tU.enchantments[oU];
          if ("number" !== typeof UU) {
            const uU = parseInt(UU);
            isNaN(uU) || uU < 0 ? tU.enchantments[oU] = void 0 : tU.enchantments[oU] = uU > 1e9 ? 1e9 : uU
          }
        }
      if (tU.enchantmentData)
        for (const oU in tU.enchantmentData) {
          const UU = tU.enchantmentData[oU];
          if (!UU) continue;
          if ("object" !== typeof UU) {
            tU.enchantmentData[oU] = void 0;
            continue
          }
          const uU = UU.icon,
            FU = UU.description;
          var nU, NU, dU, AU;
          if ("string" !== typeof uU) tU.enchantmentData[oU].icon = null !== (nU = null === uU || void 0 === uU || null === (NU = uU.toString) || void 0 === NU ? void 0 : NU.call(uU)) && void 0 !== nU ? nU : void 0;
          if ("string" !== typeof FU) tU.enchantmentData[oU].description = null !== (dU = null === FU || void 0 === FU || null === (AU = FU.toString) || void 0 === AU ? void 0 : AU.call(FU)) && void 0 !== dU ? dU : void 0
        }
      return uU.customAttributes = tU, uU
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  41555: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => GU,
      g: () => bU,
      j: () => NU,
      k: () => oU,
      m: () => PU
    });
    var tU = FU(11314),
      aU = FU(11343),
      gU = FU(41559);
    const pU = (0, tU.l)("Noticeboard"),
      nU = (0, tU.l)("Standing Noticeboard|meta|rot4|lrud");

    function NU(UU) {
      return pU <= UU && UU <= nU
    }
    const dU = new Uint8Array(nU - pU + 1);
    for (let hU = pU; hU <= nU; hU++) dU[hU - pU] = (0, aU.o)(tU.j[hU].meta.metaStr);
    const AU = 64,
      oU = AU * AU,
      [WU, KU, xU, LU] = [0, 1, 2, 3];

    function eU(UU) {
      var uU, FU;
      return "string" === typeof(null === UU || void 0 === UU || null === (uU = UU.persisted) || void 0 === uU || null === (FU = uU.shared) || void 0 === FU ? void 0 : FU.text)
    }

    function bU(UU) {
      return eU(UU) && "" !== UU.persisted.shared.text.trim()
    }

    function qU(UU, uU) {
      let [FU, , tU] = uU;
      const [gU, , pU] = aU.t[UU][KU];
      return FU * gU + tU * pU
    }

    function CU(UU, uU, FU) {
      return FU[1] - uU[1] || qU(UU, uU) - qU(UU, FU)
    }

    function vU(UU, uU, FU, gU, nU) {
      var NU;
      let AU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU(uU[0], uU[1], uU[2]);
      if (!(dU[AU - pU] & 1 << FU)) return null;
      const [oU, WU, KU] = aU.t[nU][FU], xU = [uU[0] + oU, uU[1] + WU, uU[2] + KU], LU = UU(xU[0], xU[1], xU[2]), eU = null === (NU = tU.j[LU]) || void 0 === NU ? void 0 : NU.meta;
      return (null === eU || void 0 === eU ? void 0 : eU.rootId) === gU && eU.rot === nU && dU[LU - pU] & 1 << (1 ^ FU) ? xU : null
    }

    function iU(UU, uU, FU, gU) {
      const pU = UU(uU, FU, gU);
      if (!NU(pU)) return null;
      const {
        rootId: nU,
        rot: dU
      } = tU.j[pU].meta, oU = (uU, FU) => {
        let tU = uU,
          aU = 1;
        for (let gU = vU(UU, tU, FU, nU, dU); gU && aU < AU; gU = vU(UU, tU, FU, nU, dU)) tU = gU, aU++;
        return {
          end: tU,
          cells: aU
        }
      }, eU = oU(oU([uU, FU, gU], WU).end, xU).end, bU = oU(eU, KU).cells, [qU, , CU] = aU.t[dU][KU];
      let iU = 1;
      UU: for (; iU < AU; iU++)
        for (let uU = 0; uU < bU; uU++)
          if (!vU(UU, [eU[0] + qU * uU, eU[1] - iU + 1, eU[2] + CU * uU], LU, nU, dU)) break UU;
      return {
        anchor: eU,
        rootId: nU,
        rot: dU,
        width: bU,
        height: iU
      }
    }

    function sU(UU, uU) {
      for (const FU of function(UU) {
          let {
            anchor: uU,
            rot: FU,
            width: tU,
            height: gU
          } = UU;
          const [pU, , nU] = aU.t[FU][KU], NU = [];
          for (let aU = 0; aU < gU; aU++)
            for (let UU = 0; UU < tU; UU++) NU.push([uU[0] + pU * UU, uU[1] - aU, uU[2] + nU * UU]);
          return NU
        }(UU))
        if (eU(uU(FU[0], FU[1], FU[2]))) return FU;
      return null
    }

    function GU(UU, uU, FU, aU, gU) {
      const pU = UU(FU, aU, gU);
      if (!NU(pU)) return null;
      const {
        rootId: nU,
        rot: dU
      } = tU.j[pU].meta, AU = [
        [FU, aU, gU]
      ], WU = new Set([AU[0].join()]);
      let KU = AU[0],
        xU = null;
      for (let tU = 0; tU < AU.length; tU++) {
        const FU = AU[tU];
        if (CU(dU, FU, KU) < 0 && (KU = FU), eU(uU(FU[0], FU[1], FU[2]))) {
          const uU = iU(UU, FU[0], FU[1], FU[2]);
          (!xU || CU(dU, uU.anchor, xU.anchor) < 0) && (xU = uU)
        }
        for (let uU = 0; uU < 4 && AU.length < oU; uU++) {
          const tU = vU(UU, FU, uU, nU, dU);
          tU && !WU.has(tU.join()) && (WU.add(tU.join()), AU.push(tU))
        }
      }
      return xU ??= iU(UU, KU[0], KU[1], KU[2]), {
        cells: AU,
        topLeft: KU,
        rect: xU,
        textCell: sU(xU, uU)
      }
    }

    function PU(UU, uU, FU, pU, nU) {
      if (null !== FU && NU(FU)) {
        const {
          rootName: UU,
          rot: uU
        } = tU.j[FU].meta;
        if (aU.t[uU].some((UU => {
            let [uU, FU, tU] = UU;
            return uU === pU[0] && FU === pU[1] && tU === pU[2]
          }))) return {
          root: UU,
          rot: uU
        }
      }
      const [dU, AU] = aU.l[nU], oU = UU(uU[0] - dU, uU[1], uU[2] - AU);
      return {
        root: (0, gU.f)(oU) ? aU.B : aU.x,
        rot: nU
      }
    }
  },
  40961: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => hU,
      i: () => PU,
      q: () => zU,
      m: () => cU,
      u: () => JU,
      y: () => EU,
      z: () => ZU,
      D: () => SU
    });
    var tU = FU(8141),
      aU = FU(40967),
      gU = FU(384);
    const pU = {
        YA: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(gU.Ac.map((UU => [UU, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(gU.Ac.map((UU => [UU, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      nU = {
        [tU.f.WOOD]: {},
        [tU.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [tU.f.SPEED]: {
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
      NU = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      dU = {
        YA: 2.5,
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
        steering: NU
      },
      AU = {
        ...NU,
        gripStrength: 5,
        turnRate: 2.2
      },
      oU = {
        YA: 3,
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
        steering: AU,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function WU(UU, uU) {
      return {
        ...oU,
        speedMultiplier: uU,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: UU
        },
        horizontalBounciness: 0,
        steering: {
          ...AU,
          turnRate: 1.65
        }
      }
    }
    const KU = {
      [tU.h.KART]: {},
      [tU.h.OFF_ROADER]: oU,
      [tU.h.CAR]: {
        YA: 2.75,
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
          ...NU,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((UU => [UU, .6])))
      },
      [tU.h.GOLD_MINING_DRILL]: WU("Gold Mining Drill", 5),
      [tU.h.IRON_MINING_DRILL]: WU("Iron Mining Drill", 4),
      [tU.h.DIAMOND_MINING_DRILL]: WU("Diamond Mining Drill", 6),
      [tU.h.MOONSTONE_MINING_DRILL]: WU("Moonstone Mining Drill", 7),
      [tU.h.ARMORED_CAR]: {
        YA: 4.5,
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
          ...NU,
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

    function xU(UU) {
      return {
        model: "cameraDirection",
        maxSpeed: UU,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const LU = {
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
          activeMovementType: tU.l.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: xU(13)
      },
      eU = {
        [tU.i.WOOD]: {},
        [tU.i.IRON]: {
          airborneMovement: xU(17)
        },
        [tU.i.GOLD]: {
          airborneMovement: xU(21)
        },
        [tU.i.DIAMOND]: {
          airborneMovement: xU(25)
        }
      },
      bU = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...CU("Red"),
        airborneMode: {
          activeMovementType: tU.l.FLOATING,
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
      qU = {
        [tU.d.YELLOW]: CU("Yellow"),
        [tU.d.WHITE]: CU("White"),
        [tU.d.RED]: CU("Red"),
        [tU.d.PURPLE]: CU("Purple"),
        [tU.d.PINK]: CU("Pink"),
        [tU.d.ORANGE]: CU("Orange"),
        [tU.d.MAGENTA]: CU("Magenta"),
        [tU.d.LIME]: CU("Lime"),
        [tU.d.LIGHT_GRAY]: CU("Light Gray"),
        [tU.d.LIGHT_BLUE]: CU("Light Blue"),
        [tU.d.GREEN]: CU("Green"),
        [tU.d.GRAY]: CU("Gray"),
        [tU.d.CYAN]: CU("Cyan"),
        [tU.d.BROWN]: CU("Brown"),
        [tU.d.BLUE]: CU("Blue"),
        [tU.d.BLACK]: CU("Black")
      };

    function CU(UU) {
      return {
        effect: {
          name: "Floating",
          icon: `${UU} Balloon`,
          duration: 16e3
        }
      }
    }
    const vU = {
      [tU.s.ROTATION_1]: {
        fixedHeading: 0
      },
      [tU.s.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [tU.s.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [tU.s.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var iU = FU(11314),
      sU = function(UU) {
        return UU[UU.Unset = 0] = "Unset", UU[UU.Off = 1] = "Off", UU[UU.On = 2] = "On", UU
      }(sU || {});
    class GU {
      constructor(UU, uU) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...aU.g,
          ...UU
        };
        const FU = {};
        for (const aU in uU) {
          const UU = Number(aU);
          FU[UU] = {
            ...this.baseSettings,
            ...uU[UU]
          }
        }
        this.tierSettings = {
          ...FU
        };
        const tU = {},
          gU = {};
        for (const aU in this.baseSettings) {
          const UU = this.baseSettings[aU];
          if ("number" !== typeof UU) continue;
          let uU = UU,
            FU = UU;
          for (const tU in this.tierSettings) {
            const UU = this.tierSettings[tU][aU];
            "number" === typeof UU && (UU > FU && (FU = UU), UU < uU && (uU = UU))
          }
          tU[aU] = uU, gU[aU] = FU
        }
        this.minSettings = {
          ...tU
        }, this.maxSettings = {
          ...gU
        };
        const pU = this.buildTierLookups((UU => UU.speedMultiplierByBlock), PU),
          nU = this.buildTierLookups((UU => UU.canAutoStepByBlock), hU);
        this.baseBlockLookups = {
          speedMultiplier: pU.base,
          canAutoStep: nU.base
        };
        const NU = {};
        for (const aU in this.tierSettings) {
          const UU = Number(aU);
          NU[UU] = {
            speedMultiplier: pU.tiers[UU],
            canAutoStep: nU.tiers[UU]
          }
        }
        this.tierBlockLookups = NU
      }
      getAllSettingsForTier(UU) {
        return null === UU ? this.baseSettings : this.tierSettings[UU]
      }
      getBlockLookupsForTier(UU) {
        return null === UU ? this.baseBlockLookups : this.tierBlockLookups[UU]
      }
      getMinSetting(UU) {
        return this.minSettings[UU]
      }
      getMaxSetting(UU) {
        return this.maxSettings[UU]
      }
      buildTierLookups(UU, uU) {
        const FU = UU(this.baseSettings),
          tU = uU(FU),
          aU = {};
        for (const gU in this.tierSettings) {
          const pU = Number(gU),
            nU = UU(this.tierSettings[pU]);
          aU[pU] = nU === FU ? tU : uU(nU)
        }
        return {
          base: tU,
          tiers: aU
        }
      }
    }

    function PU(UU) {
      return (0, gU.Hc)(UU) ? null : (0, gU.$)(iU.o, (uU => {
        var FU;
        return null !== (FU = UU[(0, iU.h)(uU)]) && void 0 !== FU ? FU : 1
      }), Float64Array)
    }

    function hU(UU) {
      return (0, gU.Hc)(UU) ? null : (0, gU.$)(iU.o, (uU => {
        const FU = UU[(0, iU.h)(uU)];
        return void 0 === FU ? sU.Unset : FU ? sU.On : sU.Off
      }), Uint8Array)
    }

    function EU(UU, uU, FU) {
      if (UU) {
        let FU = !1;
        for (let tU = 0; tU < uU.length; tU++) {
          const aU = UU[uU[tU]];
          if (aU === sU.On) return !0;
          aU === sU.Off && (FU = !0)
        }
        if (FU) return !1
      }
      return FU
    }
    const yU = {
      [tU.o.DEFAULT]: new GU(aU.g, {}),
      [tU.o.BOAT]: new GU(pU, nU),
      [tU.o.GLIDER]: new GU(LU, eU),
      [tU.o.BALLOON]: new GU(bU, qU),
      [tU.o.SLEEPING]: new GU({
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
      }, vU),
      [tU.o.RIDING_MOB]: new GU({
        YA: 1,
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
      [tU.o.CAR]: new GU(dU, KU),
      [tU.o.HOVERCRAFT]: new GU({
        YA: .5,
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

    function cU(UU) {
      return yU[UU]
    }

    function zU(UU, uU) {
      return yU[UU].getAllSettingsForTier(uU)
    }

    function* JU() {
      for (const UU in yU) {
        const uU = Number(UU);
        yield uU
      }
    }

    function SU(UU, uU, FU) {
      const tU = uU ? UU.fluidSpeedMultiplier : FU ? UU.landSpeedMultiplier : UU.airSpeedMultiplier;
      return UU.speedMultiplier * tU
    }

    function ZU(UU, uU, FU) {
      return null !== UU.fixedHeading ? UU.fixedHeading : UU.steering ? uU : FU
    }
  },
  40976: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(402),
      aU = FU.n(tU),
      gU = FU(2358);
    let pU;
    var nU, NU, dU, AU, oU, WU, KU, xU, LU;
    const eU = [0, 1, 8, 255, "length", 211, "d", "e", "b", 202, "undefined", 2, 63, 6, "fromCodePoint", 7, 12, "push", "a", 66, "c", 9, 91, 5, 8191, 88, 13, 14, 4, !1, 3, 56, 92, "g", 33, 204, 46, 16, 224, !0, "_", 114, 160, "i", 163, 60, 38, 120, 127, 36, null, 128, 132, 133, 134, 129, 130, 131, 135, 136, 137, 124, 125, 126, 143, 144, 145, 146, 147, 20, 103, "Ge", 68, 213, 25, 217, 152, 198, "f", 10, 220, 26, 93, 159, 74, 19, void 0, 98, 1023, 158, 65536, 55296, 56320, 31, 15, 18, 208, 192, "h", 161, 172, 176, 110, 65, 240, 157, "on"];

    function bU(...UU) {
      return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(UU) {
        var uU, FU, tU, aU, gU, pU, nU;
        for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
          var NU = 'xw7[%._y~j&At`eFv>DHcT8hu(r/@*{XBd!:f}Z+1gL"5Y;^OGU0q4,9E6ls3J$#KVmWN?Rn2|zMCk=aQp)]b<iSPIo'.indexOf(uU[nU]);
          if (NU !== -eU[1])
            if (pU < eU[0]) pU = NU;
            else {
              cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
              do {
                cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
              } while (gU > eU[15]);
              pU = -eU[1]
            }
        }
        return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
      }(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
    }

    function qU(...UU) {
      return UU[eU[4]] = eU[1], typeof AU !== eU[10] && AU ? (new AU).decode(new oU(UU[eU[0]])) : typeof WU !== eU[10] && WU ? WU.from(UU[eU[0]]).toString("utf-8") : LU(UU[eU[0]])
    }

    function CU() {}
    cU(nU = {}, NU = ["h*@*D?)ixt8[^R/*v0?UK!/^Dj:u2]W{zetz_i,q[", "F#9@_aJ?Bt", 'sh&/S6H4"$.7:lZZ2EXjv9z{b6T?Ku9@+N_9n$0*ZH|:vn|X76?&}1Cq=D5', '"zh%!|@QF#x2`p<:PsR|l;QueFU:L`^1?LW.nfx', "PsW*/<CqiHJsWlk+91in_94gHK&2(Jy(", "6Y)kwb[M2cgCG3C+Gt2Gvn?*wFKR`3v+0t[", "6rbkS]!q.,QFus%{", "K>+jIsY6]Hnwe.", '3@h%H$?`fj4@/Z"r)OZ%=Oz_Q6lk&UVX~#B,Pn<<"VNmi(S*s$8jd|x', 'F1LMvf0HWKlEpOW}Fr<XJ2/*m3"m629!*N6_MzI68`n#!._}', "=ANrOR)z%", "Lr(_8C+:=scCUl7{tGx0(", 'rn)*2C1{qjq?iZmfk05yX^"6;m;$4Ow}DFG/WaizS`yNg%prbV,qb$x', "|ho0FfDlNjjNs[VuE>+q(", "Gr5&SC@~:jeJVugHIY9%c", ";>34|9%uzVO%k%", 'P|<XG}LKoe#E6%_"W@}9*1S<),>}1^[(L13k1NWhMcN:+7', "z$udL|N{#FZ&;`i!be}y$3Pz.H.^#log%#%9A]Ptv3Czw", "i|FqsR1QAsm|?umuoeU/F?s^xD3mk%", "aY{|%4_u&9M#5[j", "Yt+@/^}^(lTCdG/*PeJX9a8qkAKeQ[+Z<s>=PsU{e#Y|zp~DyD[", "gtw_M$e;JAK|@/~XfFV,;Q)u[t}CpGI@", "~tDBQz0*{s}OQ[", '$jr/>?*:3VCBOs2D[G+@&U${iK(V2F<8|E{@A?cq.,bzXr"(i!A*GR@7', ")Ru=Pdy(q,T?dO(h6V~d?fTg@s$s%]nZur,qSq}`PVMwFZO1Nx", "[G6~Fp+^2>H/nrnXpRW*+,Ui#F!V`2nDbc4y(", "UnF,ZQjHW3m|q%5HO0BMFzG`FT{ekujZx:#%)${f{D", "&;U*E39y|cFNI?=rpsZG_fvq+cxN(JT@0ts*4bky?`gC*G9gGV*q>", "16).PU|0vmVkjJ>/2hU/+GG<3$/>E][{6rtz(]T*$Ej/3[q!wG^j", "!t_y_?B{]6{2l)|+rhv,)]#^0Hf!7(ovU}]B]6TyEVn(a7", "G!S@40UDze:CA^nHbYX{s+<yesOC}Gb8^!N&;GcfGFzWh/]1", ")eXC,#3uV6=G;J81rjH2GN9g5E%`GvN><09j", "(*j0RpQ!dj", "}31/fsngmH*Xp2!>r,i@4+{DYmnG>fK{jGkq]=~~^43%5s3{*VC.", "!,?Xcn9h^~T!J%", "8*:B&6Btre", ',_NzSCN{6$i;E[fZ*"?XDCjwG3{C*}w}>t;XUMU;y`~Jf/F', "#XckkCEQ@$u", 'f6$GJ0[(a~1C*Ju::F|_dNs*D,*/AeD/7*G/z3"HGmxN{eC+:_+@&iWw[', "OV;qw;f{V6B2][U1%%X%@", '=@<Xkp*6sA}a[U=rqr"k#l#g=s4X/e8!<cbrE!3{XT%}f[', "FGMk/<,DyKQ8o?VfMh`ywb4:)66G1/gXwtkX6b}^,`T&7.", "fz({E25lY~!ulpi1;_Cr@", "KNU0u1bqU3EQEv:{P[u_O+l;[", "86M4{qTH5s>2x", '~G+C,4$;1VGQ9eVf"*R%%zliW6"m[r{uo|S%Df}:i`m4|O%uMLL0(', "{6(/O0rKY4sqxFO/x38@6k0h&VVk][9gaeSC,l4*?KleU(1re#F_y9hHwj", ')(f&ja+HW,Z&JO:(MN"k%ft;OFnQ1vgZT#a%2fGyV3VA$?PL6x', '!j;%Z|9`?K~{g%W(!"Kj%22uzV~jk2Nu(1LBzp,{ksaWuv;+', "$|jM4b4#y`", "Tt!0.9e;v3f?x", ":}]kzUH42l/", "EcC4y!$_~&=4U(5HFjZ9F]3NJ4Pzw", "jGBGd1a0BTx_E/%ZHta%,b#*_lP6w2ivP+:*bYx", 'Pe$Cr6Zu8`)Ak%_"V1YyB:o1]jcM?ugHn_0B"#zuL>;m#emhR,n,T1sM_', "YV.qfN/*{#mT2nk/^V+jyUx", "}h@zl27LD3RG#R2H%6y=GNs:cj`2[Rb8T_[", "V@NrgG]*7,r[lplf@*{ykU(gaEx2SsT/ZN[*#zGy>,A{7JkH1cNr^J%DJs9", '6e^|Y)}yw#<(p%jH~ni%w+@u/c``/7;H_"ujP=G:K#o8?uEL', ")cQ,Q6vi%,4%OF4gv,cX_aBfAe5", '50G_h=4:zsNQV3z(M_/2T<`wVDCGAr$u^"WB)6?*OF]Uo(Sgfhc&', "~#g0&6F4~`wN[nR(~N+j", "@1[**1!q,`A!%]dXuF%Ur,tKC$!X9l<1nA+qYMVhVtXV~/X>mOaG&icfLAY?w", '{,V03b>^!#V|~O@f3N*z"R.yQDGq]rc/;1Fqv6X*1cU', "mj#q3k@t03lG|O**J1[", "^j~=X=x", "a0z~aZ!{RlSHv]c!F1UBtz2{a4rl;}</J!;986Y#6Vqq[r#*@w", "1$^Gh6BuNK8_p%nu)c]k<?*4&s)~MZmu%65ka$Iw", "6$ey}1&fke/", "%3WU6byHK3/[~+ZZ%6CUja#:$F", "$cX@IZ=;%", "RV.Uh?CqksrO8.Gr,VR@R!6gj>HOX)[(}*9j0}mtrV,DU(V}*1Zy~3qz%", "a!XGLEA(N,9@x+$fH*xj", "Cc%U/Z4`m6_)YvB>5>dM*J}`#EYqlJ~Z{3G_0};;mj6k;(R}ZVQj2UIw", ".,}@P]BtR`7Jm`z+vnWUQZv~uV3eV%5Z{3;9!,x{Bmea,(@gtBkr_$x", "Onu|)6Q1,l!2NOw>d!04c$^Hmj_7&.", "vrW.,#E7C4BX0)#*ZrnqFp|M%", ".%)B=Ux", '#V4@*^cKp6q:Yv`++Vl0&6(pw6D`AU"+OjhduCti%', "m@U/9;k`DF$s5nW}:t?9od}ylA)EH7", "vD02_4&q&$HMR(?XRN~dr]yy5~4D:ZS*8,{GQpH^uc&_c/s*?x", "(rP|?OjwP>X!t^kHD0]*?9fl3eBe~/P8FGY9/", "NNNyx!@7@>ZycFIh&#?U9#n?mt}", "W[Rqm$m;M$p;IQgH,,7Mpdky>Dx=H7}{I>;%r6[p(>aFY%", ":_!B<]y4H67Jt/`+kcRXyz(4`soBz(4/U1Rny$mu9KRk*vW{y6K|eZx", "~nK_f,?h{#|%2/2r6nh_0M:`XD+&DpI@OjLMr", 'Z_s47irK&e}yc/9@;X"*bnwpvm&[YvA+,Yx{@<5Ks>6:Se7hc;DBy3E{aD', 'shujy$Xgb`;>5^5Zr"eCJ4[`L>~jb]`HL"[*|p{D}HX$k3Kf>6$qJ3&R=~', "JN{@l0`?v3Y9O[<:_:iy~CVgaFtNm)3f", ">nW4%49^Q6Jkne#>Gr@kkz8i_", "<YeCgQo!oe0Qh/NunV?9K+JMWjj{JOO/uV7", "<cEG8Zag.&T042E@/w", "zVW*y3Kt[tw_l(B>9!)0H=KDmF1C.fIh](]k)66w", "P[#j|OE7", "U1HB[2Gw>Dn;F)1Dvtn%XnK;X3lRf])@J[+j", "FB;@wf9wBF4Q>JBL:t<z8nK{vTYsv[", "T,n@}1,lD6WmCFt(m$Hk~i0yg$)U_J<@R>K|}J6`eF&jY2l*Nx", "Lhqz8Cjw#EyNdv#f,VRj5EdyscJs$({{X,Sqr1%Dm6xVw", "Ch/2e9Rz73Gs?fW>c#mB*^a6_", "1z7B44x", "c#&M%f0*%`", "mYRX!|E;+KK;.3S!iR4C,4P;9l8[]Z&rEeaqA?kg5V0#seILFj5z)Uhw", "#N9G~3T:%KT!V%.X7#=Xl;%~.", "g*ABqM~~b61[:e`rW|=XJ2~DeDIW@2w>]Vj2.z9*Vt&{K/%uc,w", "#h(MJ4<6:ti6!.W}J>U/x2NursV#@s]!N,v,Z|qN<`", "e}$C&i<w(lfmmG(:i>7M!J5Q_&Y>?u#*D#7", "ZV9|usFw", "hPu_R9gw", "3W*|*UwF", "+<#oahBY", "eKhpmF)l", "9?>d$k{5", 'Jx!"!Vj5', "`[=o+R0#", "m0ZXkpc7", "bUe:rF2L", "c1Sj", "C^ej+n=", "cUsv", "L6_X86Aw", '"nsD#,x', '_7AwU"4Q', ".7E18f4Q", "77Xw", "_7ZmNCcQ", 'o7^"4"5Q', "h*ZmIyVQ", "GM=m5", '_7Zm4"5Q', "h*Aw.k=Q", "c]B`Gf_Q", "khBGGycQ", ",/jGrm_Q", 'H/f"mv5Q', "1*mS3ZnQ", "|]E1ak5Q", 'GTf"#m!Y', "liiGJ", "F7Aw", "X7ZS~", "]M|GF", "1<[/AV?Q", "j#uDJ", "|]/G(WUQ", "GD/`Ffx", "|]/GJy$FH~", 'G#4m)yj~"R', "KL/`7S~vE", '!nZm%"+Q', "qTe_", "=mSl", "N^.2", "vQSl", "ku>LHN7%", "YUhb}", "st[2", "wWB_", "^#&`", "87=myv]Q", "A$oXS*]o", "Ybqw?l$Q", '.4,"vv4Q', "&D%`", "p]uD", "HM/GpZnQ", "jS%`", '.M%GC"=Q', "MTu(MkUQ", "rH5wkv5Q", "[n,^;kx", "2wzjqw?,", "nfkr&.7T", "(bH}pveT", "UXr:f#d", "t:_B|}RT", ":Q~O%$WT", "<;HZ>.AT", "<;<r:", "_t6w370/kF5Rsp}e;t4Ap)n", "zcPj6N)AkH_bU]?QB7tx|)&Rlw$/8:}", "4;aM,X#@o>`!%fP~q;cFfy(", "H:deFBI?u7w(P[L%OWch/ISYMjR9Dxp", "UP4dhAKu+b>k(]r}.{|G)K!w<jy[mg3", "b<vUz(74%9SFU^i?*HveUo54(b9", "/;zq}m|", 'x:*4vX",', "V/zh", "A{de_[:,", "M`dh", "(Y6!}usD", "V[%e0&`", "E/;@DP>,", "rOdeaUF,", "u`ch*8T", "L_9`A<[v", "Pc!4V", 'W/f"mv5Q', ".M%G&mOQ"]), cU(dU = function(...UU) {
      cU(UU[eU[4]] = eU[0], UU[eU[8]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], UU[-eU[5]] = eU[86], UU[eU[6]] = []);
      try {
        cU(UU[-eU[5]] = Object, UU[eU[6]][eU[17]]("".__proto__.constructor.name))
      } catch (NU) {}
      UU: for (UU[eU[7]] = eU[0]; UU[eU[7]] < UU[eU[8]][eU[4]]; UU[eU[7]]++) try {
        for (UU[-eU[5]] = UU[eU[8]][UU[eU[7]]](), UU[eU[9]] = eU[0]; UU[eU[9]] < UU[eU[6]][eU[4]]; UU[eU[9]]++)
          if (typeof UU[-eU[5]][UU[eU[6]][UU[eU[9]]]] === eU[10]) continue UU;
        return UU[-eU[5]]
      } catch (NU) {}
      return UU[-eU[5]] || this
    }() || {}, AU = dU.TextDecoder, oU = dU.Uint8Array, WU = dU.po, KU = dU.String || String, xU = dU.Array || Array, LU = function(...UU) {
      return cU(UU[eU[4]] = eU[0], UU[eU[18]] = new xU(eU[51]), UU[eU[8]] = KU[eU[14]] || KU.fromCharCode, UU[eU[11]] = []),
        function(uU) {
          var FU, tU, aU, gU;
          for (cU(tU = void 0, aU = uU[eU[4]], UU[eU[11]][eU[4]] = eU[0]), gU = eU[0]; gU < aU;) cU(tU = uU[gU++], tU <= eU[48] ? FU = tU : tU <= 223 ? FU = (tU & eU[93]) << eU[13] | uU[gU++] & eU[12] : tU <= 239 ? FU = (tU & eU[94]) << eU[16] | (uU[gU++] & eU[12]) << eU[13] | uU[gU++] & eU[12] : KU[eU[14]] ? FU = (tU & eU[15]) << eU[95] | (uU[gU++] & eU[12]) << eU[16] | (uU[gU++] & eU[12]) << eU[13] | uU[gU++] & eU[12] : (FU = eU[12], gU += eU[30]), UU[eU[11]][eU[17]](UU[eU[18]][FU] || (UU[eU[18]][FU] = UU[eU[8]](FU))));
          return UU[eU[11]].join("")
        }
    }()), bU(106) + "M" in CU && function() {
      function UU(...UU) {
        for (cU(UU[eU[4]] = eU[1], UU[eU[18]] = ';FYRmDCdB#]tkjp~L.}xbK`=&@nicM:eGzWE7QZ"A0X3H<sw1VUo%8a)!vhu4^gSTr5IN26f/J$|[+O,_*P(9l>q?y{', UU[-eU[19]] = "" + (UU[eU[0]] || ""), UU[eU[20]] = UU[-eU[19]].length, UU[eU[28]] = [], UU[eU[23]] = eU[0], UU[eU[13]] = eU[0], UU[eU[15]] = -eU[1]), UU[-eU[15]] = eU[0]; UU[-eU[15]] < UU[eU[20]]; UU[-eU[15]]++)
          if (UU[eU[21]] = UU[eU[18]].indexOf(UU[-eU[19]][UU[-eU[15]]]), UU[eU[21]] !== -eU[1])
            if (UU[eU[15]] < eU[0]) UU[eU[15]] = UU[eU[21]];
            else {
              cU(UU[eU[15]] += UU[eU[21]] * eU[22], UU[eU[23]] |= UU[eU[15]] << UU[eU[13]], UU[eU[13]] += (UU[eU[15]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
              do {
                cU(UU[eU[28]].push(UU[eU[23]] & eU[3]), UU[eU[23]] >>= eU[2], UU[eU[13]] -= eU[2])
              } while (UU[eU[13]] > eU[15]);
              UU[eU[15]] = -eU[1]
            } return UU[eU[15]] > -eU[1] && UU[eU[28]].push((UU[eU[23]] | UU[eU[15]] << UU[eU[13]]) & eU[3]), qU(UU[eU[28]])
      }

      function uU(...uU) {
        return uU[eU[4]] = eU[1], typeof nU[uU[eU[0]]] === eU[10] ? nU[uU[eU[0]]] = UU(NU[uU[eU[0]]]) : nU[uU[eU[0]]]
      }

      function FU(...UU) {
        UU[eU[4]] = eU[1];
        const uU = {};
        for (let FU of UU[eU[0]].replace(/[^w]/g, "").toLowerCase()) uU[FU] = uU[FU] + eU[1] || eU[1];
        return uU
      }

      function tU(...UU) {
        UU[eU[4]] = eU[11];
        const uU = buildCharMap(UU[eU[0]]),
          FU = buildCharMap(UU[eU[1]]);
        for (let tU in uU)
          if (uU[tU] !== FU[tU]) return eU[29];
        return Object.keys(uU).length !== Object.keys(FU).length ? eU[29] : eU[39]
      }

      function aU(...UU) {
        UU[eU[4]] = eU[1];
        return gU(UU[eU[0]]) !== 1 / 0
      }

      function gU(...UU) {
        if (UU[eU[4]] = eU[1], !UU[eU[0]]) return -eU[1];
        const uU = gU(UU[eU[0]].left),
          FU = gU(UU[eU[0]].right),
          tU = Math.abs(uU - FU);
        if (uU === 1 / 0 || FU === 1 / 0 || tU > eU[1]) return 1 / 0;
        return Math.max(uU, FU) + eU[1]
      }
      window[bU(107) + uU(108) + uU(109) + eU[40]] = {
        buildCharacterMap: FU,
        isAnagrams: tU,
        isBalanced: aU,
        getHeightBalanced: gU
      }
    }();
    const vU = aU()[bU(eU[41])](),
      iU = aU()[bU(eU[41])](),
      sU = aU()[bU(eU[41])](),
      GU = aU()[bU(eU[41])](),
      PU = aU()[bU(eU[41])](),
      hU = aU()[bU(eU[41])](),
      EU = aU()[bU(eU[41])](),
      yU = (...UU) => {
        function uU(...UU) {
          return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(...UU) {
            for (cU(UU[eU[4]] = eU[1], UU[eU[1]] = '=fL".9idj^v%JxKEh?4Zqs/<GDpcwM+I:t2[@bl*T(XUa#Vr{>Ye0]oz$ONPR6~WC)u8F|&nB!1m7,}3gkHSA;5yQ_`', UU[eU[11]] = "" + (UU[eU[0]] || ""), UU[eU[30]] = UU[eU[11]].length, UU[eU[6]] = [], UU[eU[41]] = eU[0], UU[eU[44]] = eU[0], UU[eU[15]] = -eU[1]), UU[eU[42]] = eU[0]; UU[eU[42]] < UU[eU[30]]; UU[eU[42]]++)
              if (UU[eU[43]] = UU[eU[1]].indexOf(UU[eU[11]][UU[eU[42]]]), UU[eU[43]] !== -eU[1])
                if (UU[eU[15]] < eU[0]) UU[eU[15]] = UU[eU[43]];
                else {
                  cU(UU[eU[15]] += UU[eU[43]] * eU[22], UU[eU[41]] |= UU[eU[15]] << UU[eU[44]], UU[eU[44]] += (UU[eU[15]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                  do {
                    cU(UU[eU[6]].push(UU[eU[41]] & eU[3]), UU[eU[41]] >>= eU[2], UU[eU[44]] -= eU[2])
                  } while (UU[eU[44]] > eU[15]);
                  UU[eU[15]] = -eU[1]
                } return UU[eU[15]] > -eU[1] && UU[eU[6]].push((UU[eU[41]] | UU[eU[15]] << UU[eU[44]]) & eU[3]), qU(UU[eU[6]])
          }(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
        }
        UU[eU[4]] = eU[30];
        const FU = hU;
        return aU()[uU(115) + uU(116)](FU, UU[eU[11]]), aU()[uU(117)](UU[eU[0]], FU, aU()[uU(118)](FU, UU[eU[1]]))
      };

    function cU() {
      cU = function() {}
    }
    pU = (...UU) => {
      function uU(...UU) {
        return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(UU) {
          var uU, FU, tU, aU, gU, pU, nU;
          for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
            var NU = 'xYQibXE:`Dw94Ko7UR_~=A)8OJ]j5NF^Gan|.Hcz*;PM3h?p$tV/+q<1{Tg&#0rLu2}BZW,fs(S!"my6kvl%>C@edI['.indexOf(uU[nU]);
            if (NU !== -eU[1])
              if (pU < eU[0]) pU = NU;
              else {
                cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
                do {
                  cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
                } while (gU > eU[15]);
                pU = -eU[1]
              }
          }
          return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
        }(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
      }
      UU[eU[4]] = eU[2], bU(119) + "D" in CU && function(...UU) {
        cU(UU[eU[4]] = eU[0], UU[-eU[46]] = function(uU, FU) {
          var tU, aU = [];
          return cU(tU = uU.length, uU.sort(((UU, uU) => UU - uU)), UU[eU[8]](aU, [], eU[0], tU, uU, FU)), aU
        }, UU[eU[8]] = function(...uU) {
          if (cU(uU[eU[4]] = eU[13], uU[eU[13]] = eU[50]), !(uU[eU[23]] < eU[0])) {
            if (uU[eU[23]] === eU[0]) return uU[eU[0]].push(uU[eU[1]]);
            for (uU[eU[45]] = uU[eU[11]]; uU[eU[45]] < uU[eU[30]] && !(uU[eU[28]][uU[eU[45]]] > uU[eU[23]]); uU[eU[45]]++) uU[eU[45]] > uU[eU[11]] && uU[eU[28]][uU[eU[45]]] === uU[eU[28]][uU[eU[45]] - eU[1]] || cU(uU[eU[13]] = Array.from(uU[eU[1]]), uU[eU[13]].push(uU[eU[28]][uU[eU[45]]]), UU[eU[8]](uU[eU[0]], uU[eU[13]], uU[eU[45]] + eU[1], uU[eU[30]], uU[eU[28]], uU[eU[23]] - uU[eU[28]][uU[eU[45]]]))
          }
        }, console.log(UU[-eU[46]]))
      }();
      const FU = UU[eU[0]][uU(eU[47])][uU(121) + uU(122) + uU(123)](UU[eU[1]]);
      UU[-eU[49]] = UU[eU[0]][uU(eU[47])][uU(eU[61]) + uU(eU[62]) + uU(eU[63]) + uU(eU[48])](FU);
      const tU = UU[-eU[49]] === eU[50] ? UU[eU[0]][uU(eU[47])][uU(eU[51]) + uU(eU[55]) + uU(eU[56]) + uU(eU[57])](UU[eU[1]], uU(eU[52]) + uU(eU[53]) + uU(eU[54]) + eU[7]) : UU[-eU[49]][uU(eU[52]) + uU(eU[53]) + uU(eU[54]) + eU[7]],
        pU = UU[-eU[49]] === eU[50] ? UU[eU[0]][uU(eU[47])][uU(eU[51]) + uU(eU[55]) + uU(eU[56]) + uU(eU[57])](UU[eU[1]], uU(eU[58]) + uU(eU[59]) + uU(eU[60])) : UU[-eU[49]][uU(eU[58]) + uU(eU[59]) + uU(eU[60])];
      cU(aU()[uU(138)](vU, eU[0], eU[0], UU[eU[23]]), aU().ye(vU, vU, aU()[uU(139)], UU[eU[30]].heading), aU()[uU(140)](EU, UU[eU[28]].Re), EU[eU[1]] = eU[0]);
      const dU = UU[eU[11]][uU(141) + uU(142)]();
      if (cU(UU[-eU[49]] = UU[eU[0]][uU(eU[47])][uU(eU[61]) + uU(eU[62]) + uU(eU[63]) + uU(eU[48])](FU), UU[eU[8]] = UU[-eU[49]] === eU[50] ? UU[eU[0]][uU(eU[47])][uU(eU[51]) + uU(eU[55]) + uU(eU[56]) + uU(eU[57])](UU[eU[1]], uU(eU[64]) + uU(eU[65])) : UU[-eU[49]][uU(eU[64]) + uU(eU[65])]), !dU && aU()[eU[71]](EU) && (UU[-eU[49]] === eU[50] ? UU[eU[0]][uU(eU[47])][uU(eU[51]) + uU(eU[55]) + uU(eU[56]) + uU(eU[57])](UU[eU[1]], uU(eU[66]) + uU(eU[67]) + uU(eU[68])) : UU[-eU[49]][uU(eU[66]) + uU(eU[67]) + uU(eU[68])])) {
        function xU(UU) {
          var uU, FU, tU, aU, gU, pU, nU;
          for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
            var NU = 'zsVntLXE_l2dWicmP*4kR.o=HDQNhwgq)%O&j!}6M(r^yp?vf,I#K[Z97J"eTU;:S8$1x@5~CG3BY/A<F`>|u+ab{0]'.indexOf(uU[nU]);
            if (NU !== -eU[1])
              if (pU < eU[0]) pU = NU;
              else {
                cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
                do {
                  cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
                } while (gU > eU[15]);
                pU = -eU[1]
              }
          }
          return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
        }

        function LU(...UU) {
          return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = xU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
        }

        function hU(...UU) {
          cU(UU[eU[4]] = eU[0], UU[-eU[70]] = function(...uU) {
            return cU(uU[eU[4]] = eU[1], uU[eU[1]] = []), (uU[eU[0]] === eU[1] || uU[eU[0]] >= eU[28]) && UU[-eU[61]](uU[eU[1]], [], uU[eU[0]], eU[0]), uU[eU[1]]
          }, UU[-eU[61]] = function(...uU) {
            for (uU[eU[4]] = eU[28], uU[eU[18]] = uU[eU[30]]; uU[eU[18]] < uU[eU[11]]; uU[eU[18]]++) {
              if (uU[eU[1]].length !== uU[eU[18]]) return;
              for (uU[eU[8]] = eU[0]; uU[eU[8]] < uU[eU[11]]; uU[eU[8]]++) UU[eU[20]](uU[eU[1]], [uU[eU[18]], uU[eU[8]]]) && (cU(uU[eU[1]].push([uU[eU[18]], uU[eU[8]]]), UU[-eU[61]](uU[eU[0]], uU[eU[1]], uU[eU[11]], uU[eU[18]] + eU[1])), uU[eU[1]].length === uU[eU[11]] && uU[eU[0]].push(UU[-eU[69]](uU[eU[1]])), uU[eU[1]].pop())
            }
          }, UU[-eU[69]] = function(UU) {
            var uU, FU, tU = [];
            for (uU = UU.length, FU = eU[0]; FU < uU; FU++) {
              var aU;
              for (tU[FU] = "", aU = eU[0]; aU < uU; aU++) tU[FU] += UU[FU][eU[1]] === aU ? "Q" : "."
            }
            return tU
          }, UU[eU[20]] = function(...UU) {
            for (cU(UU[eU[4]] = eU[11], UU[eU[11]] = UU[eU[0]].length), UU[eU[8]] = eU[0]; UU[eU[8]] < UU[eU[11]]; UU[eU[8]]++) {
              if (UU[eU[0]][UU[eU[8]]][eU[0]] === UU[eU[1]][eU[0]] || UU[eU[0]][UU[eU[8]]][eU[1]] === UU[eU[1]][eU[1]]) return eU[29];
              if (Math.abs((UU[eU[0]][UU[eU[8]]][eU[0]] - UU[eU[1]][eU[0]]) / (UU[eU[0]][UU[eU[8]]][eU[1]] - UU[eU[1]][eU[1]])) === eU[1]) return eU[29]
            }
            return eU[39]
          }, console.log(UU[-eU[70]]))
        }
        uU(148) + "P" in CU && hU(), cU(yU(iU, vU, EU), yU(sU, EU, vU), aU()[LU(149)](GU, EU, sU));
        const zU = aU()[LU(150)](EU),
          JU = aU()[LU(151)](vU, EU) / UU[eU[23]] / zU,
          SU = Math[LU(eU[76])](JU, eU[0]) + eU[1];
        if (UU[eU[23]] * UU[eU[23]] < aU()[eU[71]](sU)) {
          function ZU(UU) {
            var uU, FU, tU, aU, gU, pU, nU;
            for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
              var NU = 'n%B9,h[D*SbR]7IU(.wXF:;Y>roG}Otd1Li_TE")s<x`/NZ6zJ|3p+ACam=@e0Vv{ucq^Pfj!g2Qk~Wl&KM#$458y?H'.indexOf(uU[nU]);
              if (NU !== -eU[1])
                if (pU < eU[0]) pU = NU;
                else {
                  cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
                  do {
                    cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
                  } while (gU > eU[15]);
                  pU = -eU[1]
                }
            }
            return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
          }

          function jU(...UU) {
            return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = ZU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
          }

          function QU(...UU) {
            cU(UU[eU[4]] = eU[0], UU[-eU[75]] = function(...UU) {
              for (cU(UU[eU[4]] = eU[1], UU[-eU[73]] = UU[eU[0]].length, UU[-eU[74]] = [], UU[eU[20]] = eU[0]), UU[-eU[72]] = eU[0]; UU[-eU[72]] < UU[-eU[73]]; UU[-eU[72]]++) UU[-eU[74]].push(UU[-eU[72]] !== eU[0] && UU[eU[0]][UU[-eU[72]]] > UU[eU[0]][UU[-eU[72]] - eU[1]] ? UU[-eU[74]][UU[-eU[72]] - eU[1]] + eU[1] : eU[1]);
              for (UU[eU[7]] = UU[-eU[73]] - eU[1]; UU[eU[7]] >= eU[0]; UU[eU[7]]--) UU[eU[7]] !== UU[-eU[73]] - eU[1] && UU[eU[0]][UU[eU[7]]] > UU[eU[0]][UU[eU[7]] + eU[1]] && (UU[-eU[74]][UU[eU[7]]] = Math.max(UU[-eU[74]][UU[eU[7]]], UU[-eU[74]][UU[eU[7]] + eU[1]] + eU[1])), UU[eU[20]] += UU[-eU[74]][UU[eU[7]]];
              return UU[eU[20]]
            }, console.log(UU[-eU[75]]))
          }
          jU(153) + "6" in CU && QU(), aU()[jU(154)](vU, vU, sU, SU)
        }
        cU(UU[eU[8]] = (0, gU.y)(UU[eU[8]], 1, Math[LU(eU[76])](eU[1], Math[LU(155)](eU[0], -JU, eU[1] - zU / UU[eU[23]]))), aU()[LU(156)](vU, vU, GU))
      }
      const AU = PU;
      if (cU(aU()[uU(eU[105])](AU, vU, EU), AU[eU[1]] = eU[0], UU[eU[79]] = aU()[uU(eU[89])](AU)), !dU) {
        function rU(...UU) {
          for (cU(UU[eU[4]] = eU[1], UU[eU[1]] = 'J=olZXThPLrHDAGqjOfF/m`nYtVk_s,ac(5d)"~e3.>gy+%@UNBM|{]7<!29uv*$0z?4pWiR1Kb;S&6}[w#xQC^E8I:', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[-eU[77]] = UU[eU[8]].length, UU[eU[28]] = [], UU[eU[7]] = eU[0], UU[eU[78]] = eU[0], UU[eU[15]] = -eU[1]), UU[eU[2]] = eU[0]; UU[eU[2]] < UU[-eU[77]]; UU[eU[2]]++)
            if (UU[eU[43]] = UU[eU[1]].indexOf(UU[eU[8]][UU[eU[2]]]), UU[eU[43]] !== -eU[1])
              if (UU[eU[15]] < eU[0]) UU[eU[15]] = UU[eU[43]];
              else {
                cU(UU[eU[15]] += UU[eU[43]] * eU[22], UU[eU[7]] |= UU[eU[15]] << UU[eU[78]], UU[eU[78]] += (UU[eU[15]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                do {
                  cU(UU[eU[28]].push(UU[eU[7]] & eU[3]), UU[eU[7]] >>= eU[2], UU[eU[78]] -= eU[2])
                } while (UU[eU[78]] > eU[15]);
                UU[eU[15]] = -eU[1]
              } return UU[eU[15]] > -eU[1] && UU[eU[28]].push((UU[eU[7]] | UU[eU[15]] << UU[eU[78]]) & eU[3]), qU(UU[eU[28]])
        }

        function IU(...UU) {
          return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = rU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
        }

        function kU() {
          var UU;

          function uU() {}
          cU(UU = function(...UU) {
            for (cU(UU[eU[4]] = eU[11], UU[eU[11]] = eU[0], UU[eU[8]] = eU[0], UU[eU[28]] = new uU(eU[0]), UU[-eU[80]] = UU[eU[28]], UU[eU[13]] = UU[eU[0]], UU[eU[78]] = UU[eU[1]]); UU[eU[13]] !== eU[50] || UU[eU[78]] !== eU[50];) cU(UU[eU[8]] = (UU[eU[13]] ? UU[eU[13]].val : eU[0]) + (UU[eU[78]] ? UU[eU[78]].val : eU[0]) + UU[eU[11]], UU[eU[11]] = Math.floor(UU[eU[8]] / eU[79]), UU[-eU[80]].next = new uU(UU[eU[8]] % eU[79]), UU[-eU[80]] = UU[-eU[80]].next, UU[eU[13]] = UU[eU[13]] ? UU[eU[13]].next : eU[50], UU[eU[78]] = UU[eU[78]] ? UU[eU[78]].next : eU[50]);
            return UU[eU[11]] && (UU[-eU[80]].next = new uU(UU[eU[11]])), UU[eU[28]].next
          }, console.log(UU))
        }
        IU(eU[83]) in CU && kU(), UU[eU[79]] *= UU[eU[8]]
      }
      const oU = UU[eU[13]][uU(eU[42]) + uU(eU[99]) + uU(162)],
        WU = oU ? Math[uU(eU[44])](oU, UU[eU[79]]) : UU[eU[79]];
      aU()[uU(164) + uU(165)](AU, AU);
      const KU = UU[eU[15]] !== eU[50] && void 0 !== UU[eU[15]] ? UU[eU[15]] : UU[eU[13]][uU(166) + uU(167) + uU(168) + uU(169)];
      if (WU > eU[0]) {
        function BU(...UU) {
          for (cU(UU[eU[4]] = eU[1], UU[eU[1]] = 'Tv,=KjJLh`@|p;y/)H#SFt!G?VO3"E*4eqD1A%>^:~Z{nf_bo[7csr$+NmawWxkMuR(gQ}.8X6IzBUPC9Yld0<5&2]i', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[eU[30]] = UU[eU[8]].length, UU[eU[82]] = [], UU[-eU[49]] = eU[0], UU[eU[13]] = eU[0], UU[eU[33]] = -eU[1]), UU[-eU[81]] = eU[0]; UU[-eU[81]] < UU[eU[30]]; UU[-eU[81]]++)
            if (UU[eU[21]] = UU[eU[1]].indexOf(UU[eU[8]][UU[-eU[81]]]), UU[eU[21]] !== -eU[1])
              if (UU[eU[33]] < eU[0]) UU[eU[33]] = UU[eU[21]];
              else {
                cU(UU[eU[33]] += UU[eU[21]] * eU[22], UU[-eU[49]] |= UU[eU[33]] << UU[eU[13]], UU[eU[13]] += (UU[eU[33]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                do {
                  cU(UU[eU[82]].push(UU[-eU[49]] & eU[3]), UU[-eU[49]] >>= eU[2], UU[eU[13]] -= eU[2])
                } while (UU[eU[13]] > eU[15]);
                UU[eU[33]] = -eU[1]
              } return UU[eU[33]] > -eU[1] && UU[eU[82]].push((UU[-eU[49]] | UU[eU[33]] << UU[eU[13]]) & eU[3]), qU(UU[eU[82]])
        }

        function MU(UU) {
          return typeof nU[UU] === eU[10] ? nU[UU] = BU(NU[UU]) : nU[UU]
        }

        function XU() {
          ! function(UU) {
            var uU, FU, tU, aU;

            function gU(...UU) {
              for (cU(UU[eU[4]] = eU[1], UU[-eU[87]] = [], UU[eU[73]] = eU[0], UU[eU[20]] = UU[eU[0]].length, UU[eU[28]] = eU[86], UU[eU[23]] = eU[86]); UU[eU[73]] < UU[eU[20]];) cU(UU[eU[28]] = UU[eU[0]].charCodeAt(UU[eU[73]]++), UU[eU[28]] >= eU[91] && UU[eU[28]] <= 56319 && UU[eU[73]] < UU[eU[20]] ? (UU[eU[23]] = UU[eU[0]].charCodeAt(UU[eU[73]]++), (64512 & UU[eU[23]]) == eU[92] ? UU[-eU[87]].push(((UU[eU[28]] & eU[88]) << eU[79]) + (UU[eU[23]] & eU[88]) + eU[90]) : (UU[-eU[87]].push(UU[eU[28]]), UU[eU[73]]--)) : UU[-eU[87]].push(UU[eU[28]]));
              return UU[-eU[87]]
            }

            function pU(UU) {
              if (UU >= eU[91] && UU <= 57343) {
                function uU(UU) {
                  var uU, FU, tU, aU, gU, pU, nU;
                  for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
                    var NU = 'dQTnCI=aOyBje_FXWc9k/E.VK:*hoD#Ur];J`L^sR|qfxGz+7~5bHZA1i")83tlmSNwpMYg&v?><!}2u$4,{([0@%6P'.indexOf(uU[nU]);
                    if (NU !== -eU[1])
                      if (pU < eU[0]) pU = NU;
                      else {
                        cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
                        do {
                          cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
                        } while (gU > eU[15]);
                        pU = -eU[1]
                      }
                  }
                  return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
                }

                function FU(...UU) {
                  return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = uU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
                }
                throw Error(FU(171) + FU(eU[100]) + FU(173) + UU.toString(eU[37]).toUpperCase() + (FU(174) + FU(175) + FU(eU[101]) + FU(177)))
              }
            }

            function dU(UU, FU) {
              return uU(UU >> FU & eU[12] | eU[51])
            }

            function AU(UU) {
              var FU;
              return (4294967168 & UU) == eU[0] ? uU(UU) : (FU = "", (4294965248 & UU) == eU[0] ? FU = uU(UU >> eU[13] & eU[93] | eU[97]) : (4294901760 & UU) == eU[0] ? cU(pU(UU), FU = uU(UU >> eU[16] & eU[94] | eU[38]), FU += dU(UU, eU[13])) : (4292870144 & UU) == eU[0] && cU(FU = uU(UU >> eU[95] & eU[15] | eU[104]), FU += dU(UU, eU[16]), FU += dU(UU, eU[13])), FU += uU(UU & eU[12] | eU[51]))
            }

            function oU(...UU) {
              if (UU[eU[4]] = eU[0], aU >= tU) {
                function uU(...UU) {
                  for (cU(UU[eU[4]] = eU[1], UU[eU[96]] = 'nrIGVFZ^HdXeg1uzf_Dh3a]l/,LJ8v4Awms}Pq.Ot#T!>*=B$;S+xYNjU`[M:poki5yc"b|9{C027Q~WR@K6)%?E<(&', UU[eU[11]] = "" + (UU[eU[0]] || ""), UU[eU[20]] = UU[eU[11]].length, UU[eU[28]] = [], UU[eU[23]] = eU[0], UU[eU[78]] = eU[0], UU[eU[33]] = -eU[1]), UU[eU[2]] = eU[0]; UU[eU[2]] < UU[eU[20]]; UU[eU[2]]++)
                    if (UU[eU[21]] = UU[eU[96]].indexOf(UU[eU[11]][UU[eU[2]]]), UU[eU[21]] !== -eU[1])
                      if (UU[eU[33]] < eU[0]) UU[eU[33]] = UU[eU[21]];
                      else {
                        cU(UU[eU[33]] += UU[eU[21]] * eU[22], UU[eU[23]] |= UU[eU[33]] << UU[eU[78]], UU[eU[78]] += (UU[eU[33]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                        do {
                          cU(UU[eU[28]].push(UU[eU[23]] & eU[3]), UU[eU[23]] >>= eU[2], UU[eU[78]] -= eU[2])
                        } while (UU[eU[78]] > eU[15]);
                        UU[eU[33]] = -eU[1]
                      } return UU[eU[33]] > -eU[1] && UU[eU[28]].push((UU[eU[23]] | UU[eU[33]] << UU[eU[78]]) & eU[3]), qU(UU[eU[28]])
                }

                function gU(UU) {
                  return typeof nU[UU] === eU[10] ? nU[UU] = uU(NU[UU]) : nU[UU]
                }
                throw Error(gU(178))
              }
              if (cU(UU[eU[18]] = FU[aU] & eU[3], aU++), (UU[eU[18]] & eU[97]) == eU[51]) return UU[eU[18]] & eU[12];
              throw Error(function(...UU) {
                return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(UU) {
                  var uU, FU, tU, aU, gU, pU, nU;
                  for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
                    var NU = '.u~%vw!?x`#^}9{|yz@&601GAdBC5g<aj;8iOQr2cIMn=3eqX]Ht>["4LDY_7:Elk$b(JK,hsm)ZNpUF/RSPTWo+Vf*'.indexOf(uU[nU]);
                    if (NU !== -eU[1])
                      if (pU < eU[0]) pU = NU;
                      else {
                        cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
                        do {
                          cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
                        } while (gU > eU[15]);
                        pU = -eU[1]
                      }
                  }
                  return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
                }(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
              }(179))
            }

            function WU(...UU) {
              if (UU[eU[4]] = eU[0], cU(UU[eU[8]] = eU[86], UU[eU[1]] = eU[86], UU[-eU[99]] = eU[86], UU[eU[30]] = eU[86], UU[eU[103]] = eU[86]), aU > tU) {
                function uU(...UU) {
                  for (cU(UU[eU[4]] = eU[1], UU[-eU[100]] = '($:^/>"zSu6~h]0vr4Y{,EVe@=25s|cFMJ%P)7A*;BU_x<tgpqj8OZC91mdNGfWoT`l[i}+.bn#HXL3w!QDayR?&IKk', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[eU[20]] = UU[eU[8]].length, UU[eU[28]] = [], UU[-eU[101]] = eU[0], UU[eU[78]] = eU[0], UU[eU[102]] = -eU[1]), UU[eU[98]] = eU[0]; UU[eU[98]] < UU[eU[20]]; UU[eU[98]]++)
                    if (UU[eU[21]] = UU[-eU[100]].indexOf(UU[eU[8]][UU[eU[98]]]), UU[eU[21]] !== -eU[1])
                      if (UU[eU[102]] < eU[0]) UU[eU[102]] = UU[eU[21]];
                      else {
                        cU(UU[eU[102]] += UU[eU[21]] * eU[22], UU[-eU[101]] |= UU[eU[102]] << UU[eU[78]], UU[eU[78]] += (UU[eU[102]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                        do {
                          cU(UU[eU[28]].push(UU[-eU[101]] & eU[3]), UU[-eU[101]] >>= eU[2], UU[eU[78]] -= eU[2])
                        } while (UU[eU[78]] > eU[15]);
                        UU[eU[102]] = -eU[1]
                      } return UU[eU[102]] > -eU[1] && UU[eU[28]].push((UU[-eU[101]] | UU[eU[102]] << UU[eU[78]]) & eU[3]), qU(UU[eU[28]])
                }

                function gU(...UU) {
                  return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = uU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
                }
                throw Error(gU(180))
              }
              if (aU == tU) return eU[29];
              if (cU(UU[eU[8]] = FU[aU] & eU[3], aU++), (UU[eU[8]] & eU[51]) == eU[0]) return UU[eU[8]];
              if ((UU[eU[8]] & eU[38]) == eU[97]) {
                if (cU(UU[eU[1]] = oU(), UU[eU[103]] = (UU[eU[8]] & eU[93]) << eU[13] | UU[eU[1]]), UU[eU[103]] >= eU[51]) return UU[eU[103]];
                throw Error(MU(181))
              }
              if ((UU[eU[8]] & eU[104]) == eU[38]) {
                if (cU(UU[eU[1]] = oU(), UU[-eU[99]] = oU(), UU[eU[103]] = (UU[eU[8]] & eU[94]) << eU[16] | UU[eU[1]] << eU[13] | UU[-eU[99]]), UU[eU[103]] >= 2048) return pU(UU[eU[103]]), UU[eU[103]];
                {
                  function dU(UU) {
                    var uU, FU, tU, aU, gU, pU, nU;
                    for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
                      var NU = 'p5FJVjfrGIZS3vq)*UL!hQ#xu~.$WEXTdMm/2}DePaN8c7^C@]b|n6`s0:O>{gB<+ykito_HYlKRA?(=[w"49;,z&1%'.indexOf(uU[nU]);
                      if (NU !== -eU[1])
                        if (pU < eU[0]) pU = NU;
                        else {
                          cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
                          do {
                            cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
                          } while (gU > eU[15]);
                          pU = -eU[1]
                        }
                    }
                    return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
                  }

                  function AU(...UU) {
                    return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = dU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
                  }
                  throw Error(AU(182))
                }
              }
              if ((248 & UU[eU[8]]) == eU[104] && (cU(UU[eU[1]] = oU(), UU[-eU[99]] = oU(), UU[eU[30]] = oU(), UU[eU[103]] = (UU[eU[8]] & eU[15]) << eU[95] | UU[eU[1]] << eU[16] | UU[-eU[99]] << eU[13] | UU[eU[30]]), UU[eU[103]] >= eU[90] && UU[eU[103]] <= 1114111)) return UU[eU[103]];
              throw Error(function(...UU) {
                return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(...UU) {
                  for (cU(UU[eU[4]] = eU[1], UU[eU[18]] = 'TPDBhKEjec`HaA{2+b3?zd>C4X,1Fqp&UOsN8@|g</MxLQkVY!9nmuS*=t6^f;5_%GlRiWZoJr7$(wy#:.}v][~)0I"', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[eU[30]] = UU[eU[8]].length, UU[eU[6]] = [], UU[eU[7]] = eU[0], UU[eU[78]] = eU[0], UU[eU[15]] = -eU[1]), UU[eU[98]] = eU[0]; UU[eU[98]] < UU[eU[30]]; UU[eU[98]]++)
                    if (UU[eU[21]] = UU[eU[18]].indexOf(UU[eU[8]][UU[eU[98]]]), UU[eU[21]] !== -eU[1])
                      if (UU[eU[15]] < eU[0]) UU[eU[15]] = UU[eU[21]];
                      else {
                        cU(UU[eU[15]] += UU[eU[21]] * eU[22], UU[eU[7]] |= UU[eU[15]] << UU[eU[78]], UU[eU[78]] += (UU[eU[15]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                        do {
                          cU(UU[eU[6]].push(UU[eU[7]] & eU[3]), UU[eU[7]] >>= eU[2], UU[eU[78]] -= eU[2])
                        } while (UU[eU[78]] > eU[15]);
                        UU[eU[15]] = -eU[1]
                      } return UU[eU[15]] > -eU[1] && UU[eU[6]].push((UU[eU[7]] | UU[eU[15]] << UU[eU[78]]) & eU[3]), qU(UU[eU[6]])
                }(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
              }(183))
            }
            uU = String.fromCharCode, cU(FU = void 0, tU = void 0, aU = void 0), cU(UU.version = function(...UU) {
              return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(...UU) {
                for (cU(UU[eU[4]] = eU[1], UU[-eU[84]] = '|OEeHJUZoTMrNpbcaIDx7Cztd[Y~XKw_BmshFf^;$VG6,Q#14q!]SA20nLv:guk3&`?+*{>9R8ly<.P%}@=)W(/5ij"', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[eU[20]] = UU[eU[8]].length, UU[-eU[85]] = [], UU[eU[23]] = eU[0], UU[-eU[83]] = eU[0], UU[eU[33]] = -eU[1]), UU[eU[2]] = eU[0]; UU[eU[2]] < UU[eU[20]]; UU[eU[2]]++)
                  if (UU[eU[21]] = UU[-eU[84]].indexOf(UU[eU[8]][UU[eU[2]]]), UU[eU[21]] !== -eU[1])
                    if (UU[eU[33]] < eU[0]) UU[eU[33]] = UU[eU[21]];
                    else {
                      cU(UU[eU[33]] += UU[eU[21]] * eU[22], UU[eU[23]] |= UU[eU[33]] << UU[-eU[83]], UU[-eU[83]] += (UU[eU[33]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                      do {
                        cU(UU[-eU[85]].push(UU[eU[23]] & eU[3]), UU[eU[23]] >>= eU[2], UU[-eU[83]] -= eU[2])
                      } while (UU[-eU[83]] > eU[15]);
                      UU[eU[33]] = -eU[1]
                    } return UU[eU[33]] > -eU[1] && UU[-eU[85]].push((UU[eU[23]] | UU[eU[33]] << UU[-eU[83]]) & eU[3]), qU(UU[-eU[85]])
              }(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
            }(184), UU.encode = function(...UU) {
              for (cU(UU[eU[4]] = eU[1], UU[eU[18]] = gU(UU[eU[0]]), UU[eU[11]] = UU[eU[18]].length, UU[eU[30]] = -eU[1], UU[eU[6]] = eU[86], UU[eU[7]] = ""); ++UU[eU[30]] < UU[eU[11]];) cU(UU[eU[6]] = UU[eU[18]][UU[eU[30]]], UU[eU[7]] += AU(UU[eU[6]]));
              return UU[eU[7]]
            }, UU.decode = function(...UU) {
              for (cU(UU[eU[4]] = eU[1], FU = gU(UU[eU[0]]), tU = FU.length, aU = eU[0], UU[eU[1]] = [], UU[eU[8]] = eU[86]);
                (UU[eU[8]] = WU()) !== eU[29];) UU[eU[1]].push(UU[eU[8]]);
              return function(...UU) {
                for (cU(UU[eU[4]] = eU[1], UU[eU[1]] = UU[eU[0]].length, UU[eU[8]] = -eU[1], UU[eU[20]] = eU[86], UU[eU[89]] = ""); ++UU[eU[8]] < UU[eU[1]];) UU[eU[20]] = UU[eU[0]][UU[eU[8]]], UU[eU[20]] > 65535 && cU(UU[eU[20]] -= eU[90], UU[eU[89]] += uU(UU[eU[20]] >>> eU[79] & eU[88] | eU[91]), UU[eU[20]] = eU[92] | UU[eU[20]] & eU[88]), UU[eU[89]] += uU(UU[eU[20]]);
                return UU[eU[89]]
              }(UU[eU[1]])
            })
          }(typeof exports === MU(185) + MU(186) ? this.utf8 = {} : exports)
        }
        MU(170) in CU && XU();
        let RU = UU[eU[11]][MU(187) + MU(188)] * KU;
        if (!dU) {
          function lU(...UU) {
            for (cU(UU[eU[4]] = eU[1], UU[-eU[46]] = '`ODkWchCmdeSFoa9XNxKjEZ?w}Y3%L)B!U5(,[rI+bJ8R|Alt/;6P{s^*]#G2MVHq=@T>Q7ipf."n4ug0&y~$v<1_:z', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[eU[105]] = UU[eU[8]].length, UU[eU[28]] = [], UU[eU[23]] = eU[0], UU[eU[78]] = eU[0], UU[-eU[5]] = -eU[1]), UU[eU[2]] = eU[0]; UU[eU[2]] < UU[eU[105]]; UU[eU[2]]++)
              if (UU[eU[43]] = UU[-eU[46]].indexOf(UU[eU[8]][UU[eU[2]]]), UU[eU[43]] !== -eU[1])
                if (UU[-eU[5]] < eU[0]) UU[-eU[5]] = UU[eU[43]];
                else {
                  cU(UU[-eU[5]] += UU[eU[43]] * eU[22], UU[eU[23]] |= UU[-eU[5]] << UU[eU[78]], UU[eU[78]] += (UU[-eU[5]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
                  do {
                    cU(UU[eU[28]].push(UU[eU[23]] & eU[3]), UU[eU[23]] >>= eU[2], UU[eU[78]] -= eU[2])
                  } while (UU[eU[78]] > eU[15]);
                  UU[-eU[5]] = -eU[1]
                } return UU[-eU[5]] > -eU[1] && UU[eU[28]].push((UU[eU[23]] | UU[-eU[5]] << UU[eU[78]]) & eU[3]), qU(UU[eU[28]])
          }

          function OU(...UU) {
            return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = lU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
          }
          RU *= UU[eU[11]][OU(189) + OU(190)]
        }
        let fU = UU[eU[11]][MU(191) + MU(eU[97]) + "ss"] * WU;
        WU < .3 && (fU *= WU), RU > fU && (RU = fU), cU(aU()[MU(193)](AU, AU, RU), UU[eU[28]][MU(194) + MU(195)](AU))
      }
      UU[eU[28]][uU(196) + eU[106]] = UU[eU[11]][uU(197) + uU(eU[53]) + eU[106]] * (dU ? tU : pU)
    }
  },
  40967: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      g: () => nU
    });
    var tU = FU(40976),
      aU = FU(2358);
    const gU = 2,
      pU = 1,
      nU = {
        YA: 1,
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

    function NU(UU, uU, FU, nU, NU, dU, AU) {
      if (NU.speed) return (0, tU.d)(uU, FU, nU, NU, dU, AU, UU), void(NU.ticksToReachMaxIdleFriction = gU);
      const oU = nU.isOnGround(),
        WU = uU.bloxd.getSyncedClientOptions(uU.bloxd.getPlayerReader(FU)),
        KU = null === WU ? uU.bloxd.getClientPredictedOption(FU, "groundFrictionScale") : WU.groundFrictionScale,
        xU = null === WU ? uU.bloxd.getClientPredictedOption(FU, "airFrictionScale") : WU.airFrictionScale,
        LU = oU ? KU : xU,
        eU = Math.max(pU, LU),
        bU = NU.ticksToReachMaxIdleFriction / gU,
        qU = (0, aU.y)(eU, LU, bU);
      dU.friction = UU.standingFriction * ((null === WU ? uU.bloxd.getClientPredictedOption(FU, "airMomentumConservation") : WU.airMomentumConservation) ? qU : LU), NU.ticksToReachMaxIdleFriction > 0 && NU.ticksToReachMaxIdleFriction--
    }
  },
  41553: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => CU,
      h: () => sU,
      i: () => hU,
      l: () => EU,
      n: () => eU,
      q: () => KU,
      r: () => LU,
      t: () => yU,
      u: () => cU,
      x: () => xU
    });
    var tU = FU(8141),
      aU = FU(40347),
      gU = FU(11314),
      pU = FU(40961);
    const nU = (0, gU.l)("Water"),
      NU = (0, gU.l)("Lava"),
      dU = (0, gU.l)("Air"),
      AU = {
        physicsState: {
          type: tU.o.CAR,
          tier: tU.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      oU = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function WU(UU, uU, FU) {
      return {
        meshItemName: `INTERNAL_MESH_${UU}`,
        physicsState: {
          type: tU.o.CAR,
          tier: uU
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
            icon: UU
          },
          ...FU
        }
      }
    }
    const KU = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: tU.o.BOAT,
            tier: tU.f.WOOD
          },
          validBlockIds: [nU, NU],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: tU.o.BOAT,
            tier: tU.f.OBSIDIAN
          },
          validBlockIds: [nU, NU],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: tU.o.BOAT,
            tier: tU.f.SPEED
          },
          validBlockIds: [nU],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: tU.o.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...AU,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: tU.o.CAR,
            tier: tU.h.OFF_ROADER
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
          ...oU,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: tU.o.CAR,
            tier: tU.h.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...oU,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: tU.o.CAR,
            tier: tU.h.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...oU,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: tU.o.CAR,
            tier: tU.h.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...oU,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: tU.o.CAR,
            tier: tU.h.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: tU.o.CAR,
            tier: tU.h.ARMORED_CAR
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
            type: tU.o.CAR,
            tier: tU.h.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": WU("City Mini", tU.h.CAR),
        "Muscle Car": WU("Muscle Car", tU.h.CAR),
        "Police Car": WU("Police Car", tU.h.CAR),
        "F1 Racer": WU("F1 Racer", tU.h.KART),
        Truck: WU("Truck", tU.h.ARMORED_CAR),
        "Monster Truck": WU("Monster Truck", tU.h.OFF_ROADER),
        "Amphibious Buggy": {
          ...WU("Amphibious Buggy", tU.h.OFF_ROADER, {
            YA: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, pU.q)(tU.o.CAR, tU.h.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: WU("Motorcycle", tU.h.KART)
      },
      xU = Object.values(KU).map((UU => UU.meshItemName));

    function LU(UU) {
      for (const uU of aU.d)
        if (KU[uU].meshItemName === UU) return uU;
      return null
    }

    function eU(UU, uU) {
      const FU = UU.validBlockIds;
      if (Array.isArray(FU)) return FU.includes(uU);
      if (uU === dU) return !1;
      if ("solidBlocks" === FU) return !0 !== gU.j[uU].ZK;
      if ("solidBlocksOrFluid" === FU) return !0;
      throw new Error(`Unsupported validBlockIds for ${uU}: ${JSON.stringify(FU)}`)
    }
    const bU = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      qU = {
        "Yellow Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.YELLOW
          }
        },
        "White Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.WHITE
          }
        },
        "Red Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.RED
          }
        },
        "Purple Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.PINK
          }
        },
        "Orange Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.GREEN
          }
        },
        "Gray Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.CYAN
          }
        },
        "Brown Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.BROWN
          }
        },
        "Blue Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.BLUE
          }
        },
        "Black Balloon": {
          ...bU,
          physicsState: {
            type: tU.o.BALLOON,
            tier: tU.d.BLACK
          }
        }
      };

    function CU(UU) {
      var uU;
      return null === UU || void 0 === UU ? null : null !== (uU = qU[UU]) && void 0 !== uU ? uU : null
    }
    const vU = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      iU = {
        "Wood Hang Glider": {
          ...vU,
          physicsState: {
            type: tU.o.GLIDER,
            tier: tU.i.WOOD
          }
        },
        "Iron Hang Glider": {
          ...vU,
          physicsState: {
            type: tU.o.GLIDER,
            tier: tU.i.IRON
          }
        },
        "Gold Hang Glider": {
          ...vU,
          physicsState: {
            type: tU.o.GLIDER,
            tier: tU.i.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...vU,
          physicsState: {
            type: tU.o.GLIDER,
            tier: tU.i.DIAMOND
          }
        }
      };

    function sU(UU) {
      var uU;
      return null === UU || void 0 === UU ? null : null !== (uU = iU[UU]) && void 0 !== uU ? uU : null
    }
    const GU = new Set(Object.values(qU).map((UU => UU.physicsState.type))),
      PU = new Set(Object.values(iU).map((UU => UU.physicsState.type)));

    function hU(UU) {
      return GU.has(UU)
    }

    function EU(UU) {
      return PU.has(UU)
    }

    function yU(UU) {
      return UU === tU.o.DEFAULT || function(UU) {
        return GU.has(UU) || PU.has(UU)
      }(UU)
    }

    function cU(UU) {
      return !yU(UU) && UU !== tU.o.SLEEPING
    }
  },
  8141: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      f: () => aU,
      h: () => NU,
      i: () => gU,
      l: () => dU,
      o: () => tU,
      s: () => nU
    });
    let tU = function(UU) {
        return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
      }({}),
      aU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
      }({}),
      gU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
      }({}),
      pU = function(UU) {
        return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", UU[UU.LIGHT_BLUE = 9] = "LIGHT_BLUE", UU[UU.GREEN = 10] = "GREEN", UU[UU.GRAY = 11] = "GRAY", UU[UU.CYAN = 12] = "CYAN", UU[UU.BROWN = 13] = "BROWN", UU[UU.BLUE = 14] = "BLUE", UU[UU.BLACK = 15] = "BLACK", UU
      }({}),
      nU = function(UU) {
        return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
      }({}),
      NU = function(UU) {
        return UU[UU.KART = 0] = "KART", UU[UU.OFF_ROADER = 1] = "OFF_ROADER", UU[UU.CAR = 2] = "CAR", UU[UU.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", UU[UU.ARMORED_CAR = 4] = "ARMORED_CAR", UU[UU.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", UU[UU.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", UU[UU.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", UU
      }({});
    tU.DEFAULT, tU.BOAT, aU.SPEED, tU.GLIDER, gU.DIAMOND, tU.BALLOON, pU.BLACK, tU.SLEEPING, nU.ROTATION_4, tU.RIDING_MOB, tU.CAR, NU.MOONSTONE_MINING_DRILL, tU.HOVERCRAFT;
    let dU = function(UU) {
      return UU[UU.NORMAL = 0] = "NORMAL", UU[UU.GLIDING = 1] = "GLIDING", UU[UU.FLOATING = 2] = "FLOATING", UU
    }({})
  },
  41561: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      d: () => pU,
      h: () => aU,
      l: () => nU
    });
    var tU = FU(393);
    const aU = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...FU(717).v.map((UU => `${UU} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...tU.j, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      gU = ["Obby RPG"];

    function pU(UU) {
      const uU = UU.indexOf("|");
      return -1 === uU ? {
        item: UU,
        clientPredictedThrower: null
      } : {
        item: UU.slice(0, uU),
        clientPredictedThrower: UU.slice(uU + 1)
      }
    }
    const nU = [...aU, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);