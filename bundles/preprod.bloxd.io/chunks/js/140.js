export const id = 140;
export const ids = [140];
export const modules = {
  39697: (FF, cF, IF) => {
    function KF(FF, cF, IF, KF) {
      return !(IF && !FF.aimable) && (!cF || FF.gun && "head" !== KF)
    }

    function sF(FF) {
      return Math.max(.1 * FF, 1)
    }

    function AF(FF, cF) {
      return !FF && cF
    }
    IF.d(cF, {
      e: () => AF,
      f: () => sF,
      g: () => KF
    })
  },
  39704: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF,
      e: () => uF
    });
    let KF = null;
    const sF = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      AF = {
        crosshairAccuracy: FF => {
          const cF = sF.crosshairAccuracy.at(-1);
          cF ? cF.hook(FF) : KF = FF
        },
        turnDamageIndicators: FF => {
          var cF;
          null === (cF = sF.turnDamageIndicators.at(-1)) || void 0 === cF || cF.hook(FF)
        },
        turnSoundCues: FF => {
          var cF;
          null === (cF = sF.turnSoundCues.at(-1)) || void 0 === cF || cF.hook(FF)
        }
      };

    function uF(FF, cF) {
      const IF = {
          hook: cF
        },
        uF = sF[FF];
      if (uF.push(IF), "crosshairAccuracy" === FF && null !== KF) {
        const FF = KF;
        KF = null, AF.crosshairAccuracy(FF)
      }
      return () => {
        const FF = uF.indexOf(IF); - 1 !== FF && uF.splice(FF, 1)
      }
    }

    function iF() {
      return AF
    }
  },
  36380: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      e: () => sF
    });
    var KF = IF(26);

    function sF(FF, cF) {
      return FF && !cF
    }

    function AF() {
      return sF(KF.c.get("isTouchScreen"), KF.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40804: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => GF,
      h: () => uF
    });
    var KF = IF(11308),
      sF = IF(11284),
      AF = IF(450);
    const uF = {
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
      ...iF("White"),
      ...iF("Orange"),
      ...iF("Magenta"),
      ...iF("Light Blue"),
      ...iF("Yellow"),
      ...iF("Lime"),
      ...iF("Pink"),
      ...iF("Gray"),
      ...iF("Light Gray"),
      ...iF("Cyan"),
      ...iF("Purple"),
      ...iF("Blue"),
      ...iF("Brown"),
      ...iF("Green"),
      ...iF("Red"),
      ...iF("Black"),
      ...iF("Draugr"),
      ...iF("Skull"),
      ...iF("Rainbow"),
      ...bF("Sheep"),
      ...bF("Cow"),
      ...bF("Pig"),
      ...bF("Horse"),
      ...bF("Camel"),
      ...bF("Wolf"),
      ...bF("Deer"),
      ...bF("Wildcat"),
      ...oF("Radar"),
      ...oF("Inactive Radar"),
      ...oF("Active Radar"),
      ...rF("Magenta"),
      ...rF("Light Gray"),
      ...rF("Red"),
      ...rF("White"),
      ...rF("Orange"),
      ...rF("Light Blue"),
      ...rF("Yellow"),
      ...rF("Lime"),
      ...rF("Pink"),
      ...rF("Gray"),
      ...rF("Cyan"),
      ...rF("Purple"),
      ...rF("Blue"),
      ...rF("Brown"),
      ...rF("Green"),
      ...rF("Black"),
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
        const FF = "Lunite Auto Miner";
        return {
          [FF]: {
            positions: [{
              block: FF,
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
          [`${FF}|meta|rot2`]: {
            positions: [{
              block: `${FF}|meta|rot2`,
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
          [`${FF}|meta|rot3`]: {
            positions: [{
              block: `${FF}|meta|rot3`,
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
          [`${FF}|meta|rot4`]: {
            positions: [{
              block: `${FF}|meta|rot4`,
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
        const FF = {
            1: FF => ({
              x: 0,
              z: FF
            }),
            2: FF => ({
              x: FF,
              z: 0
            }),
            3: FF => ({
              x: 0,
              z: -FF
            }),
            4: FF => ({
              x: -FF,
              z: 0
            })
          },
          cF = {};
        for (let IF = 1; IF <= 4; IF++) {
          const sF = 1 === IF ? "" : `|meta|rot${IF}`;
          cF[`${KF.d[0].block}${sF}`] = {
            positions: KF.d.map((cF => {
              let {
                block: KF,
                y: AF,
                z: uF
              } = cF;
              return {
                block: `${KF}${sF}`,
                y: AF,
                ...FF[IF](uF)
              }
            }))
          }
        }
        return cF
      }(),
      ... function() {
        const FF = {};
        for (let cF = 1; cF <= KF.o; cF++) {
          const IF = (0, KF.nc)(cF),
            sF = KF.q[cF - 1],
            AF = [{
              block: IF,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const FF of KF.i)
            for (let cF = 1; cF <= sF; cF++) {
              if ("southwest" === FF && 1 === cF) continue;
              const {
                x: IF,
                z: sF
              } = KF.k[FF];
              AF.push({
                block: (0, KF.jc)(FF, cF),
                x: IF,
                y: cF - 1,
                z: sF
              })
            }
          FF[IF] = {
            positions: AF
          }
        }
        return FF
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

    function iF(FF) {
      return {
        [`${FF} Banner`]: {
          positions: [{
            block: `${FF} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${FF} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${FF} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${FF} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${FF} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${FF} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${FF} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FF} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function bF(FF) {
      const cF = (0, AF.oc)(FF);
      return {
        [cF]: {
          positions: [{
            block: cF,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${cF} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${cF} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${cF} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${cF}|meta|rot2`]: {
          positions: [{
            block: `${cF}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${cF} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${cF} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${cF} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${cF}|meta|rot3`]: {
          positions: [{
            block: `${cF}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${cF} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${cF} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${cF} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${cF}|meta|rot4`]: {
          positions: [{
            block: `${cF}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${cF} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${cF} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${cF} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function oF(FF) {
      const cF = `_${FF} Back`,
        IF = `_${FF} Dish`;
      return {
        [FF]: {
          positions: [{
            block: FF,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: cF,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: IF,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${FF}|meta|rot2`]: {
          positions: [{
            block: `${FF}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${cF}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${IF}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${FF}|meta|rot3`]: {
          positions: [{
            block: `${FF}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${cF}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${IF}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${FF}|meta|rot4`]: {
          positions: [{
            block: `${FF}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${cF}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${IF}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function rF(FF) {
      const cF = `Small ${FF} Pod`;
      return {
        [cF]: {
          positions: [{
            block: cF,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${FF} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${FF} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const kF in uF) {
      for (const FF of uF[kF].positions)
        if (FF.id = sF.g[FF.block].id, kF === FF.block && (0 !== FF.x || 0 !== FF.y || 0 !== FF.z)) throw new Error(`Multiblock "${kF}" has main block "${FF.block}" at non-origin position (${FF.x}, ${FF.y}, ${FF.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      uF[sF.g[kF].id] = uF[kF]
    }
    const GF = {};
    for (const kF in uF)
      for (const {
          block: FF,
          x: cF,
          y: IF,
          z: KF
        }
        of uF[kF].positions) {
        const AF = {
          mainMultiblock: kF,
          compX: cF,
          compY: IF,
          compZ: KF
        };
        GF[FF] = AF, GF[sF.g[FF].id] = AF
      }
  },
  41219: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      f: () => iF
    });
    var KF = IF(11284),
      sF = IF(11345),
      AF = IF(11350);
    const uF = sF.s.map((FF => {
      let {
        dx: cF,
        dz: IF
      } = FF;
      return [cF, 0, IF]
    }));

    function iF(FF) {
      const cF = KF.g[FF];
      return !!cF && FF !== KF.d && !cF.model && !cF.HQ && !1 !== cF.solid && !cF.aB
    }
    class bF {
      constructor(FF) {
        this.model = FF, this.reshapeOffsets = [...uF, [0, -1, 0]]
      }
      handles(FF) {
        const cF = KF.g[FF];
        return (null === cF || void 0 === cF ? void 0 : cF.model) === this.model && void 0 !== cF.attachedTop
      }
      affects(FF) {
        return this.handles(FF) || iF(FF) || (0, AF.B)(KF.g[FF])
      }
      shape(FF, cF, IF, uF, bF) {
        let oF = this.handles(FF(cF, IF + 1, uF)) ? sF.h : 0;
        return sF.s.forEach(((bF, rF) => {
          let {
            dx: GF,
            dz: kF
          } = bF;
          const QF = FF(cF + GF, IF, uF + kF);
          (this.handles(QF) || iF(QF) || function(FF, cF) {
            const IF = KF.g[FF];
            return (0, AF.B)(IF) && (0, AF.t)(IF.meta.rot) === (0 !== sF.s[cF].dx)
          }(QF, rF)) && (oF |= 1 << rF)
        })), (0, KF.k)((0, sF.l)(KF.g[bF].meta.rootName, oF))
      }
    }
  },
  40980: (FF, cF, IF) => {
    function KF(FF, cF) {
      var IF;
      cF || (cF = {});
      const KF = null !== (IF = cF.customAttributes) && void 0 !== IF ? IF : {};
      var sF, AF, uF;
      "Gun" === (null === FF || void 0 === FF ? void 0 : FF.type) && (KF.shotsLeft = null !== (sF = null !== (AF = KF.shotsLeft) && void 0 !== AF ? AF : null === (uF = KF.gunStats) || void 0 === uF ? void 0 : uF.clipSize) && void 0 !== sF ? sF : FF.clipSize);
      if (KF.enchantmentTier && (KF.enchantmentTier = KF.enchantmentTier.toString()), KF.enchantments)
        for (const GF in KF.enchantments) {
          const FF = KF.enchantments[GF];
          if ("number" !== typeof FF) {
            const cF = parseInt(FF);
            isNaN(cF) || cF < 0 ? KF.enchantments[GF] = void 0 : KF.enchantments[GF] = cF > 1e9 ? 1e9 : cF
          }
        }
      if (KF.enchantmentData)
        for (const GF in KF.enchantmentData) {
          const FF = KF.enchantmentData[GF];
          if (!FF) continue;
          if ("object" !== typeof FF) {
            KF.enchantmentData[GF] = void 0;
            continue
          }
          const cF = FF.icon,
            IF = FF.description;
          var iF, bF, oF, rF;
          if ("string" !== typeof cF) KF.enchantmentData[GF].icon = null !== (iF = null === cF || void 0 === cF || null === (bF = cF.toString) || void 0 === bF ? void 0 : bF.call(cF)) && void 0 !== iF ? iF : void 0;
          if ("string" !== typeof IF) KF.enchantmentData[GF].description = null !== (oF = null === IF || void 0 === IF || null === (rF = IF.toString) || void 0 === rF ? void 0 : rF.call(IF)) && void 0 !== oF ? oF : void 0
        }
      return cF.customAttributes = KF, cF
    }
    IF.d(cF, {
      b: () => KF
    })
  },
  41211: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => fF,
      f: () => JF,
      g: () => bF,
      i: () => GF,
      l: () => MF
    });
    var KF = IF(11284),
      sF = IF(11322),
      AF = IF(41219);
    const uF = (0, KF.k)("Noticeboard"),
      iF = (0, KF.k)("Standing Noticeboard|meta|rot4|lrud");

    function bF(FF) {
      return uF <= FF && FF <= iF
    }
    const oF = new Uint8Array(iF - uF + 1);
    for (let eF = uF; eF <= iF; eF++) oF[eF - uF] = (0, sF.q)(KF.g[eF].meta.metaStr);
    const rF = 64,
      GF = rF * rF,
      [kF, QF, YF, zF] = [0, 1, 2, 3];

    function BF(FF) {
      var cF, IF;
      return "string" === typeof(null === FF || void 0 === FF || null === (cF = FF.persisted) || void 0 === cF || null === (IF = cF.shared) || void 0 === IF ? void 0 : IF.text)
    }

    function JF(FF) {
      return BF(FF) && "" !== FF.persisted.shared.text.trim()
    }

    function SF(FF, cF) {
      let [IF, , KF] = cF;
      const [AF, , uF] = sF.y[FF][QF];
      return IF * AF + KF * uF
    }

    function VF(FF, cF, IF) {
      return IF[1] - cF[1] || SF(FF, cF) - SF(FF, IF)
    }

    function tF(FF, cF, IF, AF, iF) {
      var bF;
      let rF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF(cF[0], cF[1], cF[2]);
      if (!(oF[rF - uF] & 1 << IF)) return null;
      const [GF, kF, QF] = sF.y[iF][IF], YF = [cF[0] + GF, cF[1] + kF, cF[2] + QF], zF = FF(YF[0], YF[1], YF[2]), BF = null === (bF = KF.g[zF]) || void 0 === bF ? void 0 : bF.meta;
      return (null === BF || void 0 === BF ? void 0 : BF.rootId) === AF && BF.rot === iF && oF[zF - uF] & 1 << (1 ^ IF) ? YF : null
    }

    function RF(FF, cF, IF, AF) {
      const uF = FF(cF, IF, AF);
      if (!bF(uF)) return null;
      const {
        rootId: iF,
        rot: oF
      } = KF.g[uF].meta, GF = (cF, IF) => {
        let KF = cF,
          sF = 1;
        for (let AF = tF(FF, KF, IF, iF, oF); AF && sF < rF; AF = tF(FF, KF, IF, iF, oF)) KF = AF, sF++;
        return {
          end: KF,
          cells: sF
        }
      }, BF = GF(GF([cF, IF, AF], kF).end, YF).end, JF = GF(BF, QF).cells, [SF, , VF] = sF.y[oF][QF];
      let RF = 1;
      FF: for (; RF < rF; RF++)
        for (let cF = 0; cF < JF; cF++)
          if (!tF(FF, [BF[0] + SF * cF, BF[1] - RF + 1, BF[2] + VF * cF], zF, iF, oF)) break FF;
      return {
        anchor: BF,
        rootId: iF,
        rot: oF,
        width: JF,
        height: RF
      }
    }

    function pF(FF, cF) {
      for (const IF of function(FF) {
          let {
            anchor: cF,
            rot: IF,
            width: KF,
            height: AF
          } = FF;
          const [uF, , iF] = sF.y[IF][QF], bF = [];
          for (let sF = 0; sF < AF; sF++)
            for (let FF = 0; FF < KF; FF++) bF.push([cF[0] + uF * FF, cF[1] - sF, cF[2] + iF * FF]);
          return bF
        }(FF))
        if (BF(cF(IF[0], IF[1], IF[2]))) return IF;
      return null
    }

    function fF(FF, cF, IF, sF, AF) {
      const uF = FF(IF, sF, AF);
      if (!bF(uF)) return null;
      const {
        rootId: iF,
        rot: oF
      } = KF.g[uF].meta, rF = [
        [IF, sF, AF]
      ], kF = new Set([rF[0].join()]);
      let QF = rF[0],
        YF = null;
      for (let KF = 0; KF < rF.length; KF++) {
        const IF = rF[KF];
        if (VF(oF, IF, QF) < 0 && (QF = IF), BF(cF(IF[0], IF[1], IF[2]))) {
          const cF = RF(FF, IF[0], IF[1], IF[2]);
          (!YF || VF(oF, cF.anchor, YF.anchor) < 0) && (YF = cF)
        }
        for (let cF = 0; cF < 4 && rF.length < GF; cF++) {
          const KF = tF(FF, IF, cF, iF, oF);
          KF && !kF.has(KF.join()) && (kF.add(KF.join()), rF.push(KF))
        }
      }
      return YF ??= RF(FF, QF[0], QF[1], QF[2]), {
        cells: rF,
        topLeft: QF,
        rect: YF,
        textCell: pF(YF, cF)
      }
    }

    function MF(FF, cF, IF, uF, iF) {
      if (null !== IF && bF(IF)) {
        const {
          rootName: FF,
          rot: cF
        } = KF.g[IF].meta;
        if (sF.y[cF].some((FF => {
            let [cF, IF, KF] = FF;
            return cF === uF[0] && IF === uF[1] && KF === uF[2]
          }))) return {
          root: FF,
          rot: cF
        }
      }
      const [oF, rF] = sF.j[iF], GF = FF(cF[0] - oF, cF[1], cF[2] - rF);
      return {
        root: (0, AF.f)(GF) ? sF.C : sF.B,
        rot: iF
      }
    }
  },
  40638: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => eF,
      f: () => MF,
      k: () => xF,
      i: () => CF,
      m: () => aF,
      o: () => DF,
      p: () => PF,
      s: () => qF
    });
    var KF = IF(8275),
      sF = IF(40643),
      AF = IF(450);
    const uF = {
        Cu: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(AF.Lc.map((FF => [FF, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(AF.Lc.map((FF => [FF, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      iF = {
        [KF.g.WOOD]: {},
        [KF.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [KF.g.SPEED]: {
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
      bF = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      oF = {
        Cu: 2.5,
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
        steering: bF
      },
      rF = {
        ...bF,
        gripStrength: 5,
        turnRate: 2.2
      },
      GF = {
        Cu: 3,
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
        steering: rF,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function kF(FF, cF) {
      return {
        ...GF,
        speedMultiplier: cF,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: FF
        },
        horizontalBounciness: 0,
        steering: {
          ...rF,
          turnRate: 1.65
        }
      }
    }
    const QF = {
      [KF.k.KART]: {},
      [KF.k.OFF_ROADER]: GF,
      [KF.k.CAR]: {
        Cu: 2.75,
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
          ...bF,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((FF => [FF, .6])))
      },
      [KF.k.GOLD_MINING_DRILL]: kF("Gold Mining Drill", 5),
      [KF.k.IRON_MINING_DRILL]: kF("Iron Mining Drill", 4),
      [KF.k.DIAMOND_MINING_DRILL]: kF("Diamond Mining Drill", 6),
      [KF.k.MOONSTONE_MINING_DRILL]: kF("Moonstone Mining Drill", 7),
      [KF.k.ARMORED_CAR]: {
        Cu: 4.5,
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
          ...bF,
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

    function YF(FF) {
      return {
        model: "cameraDirection",
        maxSpeed: FF,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const zF = {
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
          activeMovementType: KF.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: YF(13)
      },
      BF = {
        [KF.l.WOOD]: {},
        [KF.l.IRON]: {
          airborneMovement: YF(17)
        },
        [KF.l.GOLD]: {
          airborneMovement: YF(21)
        },
        [KF.l.DIAMOND]: {
          airborneMovement: YF(25)
        }
      },
      JF = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...VF("Red"),
        airborneMode: {
          activeMovementType: KF.m.FLOATING,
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
      SF = {
        [KF.d.YELLOW]: VF("Yellow"),
        [KF.d.WHITE]: VF("White"),
        [KF.d.RED]: VF("Red"),
        [KF.d.PURPLE]: VF("Purple"),
        [KF.d.PINK]: VF("Pink"),
        [KF.d.ORANGE]: VF("Orange"),
        [KF.d.MAGENTA]: VF("Magenta"),
        [KF.d.LIME]: VF("Lime"),
        [KF.d.LIGHT_GRAY]: VF("Light Gray"),
        [KF.d.LIGHT_BLUE]: VF("Light Blue"),
        [KF.d.GREEN]: VF("Green"),
        [KF.d.GRAY]: VF("Gray"),
        [KF.d.CYAN]: VF("Cyan"),
        [KF.d.BROWN]: VF("Brown"),
        [KF.d.BLUE]: VF("Blue"),
        [KF.d.BLACK]: VF("Black")
      };

    function VF(FF) {
      return {
        effect: {
          name: "Floating",
          icon: `${FF} Balloon`,
          duration: 16e3
        }
      }
    }
    const tF = {
      [KF.p.ROTATION_1]: {
        fixedHeading: 0
      },
      [KF.p.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [KF.p.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [KF.p.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var RF = IF(11284),
      pF = function(FF) {
        return FF[FF.Unset = 0] = "Unset", FF[FF.Off = 1] = "Off", FF[FF.On = 2] = "On", FF
      }(pF || {});
    class fF {
      constructor(FF, cF) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...sF.i,
          ...FF
        };
        const IF = {};
        for (const sF in cF) {
          const FF = Number(sF);
          IF[FF] = {
            ...this.baseSettings,
            ...cF[FF]
          }
        }
        this.tierSettings = {
          ...IF
        };
        const KF = {},
          AF = {};
        for (const sF in this.baseSettings) {
          const FF = this.baseSettings[sF];
          if ("number" !== typeof FF) continue;
          let cF = FF,
            IF = FF;
          for (const KF in this.tierSettings) {
            const FF = this.tierSettings[KF][sF];
            "number" === typeof FF && (FF > IF && (IF = FF), FF < cF && (cF = FF))
          }
          KF[sF] = cF, AF[sF] = IF
        }
        this.minSettings = {
          ...KF
        }, this.maxSettings = {
          ...AF
        };
        const uF = this.buildTierLookups((FF => FF.speedMultiplierByBlock), MF),
          iF = this.buildTierLookups((FF => FF.canAutoStepByBlock), eF);
        this.baseBlockLookups = {
          speedMultiplier: uF.base,
          canAutoStep: iF.base
        };
        const bF = {};
        for (const sF in this.tierSettings) {
          const FF = Number(sF);
          bF[FF] = {
            speedMultiplier: uF.tiers[FF],
            canAutoStep: iF.tiers[FF]
          }
        }
        this.tierBlockLookups = bF
      }
      getAllSettingsForTier(FF) {
        return null === FF ? this.baseSettings : this.tierSettings[FF]
      }
      getBlockLookupsForTier(FF) {
        return null === FF ? this.baseBlockLookups : this.tierBlockLookups[FF]
      }
      getMinSetting(FF) {
        return this.minSettings[FF]
      }
      getMaxSetting(FF) {
        return this.maxSettings[FF]
      }
      buildTierLookups(FF, cF) {
        const IF = FF(this.baseSettings),
          KF = cF(IF),
          sF = {};
        for (const AF in this.tierSettings) {
          const uF = Number(AF),
            iF = FF(this.tierSettings[uF]);
          sF[uF] = iF === IF ? KF : cF(iF)
        }
        return {
          base: KF,
          tiers: sF
        }
      }
    }

    function MF(FF) {
      return (0, AF.Pc)(FF) ? null : (0, AF.hb)(RF.n, (cF => {
        var IF;
        return null !== (IF = FF[(0, RF.f)(cF)]) && void 0 !== IF ? IF : 1
      }), Float64Array)
    }

    function eF(FF) {
      return (0, AF.Pc)(FF) ? null : (0, AF.hb)(RF.n, (cF => {
        const IF = FF[(0, RF.f)(cF)];
        return void 0 === IF ? pF.Unset : IF ? pF.On : pF.Off
      }), Uint8Array)
    }

    function DF(FF, cF, IF) {
      if (FF) {
        let IF = !1;
        for (let KF = 0; KF < cF.length; KF++) {
          const sF = FF[cF[KF]];
          if (sF === pF.On) return !0;
          sF === pF.Off && (IF = !0)
        }
        if (IF) return !1
      }
      return IF
    }
    const LF = {
      [KF.n.DEFAULT]: new fF(sF.i, {}),
      [KF.n.BOAT]: new fF(uF, iF),
      [KF.n.GLIDER]: new fF(zF, BF),
      [KF.n.BALLOON]: new fF(JF, SF),
      [KF.n.SLEEPING]: new fF({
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
      }, tF),
      [KF.n.RIDING_MOB]: new fF({
        Cu: 1,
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
      [KF.n.CAR]: new fF(oF, QF),
      [KF.n.HOVERCRAFT]: new fF({
        Cu: .5,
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

    function CF(FF) {
      return LF[FF]
    }

    function xF(FF, cF) {
      return LF[FF].getAllSettingsForTier(cF)
    }

    function* aF() {
      for (const FF in LF) {
        const cF = Number(FF);
        yield cF
      }
    }

    function qF(FF, cF, IF) {
      const KF = cF ? FF.fluidSpeedMultiplier : IF ? FF.landSpeedMultiplier : FF.airSpeedMultiplier;
      return FF.speedMultiplier * KF
    }

    function PF(FF, cF, IF) {
      return null !== FF.fixedHeading ? FF.fixedHeading : FF.steering ? cF : IF
    }
  },
  40652: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(462),
      sF = IF.n(KF),
      AF = IF(2240);
    let uF;
    var iF, bF, oF, rF, GF, kF, QF, YF, zF;
    const BF = [1, "b", 0, 202, 3, 9, 5, 104, 6, "d", 8, 255, "length", 225, 11, 4, "undefined", void 0, "c", 116, 63, "fromCodePoint", 7, 12, "push", 84, 2, 172, 115, 180, 201, "a", 91, "e", 8191, 88, 13, 14, 21, "i", "f", 90, 40, 102, 103, null, 98, 99, 100, 101, 105, 106, 107, 117, 245, 25, 110, 178, !1, 127, 128, "ek", 224, 129, "h", 68, 229, 86, 93, 83, 213, 176, 27, 120, 174, "g", "on"];

    function JF(...FF) {
      return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = function(...FF) {
        for (CF(FF[BF[12]] = BF[0], FF[BF[0]] = 'fFTBQMGYdScArmiWhlX>Vt1~:<qxL%wOC`NPj9=g,U7R$*bID3JZo()H_k{KsEzpna!};#yv[0@^82/|?4u&.5+]"6e', FF[BF[1]] = "" + (FF[BF[2]] || ""), FF[BF[4]] = FF[BF[1]].length, FF[BF[9]] = [], FF[BF[7]] = BF[2], FF[BF[8]] = BF[2], FF[BF[6]] = -BF[0]), FF[BF[3]] = BF[2]; FF[BF[3]] < FF[BF[4]]; FF[BF[3]]++)
          if (FF[BF[5]] = FF[BF[0]].indexOf(FF[BF[1]][FF[BF[3]]]), FF[BF[5]] !== -BF[0])
            if (FF[BF[6]] < BF[2]) FF[BF[6]] = FF[BF[5]];
            else {
              CF(FF[BF[6]] += FF[BF[5]] * BF[32], FF[BF[7]] |= FF[BF[6]] << FF[BF[8]], FF[BF[8]] += (FF[BF[6]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
              do {
                CF(FF[BF[9]].push(FF[BF[7]] & BF[11]), FF[BF[7]] >>= BF[10], FF[BF[8]] -= BF[10])
              } while (FF[BF[8]] > BF[22]);
              FF[BF[6]] = -BF[0]
            } return FF[BF[6]] > -BF[0] && FF[BF[9]].push((FF[BF[7]] | FF[BF[6]] << FF[BF[8]]) & BF[11]), SF(FF[BF[9]])
      }(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
    }

    function SF(...FF) {
      return FF[BF[12]] = BF[0], typeof rF !== BF[16] && rF ? (new rF).decode(new GF(FF[BF[2]])) : typeof kF !== BF[16] && kF ? kF.from(FF[BF[2]]).toString("utf-8") : zF(FF[BF[2]])
    }

    function VF() {}
    CF(iF = {}, bF = ["Bp<C;(6|,{]jth%~WR,0]k0ZZsedEj6PO,fGm&/okV#?+T", "HV?G%?7Xnr,8~JK7GF", "HS^(l=*#us.(fBI,pD{Cc+I>vm<", ")V)OD;SF", "gVdwmk#F", '3VGYj_ool)p_rIr=Ps/Y.&"b})9#hIv9hk0d', "&9H8ZZurXs%#]i#=L9qZQ[_XN)OKRTF77,<Gg5(Y2z)0zuxP:b_S_.`UIXJ", "jk@ZVz]~M", "j;2@Z^L?M>tGg{d", "Pk]3=;A^}>!tjxFjv)G`|4e:t)a?,hN9f!)O</X?KaAukh[=vf", "aldS3_{X_l*8*98qnlqx^=cbnrm~[W9:u0<ZH{f", "1b@%Gz|UnkzYgiw:vf", "]DT26kKF", "v)%8=3ZYxi`:OT}X)NEYN5zrDXv0&KXL", "+aN^C0HPWsnPe#s~OR:wc4RI*z3_.WqU$zF)YNLd[V01as^q40NZw", "Ms$cY(0YB>a!b9UOF3q^Zy0#@iE2Sh(,]agoV", "IVm@Sk_wwp$Oaj6~,%4)jEG7xlYE6s$>4<mY", '"*Eog^n+dV', "0D;v?=[bGm", "bzNZ=0q@?XJXEj`lx9r%L/,,&rixkhf7#L+om#*P@KfGmjc", 'Jad/u*"b={il:K|q{zFZI{#YFr7', "`Rd)N5GX}k1V{EGX?*{Zhzh+,{1NF[+L", "P%o2rJX:ci>^Xi>U:S|L+#j:]V^(X4Tlj)2O.v`URK*L$Id", "XsI3#|x(4k+})<6~JGZd", "y)d/m#8N8KJ?=<Q=,~tYo_5UZr.}+3q%J9A[,_xUPS#?Uh;lmbF", "Mp8(v@@Xy{!y|yc=?_?0y@Wmwp,?}K1,bSr%./TX^AZK/3)U;9Cw~8;:|(/yf", '.y:/zN(FNpWH{4x~"f', ")Soc<&kmeiNahWM>[)vS`/3>Wp(0Au+,(*HQ]J7o?pa!RiyOg;GYl4XT", "7ZSZHyLT%i4MF", 'Iq,w]k1{^VH?8KmgS;EO"JEP@VMNw9gO1qpQ{[QXXSI:;B', "9q8qSj4k&sx:<QFXZZ8Jop)bSVzLfvEP()F", "B!9cm&${TSWwZi&,", "=%#@~oF(u)ed6?M<gD[SG(;;Tr}PoB", "/a8(a|:w5)#??:CXcRQ2R9PPDts?Dh/qlrA%d@oT", "oaC3b{gkvmcB0s]Urp4Gu`mUZsPDc46hHk@2X4HFF)zK~u,>>C=8M(f", "3r:Gy#nwPkmwS[~N%@Wo73D{&Sh[F", "Ms>C$yM46aH0a[k~))8Op.lF", "/K+LLoRm4Xj|CK_PVk/L|4tmaW<{W=w%kvT", "7kpGB[PYj>k2lMw%4O`G", "^_u(SzubV>*cs&f~=l~QN33U~mw|sjg>VCeZFs(F_aiHym1Px;B", "qWyOf{qjDrF[HiAq8ibQ", "M%?Sv|f7qVHO:I~N_SP[x,>PvmYhPqG9`~]QHp*#9m4F#Q+h^Olx}@nGJs3?F", 'vaqC$;jrR_Fu3hnj"B&MU^Hm9>', "N)SGw5KI<{Q|V[{LY~@C7^/bY", "dQE@Xzub,lzpH=ox0a~`@8=XSz{i{#L~alT", '%~=Qu`R5"{ub.&Y>DS+OYs{,miq{9h>,0~B', "PW,3hjfXY", "f,McuzPI6iEY.WQRc3/OZg){O!x:=3GXg%B", "[OZ%q=|ps_LzF", "vzaZEDfwdaTuhvLw^iT", "AX(@Hy;b^AN", 't,v8;H.b_aKX$K[=LNCGAkN@gm?jDxv:Sb^(>4lU"l(', "Mvf`).]%.)42z=>URveCGjS<Saw#[KV,uDFxP?t>Li", 'balwck5Y[lN|9mf~!l!CQ(Jb"mu<Fjm>aStY0DXT', 'w~lx447::{Y^3E^>FSTZtJ=jdH%#R{E~}lJdvz7{4X1|.s"NiXh`<', ".a9Q?kDw)>FI8B/,&*o%|v|Y0{|1}uw7Yv=8Es2FeaVV/<]Lyl+Q2*$T", "iQ|8Y4Tn<lQ~CBhxvB9@3^ho7z|1z<:PP@OQz@NwJWi9F", "Yk8q9;pF", "@ZQMx5nw8z+bkQGOsil^/8q+DX", "tqF/hz0m_VJA3Dr=9)2@E(+b8_UDO=4,#;DS@zEIlp<mF", "c;BC>z1:o>/p~u1Ly0%c`PZ5OpOHxiGOn~`^`3[XKdu3F", "ui4)>z^|#>S;TqkPaDeMj^}U0{5JVxd>iR8M$?vkP)L[f", "uDjO*PI5MmupJ9HP=)=SS4!Xjn$O?Pi,&y,^P,`UYmN", ":;XxY45PRaq:2sy<ibqZG(V:RV,L.K,=jqHSX&3I5naL8vG<R;gQbEpF", "A,~07yjjlrD_CIHN3O5@Az/,>sbK|ig=~ZcxNPVd_ant*hW", "}O}%4oGwLaIPpyA<Y;5vmH2|OtmNgqlg0BT", "GP[);@WUXSayXT#=)vm@Sz+@G", "sS|oB@M>xz_LEj^qMRx[n|>>Si", "sS!CL&S(Nr3", 'U;]S>K"?C!S9"PElQpACY47T', "O~eZKb(UDSglBJ8>bvdZ$E/bukkYlhSO1kUG2D?bB", ".g^(@sibnku}W=Rg2f", "i9fSz(ZUhsyL_xBOHvyS", '&0mc8DQ{Dt"@CIG', "Z*OwdN6UM))8X4!:BsN2xPs?fr(o_B}X~W</:", "B)*LOKcdRKr[|iy9Zr_)1JyXF)_<`[%~+<.%##oXIs)Yd&zl7RB", "{zI)a4;G4p!Kymfw3)K@Tb@rqlThu3>Nn;Kcx)EPo>xD}=8gG@3Z.vvF", "w@>%9KJT!p8?7<7<n91L@J}#fs,", "kl!C([7?G", '~W0)"=QX:lP|#[w:mQwO]KbT', "n982,pDwGmu2sD_P_B.(K(o;`pL|Ox#<vG8@B@aZymhZFD)Uw)/Of{bT", "9qeCd4Rp<lw|b<]%VsUC[D1T6VVm(h*gnG#qpbZF", "Ak)O!j6k|X>[g&T:Q)#q]`MF", "Xq;q&=7T", "!Z=O24VT", "UIdbroVj", "31a<n:xt", "EY{u", "`iauOVd", "E1&W", "O50%Pg*", "eZw)BOd@", "VZ!|t~d@", "ZZ#)", "eZaM3yX@", "JZ&OdOR@", "E}aMp1i@", 'v6"MR', "eZaMdOR@", 'E}w)Vr"@', "XY$.v~e@", "rE$vv1X@", "gAxv>Me@", "bA~OMsR@", "|}Mu<a5@", "?Y!|]rR@", "v[~OPM`+", ",==v^", "KZw)", "#ZauD", "Y6?vK", "|q9Awi7@", "xPf%^", "eZaM3yxD!", "]dh#ju9r!", "66m%ZuDs!", "?YAvHWB@", "v%A.K~*", "?YAv^1V@", "E}$vpO6+", "|}2vGrq@", "K[~OPM*", "?YAv^1nKbD", "vPdMI1xDOC", "jlA.ZuDs!", "u!YxtUj+", "{6^a", ".[tU", "!iPq", "1}tU", "<nLJp", "Efhq", ")nGa", "&P2.", 'tZ"M1sY@', '/4gQ@o_"', "${b2ick:", "[cq8b|yy", "+8Q)7,n@", "VdgOssd@", "2%U.", "{Yf%", "b6Av{a5@", "xuU.", 'V6UvyO"@', "6[fH6rB@", ">bR)rsR@", "95g&Gr*", "1|Wcp%)L", "CY;O<)7b", "5F;R", "uMH+jgHL", "jqwOX4Mb", "PcIu:YX", "mJe6a4nb", "hq;OTV=b", "U2P;Uc;H", '"FwRvWK', "G<gFC`)L", "4w@zX", "WA~OMsR@", "V6Uv2M:@"]), CF(oF = function(...FF) {
      CF(FF[BF[12]] = BF[2], FF[-BF[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], FF[BF[13]] = BF[17], FF[BF[9]] = []);
      try {
        CF(FF[BF[13]] = Object, FF[BF[9]][BF[24]]("".__proto__.constructor.name))
      } catch (bF) {}
      FF: for (FF[BF[4]] = BF[2]; FF[BF[4]] < FF[-BF[14]][BF[12]]; FF[BF[4]]++) try {
        for (FF[BF[13]] = FF[-BF[14]][FF[BF[4]]](), FF[BF[15]] = BF[2]; FF[BF[15]] < FF[BF[9]][BF[12]]; FF[BF[15]]++)
          if (typeof FF[BF[13]][FF[BF[9]][FF[BF[15]]]] === BF[16]) continue FF;
        return FF[BF[13]]
      } catch (bF) {}
      return FF[BF[13]] || this
    }() || {}, rF = oF.TextDecoder, GF = oF.Uint8Array, kF = oF.zG, QF = oF.String || String, YF = oF.Array || Array, zF = function(...FF) {
      return CF(FF[BF[12]] = BF[2], FF[BF[1]] = new YF(BF[60]), FF[BF[18]] = QF[BF[21]] || QF.fromCharCode, FF[BF[9]] = []),
        function(...cF) {
          for (CF(cF[BF[12]] = BF[0], cF[BF[0]] = BF[17], cF[-BF[19]] = BF[17], cF[BF[18]] = cF[BF[2]][BF[12]], FF[BF[9]][BF[12]] = BF[2]), cF[BF[15]] = BF[2]; cF[BF[15]] < cF[BF[18]];) CF(cF[-BF[19]] = cF[BF[2]][cF[BF[15]]++], cF[-BF[19]] <= BF[59] ? cF[BF[0]] = cF[-BF[19]] : cF[-BF[19]] <= 223 ? cF[BF[0]] = (31 & cF[-BF[19]]) << BF[8] | cF[BF[2]][cF[BF[15]]++] & BF[20] : cF[-BF[19]] <= 239 ? cF[BF[0]] = (15 & cF[-BF[19]]) << BF[23] | (cF[BF[2]][cF[BF[15]]++] & BF[20]) << BF[8] | cF[BF[2]][cF[BF[15]]++] & BF[20] : QF[BF[21]] ? cF[BF[0]] = (cF[-BF[19]] & BF[22]) << 18 | (cF[BF[2]][cF[BF[15]]++] & BF[20]) << BF[23] | (cF[BF[2]][cF[BF[15]]++] & BF[20]) << BF[8] | cF[BF[2]][cF[BF[15]]++] & BF[20] : (cF[BF[0]] = BF[20], cF[BF[15]] += BF[4]), FF[BF[9]][BF[24]](FF[BF[1]][cF[BF[0]]] || (FF[BF[1]][cF[BF[0]]] = FF[BF[18]](cF[BF[0]]))));
          return FF[BF[9]].join("")
        }
    }()), JF(BF[69]) in VF && function(...FF) {
      CF(FF[BF[12]] = BF[2], FF[BF[28]] = function(...FF) {
        for (CF(FF[BF[12]] = BF[0], FF[BF[25]] = FF[BF[2]].length, FF[BF[26]] = [], FF[BF[3]] = BF[2]), FF[BF[15]] = BF[2]; FF[BF[15]] < FF[BF[25]]; FF[BF[15]]++) FF[BF[26]].push(FF[BF[15]] !== BF[2] && FF[BF[2]][FF[BF[15]]] > FF[BF[2]][FF[BF[15]] - BF[0]] ? FF[BF[26]][FF[BF[15]] - BF[0]] + BF[0] : BF[0]);
        for (FF[BF[27]] = FF[BF[25]] - BF[0]; FF[BF[27]] >= BF[2]; FF[BF[27]]--) FF[BF[27]] !== FF[BF[25]] - BF[0] && FF[BF[2]][FF[BF[27]]] > FF[BF[2]][FF[BF[27]] + BF[0]] && (FF[BF[26]][FF[BF[27]]] = Math.max(FF[BF[26]][FF[BF[27]]], FF[BF[26]][FF[BF[27]] + BF[0]] + BF[0])), FF[BF[3]] += FF[BF[26]][FF[BF[27]]];
        return FF[BF[3]]
      }, console.log(FF[BF[28]]))
    }();
    const tF = sF()[JF(BF[25])](),
      RF = sF()[JF(BF[25])](),
      pF = sF()[JF(BF[25])](),
      fF = sF()[JF(BF[25])](),
      MF = sF()[JF(BF[25])](),
      eF = sF()[JF(BF[25])](),
      DF = sF()[JF(BF[25])](),
      LF = (...FF) => {
        function cF(...FF) {
          return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = function(...FF) {
            for (CF(FF[BF[12]] = BF[0], FF[BF[31]] = 'djtGFhPzuiW"8%C!|]cSB&v7peAE=$Ow<@x623s?TM~1NoqnI.>a#5b)QKy+,(_*`^X4:U}VZ/Y;g9L[RJH{m0Dflrk', FF[BF[1]] = "" + (FF[BF[2]] || ""), FF[BF[30]] = FF[BF[1]].length, FF[BF[38]] = [], FF[BF[33]] = BF[2], FF[BF[8]] = BF[2], FF[BF[22]] = -BF[0]), FF[-BF[29]] = BF[2]; FF[-BF[29]] < FF[BF[30]]; FF[-BF[29]]++)
              if (FF[BF[5]] = FF[BF[31]].indexOf(FF[BF[1]][FF[-BF[29]]]), FF[BF[5]] !== -BF[0])
                if (FF[BF[22]] < BF[2]) FF[BF[22]] = FF[BF[5]];
                else {
                  CF(FF[BF[22]] += FF[BF[5]] * BF[32], FF[BF[33]] |= FF[BF[22]] << FF[BF[8]], FF[BF[8]] += (FF[BF[22]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                  do {
                    CF(FF[BF[38]].push(FF[BF[33]] & BF[11]), FF[BF[33]] >>= BF[10], FF[BF[8]] -= BF[10])
                  } while (FF[BF[8]] > BF[22]);
                  FF[BF[22]] = -BF[0]
                } return FF[BF[22]] > -BF[0] && FF[BF[38]].push((FF[BF[33]] | FF[BF[22]] << FF[BF[8]]) & BF[11]), SF(FF[BF[38]])
          }(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
        }
        FF[BF[12]] = BF[4], cF(85) in VF && function(...FF) {
          FF[BF[12]] = BF[2]
        }();
        const IF = eF;
        return sF()[cF(BF[67]) + cF(87)](IF, FF[BF[26]]), sF()[cF(BF[35])](FF[BF[2]], IF, sF()[cF(89)](IF, FF[BF[0]]))
      };

    function CF() {
      CF = function() {}
    }
    uF = (...FF) => {
      function cF(FF) {
        return typeof iF[FF] === BF[16] ? iF[FF] = function(...FF) {
          for (CF(FF[BF[12]] = BF[0], FF[BF[31]] = '*+@=8#!4.%)TdjJZBCeD"wIt:^YxR3K&v]5?VbX;}GS6<E7{nziA/Qq|_[L2PF>lfoc$aWg~0Hu`OM1mrs,UhyN(kp9', FF[BF[26]] = "" + (FF[BF[2]] || ""), FF[BF[18]] = FF[BF[26]].length, FF[BF[9]] = [], FF[BF[6]] = BF[2], FF[BF[40]] = BF[2], FF[BF[22]] = -BF[0]), FF[BF[10]] = BF[2]; FF[BF[10]] < FF[BF[18]]; FF[BF[10]]++)
            if (FF[BF[39]] = FF[BF[31]].indexOf(FF[BF[26]][FF[BF[10]]]), FF[BF[39]] !== -BF[0])
              if (FF[BF[22]] < BF[2]) FF[BF[22]] = FF[BF[39]];
              else {
                CF(FF[BF[22]] += FF[BF[39]] * BF[32], FF[BF[6]] |= FF[BF[22]] << FF[BF[40]], FF[BF[40]] += (FF[BF[22]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                do {
                  CF(FF[BF[9]].push(FF[BF[6]] & BF[11]), FF[BF[6]] >>= BF[10], FF[BF[40]] -= BF[10])
                } while (FF[BF[40]] > BF[22]);
                FF[BF[22]] = -BF[0]
              } return FF[BF[22]] > -BF[0] && FF[BF[9]].push((FF[BF[6]] | FF[BF[22]] << FF[BF[40]]) & BF[11]), SF(FF[BF[9]])
        }(bF[FF]) : iF[FF]
      }
      FF[BF[12]] = BF[10];
      const IF = FF[BF[2]][cF(BF[41])][cF(BF[32]) + cF(92) + cF(BF[68])](FF[BF[0]]);
      FF[BF[42]] = FF[BF[2]][cF(BF[41])][cF(94) + cF(95) + cF(96) + cF(97)](IF);
      const KF = FF[BF[42]] === BF[45] ? FF[BF[2]][cF(BF[41])][cF(BF[46]) + cF(BF[47]) + cF(BF[48]) + cF(BF[49])](FF[BF[0]], cF(BF[43]) + cF(BF[44]) + cF(BF[7]) + BF[33]) : FF[BF[42]][cF(BF[43]) + cF(BF[44]) + cF(BF[7]) + BF[33]],
        uF = FF[BF[42]] === BF[45] ? FF[BF[2]][cF(BF[41])][cF(BF[46]) + cF(BF[47]) + cF(BF[48]) + cF(BF[49])](FF[BF[0]], cF(BF[50]) + cF(BF[51]) + cF(BF[52])) : FF[BF[42]][cF(BF[50]) + cF(BF[51]) + cF(BF[52])];
      CF(sF()[cF(108)](tF, BF[2], BF[2], FF[BF[6]]), sF().tB(tF, tF, sF()[cF(109)], FF[BF[4]].heading), sF()[cF(BF[56])](DF, FF[BF[15]].TB), DF[BF[0]] = BF[2]);
      const oF = FF[BF[26]][cF(111) + cF(112)]();
      if (CF(FF[BF[42]] = FF[BF[2]][cF(BF[41])][cF(113) + cF(114) + cF(BF[28]) + "s"](IF), FF[BF[62]] = FF[BF[42]] === BF[45] ? FF[BF[2]][cF(BF[41])][cF(BF[46]) + cF(BF[47]) + cF(BF[48]) + cF(BF[49])](FF[BF[0]], cF(BF[19]) + cF(BF[53])) : FF[BF[42]][cF(BF[19]) + cF(BF[53])]), !oF && sF()[BF[61]](DF) && (FF[BF[42]] === BF[45] ? FF[BF[2]][cF(BF[41])][cF(BF[46]) + cF(BF[47]) + cF(BF[48]) + cF(BF[49])](FF[BF[0]], cF(118) + cF(119) + cF(BF[73]) + cF(121)) : FF[BF[42]][cF(122) + cF(123) + cF(124)])) {
        function YF(...FF) {
          for (CF(FF[BF[12]] = BF[0], FF[BF[31]] = '9EYHfOQDaUqsnu3[5]l<8Pr.yJ}!=)+{xwk4:pWK*"Xi|Md1j#%/bhA?gz~^60FItvN2Z(LoBR7G_&cC;@Tem,V$>S`', FF[BF[1]] = "" + (FF[BF[2]] || ""), FF[BF[19]] = FF[BF[1]].length, FF[BF[15]] = [], FF[BF[33]] = BF[2], FF[-BF[55]] = BF[2], FF[BF[22]] = -BF[0]), FF[BF[10]] = BF[2]; FF[BF[10]] < FF[BF[19]]; FF[BF[10]]++)
            if (FF[-BF[54]] = FF[BF[31]].indexOf(FF[BF[1]][FF[BF[10]]]), FF[-BF[54]] !== -BF[0])
              if (FF[BF[22]] < BF[2]) FF[BF[22]] = FF[-BF[54]];
              else {
                CF(FF[BF[22]] += FF[-BF[54]] * BF[32], FF[BF[33]] |= FF[BF[22]] << FF[-BF[55]], FF[-BF[55]] += (FF[BF[22]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                do {
                  CF(FF[BF[15]].push(FF[BF[33]] & BF[11]), FF[BF[33]] >>= BF[10], FF[-BF[55]] -= BF[10])
                } while (FF[-BF[55]] > BF[22]);
                FF[BF[22]] = -BF[0]
              } return FF[BF[22]] > -BF[0] && FF[BF[15]].push((FF[BF[33]] | FF[BF[22]] << FF[-BF[55]]) & BF[11]), SF(FF[BF[15]])
        }

        function zF(FF) {
          return typeof iF[FF] === BF[16] ? iF[FF] = YF(bF[FF]) : iF[FF]
        }

        function JF(...FF) {
          CF(FF[BF[12]] = BF[2], FF[BF[1]] = function(...cF) {
            return CF(cF[BF[12]] = BF[0], cF[BF[0]] = []), (cF[BF[2]] === BF[0] || cF[BF[2]] >= BF[15]) && FF[BF[0]](cF[BF[0]], [], cF[BF[2]], BF[2]), cF[BF[0]]
          }, FF[BF[0]] = function(...cF) {
            for (cF[BF[12]] = BF[15], cF[BF[56]] = cF[BF[4]]; cF[BF[56]] < cF[BF[26]]; cF[BF[56]]++) {
              if (cF[BF[0]].length !== cF[BF[56]]) return;
              for (cF[BF[1]] = BF[2]; cF[BF[1]] < cF[BF[26]]; cF[BF[1]]++) FF[-BF[57]](cF[BF[0]], [cF[BF[56]], cF[BF[1]]]) && (CF(cF[BF[0]].push([cF[BF[56]], cF[BF[1]]]), FF[BF[0]](cF[BF[2]], cF[BF[0]], cF[BF[26]], cF[BF[56]] + BF[0])), cF[BF[0]].length === cF[BF[26]] && cF[BF[2]].push(FF[BF[33]](cF[BF[0]])), cF[BF[0]].pop())
            }
          }, FF[BF[33]] = function(...FF) {
            for (CF(FF[BF[12]] = BF[0], FF[BF[31]] = [], FF[-BF[3]] = FF[BF[2]].length), FF[-BF[5]] = BF[2]; FF[-BF[5]] < FF[-BF[3]]; FF[-BF[5]]++)
              for (FF[BF[31]][FF[-BF[5]]] = "", FF[BF[15]] = BF[2]; FF[BF[15]] < FF[-BF[3]]; FF[BF[15]]++) FF[BF[31]][FF[-BF[5]]] += FF[BF[2]][FF[-BF[5]]][BF[0]] === FF[BF[15]] ? "Q" : ".";
            return FF[BF[31]]
          }, FF[-BF[57]] = function(...FF) {
            for (CF(FF[BF[12]] = BF[26], FF[BF[31]] = FF[BF[2]].length), FF[BF[1]] = BF[2]; FF[BF[1]] < FF[BF[31]]; FF[BF[1]]++) {
              if (FF[BF[2]][FF[BF[1]]][BF[2]] === FF[BF[0]][BF[2]] || FF[BF[2]][FF[BF[1]]][BF[0]] === FF[BF[0]][BF[0]]) return BF[58];
              if (Math.abs((FF[BF[2]][FF[BF[1]]][BF[2]] - FF[BF[0]][BF[2]]) / (FF[BF[2]][FF[BF[1]]][BF[0]] - FF[BF[0]][BF[0]])) === BF[0]) return BF[58]
            }
            return !0
          }, console.log(FF[BF[1]]))
        }
        cF(125) + "7" in VF && JF(), CF(LF(RF, tF, DF), LF(pF, DF, tF), sF()[zF(126)](fF, DF, pF));
        const eF = sF()[zF(BF[59])](DF),
          xF = sF()[zF(BF[60])](tF, DF) / FF[BF[6]] / eF,
          aF = Math[zF(BF[63])](xF, BF[2]) + BF[0];
        if (FF[BF[6]] * FF[BF[6]] < sF()[BF[61]](pF)) {
          function qF(FF) {
            var cF, IF, KF, sF, AF, uF, iF;
            for (CF(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = BF[2], AF = BF[2], uF = -BF[0]), iF = BF[2]; iF < IF; iF++) {
              var bF = '&lDfALUSCqJFZd}nI~4i(+B<PuyWp^@ko[aNHX.)jE>16{vh!:GOV,%75mb#x/];c2=8K"_st0TY9g3wz$RQM*r?|`e'.indexOf(cF[iF]);
              if (bF !== -BF[0])
                if (uF < BF[2]) uF = bF;
                else {
                  CF(uF += bF * BF[32], sF |= uF << AF, AF += (uF & BF[34]) > BF[35] ? BF[36] : BF[37]);
                  do {
                    CF(KF.push(sF & BF[11]), sF >>= BF[10], AF -= BF[10])
                  } while (AF > BF[22]);
                  uF = -BF[0]
                }
            }
            return uF > -BF[0] && KF.push((sF | uF << AF) & BF[11]), SF(KF)
          }

          function PF(...FF) {
            return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = qF(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
          }
          sF()[PF(130)](tF, tF, pF, aF)
        }
        CF(FF[BF[62]] = (0, AF.w)(FF[BF[62]], 1, Math[zF(BF[63])](BF[0], Math[zF(131)](BF[2], -xF, BF[0] - eF / FF[BF[6]]))), sF()[zF(132)](tF, tF, fF))
      }
      const rF = MF;
      if (CF(sF()[cF(133)](rF, tF, DF), rF[BF[0]] = BF[2], FF[-BF[8]] = sF()[cF(134)](rF)), !oF) {
        function TF(...FF) {
          for (CF(FF[BF[12]] = BF[0], FF[BF[0]] = 'u":*9I4CKUWj1?b)vNkZz[5OHF0(BSriqwP6slR{T78XGtmY,2J^p!%_<&fhgE~/eDx>;.dcLyo`3Q@+}$=MA|Van]#', FF[BF[26]] = "" + (FF[BF[2]] || ""), FF[BF[4]] = FF[BF[26]].length, FF[BF[9]] = [], FF[BF[6]] = BF[2], FF[BF[40]] = BF[2], FF[BF[22]] = -BF[0]), FF[BF[64]] = BF[2]; FF[BF[64]] < FF[BF[4]]; FF[BF[64]]++)
            if (FF[BF[39]] = FF[BF[0]].indexOf(FF[BF[26]][FF[BF[64]]]), FF[BF[39]] !== -BF[0])
              if (FF[BF[22]] < BF[2]) FF[BF[22]] = FF[BF[39]];
              else {
                CF(FF[BF[22]] += FF[BF[39]] * BF[32], FF[BF[6]] |= FF[BF[22]] << FF[BF[40]], FF[BF[40]] += (FF[BF[22]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                do {
                  CF(FF[BF[9]].push(FF[BF[6]] & BF[11]), FF[BF[6]] >>= BF[10], FF[BF[40]] -= BF[10])
                } while (FF[BF[40]] > BF[22]);
                FF[BF[22]] = -BF[0]
              } return FF[BF[22]] > -BF[0] && FF[BF[9]].push((FF[BF[6]] | FF[BF[22]] << FF[BF[40]]) & BF[11]), SF(FF[BF[9]])
        }

        function dF(FF) {
          return typeof iF[FF] === BF[16] ? iF[FF] = TF(bF[FF]) : iF[FF]
        }

        function XF(...FF) {
          FF[BF[12]] = BF[2];
          const cF = require("path"),
            {
              version: IF
            } = require("../../package"),
            {
              version: KF
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: sF
            } = require("@redacted/components/package"),
            {
              sdkVersion: AF
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), cF.resolve(__dirname, dF(136) + function(...FF) {
            return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = function(...FF) {
              for (CF(FF[BF[12]] = BF[0], FF[BF[65]] = 'ey,6!;u/.cXwtGAp1a+o*(g&B`CSfImz8#_:OLZH)d{972[j}sUJD?$b<i=T>Yx]Pn@q~"|%5kWEhv4K0lRFM3NrQV^', FF[BF[37]] = "" + (FF[BF[2]] || ""), FF[BF[4]] = FF[BF[37]].length, FF[BF[15]] = [], FF[BF[6]] = BF[2], FF[-BF[28]] = BF[2], FF[BF[22]] = -BF[0]), FF[BF[10]] = BF[2]; FF[BF[10]] < FF[BF[4]]; FF[BF[10]]++)
                if (FF[BF[5]] = FF[BF[65]].indexOf(FF[BF[37]][FF[BF[10]]]), FF[BF[5]] !== -BF[0])
                  if (FF[BF[22]] < BF[2]) FF[BF[22]] = FF[BF[5]];
                  else {
                    CF(FF[BF[22]] += FF[BF[5]] * BF[32], FF[BF[6]] |= FF[BF[22]] << FF[-BF[28]], FF[-BF[28]] += (FF[BF[22]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                    do {
                      CF(FF[BF[15]].push(FF[BF[6]] & BF[11]), FF[BF[6]] >>= BF[10], FF[-BF[28]] -= BF[10])
                    } while (FF[-BF[28]] > BF[22]);
                    FF[BF[22]] = -BF[0]
                  } return FF[BF[22]] > -BF[0] && FF[BF[15]].push((FF[BF[6]] | FF[BF[22]] << FF[-BF[28]]) & BF[11]), SF(FF[BF[15]])
            }(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
          }(137) + "js")
        }
        dF(135) + "o" in VF && XF(), FF[-BF[8]] *= FF[BF[62]]
      }
      const GF = FF[BF[8]][cF(138) + cF(139) + cF(140)],
        kF = GF ? Math[cF(141)](GF, FF[-BF[8]]) : FF[-BF[8]];
      sF()[cF(142) + cF(143)](rF, rF);
      const QF = FF[BF[22]] !== BF[45] && void 0 !== FF[BF[22]] ? FF[BF[22]] : FF[BF[8]][cF(144) + cF(145) + cF(146) + cF(147)];
      if (kF > BF[2]) {
        function yF(...FF) {
          for (CF(FF[BF[12]] = BF[0], FF[-BF[30]] = 'KLbkUS+GRF6i^epJEHDf=]@>dXq8cmvzO(ajC3ns7oBY}N<#%).w!hM1Z:TQP&|5"ruxlt2W/_~0AV4*g$?;{`y9,I[', FF[BF[66]] = "" + (FF[BF[2]] || ""), FF[BF[4]] = FF[BF[66]].length, FF[BF[9]] = [], FF[BF[6]] = BF[2], FF[BF[8]] = BF[2], FF[BF[67]] = -BF[0]), FF[BF[10]] = BF[2]; FF[BF[10]] < FF[BF[4]]; FF[BF[10]]++)
            if (FF[BF[5]] = FF[-BF[30]].indexOf(FF[BF[66]][FF[BF[10]]]), FF[BF[5]] !== -BF[0])
              if (FF[BF[67]] < BF[2]) FF[BF[67]] = FF[BF[5]];
              else {
                CF(FF[BF[67]] += FF[BF[5]] * BF[32], FF[BF[6]] |= FF[BF[67]] << FF[BF[8]], FF[BF[8]] += (FF[BF[67]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                do {
                  CF(FF[BF[9]].push(FF[BF[6]] & BF[11]), FF[BF[6]] >>= BF[10], FF[BF[8]] -= BF[10])
                } while (FF[BF[8]] > BF[22]);
                FF[BF[67]] = -BF[0]
              } return FF[BF[67]] > -BF[0] && FF[BF[9]].push((FF[BF[6]] | FF[BF[67]] << FF[BF[8]]) & BF[11]), SF(FF[BF[9]])
        }

        function lF(...FF) {
          return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = yF(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
        }

        function HF(...FF) {
          FF[BF[12]] = BF[2]
        }
        lF(148) + "1" in VF && HF();
        let OF = FF[BF[26]][lF(149) + lF(150)] * QF;
        if (!oF) {
          function hF(...FF) {
            for (CF(FF[BF[12]] = BF[0], FF[BF[0]] = 'X#D1d=fC*Lu^lg`i"JF>];vb3UmHI8k2$)+BKc(sZRq7{ejaSV/<W46oz_0w5hP!E.9~pQyMG&xA|%tr:Y[@}T,n?ON', FF[BF[68]] = "" + (FF[BF[2]] || ""), FF[-BF[71]] = FF[BF[68]].length, FF[-BF[69]] = [], FF[BF[6]] = BF[2], FF[BF[40]] = BF[2], FF[-BF[72]] = -BF[0]), FF[-BF[70]] = BF[2]; FF[-BF[70]] < FF[-BF[71]]; FF[-BF[70]]++)
              if (FF[BF[5]] = FF[BF[0]].indexOf(FF[BF[68]][FF[-BF[70]]]), FF[BF[5]] !== -BF[0])
                if (FF[-BF[72]] < BF[2]) FF[-BF[72]] = FF[BF[5]];
                else {
                  CF(FF[-BF[72]] += FF[BF[5]] * BF[32], FF[BF[6]] |= FF[-BF[72]] << FF[BF[40]], FF[BF[40]] += (FF[-BF[72]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                  do {
                    CF(FF[-BF[69]].push(FF[BF[6]] & BF[11]), FF[BF[6]] >>= BF[10], FF[BF[40]] -= BF[10])
                  } while (FF[BF[40]] > BF[22]);
                  FF[-BF[72]] = -BF[0]
                } return FF[-BF[72]] > -BF[0] && FF[-BF[69]].push((FF[BF[6]] | FF[-BF[72]] << FF[BF[40]]) & BF[11]), SF(FF[-BF[69]])
          }

          function mF(...FF) {
            return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = hF(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
          }

          function nF(...FF) {
            FF[BF[12]] = BF[2]
          }
          lF(151) + "F" in VF && nF(), OF *= FF[BF[26]][lF(152) + mF(153)]
        }
        let UF = FF[BF[26]][lF(154) + lF(155) + "ss"] * kF;
        if (kF < .3) {
          function ZF(...FF) {
            for (CF(FF[BF[12]] = BF[0], FF[-BF[74]] = '8HXBh^i;Tr,W49[JgS5>:M=R/62#.sw3lb]VEUmze*tnQ(`cax<y~G+pvNkuLO7@0!AK$DPC{?&_IqdfZF%1}Y)"o|j', FF[BF[26]] = "" + (FF[BF[2]] || ""), FF[BF[18]] = FF[BF[26]].length, FF[BF[73]] = [], FF[BF[33]] = BF[2], FF[BF[40]] = BF[2], FF[BF[75]] = -BF[0]), FF[BF[10]] = BF[2]; FF[BF[10]] < FF[BF[18]]; FF[BF[10]]++)
              if (FF[BF[39]] = FF[-BF[74]].indexOf(FF[BF[26]][FF[BF[10]]]), FF[BF[39]] !== -BF[0])
                if (FF[BF[75]] < BF[2]) FF[BF[75]] = FF[BF[39]];
                else {
                  CF(FF[BF[75]] += FF[BF[39]] * BF[32], FF[BF[33]] |= FF[BF[75]] << FF[BF[40]], FF[BF[40]] += (FF[BF[75]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
                  do {
                    CF(FF[BF[73]].push(FF[BF[33]] & BF[11]), FF[BF[33]] >>= BF[10], FF[BF[40]] -= BF[10])
                  } while (FF[BF[40]] > BF[22]);
                  FF[BF[75]] = -BF[0]
                } return FF[BF[75]] > -BF[0] && FF[BF[73]].push((FF[BF[33]] | FF[BF[75]] << FF[BF[40]]) & BF[11]), SF(FF[BF[73]])
          }

          function jF(...FF) {
            return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = ZF(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
          }

          function NF(...FF) {
            CF(FF[BF[12]] = BF[2], FF[BF[31]] = function(...FF) {
              for (CF(FF[BF[12]] = BF[0], FF[BF[31]] = FF[BF[2]].length, FF[BF[26]] = [], FF[BF[18]] = BF[2], FF[BF[70]] = BF[2], FF[BF[2]].sort(((FF, cF) => FF - cF))), FF[BF[33]] = BF[2]; FF[BF[33]] < FF[BF[31]]; FF[BF[33]]++)
                if (!(FF[BF[33]] > BF[2] && FF[BF[2]][FF[BF[33]]] === FF[BF[2]][FF[BF[33]] - BF[0]]))
                  for (CF(FF[BF[18]] = FF[BF[33]] + BF[0], FF[BF[70]] = FF[BF[31]] - BF[0]); FF[BF[18]] < FF[BF[70]];)
                    if (FF[BF[2]][FF[BF[33]]] + FF[BF[2]][FF[BF[18]]] + FF[BF[2]][FF[BF[70]]] < BF[2]) FF[BF[18]]++;
                    else if (FF[BF[2]][FF[BF[33]]] + FF[BF[2]][FF[BF[18]]] + FF[BF[2]][FF[BF[70]]] > BF[2]) FF[BF[70]]--;
              else {
                for (FF[BF[26]].push([FF[BF[2]][FF[BF[33]]], FF[BF[2]][FF[BF[18]]], FF[BF[2]][FF[BF[70]]]]); FF[BF[18]] < FF[BF[70]] && FF[BF[2]][FF[BF[18]]] === FF[BF[2]][FF[BF[18]] + BF[0]];) FF[BF[18]]++;
                for (; FF[BF[18]] < FF[BF[70]] && FF[BF[2]][FF[BF[70]]] === FF[BF[2]][FF[BF[70]] - BF[0]];) FF[BF[70]]--;
                CF(FF[BF[18]]++, FF[BF[70]]--)
              }
              return FF[BF[26]]
            }, console.log(FF[BF[31]]))
          }
          jF(156) + "K" in VF && NF(), UF *= kF
        }
        OF > UF && (OF = UF), CF(sF()[lF(157)](rF, rF, OF), FF[BF[15]][lF(158) + lF(159)](rF))
      }
      FF[BF[15]][cF(160) + BF[76]] = FF[BF[26]][cF(161) + cF(BF[44]) + BF[76]] * (oF ? KF : uF)
    }
  },
  40643: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      i: () => iF
    });
    var KF = IF(40652),
      sF = IF(2240);
    const AF = 2,
      uF = 1,
      iF = {
        Cu: 1,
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

    function bF(FF, cF, IF, iF, bF, oF, rF) {
      if (bF.speed) return (0, KF.b)(cF, IF, iF, bF, oF, rF, FF), void(bF.ticksToReachMaxIdleFriction = AF);
      const GF = iF.isOnGround(),
        kF = cF.bloxd.getSyncedClientOptions(cF.bloxd.getPlayerReader(IF)),
        QF = null === kF ? cF.bloxd.getClientPredictedOption(IF, "groundFrictionScale") : kF.groundFrictionScale,
        YF = null === kF ? cF.bloxd.getClientPredictedOption(IF, "airFrictionScale") : kF.airFrictionScale,
        zF = GF ? QF : YF,
        BF = Math.max(uF, zF),
        JF = bF.ticksToReachMaxIdleFriction / AF,
        SF = (0, sF.w)(BF, zF, JF);
      oF.friction = FF.standingFriction * ((null === kF ? cF.bloxd.getClientPredictedOption(IF, "airMomentumConservation") : kF.airMomentumConservation) ? SF : zF), bF.ticksToReachMaxIdleFriction > 0 && bF.ticksToReachMaxIdleFriction--
    }
  },
  41202: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => VF,
      g: () => pF,
      i: () => eF,
      m: () => DF,
      n: () => BF,
      p: () => QF,
      s: () => zF,
      v: () => LF,
      x: () => CF,
      z: () => YF
    });
    var KF = IF(8275),
      sF = IF(40029),
      AF = IF(11284),
      uF = IF(40638);
    const iF = (0, AF.k)("Water"),
      bF = (0, AF.k)("Lava"),
      oF = (0, AF.k)("Air"),
      rF = {
        physicsState: {
          type: KF.n.CAR,
          tier: KF.k.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      GF = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function kF(FF, cF, IF) {
      return {
        meshItemName: `INTERNAL_MESH_${FF}`,
        physicsState: {
          type: KF.n.CAR,
          tier: cF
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
            icon: FF
          },
          ...IF
        }
      }
    }
    const QF = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: KF.n.BOAT,
            tier: KF.g.WOOD
          },
          validBlockIds: [iF, bF],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: KF.n.BOAT,
            tier: KF.g.OBSIDIAN
          },
          validBlockIds: [iF, bF],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: KF.n.BOAT,
            tier: KF.g.SPEED
          },
          validBlockIds: [iF],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: KF.n.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...rF,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: KF.n.CAR,
            tier: KF.k.OFF_ROADER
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
          ...GF,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: KF.n.CAR,
            tier: KF.k.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...GF,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: KF.n.CAR,
            tier: KF.k.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...GF,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: KF.n.CAR,
            tier: KF.k.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...GF,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: KF.n.CAR,
            tier: KF.k.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: KF.n.CAR,
            tier: KF.k.ARMORED_CAR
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
            type: KF.n.CAR,
            tier: KF.k.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": kF("City Mini", KF.k.CAR),
        "Muscle Car": kF("Muscle Car", KF.k.CAR),
        "Police Car": kF("Police Car", KF.k.CAR),
        "F1 Racer": kF("F1 Racer", KF.k.KART),
        Truck: kF("Truck", KF.k.ARMORED_CAR),
        "Monster Truck": kF("Monster Truck", KF.k.OFF_ROADER),
        "Amphibious Buggy": {
          ...kF("Amphibious Buggy", KF.k.OFF_ROADER, {
            Cu: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, uF.k)(KF.n.CAR, KF.k.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: kF("Motorcycle", KF.k.KART)
      },
      YF = Object.values(QF).map((FF => FF.meshItemName));

    function zF(FF) {
      for (const cF of sF.d)
        if (QF[cF].meshItemName === FF) return cF;
      return null
    }

    function BF(FF, cF) {
      const IF = FF.validBlockIds;
      if (Array.isArray(IF)) return IF.includes(cF);
      if (cF === oF) return !1;
      if ("solidBlocks" === IF) return !0 !== AF.g[cF].HQ;
      if ("solidBlocksOrFluid" === IF) return !0;
      throw new Error(`Unsupported validBlockIds for ${cF}: ${JSON.stringify(IF)}`)
    }
    const JF = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      SF = {
        "Yellow Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.YELLOW
          }
        },
        "White Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.WHITE
          }
        },
        "Red Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.RED
          }
        },
        "Purple Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.PINK
          }
        },
        "Orange Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.GREEN
          }
        },
        "Gray Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.CYAN
          }
        },
        "Brown Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.BROWN
          }
        },
        "Blue Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.BLUE
          }
        },
        "Black Balloon": {
          ...JF,
          physicsState: {
            type: KF.n.BALLOON,
            tier: KF.d.BLACK
          }
        }
      };

    function VF(FF) {
      var cF;
      return null === FF || void 0 === FF ? null : null !== (cF = SF[FF]) && void 0 !== cF ? cF : null
    }
    const tF = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      RF = {
        "Wood Hang Glider": {
          ...tF,
          physicsState: {
            type: KF.n.GLIDER,
            tier: KF.l.WOOD
          }
        },
        "Iron Hang Glider": {
          ...tF,
          physicsState: {
            type: KF.n.GLIDER,
            tier: KF.l.IRON
          }
        },
        "Gold Hang Glider": {
          ...tF,
          physicsState: {
            type: KF.n.GLIDER,
            tier: KF.l.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...tF,
          physicsState: {
            type: KF.n.GLIDER,
            tier: KF.l.DIAMOND
          }
        }
      };

    function pF(FF) {
      var cF;
      return null === FF || void 0 === FF ? null : null !== (cF = RF[FF]) && void 0 !== cF ? cF : null
    }
    const fF = new Set(Object.values(SF).map((FF => FF.physicsState.type))),
      MF = new Set(Object.values(RF).map((FF => FF.physicsState.type)));

    function eF(FF) {
      return fF.has(FF)
    }

    function DF(FF) {
      return MF.has(FF)
    }

    function LF(FF) {
      return FF === KF.n.DEFAULT || function(FF) {
        return fF.has(FF) || MF.has(FF)
      }(FF)
    }

    function CF(FF) {
      return !LF(FF) && FF !== KF.n.SLEEPING
    }
  },
  8275: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      g: () => sF,
      k: () => bF,
      l: () => AF,
      m: () => oF,
      n: () => KF,
      p: () => iF
    });
    let KF = function(FF) {
        return FF[FF.DEFAULT = 0] = "DEFAULT", FF[FF.BOAT = 1] = "BOAT", FF[FF.GLIDER = 2] = "GLIDER", FF[FF.BALLOON = 3] = "BALLOON", FF[FF.SLEEPING = 4] = "SLEEPING", FF[FF.RIDING_MOB = 5] = "RIDING_MOB", FF[FF.CAR = 6] = "CAR", FF[FF.HOVERCRAFT = 7] = "HOVERCRAFT", FF
      }({}),
      sF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.OBSIDIAN = 1] = "OBSIDIAN", FF[FF.SPEED = 2] = "SPEED", FF
      }({}),
      AF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.IRON = 1] = "IRON", FF[FF.GOLD = 2] = "GOLD", FF[FF.DIAMOND = 3] = "DIAMOND", FF
      }({}),
      uF = function(FF) {
        return FF[FF.YELLOW = 0] = "YELLOW", FF[FF.WHITE = 1] = "WHITE", FF[FF.RED = 2] = "RED", FF[FF.PURPLE = 3] = "PURPLE", FF[FF.PINK = 4] = "PINK", FF[FF.ORANGE = 5] = "ORANGE", FF[FF.MAGENTA = 6] = "MAGENTA", FF[FF.LIME = 7] = "LIME", FF[FF.LIGHT_GRAY = 8] = "LIGHT_GRAY", FF[FF.LIGHT_BLUE = 9] = "LIGHT_BLUE", FF[FF.GREEN = 10] = "GREEN", FF[FF.GRAY = 11] = "GRAY", FF[FF.CYAN = 12] = "CYAN", FF[FF.BROWN = 13] = "BROWN", FF[FF.BLUE = 14] = "BLUE", FF[FF.BLACK = 15] = "BLACK", FF
      }({}),
      iF = function(FF) {
        return FF[FF.ROTATION_1 = 0] = "ROTATION_1", FF[FF.ROTATION_2 = 1] = "ROTATION_2", FF[FF.ROTATION_3 = 2] = "ROTATION_3", FF[FF.ROTATION_4 = 3] = "ROTATION_4", FF
      }({}),
      bF = function(FF) {
        return FF[FF.KART = 0] = "KART", FF[FF.OFF_ROADER = 1] = "OFF_ROADER", FF[FF.CAR = 2] = "CAR", FF[FF.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", FF[FF.ARMORED_CAR = 4] = "ARMORED_CAR", FF[FF.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", FF[FF.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", FF[FF.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", FF
      }({});
    KF.DEFAULT, KF.BOAT, sF.SPEED, KF.GLIDER, AF.DIAMOND, KF.BALLOON, uF.BLACK, KF.SLEEPING, iF.ROTATION_4, KF.RIDING_MOB, KF.CAR, bF.MOONSTONE_MINING_DRILL, KF.HOVERCRAFT;
    let oF = function(FF) {
      return FF[FF.NORMAL = 0] = "NORMAL", FF[FF.GLIDING = 1] = "GLIDING", FF[FF.FLOATING = 2] = "FLOATING", FF
    }({})
  },
  41221: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      g: () => uF,
      k: () => sF,
      n: () => iF
    });
    var KF = IF(455);
    const sF = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...IF(736).q.map((FF => `${FF} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...KF.j, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      AF = ["Obby RPG"];

    function uF(FF) {
      const cF = FF.indexOf("|");
      return -1 === cF ? {
        item: FF,
        clientPredictedThrower: null
      } : {
        item: FF.slice(0, cF),
        clientPredictedThrower: FF.slice(cF + 1)
      }
    }
    const iF = [...sF, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);