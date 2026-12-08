export const id = 146;
export const ids = [146];
export const modules = {
  40528: (PP, JP, RP) => {
    function AP(PP, JP, RP, AP) {
      return !(RP && !PP.aimable) && (!JP || PP.gun && "head" !== AP)
    }

    function fP(PP) {
      return Math.max(.1 * PP, 1)
    }

    function sP(PP, JP) {
      return !PP && JP
    }
    RP.d(JP, {
      c: () => sP,
      d: () => fP,
      h: () => AP
    })
  },
  40535: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => SP
    });
    let AP = null;
    const fP = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      sP = {
        crosshairAccuracy: PP => {
          const JP = fP.crosshairAccuracy.at(-1);
          JP ? JP.hook(PP) : AP = PP
        },
        turnDamageIndicators: PP => {
          var JP;
          null === (JP = fP.turnDamageIndicators.at(-1)) || void 0 === JP || JP.hook(PP)
        },
        turnSoundCues: PP => {
          var JP;
          null === (JP = fP.turnSoundCues.at(-1)) || void 0 === JP || JP.hook(PP)
        }
      };

    function SP(PP, JP) {
      const RP = {
          hook: JP
        },
        SP = fP[PP];
      if (SP.push(RP), "crosshairAccuracy" === PP && null !== AP) {
        const PP = AP;
        AP = null, sP.crosshairAccuracy(PP)
      }
      return () => {
        const PP = SP.indexOf(RP); - 1 !== PP && SP.splice(PP, 1)
      }
    }

    function GP() {
      return sP
    }
  },
  37037: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      g: () => fP
    });
    var AP = RP(16);

    function fP(PP, JP) {
      return PP && !JP
    }

    function sP() {
      return fP(AP.e.get("isTouchScreen"), AP.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41751: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP,
      e: () => SP
    });
    var AP = RP(11667),
      fP = RP(11649),
      sP = RP(457);
    const SP = {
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
      ...GP("White"),
      ...GP("Orange"),
      ...GP("Magenta"),
      ...GP("Light Blue"),
      ...GP("Yellow"),
      ...GP("Lime"),
      ...GP("Pink"),
      ...GP("Gray"),
      ...GP("Light Gray"),
      ...GP("Cyan"),
      ...GP("Purple"),
      ...GP("Blue"),
      ...GP("Brown"),
      ...GP("Green"),
      ...GP("Red"),
      ...GP("Black"),
      ...GP("Draugr"),
      ...GP("Skull"),
      ...GP("Rainbow"),
      ...lP("Sheep"),
      ...lP("Cow"),
      ...lP("Pig"),
      ...lP("Horse"),
      ...lP("Camel"),
      ...lP("Wolf"),
      ...lP("Deer"),
      ...lP("Wildcat"),
      ...wP("Radar"),
      ...wP("Inactive Radar"),
      ...wP("Active Radar"),
      ...IP("Magenta"),
      ...IP("Light Gray"),
      ...IP("Red"),
      ...IP("White"),
      ...IP("Orange"),
      ...IP("Light Blue"),
      ...IP("Yellow"),
      ...IP("Lime"),
      ...IP("Pink"),
      ...IP("Gray"),
      ...IP("Cyan"),
      ...IP("Purple"),
      ...IP("Blue"),
      ...IP("Brown"),
      ...IP("Green"),
      ...IP("Black"),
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
        const PP = "Lunite Auto Miner";
        return {
          [PP]: {
            positions: [{
              block: PP,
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
          [`${PP}|meta|rot2`]: {
            positions: [{
              block: `${PP}|meta|rot2`,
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
          [`${PP}|meta|rot3`]: {
            positions: [{
              block: `${PP}|meta|rot3`,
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
          [`${PP}|meta|rot4`]: {
            positions: [{
              block: `${PP}|meta|rot4`,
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
        const PP = {
            1: PP => ({
              x: 0,
              z: PP
            }),
            2: PP => ({
              x: PP,
              z: 0
            }),
            3: PP => ({
              x: 0,
              z: -PP
            }),
            4: PP => ({
              x: -PP,
              z: 0
            })
          },
          JP = {};
        for (let RP = 1; RP <= 4; RP++) {
          const fP = 1 === RP ? "" : `|meta|rot${RP}`;
          JP[`${AP.e[0].block}${fP}`] = {
            positions: AP.e.map((JP => {
              let {
                block: AP,
                y: sP,
                z: SP
              } = JP;
              return {
                block: `${AP}${fP}`,
                y: sP,
                ...PP[RP](SP)
              }
            }))
          }
        }
        return JP
      }(),
      ... function() {
        const PP = {};
        for (let JP = 1; JP <= AP.k; JP++) {
          const RP = (0, AP.lc)(JP),
            fP = AP.o[JP - 1],
            sP = [{
              block: RP,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const PP of AP.h)
            for (let JP = 1; JP <= fP; JP++) {
              if ("southwest" === PP && 1 === JP) continue;
              const {
                x: RP,
                z: fP
              } = AP.i[PP];
              sP.push({
                block: (0, AP.kc)(PP, JP),
                x: RP,
                y: JP - 1,
                z: fP
              })
            }
          PP[RP] = {
            positions: sP
          }
        }
        return PP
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

    function GP(PP) {
      return {
        [`${PP} Banner`]: {
          positions: [{
            block: `${PP} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${PP} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${PP} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${PP} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${PP} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${PP} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${PP} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${PP} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${PP} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${PP} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${PP} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${PP} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${PP} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${PP} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function lP(PP) {
      const JP = (0, sP.mc)(PP);
      return {
        [JP]: {
          positions: [{
            block: JP,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JP} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JP} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${JP} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${JP}|meta|rot2`]: {
          positions: [{
            block: `${JP}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JP} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JP} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${JP} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${JP}|meta|rot3`]: {
          positions: [{
            block: `${JP}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JP} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JP} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${JP} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${JP}|meta|rot4`]: {
          positions: [{
            block: `${JP}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JP} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JP} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${JP} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function wP(PP) {
      const JP = `_${PP} Back`,
        RP = `_${PP} Dish`;
      return {
        [PP]: {
          positions: [{
            block: PP,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: JP,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: RP,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${PP}|meta|rot2`]: {
          positions: [{
            block: `${PP}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${JP}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${RP}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${PP}|meta|rot3`]: {
          positions: [{
            block: `${PP}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${JP}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${RP}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${PP}|meta|rot4`]: {
          positions: [{
            block: `${PP}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${JP}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${RP}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function IP(PP) {
      const JP = `Small ${PP} Pod`;
      return {
        [JP]: {
          positions: [{
            block: JP,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${PP} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${PP} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const jP in SP) {
      for (const PP of SP[jP].positions)
        if (PP.id = fP.f[PP.block].id, jP === PP.block && (0 !== PP.x || 0 !== PP.y || 0 !== PP.z)) throw new Error(`Multiblock "${jP}" has main block "${PP.block}" at non-origin position (${PP.x}, ${PP.y}, ${PP.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      SP[fP.f[jP].id] = SP[jP]
    }
    const gP = {};
    for (const jP in SP)
      for (const {
          block: PP,
          x: JP,
          y: RP,
          z: AP
        }
        of SP[jP].positions) {
        const sP = {
          mainMultiblock: jP,
          compX: JP,
          compY: RP,
          compZ: AP
        };
        gP[PP] = sP, gP[fP.f[PP].id] = sP
      }
  },
  42157: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      g: () => GP
    });
    var AP = RP(11649),
      fP = RP(11696),
      sP = RP(11703);
    const SP = fP.s.map((PP => {
      let {
        dx: JP,
        dz: RP
      } = PP;
      return [JP, 0, RP]
    }));

    function GP(PP) {
      const JP = AP.f[PP];
      return !!JP && PP !== AP.c && !JP.model && !JP.Tv && !1 !== JP.solid && !JP.Tp
    }
    class lP {
      constructor(PP) {
        this.model = PP, this.reshapeOffsets = [...SP, [0, -1, 0]]
      }
      handles(PP) {
        const JP = AP.f[PP];
        return (null === JP || void 0 === JP ? void 0 : JP.model) === this.model && void 0 !== JP.attachedTop
      }
      affects(PP) {
        return this.handles(PP) || GP(PP) || (0, sP.v)(AP.f[PP])
      }
      shape(PP, JP, RP, SP, lP) {
        let wP = this.handles(PP(JP, RP + 1, SP)) ? fP.i : 0;
        return fP.s.forEach(((lP, IP) => {
          let {
            dx: gP,
            dz: jP
          } = lP;
          const vP = PP(JP + gP, RP, SP + jP);
          (this.handles(vP) || GP(vP) || function(PP, JP) {
            const RP = AP.f[PP];
            return (0, sP.v)(RP) && (0, sP.q)(RP.meta.rot) === (0 !== fP.s[JP].dx)
          }(vP, IP)) && (wP |= 1 << IP)
        })), (0, AP.h)((0, fP.m)(AP.f[lP].meta.rootName, wP))
      }
    }
  },
  41932: (PP, JP, RP) => {
    function AP(PP, JP) {
      var RP;
      JP || (JP = {});
      const AP = null !== (RP = JP.customAttributes) && void 0 !== RP ? RP : {};
      var fP, sP, SP;
      "Gun" === (null === PP || void 0 === PP ? void 0 : PP.type) && (AP.shotsLeft = null !== (fP = null !== (sP = AP.shotsLeft) && void 0 !== sP ? sP : null === (SP = AP.gunStats) || void 0 === SP ? void 0 : SP.clipSize) && void 0 !== fP ? fP : PP.clipSize);
      if (AP.enchantmentTier && (AP.enchantmentTier = AP.enchantmentTier.toString()), AP.enchantments)
        for (const gP in AP.enchantments) {
          const PP = AP.enchantments[gP];
          if ("number" !== typeof PP) {
            const JP = parseInt(PP);
            isNaN(JP) || JP < 0 ? AP.enchantments[gP] = void 0 : AP.enchantments[gP] = JP > 1e9 ? 1e9 : JP
          }
        }
      if (AP.enchantmentData)
        for (const gP in AP.enchantmentData) {
          const PP = AP.enchantmentData[gP];
          if (!PP) continue;
          if ("object" !== typeof PP) {
            AP.enchantmentData[gP] = void 0;
            continue
          }
          const JP = PP.icon,
            RP = PP.description;
          var GP, lP, wP, IP;
          if ("string" !== typeof JP) AP.enchantmentData[gP].icon = null !== (GP = null === JP || void 0 === JP || null === (lP = JP.toString) || void 0 === lP ? void 0 : lP.call(JP)) && void 0 !== GP ? GP : void 0;
          if ("string" !== typeof RP) AP.enchantmentData[gP].description = null !== (wP = null === RP || void 0 === RP || null === (IP = RP.toString) || void 0 === IP ? void 0 : IP.call(RP)) && void 0 !== wP ? wP : void 0
        }
      return JP.customAttributes = AP, JP
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  42154: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => TP,
      e: () => xP,
      g: () => lP,
      h: () => gP,
      k: () => hP
    });
    var AP = RP(11649),
      fP = RP(11681),
      sP = RP(42157);
    const SP = (0, AP.h)("Noticeboard"),
      GP = (0, AP.h)("Standing Noticeboard|meta|rot4|lrud");

    function lP(PP) {
      return SP <= PP && PP <= GP
    }
    const wP = new Uint8Array(GP - SP + 1);
    for (let aP = SP; aP <= GP; aP++) wP[aP - SP] = (0, fP.p)(AP.f[aP].meta.metaStr);
    const IP = 64,
      gP = IP * IP,
      [jP, vP, yP, zP] = [0, 1, 2, 3];

    function pP(PP) {
      var JP, RP;
      return "string" === typeof(null === PP || void 0 === PP || null === (JP = PP.persisted) || void 0 === JP || null === (RP = JP.shared) || void 0 === RP ? void 0 : RP.text)
    }

    function xP(PP) {
      return pP(PP) && "" !== PP.persisted.shared.text.trim()
    }

    function LP(PP, JP) {
      let [RP, , AP] = JP;
      const [sP, , SP] = fP.u[PP][vP];
      return RP * sP + AP * SP
    }

    function HP(PP, JP, RP) {
      return RP[1] - JP[1] || LP(PP, JP) - LP(PP, RP)
    }

    function ZP(PP, JP, RP, sP, GP) {
      var lP;
      let IP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : PP(JP[0], JP[1], JP[2]);
      if (!(wP[IP - SP] & 1 << RP)) return null;
      const [gP, jP, vP] = fP.u[GP][RP], yP = [JP[0] + gP, JP[1] + jP, JP[2] + vP], zP = PP(yP[0], yP[1], yP[2]), pP = null === (lP = AP.f[zP]) || void 0 === lP ? void 0 : lP.meta;
      return (null === pP || void 0 === pP ? void 0 : pP.rootId) === sP && pP.rot === GP && wP[zP - SP] & 1 << (1 ^ RP) ? yP : null
    }

    function nP(PP, JP, RP, sP) {
      const SP = PP(JP, RP, sP);
      if (!lP(SP)) return null;
      const {
        rootId: GP,
        rot: wP
      } = AP.f[SP].meta, gP = (JP, RP) => {
        let AP = JP,
          fP = 1;
        for (let sP = ZP(PP, AP, RP, GP, wP); sP && fP < IP; sP = ZP(PP, AP, RP, GP, wP)) AP = sP, fP++;
        return {
          end: AP,
          cells: fP
        }
      }, pP = gP(gP([JP, RP, sP], jP).end, yP).end, xP = gP(pP, vP).cells, [LP, , HP] = fP.u[wP][vP];
      let nP = 1;
      PP: for (; nP < IP; nP++)
        for (let JP = 0; JP < xP; JP++)
          if (!ZP(PP, [pP[0] + LP * JP, pP[1] - nP + 1, pP[2] + HP * JP], zP, GP, wP)) break PP;
      return {
        anchor: pP,
        rootId: GP,
        rot: wP,
        width: xP,
        height: nP
      }
    }

    function DP(PP, JP) {
      for (const RP of function(PP) {
          let {
            anchor: JP,
            rot: RP,
            width: AP,
            height: sP
          } = PP;
          const [SP, , GP] = fP.u[RP][vP], lP = [];
          for (let fP = 0; fP < sP; fP++)
            for (let PP = 0; PP < AP; PP++) lP.push([JP[0] + SP * PP, JP[1] - fP, JP[2] + GP * PP]);
          return lP
        }(PP))
        if (pP(JP(RP[0], RP[1], RP[2]))) return RP;
      return null
    }

    function TP(PP, JP, RP, fP, sP) {
      const SP = PP(RP, fP, sP);
      if (!lP(SP)) return null;
      const {
        rootId: GP,
        rot: wP
      } = AP.f[SP].meta, IP = [
        [RP, fP, sP]
      ], jP = new Set([IP[0].join()]);
      let vP = IP[0],
        yP = null;
      for (let AP = 0; AP < IP.length; AP++) {
        const RP = IP[AP];
        if (HP(wP, RP, vP) < 0 && (vP = RP), pP(JP(RP[0], RP[1], RP[2]))) {
          const JP = nP(PP, RP[0], RP[1], RP[2]);
          (!yP || HP(wP, JP.anchor, yP.anchor) < 0) && (yP = JP)
        }
        for (let JP = 0; JP < 4 && IP.length < gP; JP++) {
          const AP = ZP(PP, RP, JP, GP, wP);
          AP && !jP.has(AP.join()) && (jP.add(AP.join()), IP.push(AP))
        }
      }
      return yP ??= nP(PP, vP[0], vP[1], vP[2]), {
        cells: IP,
        topLeft: vP,
        rect: yP,
        textCell: DP(yP, JP)
      }
    }

    function hP(PP, JP, RP, SP, GP) {
      if (null !== RP && lP(RP)) {
        const {
          rootName: PP,
          rot: JP
        } = AP.f[RP].meta;
        if (fP.u[JP].some((PP => {
            let [JP, RP, AP] = PP;
            return JP === SP[0] && RP === SP[1] && AP === SP[2]
          }))) return {
          root: PP,
          rot: JP
        }
      }
      const [wP, IP] = fP.m[GP], gP = PP(JP[0] - wP, JP[1], JP[2] - IP);
      return {
        root: (0, sP.g)(gP) ? fP.y : fP.x,
        rot: GP
      }
    }
  },
  41559: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => aP,
      f: () => hP,
      i: () => mP,
      h: () => WP,
      j: () => OP,
      k: () => YP,
      o: () => XP,
      r: () => rP
    });
    var AP = RP(8524),
      fP = RP(41567),
      sP = RP(457);
    const SP = {
        Rg: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(sP.Sc.map((PP => [PP, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(sP.Sc.map((PP => [PP, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      GP = {
        [AP.h.WOOD]: {},
        [AP.h.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [AP.h.SPEED]: {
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
      lP = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      wP = {
        Rg: 2.5,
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
        steering: lP
      },
      IP = {
        ...lP,
        gripStrength: 5,
        turnRate: 2.2
      },
      gP = {
        Rg: 3,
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
        steering: IP,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function jP(PP, JP) {
      return {
        ...gP,
        speedMultiplier: JP,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: PP
        },
        horizontalBounciness: 0,
        steering: {
          ...IP,
          turnRate: 1.65
        }
      }
    }
    const vP = {
      [AP.k.KART]: {},
      [AP.k.OFF_ROADER]: gP,
      [AP.k.CAR]: {
        Rg: 2.75,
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
          ...lP,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((PP => [PP, .6])))
      },
      [AP.k.GOLD_MINING_DRILL]: jP("Gold Mining Drill", 5),
      [AP.k.IRON_MINING_DRILL]: jP("Iron Mining Drill", 4),
      [AP.k.DIAMOND_MINING_DRILL]: jP("Diamond Mining Drill", 6),
      [AP.k.MOONSTONE_MINING_DRILL]: jP("Moonstone Mining Drill", 7),
      [AP.k.ARMORED_CAR]: {
        Rg: 4.5,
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
          ...lP,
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

    function yP(PP) {
      return {
        model: "cameraDirection",
        maxSpeed: PP,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const zP = {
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
          activeMovementType: AP.o.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: yP(13)
      },
      pP = {
        [AP.l.WOOD]: {},
        [AP.l.IRON]: {
          airborneMovement: yP(17)
        },
        [AP.l.GOLD]: {
          airborneMovement: yP(21)
        },
        [AP.l.DIAMOND]: {
          airborneMovement: yP(25)
        }
      },
      xP = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...HP("Red"),
        airborneMode: {
          activeMovementType: AP.o.FLOATING,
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
      LP = {
        [AP.d.YELLOW]: HP("Yellow"),
        [AP.d.WHITE]: HP("White"),
        [AP.d.RED]: HP("Red"),
        [AP.d.PURPLE]: HP("Purple"),
        [AP.d.PINK]: HP("Pink"),
        [AP.d.ORANGE]: HP("Orange"),
        [AP.d.MAGENTA]: HP("Magenta"),
        [AP.d.LIME]: HP("Lime"),
        [AP.d.LIGHT_GRAY]: HP("Light Gray"),
        [AP.d.LIGHT_BLUE]: HP("Light Blue"),
        [AP.d.GREEN]: HP("Green"),
        [AP.d.GRAY]: HP("Gray"),
        [AP.d.CYAN]: HP("Cyan"),
        [AP.d.BROWN]: HP("Brown"),
        [AP.d.BLUE]: HP("Blue"),
        [AP.d.BLACK]: HP("Black")
      };

    function HP(PP) {
      return {
        effect: {
          name: "Floating",
          icon: `${PP} Balloon`,
          duration: 16e3
        }
      }
    }
    const ZP = {
      [AP.w.ROTATION_1]: {
        fixedHeading: 0
      },
      [AP.w.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [AP.w.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [AP.w.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var nP = RP(11649),
      DP = function(PP) {
        return PP[PP.Unset = 0] = "Unset", PP[PP.Off = 1] = "Off", PP[PP.On = 2] = "On", PP
      }(DP || {});
    class TP {
      constructor(PP, JP) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...fP.h,
          ...PP
        };
        const RP = {};
        for (const fP in JP) {
          const PP = Number(fP);
          RP[PP] = {
            ...this.baseSettings,
            ...JP[PP]
          }
        }
        this.tierSettings = {
          ...RP
        };
        const AP = {},
          sP = {};
        for (const fP in this.baseSettings) {
          const PP = this.baseSettings[fP];
          if ("number" !== typeof PP) continue;
          let JP = PP,
            RP = PP;
          for (const AP in this.tierSettings) {
            const PP = this.tierSettings[AP][fP];
            "number" === typeof PP && (PP > RP && (RP = PP), PP < JP && (JP = PP))
          }
          AP[fP] = JP, sP[fP] = RP
        }
        this.minSettings = {
          ...AP
        }, this.maxSettings = {
          ...sP
        };
        const SP = this.buildTierLookups((PP => PP.speedMultiplierByBlock), hP),
          GP = this.buildTierLookups((PP => PP.canAutoStepByBlock), aP);
        this.baseBlockLookups = {
          speedMultiplier: SP.base,
          canAutoStep: GP.base
        };
        const lP = {};
        for (const fP in this.tierSettings) {
          const PP = Number(fP);
          lP[PP] = {
            speedMultiplier: SP.tiers[PP],
            canAutoStep: GP.tiers[PP]
          }
        }
        this.tierBlockLookups = lP
      }
      getAllSettingsForTier(PP) {
        return null === PP ? this.baseSettings : this.tierSettings[PP]
      }
      getBlockLookupsForTier(PP) {
        return null === PP ? this.baseBlockLookups : this.tierBlockLookups[PP]
      }
      getMinSetting(PP) {
        return this.minSettings[PP]
      }
      getMaxSetting(PP) {
        return this.maxSettings[PP]
      }
      buildTierLookups(PP, JP) {
        const RP = PP(this.baseSettings),
          AP = JP(RP),
          fP = {};
        for (const sP in this.tierSettings) {
          const SP = Number(sP),
            GP = PP(this.tierSettings[SP]);
          fP[SP] = GP === RP ? AP : JP(GP)
        }
        return {
          base: AP,
          tiers: fP
        }
      }
    }

    function hP(PP) {
      return (0, sP.Zc)(PP) ? null : (0, sP.gb)(nP.k, (JP => {
        var RP;
        return null !== (RP = PP[(0, nP.d)(JP)]) && void 0 !== RP ? RP : 1
      }), Float64Array)
    }

    function aP(PP) {
      return (0, sP.Zc)(PP) ? null : (0, sP.gb)(nP.k, (JP => {
        const RP = PP[(0, nP.d)(JP)];
        return void 0 === RP ? DP.Unset : RP ? DP.On : DP.Off
      }), Uint8Array)
    }

    function YP(PP, JP, RP) {
      if (PP) {
        let RP = !1;
        for (let AP = 0; AP < JP.length; AP++) {
          const fP = PP[JP[AP]];
          if (fP === DP.On) return !0;
          fP === DP.Off && (RP = !0)
        }
        if (RP) return !1
      }
      return RP
    }
    const iP = {
      [AP.s.DEFAULT]: new TP(fP.h, {}),
      [AP.s.BOAT]: new TP(SP, GP),
      [AP.s.GLIDER]: new TP(zP, pP),
      [AP.s.BALLOON]: new TP(xP, LP),
      [AP.s.SLEEPING]: new TP({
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
      }, ZP),
      [AP.s.RIDING_MOB]: new TP({
        Rg: 1,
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
      [AP.s.CAR]: new TP(wP, vP),
      [AP.s.HOVERCRAFT]: new TP({
        Rg: .5,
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

    function WP(PP) {
      return iP[PP]
    }

    function mP(PP, JP) {
      return iP[PP].getAllSettingsForTier(JP)
    }

    function* OP() {
      for (const PP in iP) {
        const JP = Number(PP);
        yield JP
      }
    }

    function rP(PP, JP, RP) {
      const AP = JP ? PP.fluidSpeedMultiplier : RP ? PP.landSpeedMultiplier : PP.airSpeedMultiplier;
      return PP.speedMultiplier * AP
    }

    function XP(PP, JP, RP) {
      return null !== PP.fixedHeading ? PP.fixedHeading : PP.steering ? JP : RP
    }
  },
  41569: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(467),
      fP = RP.n(AP),
      sP = RP(2356);
    let SP;
    var GP, lP, wP, IP, gP, jP, vP, yP, zP;
    const pP = [2, 0, 1, 8, 100, 93, 9, 7, 87, 6, 39, 255, "length", 142, "c", 3, 122, 4, "undefined", void 0, "d", "b", 63, "fromCodePoint", 12, "push", 52, 91, 8191, 88, 13, 14, 80, "a", 114, 58, 56, 66, 71, 97, 141, "g", 5, 232, 162, 127, 116, 208, 128, 225, 139, 140, "e", null, 145, 146, 147, 135, 136, 137, 138, 157, 158, 149, 228, "i", 45, "uv", 166, 126, "z", 170, 10, 152, 50, 229, 43, 96, 111, 216, 32, "f", 195, !1, 26, "h", 54, 201, 115, 61, 117, 234, !0, "on"];

    function xP(...PP) {
      return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = function(...PP) {
        for (WP(PP[pP[12]] = pP[2], PP[-pP[5]] = 'w_{>]CX~[iGDgS!vY9B`Uu#Ojb<lkpAsc?%3V1,|4x+He:dT/m(Q}^NELfoJ@"h27r&W$KI*5=)0zqn6PFt8;MyR.Za', PP[pP[0]] = "" + (PP[pP[1]] || ""), PP[-pP[4]] = PP[pP[0]].length, PP[-pP[10]] = [], PP[-pP[8]] = pP[1], PP[pP[9]] = pP[1], PP[pP[7]] = -pP[2]), PP[pP[3]] = pP[1]; PP[pP[3]] < PP[-pP[4]]; PP[pP[3]]++)
          if (PP[pP[6]] = PP[-pP[5]].indexOf(PP[pP[0]][PP[pP[3]]]), PP[pP[6]] !== -pP[2])
            if (PP[pP[7]] < pP[1]) PP[pP[7]] = PP[pP[6]];
            else {
              WP(PP[pP[7]] += PP[pP[6]] * pP[27], PP[-pP[8]] |= PP[pP[7]] << PP[pP[9]], PP[pP[9]] += (PP[pP[7]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
              do {
                WP(PP[-pP[10]].push(PP[-pP[8]] & pP[11]), PP[-pP[8]] >>= pP[3], PP[pP[9]] -= pP[3])
              } while (PP[pP[9]] > pP[7]);
              PP[pP[7]] = -pP[2]
            } return PP[pP[7]] > -pP[2] && PP[-pP[10]].push((PP[-pP[8]] | PP[pP[7]] << PP[pP[9]]) & pP[11]), LP(PP[-pP[10]])
      }(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
    }

    function LP(...PP) {
      return PP[pP[12]] = pP[2], typeof IP !== pP[18] && IP ? (new IP).decode(new gP(PP[pP[1]])) : typeof jP !== pP[18] && jP ? jP.from(PP[pP[1]]).toString("utf-8") : zP(PP[pP[1]])
    }

    function HP() {}
    WP(GP = {}, lP = ["k4,}O8~bwB$I`(WAv<_XN5D_wi?58*11zr/X@Inykh_Y%bF|k_", 'I$z(Z8wBtgoIB"k+2NAzHQ$oor}P]/[`Li_lFKVo!B6v_', "cgO?P*kj/f]{E,*`])I*?m!dQgk", "&+,~w|<[[GgoC;<p", "?@5m6,pf{2oBU*y%w4FXU", '&=[A88{V1`w$s<6|@J}^Ltoo"JAsBFD`HXOmP82xq^[/w>', "=he)^1a%?&ezgTG<L/wAR,mSY@!Ar5yk7Xsz.}/d4SJ~l,{96w", "V<_Ng)]jGJvl_", "ldFc.8;da!#/x/9UH9cNt:o)eh;Lw*DbCcXz7;L4C", "B<fQth~R+h;I]@/|4H+c+Nkgi!Ard1Y%eHlc/0cjJ[62D(Ij", "CHp~x2lFc@.7Wop9V*bX", "SdUstV)%Dr_iymok2!Ez@og}`i?l%C}x]O0[o@]VQ`ab_", "cg/NzKfSyo&P~v&9p1EmY", "Bf;qw6Kp_@EI]>{sON,s8nG[zJK2tK$B_)Q5Nqt)WfNz:mg", "5Owi:3MM*SW2]|[`i$pG~%oP^`ZWvvCH9X<Qz)4V{im", '#p(lt,Udtg4!%SbOc$Q^l*v_%2vOrjKB@%iA%4iF"^l>_', "2hZQoIZ~SB", "0!xN{;!}$`zd/>OpBd_", "/*>q.?5glUM)}@V,XN_5Gfeok9BXU8.#M!M~XKROKS", "cd6mDh$BzJ6Ic]", 'w@b0YEByQiyfP3e<,*"}F8zj7vr3,"!', '0r")_@QST2.Wvl?+ZLtqX(Ffv&2=b/1buNgEP}ky(N(K8IkAdi2ki/W_!v3', '.Xwiw@C~[Uw00<?jwgSEXEf0ESt#o"ZYGfx5r;H0nB', 'b@[A|=Qxz^!$eY#lVfE=*VEMIoz[(1D<SB(c"6E_J[Ct(1{V~H{', "bOCE/tIXehL~)mJpKNMk>)w[a9", "}g+Q7|(B(@K&c>opp%Oz|$hP`fR)dtCb*rq}YEdAnLE}T!hO0h.i", '`4$GmmUj!uY58<C1MkUG"|Vo#S[labKB0Q+cP*F3YB{5ymhA^>C~Q1{BmN3', "2h;(@q7X!&B1*oMl/Q.mZ*9^suDQ]|H`4hCsv8L4ZhvA]l.k]2QGsNrpFf?", 'y!Jp{5^pZo/z!"j%&$kGYh({!J&k3<?AW1N}f^8f3@%!z8[B#<Y?`8EpP@qp_', 'k4aQHtQ3Tu52NbH`zJkG=V"p0J<Kl!rOqw', 'yX^swVL}C7}&`{0,YHBck*2poJczt{kp"i5iX%zo8`dKP/e,V/T]]5%gO7L', '>Hz<R*_^vu?6#,AAeX,ztnyjaDHuiV[BDcUG"@u_', "N>CG@^`x%NW[z>&9OQ40A*kPLU!68<yx^fU)j,+Av&a`l!_B_u{", "?fM~C6Pd*U)P;/l39d|Ne19`?i:!u@G", "|95N[E^~iET&<CAVy%~?|muK6vs5hSaYOQ%0(m33;ijXaKC`=Xji.fcjX", "Z:4NQ09Tt@AGM@:|Hp#zR8w", "=!bX[Vu`3`=q91>9tXWq=hpf_BRd|I1b]$lq!F=fHJ`5_C<OvcAkh)w", "6L{qzKI)yo0]s,MxR/XE,PzdC", "4p8CYEb^xh0cT,>A", "9HiAQQfSvg_?wv4s6D?0w5zX9B8^=j%VvN)pH0]+;75q`,wH*Usm}L.gV`", "PQzq~(5XrBF^oSj%vdd=c=D~du", "aUHq{/MK_vi>_", "nh&Q/;doaUi57@>HU2XsvV0M(@N=UVrjTX/iiy22M`", "XO)Qet~xQgp6*o.#iO$^]y]VFB", 'mibAC^8parG/%"{jlr,s#(x`HhXY.v"Ab@$(`(w+JU}&wvEx=/~N#*g[sve', "GcX~GysT?fIqF]*BWhH)if]orB~i:/?V8kb0P8,{", ":f&[XV<[/B$cH!lVC$Bc~F}P4Uhk;*lOvXykc=/}MNGOIFX", "71kpH3:M0rW[XCV9|N/ltnB{Bv", "KUzpZf;4}SnB_", "8Jilc=:3t`#z*vAO/X7idm+}b93", "gdz~E;C`~", "E:K<qf:foU", '61&Qz8o4>NQzY>V9Gg7=5E44U7v1d"W9E>Cs6Kp`.olrT,E38Xci$5+g|oj', "RX7=N|0~+UZb%1L3cNsk;*&gLUsJ;vd4T1xl~KUV>@.ps<XH/rOX", "vfhznK32No;IM/{1D]<0Tm:`WNn]~(bp]2&q5V})y7NP4>2p~B%QBf~2w&)Iw", "u)YAFf&X;7.q[*U4dsuEh^w", ")UJ[<=p`C", "J>bn3nL{&i2}uV5,Z|S)^^1~N`ut_", "qr/N|T{[TgsKq]L3Ar*Xi6cV!&WPw", "&4$)s*OT+Jp6M]<k:fY?($_x/2G>H,r1_H*i}5*~Y@`S.vMkRXBQ34|ShB", "?>9QwyD~a9CY6,O3Ks>", ",1n~A=8_OU", "|gNzYVjV%@Juj*fkeh,mI)n4{v", "D]k)EIb~K7=W)<F<69G5~%]VXoFq:YWsX)8[rExT|o|/clfpSg+5U", "Z|s=nE3fGh_XH{#l", "8ktQdt#yWiDtl{P<=1])!E=xnD~>?]VB!2cX?4vb?&4", "`g?A*F%Vi9JB/l`45+cN!(;462_09Y5`J*oqcnOTahlEybAVK=PX", '*Qp]#K]j^`Tk3(@Vzh_0@QT~"!GN3<<kSHP=@%/Ao!WB]lSl1@0Cj*g{', "JJ<Qh|;jf9tpH{7OgdjirEk7:D7I%S)sMXGl!,8_", "|$?NnhbT)Dl9mY^k!@gsg)$BJ[AES57V*UBlG,02{NJ", "yIVs<z0Km2~S_", "uv[?M?>S2L<K)!r+.[;)ANAPWi(3U8pVO<Cs<=&d92KIj5?sE9OiwEj{.r1/_", "i2!~yKy%io~Y3tM4", "W1R=.ffxN`c%VThArw", "d4z<QooPYg<KMVWbE/])^^.d59Mbg*Y%r=}G_Fc}2g0DT![BO*uG%4m3?&(", "y!9AC%&jFgW2]8s9ybTi", "v@A}p}@Bboc5L>ok", "hU.XC@9^(g[O_", ":XcNHte{", "PILm7oK~er7d[>#kyQa[;:H3G9[0_", '{f;*A"?3cf_SelrV5rA=@/>Kz!MpHIS', "z9O}(1V7U7=PV/O%41;C+NoAh^(=UV%1i45N{@9_kJ)c9YKs01jm`8vTCo4", 'I+"~6KvKwgcrR{axf>Azc$z}"B!AF/7+mH0qQqL}(N`G[lcp', 'b)Wpd"VVc21~K]*jX]PX?m`pfoYX,S(4i$M]^qkB"Bm', '~]>5HNi^+9.2f@<+r%epW)&Bsv*dX"k3Ud~i', "pv+l^;IB0LWD_Y;x2Je)n(;gsveJ7vt4oN%ltVj{<9/]{F>APIfXrFhd:&o", "D*5m]5/B^7MIP*xs!@>", "mNRX+=;P!B5WzlmlBv1)0/NBer>oo1IBAHPX", "D4)[dt(4Fi]0),l+qDC(UhM6vvZ)_", "er{ldP=SVNg0W>D", "_g&c=zx3k!3/XF?1BB$<rd6pc@V", ",$6mcN2x9voP[5VAoOA]", '_p8pU8,A"h}~<C[s2huE&/Wf&iBj2o,,', 'H%M<HLoyl9qF(biB]@Tz*%nj%vY5n<XshJ"){)!}n2,z=]', 'Sm*Xlnd4OoF#[*bOJ*[09,ej>`"D;3Bkk4"G@^GA4Umm<"cO&QR=nKedcg', '*/;<Rz?`DrwlO,Hbn%3ps"O_', "j$8pk,~bci=LAC}ltw", ">m~n1=1f9B", "y!zqVTyj$`bS9Vj3c10qN^agjr_nxY?B<i2mT2T~P^1", "pUEmVN~^*ok%6!y#Z!KEBK@j87wAg*a+o/~iw@+B>", "b<4N40/{bUz3eT{VmQYX", '_c}^[F_Ksum3A"r98r*k8feA}S=[w>', "D*Bq3Po4n273!1/%*:_NfI(A;`Pbq]", "_f,~&Vhj:^d~_", "cd>c@|C``gB0U*R%+r+5Ih:S_vMf_", "$+ciRz}Awu,>tFs1`d;CU8IA~", "<){0=KT3nDmJ1Y8kSg{", 't>Ei&@.4zLlGo"#k$:9588w', "#QUsuM!oDhU>3<@AH15N>6ePZ9gYU>", 'BQ>qj8Z_B27L"@8lSHq)0)#{', 'Bddio5+{[SR#N"~,WQ>CZ8lxJJ/J+b@xEh;C2^cBP21', "?@y}OJfx)!%%s{7+Cm/Nk3L)ghj", "p4mXzKej[SgS_", "Zr5QlMbx$S~$mSwjU2/m`J#onBYXb]S<_c(lH1R3qB!GKj~`*Q#]", 'vcE=XVPgGEh}l(>1e)"GHty}iU<Er5R3#O.XK)vFz[uzG1P4D_', "K$j?G/Kx:J#h@vq|cNNz|2mSSu", "Yf%5H323jS))WtLkp1[Nz)/4JJN", "tQzqQItg]N|zg@q`T**iBFO3cgD/i5UkX@#ktnH_", 'WN2}G,]VFgwXX"3A^N8C*@4gYf0W>|hjpps=WE^x,S*d_', "^iJpkNbTK7tITtIb6IcXRf(}{N*Wz/_HMQX}+=w", "8sNEbn,jz9vUIKMx8s;(^^l~WiMV(1Y<91$)(qkAt@5DhFhVGHI})fGA2v@", "z=[RGX(B", "&Q,sqFU{", 'xZPEDC";', "SOp0", "%3P0*<Q", "SZr7", "Q%/iN%8_", "n.^:oD5", "G|$4gn]y", "3|v}pW]y", "||t4", "G|bLB&q6v", 'k]VtzPm"v', "SSM:|P6[v", "G|bL]njy", 'u>$43"ry', "*#w/9WGy", '"uw99?*y', "D8q91LGy", "e8WnL[jy", "}>LP@b.y", "G|bL]n>~e6", "#OR9}DQ6dr", "k]Zv[[(7e6", ')#v}k"jy', "9;WnoLi,", "2AA9l", "~|$4", "t|bP6", "#S)9~", "}Xm8$ROy", "qo(:l", "G|bLB&*y", "U|%n]njy", "u>bLZ?Ry", "9SrLj", ")#89Esgy", "9:8/~W5", ")#89l?3y", "u>w9ZnS,", '}>N9`"Xy', "~;WnoL5", ")#89l?f~e6", "9o]LJ?q6nQ", "zK8/|P6[v", '~m[q9"9u', "4+yC", "o{t~", "i`wn", "8mt~", "|dY!}3>Z", "pmCL4", "ELXn", "/z#C", "%oN/", "p|rL?[#y", ",HY4O2fy", "3]Dn[[]y", "N:{/", "C#(:", "eS89Cb.y", "qP{/", "3S{9&nry", 'S;(ES"gy', '1ej4"[jy', 'm.D%`"5', "K8,[iT>s", "7/U+sDB0/c8Wb#xxno=yUUQrBEv3Z@!", "fKT4NI511XC", "3?=L*(@u", "`BdmVmEu", "3?umcf[u", "QHm4o2Bs", "URmO", "1?D^OLgk", "TfmU78w", "=5ti;dhs", "1%m4u+Gs", "@A}UzBOd", "SR6O]kx", "loIRQ32Z", "d6Y|j", "s8WnL[jy", "3S{9NL<y"]), WP(wP = function(...PP) {
      WP(PP[pP[12]] = pP[1], PP[pP[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], PP[pP[13]] = pP[19], PP[pP[14]] = []);
      try {
        WP(PP[pP[13]] = Object, PP[pP[14]][pP[25]]("".__proto__.constructor.name))
      } catch (lP) {}
      PP: for (PP[pP[15]] = pP[1]; PP[pP[15]] < PP[pP[16]][pP[12]]; PP[pP[15]]++) try {
        for (PP[pP[13]] = PP[pP[16]][PP[pP[15]]](), PP[pP[17]] = pP[1]; PP[pP[17]] < PP[pP[14]][pP[12]]; PP[pP[17]]++)
          if (typeof PP[pP[13]][PP[pP[14]][PP[pP[17]]]] === pP[18]) continue PP;
        return PP[pP[13]]
      } catch (lP) {}
      return PP[pP[13]] || this
    }() || {}, IP = wP.TextDecoder, gP = wP.Uint8Array, jP = wP.Ig, vP = wP.String || String, yP = wP.Array || Array, zP = function(...PP) {
      return WP(PP[pP[12]] = pP[1], PP[-pP[26]] = new yP(pP[48]), PP[pP[14]] = vP[pP[23]] || vP.fromCharCode, PP[pP[20]] = []),
        function(...JP) {
          for (WP(JP[pP[12]] = pP[2], JP[pP[2]] = pP[19], JP[pP[21]] = pP[19], JP[pP[15]] = JP[pP[1]][pP[12]], PP[pP[20]][pP[12]] = pP[1]), JP[pP[20]] = pP[1]; JP[pP[20]] < JP[pP[15]];) WP(JP[pP[21]] = JP[pP[1]][JP[pP[20]]++], JP[pP[21]] <= pP[45] ? JP[pP[2]] = JP[pP[21]] : JP[pP[21]] <= 223 ? JP[pP[2]] = (31 & JP[pP[21]]) << pP[9] | JP[pP[1]][JP[pP[20]]++] & pP[22] : JP[pP[21]] <= 239 ? JP[pP[2]] = (15 & JP[pP[21]]) << pP[24] | (JP[pP[1]][JP[pP[20]]++] & pP[22]) << pP[9] | JP[pP[1]][JP[pP[20]]++] & pP[22] : vP[pP[23]] ? JP[pP[2]] = (JP[pP[21]] & pP[7]) << 18 | (JP[pP[1]][JP[pP[20]]++] & pP[22]) << pP[24] | (JP[pP[1]][JP[pP[20]]++] & pP[22]) << pP[9] | JP[pP[1]][JP[pP[20]]++] & pP[22] : (JP[pP[2]] = pP[22], JP[pP[20]] += pP[15]), PP[pP[20]][pP[25]](PP[-pP[26]][JP[pP[2]]] || (PP[-pP[26]][JP[pP[2]]] = PP[pP[14]](JP[pP[2]]))));
          return PP[pP[20]].join("")
        }
    }());
    const ZP = fP()[xP(pP[16])](),
      nP = fP()[xP(pP[16])](),
      DP = fP()[xP(pP[16])](),
      TP = fP()[xP(pP[16])](),
      hP = fP()[xP(pP[16])](),
      aP = fP()[xP(pP[16])](),
      YP = fP()[xP(pP[16])](),
      iP = (...PP) => {
        function JP(...PP) {
          return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = function(...PP) {
            for (WP(PP[pP[12]] = pP[2], PP[pP[33]] = 'Q=;~`]^.037n$/AF(qbLGrMl:ueSBj*4ET"gixsIzc8ZKfHDd!}P96Y5Ut?R_vX)%y&WCJN<#kO+[1h>2ampw,oV@|{', PP[pP[0]] = "" + (PP[pP[1]] || ""), PP[-pP[34]] = PP[pP[0]].length, PP[-pP[38]] = [], PP[pP[37]] = pP[1], PP[pP[9]] = pP[1], PP[-pP[36]] = -pP[2]), PP[pP[3]] = pP[1]; PP[pP[3]] < PP[-pP[34]]; PP[pP[3]]++)
              if (PP[-pP[35]] = PP[pP[33]].indexOf(PP[pP[0]][PP[pP[3]]]), PP[-pP[35]] !== -pP[2])
                if (PP[-pP[36]] < pP[1]) PP[-pP[36]] = PP[-pP[35]];
                else {
                  WP(PP[-pP[36]] += PP[-pP[35]] * pP[27], PP[pP[37]] |= PP[-pP[36]] << PP[pP[9]], PP[pP[9]] += (PP[-pP[36]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
                  do {
                    WP(PP[-pP[38]].push(PP[pP[37]] & pP[11]), PP[pP[37]] >>= pP[3], PP[pP[9]] -= pP[3])
                  } while (PP[pP[9]] > pP[7]);
                  PP[-pP[36]] = -pP[2]
                } return PP[-pP[36]] > -pP[2] && PP[-pP[38]].push((PP[pP[37]] | PP[-pP[36]] << PP[pP[9]]) & pP[11]), LP(PP[-pP[38]])
          }(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
        }
        PP[pP[12]] = pP[15];
        const RP = aP;
        return fP()[JP(123) + JP(124)](RP, PP[pP[0]]), fP()[JP(125)](PP[pP[1]], RP, fP()[JP(pP[69])](RP, PP[pP[2]]))
      };

    function WP() {
      WP = function() {}
    }
    SP = (...PP) => {
      function JP(...PP) {
        return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = function(...PP) {
          for (WP(PP[pP[12]] = pP[2], PP[pP[33]] = '5,yAHtv+/:40]zU|gQG6r$Jp<l#qjB~%9k.)3e*F>`dS@uOCf_R8aYX}x;INo=1K(h!wbsDW^EPinL?M"[2{V&7cTZm', PP[-pP[39]] = "" + (PP[pP[1]] || ""), PP[pP[14]] = PP[-pP[39]].length, PP[-pP[44]] = [], PP[pP[42]] = pP[1], PP[-pP[43]] = pP[1], PP[pP[41]] = -pP[2]), PP[pP[3]] = pP[1]; PP[pP[3]] < PP[pP[14]]; PP[pP[3]]++)
            if (PP[-pP[40]] = PP[pP[33]].indexOf(PP[-pP[39]][PP[pP[3]]]), PP[-pP[40]] !== -pP[2])
              if (PP[pP[41]] < pP[1]) PP[pP[41]] = PP[-pP[40]];
              else {
                WP(PP[pP[41]] += PP[-pP[40]] * pP[27], PP[pP[42]] |= PP[pP[41]] << PP[-pP[43]], PP[-pP[43]] += (PP[pP[41]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
                do {
                  WP(PP[-pP[44]].push(PP[pP[42]] & pP[11]), PP[pP[42]] >>= pP[3], PP[-pP[43]] -= pP[3])
                } while (PP[-pP[43]] > pP[7]);
                PP[pP[41]] = -pP[2]
              } return PP[pP[41]] > -pP[2] && PP[-pP[44]].push((PP[pP[42]] | PP[pP[41]] << PP[-pP[43]]) & pP[11]), LP(PP[-pP[44]])
        }(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
      }
      PP[pP[12]] = pP[3], xP(pP[45]) + "H" in HP && function(...PP) {
        WP(PP[pP[12]] = pP[1], PP[pP[47]] = function(...PP) {
          for (WP(PP[pP[12]] = pP[2], PP[pP[2]] = pP[1], PP[pP[0]] = {}, PP[pP[14]] = pP[1], PP[pP[17]] = pP[1], PP[pP[42]] = pP[1], PP[pP[9]] = PP[pP[1]].length), PP[pP[7]] = pP[1]; PP[pP[7]] < PP[pP[9]]; PP[pP[7]]++) {
            for (WP(PP[pP[0]] = {}, PP[pP[14]] = pP[1], PP[pP[17]] = pP[2]), PP[pP[46]] = PP[pP[7]] + pP[2]; PP[pP[46]] < PP[pP[9]]; PP[pP[46]]++) PP[pP[1]][PP[pP[7]]].x !== PP[pP[1]][PP[pP[46]]].x || PP[pP[1]][PP[pP[7]]].y !== PP[pP[1]][PP[pP[46]]].y ? (PP[pP[1]][PP[pP[7]]].y === PP[pP[1]][PP[pP[46]]].y ? PP[pP[42]] = Number.MAX_SAFE_INTEGER : PP[pP[42]] = (PP[pP[1]][PP[pP[7]]].x - PP[pP[1]][PP[pP[46]]].x) / (PP[pP[1]][PP[pP[7]]].y - PP[pP[1]][PP[pP[46]]].y), PP[pP[0]][PP[pP[42]]] || (PP[pP[0]][PP[pP[42]]] = pP[1]), WP(PP[pP[0]][PP[pP[42]]]++, PP[pP[14]] = Math.max(PP[pP[14]], PP[pP[0]][PP[pP[42]]]))) : PP[pP[17]]++;
            WP(PP[pP[14]] += PP[pP[17]], PP[pP[2]] = Math.max(PP[pP[2]], PP[pP[14]]))
          }
          return PP[pP[2]]
        }, console.log(PP[pP[47]]))
      }();
      const RP = PP[pP[1]][JP(pP[48])][JP(129) + JP(130) + JP(131)](PP[pP[2]]);
      PP[-pP[49]] = PP[pP[1]][JP(pP[48])][JP(132) + JP(133) + JP(134) + "s"](RP);
      const AP = PP[-pP[49]] === pP[53] ? PP[pP[1]][JP(pP[48])][JP(pP[57]) + JP(pP[58]) + JP(pP[59]) + JP(pP[60])](PP[pP[2]], JP(pP[50]) + JP(pP[51]) + JP(pP[40]) + pP[52]) : PP[-pP[49]][JP(pP[50]) + JP(pP[51]) + JP(pP[40]) + pP[52]],
        SP = PP[-pP[49]] === pP[53] ? PP[pP[1]][JP(pP[48])][JP(pP[13]) + JP(143) + JP(144)](PP[pP[2]], JP(pP[54]) + JP(pP[55]) + JP(pP[56])) : PP[-pP[49]][JP(pP[54]) + JP(pP[55]) + JP(pP[56])];
      WP(fP()[JP(148)](ZP, pP[1], pP[1], PP[pP[42]]), fP().gp(ZP, ZP, fP()[JP(pP[63])], PP[pP[15]].heading), fP()[JP(150)](YP, PP[pP[17]].Yp), YP[pP[2]] = pP[1]);
      const wP = PP[pP[0]][JP(151) + JP(pP[73])]();
      if (WP(PP[-pP[49]] = PP[pP[1]][JP(pP[48])][JP(153) + JP(154) + JP(155) + JP(156)](RP), PP[pP[6]] = PP[-pP[49]] === pP[53] ? PP[pP[1]][JP(pP[48])][JP(pP[57]) + JP(pP[58]) + JP(pP[59]) + JP(pP[60])](PP[pP[2]], JP(pP[61]) + JP(pP[62])) : PP[-pP[49]][JP(pP[61]) + JP(pP[62])]), !wP && fP()[pP[67]](YP) && (PP[-pP[49]] === pP[53] ? PP[pP[1]][JP(pP[48])][JP(pP[57]) + JP(pP[58]) + JP(pP[59]) + JP(pP[60])](PP[pP[2]], JP(159) + JP(160) + JP(161) + JP(pP[44])) : PP[-pP[49]][JP(163) + JP(164) + JP(165)])) {
        function yP(...PP) {
          for (WP(PP[pP[12]] = pP[2], PP[pP[64]] = 'jEuHLhD<C~nBzUP{ve7d[wVoQTmib/J45sl&9Aa@2IM`_K38r}S)fX|?:%Fy+YxRtgGW!Z$kp1.#Nq6]"*^O,>0=;c(', PP[-pP[22]] = "" + (PP[pP[1]] || ""), PP[pP[14]] = PP[-pP[22]].length, PP[pP[17]] = [], PP[-pP[66]] = pP[1], PP[pP[9]] = pP[1], PP[pP[63]] = -pP[2]), PP[pP[3]] = pP[1]; PP[pP[3]] < PP[pP[14]]; PP[pP[3]]++)
            if (PP[pP[65]] = PP[pP[64]].indexOf(PP[-pP[22]][PP[pP[3]]]), PP[pP[65]] !== -pP[2])
              if (PP[pP[63]] < pP[1]) PP[pP[63]] = PP[pP[65]];
              else {
                WP(PP[pP[63]] += PP[pP[65]] * pP[27], PP[-pP[66]] |= PP[pP[63]] << PP[pP[9]], PP[pP[9]] += (PP[pP[63]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
                do {
                  WP(PP[pP[17]].push(PP[-pP[66]] & pP[11]), PP[-pP[66]] >>= pP[3], PP[pP[9]] -= pP[3])
                } while (PP[pP[9]] > pP[7]);
                PP[pP[63]] = -pP[2]
              } return PP[pP[63]] > -pP[2] && PP[pP[17]].push((PP[-pP[66]] | PP[pP[63]] << PP[pP[9]]) & pP[11]), LP(PP[pP[17]])
        }

        function zP(...PP) {
          return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = yP(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
        }

        function aP(...PP) {
          WP(PP[pP[12]] = pP[1], PP[pP[21]] = function(PP) {
            var JP, RP, AP, fP, sP, SP, GP = pP[1];
            for (WP(JP = {}, RP = pP[1], AP = pP[1], fP = pP[1], sP = PP.length), SP = pP[1]; SP < sP; SP++) {
              var lP;
              for (WP(JP = {}, RP = pP[1], AP = pP[2]), lP = SP + pP[2]; lP < sP; lP++) PP[SP].x !== PP[lP].x || PP[SP].y !== PP[lP].y ? (JP[fP = PP[SP].y === PP[lP].y ? Number.MAX_SAFE_INTEGER : (PP[SP].x - PP[lP].x) / (PP[SP].y - PP[lP].y)] || (JP[fP] = pP[1]), WP(JP[fP]++, RP = Math.max(RP, JP[fP]))) : AP++;
              WP(RP += AP, GP = Math.max(GP, RP))
            }
            return GP
          }, console.log(PP[pP[21]]))
        }
        zP(pP[68]) + "m" in HP && aP(), WP(iP(nP, ZP, YP), iP(DP, YP, ZP), fP()[zP(167)](TP, YP, DP));
        const mP = fP()[zP(168)](YP),
          OP = fP()[zP(169)](ZP, YP) / PP[pP[42]] / mP,
          rP = Math[zP(pP[71])](OP, pP[1]) + pP[2];
        if (PP[pP[42]] * PP[pP[42]] < fP()[pP[67]](DP)) {
          function XP(PP) {
            var JP, RP, AP, fP, sP, SP, GP;
            for (WP(JP = "" + (PP || ""), RP = JP.length, AP = [], fP = pP[1], sP = pP[1], SP = -pP[2]), GP = pP[1]; GP < RP; GP++) {
              var lP = 'WZsErCjceYLRKh9m{P*=80QpJ#xU4;!%1v)BfdigSITF^k&VD(+5b_X[.nlMt>Nuy]owA$O3GzH,7q?`}~/|@<"a2:6'.indexOf(JP[GP]);
              if (lP !== -pP[2])
                if (SP < pP[1]) SP = lP;
                else {
                  WP(SP += lP * pP[27], fP |= SP << sP, sP += (SP & pP[28]) > pP[29] ? pP[30] : pP[31]);
                  do {
                    WP(AP.push(fP & pP[11]), fP >>= pP[3], sP -= pP[3])
                  } while (sP > pP[7]);
                  SP = -pP[2]
                }
            }
            return SP > -pP[2] && AP.push((fP | SP << sP) & pP[11]), LP(AP)
          }

          function oP(...PP) {
            return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = XP(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
          }

          function NP(...PP) {
            WP(PP[pP[12]] = pP[1], PP[pP[33]] = function(...JP) {
              return WP(JP[pP[12]] = pP[0], JP[pP[33]] = [], JP[pP[15]] = JP[pP[1]].length, JP[pP[1]].sort(((PP, JP) => PP - JP)), PP[-pP[68]](JP[pP[33]], [], pP[1], JP[pP[15]], JP[pP[1]], JP[pP[2]])), JP[pP[33]]
            }, PP[-pP[68]] = function(...JP) {
              if (WP(JP[pP[12]] = pP[9], JP[-pP[69]] = pP[53]), !(JP[pP[42]] < pP[1])) {
                if (JP[pP[42]] === pP[1]) return JP[pP[1]].push(JP[pP[2]]);
                for (JP[pP[7]] = JP[pP[0]]; JP[pP[7]] < JP[pP[15]] && !(JP[pP[17]][JP[pP[7]]] > JP[pP[42]]); JP[pP[7]]++) JP[pP[7]] > JP[pP[0]] && JP[pP[17]][JP[pP[7]]] === JP[pP[17]][JP[pP[7]] - pP[2]] || WP(JP[-pP[69]] = Array.from(JP[pP[2]]), JP[-pP[69]].push(JP[pP[17]][JP[pP[7]]]), PP[-pP[68]](JP[pP[1]], JP[-pP[69]], JP[pP[7]] + pP[2], JP[pP[15]], JP[pP[17]], JP[pP[42]] - JP[pP[17]][JP[pP[7]]]))
              }
            }, console.log(PP[pP[33]]))
          }
          oP(171) + pP[70] in HP && NP(), fP()[oP(172)](ZP, ZP, DP, rP)
        }
        WP(PP[pP[6]] = (0, sP[pP[70]])(PP[pP[6]], 1, Math[zP(pP[71])](pP[2], Math[zP(173)](pP[1], -OP, pP[2] - mP / PP[pP[42]]))), fP()[zP(174)](ZP, ZP, TP))
      }
      const IP = hP;
      WP(fP()[JP(175)](IP, ZP, YP), IP[pP[2]] = pP[1], PP[pP[72]] = fP()[JP(176)](IP)), wP || (PP[pP[72]] *= PP[pP[6]]);
      const gP = PP[pP[9]][JP(177) + JP(178) + JP(179)],
        jP = gP ? Math[JP(180)](gP, PP[pP[72]]) : PP[pP[72]];
      fP()[JP(181) + JP(182)](IP, IP);
      const vP = PP[pP[7]] !== pP[53] && void 0 !== PP[pP[7]] ? PP[pP[7]] : PP[pP[9]][JP(183) + JP(184) + JP(185) + JP(186)];
      if (jP > pP[1]) {
        function cP(...PP) {
          for (WP(PP[pP[12]] = pP[2], PP[pP[33]] = 'xZsVaqflORiAwt<5pJDXG{Y.}j%~>=]|4!;FQKh*BNLHn@ozb2:6v1yCP)u(#?$US"c98`Mke7/0[+d^ITWmr3,E_&g', PP[pP[0]] = "" + (PP[pP[1]] || ""), PP[pP[73]] = PP[pP[0]].length, PP[pP[20]] = [], PP[-pP[77]] = pP[1], PP[pP[78]] = pP[1], PP[pP[76]] = -pP[2]), PP[pP[74]] = pP[1]; PP[pP[74]] < PP[pP[73]]; PP[pP[74]]++)
            if (PP[pP[75]] = PP[pP[33]].indexOf(PP[pP[0]][PP[pP[74]]]), PP[pP[75]] !== -pP[2])
              if (PP[pP[76]] < pP[1]) PP[pP[76]] = PP[pP[75]];
              else {
                WP(PP[pP[76]] += PP[pP[75]] * pP[27], PP[-pP[77]] |= PP[pP[76]] << PP[pP[78]], PP[pP[78]] += (PP[pP[76]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
                do {
                  WP(PP[pP[20]].push(PP[-pP[77]] & pP[11]), PP[-pP[77]] >>= pP[3], PP[pP[78]] -= pP[3])
                } while (PP[pP[78]] > pP[7]);
                PP[pP[76]] = -pP[2]
              } return PP[pP[76]] > -pP[2] && PP[pP[20]].push((PP[-pP[77]] | PP[pP[76]] << PP[pP[78]]) & pP[11]), LP(PP[pP[20]])
        }

        function FP(...PP) {
          return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = cP(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
        }

        function kP() {
          module.exports = async (PP = (...PP) => {
            throw PP[pP[12]] = pP[1], new Error(function(...PP) {
              return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = function(...PP) {
                for (WP(PP[pP[12]] = pP[2], PP[pP[2]] = '*6u}#7)0~y_{!t%P=cpvFS;.$`Ji[Nnsk:ej1bRx2HZ/Tq^+O@Y3Wmh?Io4V<l8CzE9gXK,DfdAB|>UMG"QLw5r&a](', PP[-pP[79]] = "" + (PP[pP[1]] || ""), PP[-pP[80]] = PP[-pP[79]].length, PP[pP[82]] = [], PP[pP[42]] = pP[1], PP[pP[81]] = pP[1], PP[pP[7]] = -pP[2]), PP[pP[3]] = pP[1]; PP[pP[3]] < PP[-pP[80]]; PP[pP[3]]++)
                  if (PP[pP[6]] = PP[pP[2]].indexOf(PP[-pP[79]][PP[pP[3]]]), PP[pP[6]] !== -pP[2])
                    if (PP[pP[7]] < pP[1]) PP[pP[7]] = PP[pP[6]];
                    else {
                      WP(PP[pP[7]] += PP[pP[6]] * pP[27], PP[pP[42]] |= PP[pP[7]] << PP[pP[81]], PP[pP[81]] += (PP[pP[7]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
                      do {
                        WP(PP[pP[82]].push(PP[pP[42]] & pP[11]), PP[pP[42]] >>= pP[3], PP[pP[81]] -= pP[3])
                      } while (PP[pP[81]] > pP[7]);
                      PP[pP[7]] = -pP[2]
                    } return PP[pP[7]] > -pP[2] && PP[pP[82]].push((PP[pP[42]] | PP[pP[7]] << PP[pP[81]]) & pP[11]), LP(PP[pP[82]])
              }(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
            }(188))
          }) => {
            const JP = new Set(process.argv.slice(pP[0]));
            if (!JP.has(FP(189))) {
              if (JP.size !== pP[2]) return pP[83];
              if (!JP.has("-v")) return pP[83]
            }
            return await (async () => {
              function JP(...PP) {
                return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = function(PP) {
                  var JP, RP, AP, fP, sP, SP, GP;
                  for (WP(JP = "" + (PP || ""), RP = JP.length, AP = [], fP = pP[1], sP = pP[1], SP = -pP[2]), GP = pP[1]; GP < RP; GP++) {
                    var lP = 'WFuBd!A;0tL=[6r]%Q49E#?p{Z5hHD1TbjO/yJ@2.,XeIxM$K*nwgl~<iUCoVa}qkN:&(f>Sv^87zm3_"G+`cP)Rs|Y'.indexOf(JP[GP]);
                    if (lP !== -pP[2])
                      if (SP < pP[1]) SP = lP;
                      else {
                        WP(SP += lP * pP[27], fP |= SP << sP, sP += (SP & pP[28]) > pP[29] ? pP[30] : pP[31]);
                        do {
                          WP(AP.push(fP & pP[11]), fP >>= pP[3], sP -= pP[3])
                        } while (sP > pP[7]);
                        SP = -pP[2]
                      }
                  }
                  return SP > -pP[2] && AP.push((fP | SP << sP) & pP[11]), LP(AP)
                }(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
              }
              return void 0 === await PP() ? JP(192) + "l)" : ""
            })(), pP[92]
          }
        }
        FP(187) + "9" in HP && kP();
        let qP = PP[pP[0]][FP(193) + FP(194)] * vP;
        if (!wP) {
          function dP(...PP) {
            for (WP(PP[pP[12]] = pP[2], PP[pP[2]] = 'w=kA6"(,qBUrJEs~MoC|n95KvO?!meXy^{S1Nf+PI*Zc]H.2>h;D_}gxVl4tYuT3[p&iFW/zG`d#@:L078$)%ajRQb<', PP[pP[21]] = "" + (PP[pP[1]] || ""), PP[-pP[84]] = PP[pP[21]].length, PP[-pP[36]] = [], PP[pP[42]] = pP[1], PP[pP[9]] = pP[1], PP[pP[7]] = -pP[2]), PP[pP[15]] = pP[1]; PP[pP[15]] < PP[-pP[84]]; PP[pP[15]]++)
              if (PP[pP[79]] = PP[pP[2]].indexOf(PP[pP[21]][PP[pP[15]]]), PP[pP[79]] !== -pP[2])
                if (PP[pP[7]] < pP[1]) PP[pP[7]] = PP[pP[79]];
                else {
                  WP(PP[pP[7]] += PP[pP[79]] * pP[27], PP[pP[42]] |= PP[pP[7]] << PP[pP[9]], PP[pP[9]] += (PP[pP[7]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
                  do {
                    WP(PP[-pP[36]].push(PP[pP[42]] & pP[11]), PP[pP[42]] >>= pP[3], PP[pP[9]] -= pP[3])
                  } while (PP[pP[9]] > pP[7]);
                  PP[pP[7]] = -pP[2]
                } return PP[pP[7]] > -pP[2] && PP[-pP[36]].push((PP[pP[42]] | PP[pP[7]] << PP[pP[9]]) & pP[11]), LP(PP[-pP[36]])
          }

          function KP(PP) {
            return typeof GP[PP] === pP[18] ? GP[PP] = dP(lP[PP]) : GP[PP]
          }
          qP *= PP[pP[0]][KP(pP[82]) + KP(196)]
        }
        let eP = PP[pP[0]][FP(197) + FP(198) + "ss"] * jP;
        if (jP < .3) {
          function BP(...PP) {
            for (WP(PP[pP[12]] = pP[2], PP[-pP[40]] = 'ad5ugO+hvE3H:wWV0kKqA)/XmY(#%L_{MF`j*^b<&s@Ro!IB$9iyU2refx]ntGC8=S."|c}JQ?[lTZ1,N7pP~4;z6>D', PP[pP[0]] = "" + (PP[pP[1]] || ""), PP[-pP[86]] = PP[pP[0]].length, PP[-pP[90]] = [], PP[-pP[88]] = pP[1], PP[-pP[89]] = pP[1], PP[-pP[87]] = -pP[2]), PP[pP[85]] = pP[1]; PP[pP[85]] < PP[-pP[86]]; PP[pP[85]]++)
              if (PP[pP[6]] = PP[-pP[40]].indexOf(PP[pP[0]][PP[pP[85]]]), PP[pP[6]] !== -pP[2])
                if (PP[-pP[87]] < pP[1]) PP[-pP[87]] = PP[pP[6]];
                else {
                  WP(PP[-pP[87]] += PP[pP[6]] * pP[27], PP[-pP[88]] |= PP[-pP[87]] << PP[-pP[89]], PP[-pP[89]] += (PP[-pP[87]] & pP[28]) > pP[29] ? pP[30] : pP[31]);
                  do {
                    WP(PP[-pP[90]].push(PP[-pP[88]] & pP[11]), PP[-pP[88]] >>= pP[3], PP[-pP[89]] -= pP[3])
                  } while (PP[-pP[89]] > pP[7]);
                  PP[-pP[87]] = -pP[2]
                } return PP[-pP[87]] > -pP[2] && PP[-pP[90]].push((PP[-pP[88]] | PP[-pP[87]] << PP[-pP[89]]) & pP[11]), LP(PP[-pP[90]])
          }

          function QP(...PP) {
            return PP[pP[12]] = pP[2], typeof GP[PP[pP[1]]] === pP[18] ? GP[PP[pP[1]]] = BP(lP[PP[pP[1]]]) : GP[PP[pP[1]]]
          }

          function CP(...PP) {
            WP(PP[pP[12]] = pP[1], PP[pP[33]] = function(...JP) {
              return JP[pP[12]] = pP[0], PP[-pP[91]]({}, JP[pP[1]], JP[pP[2]])
            }, PP[-pP[91]] = function(JP, RP, AP) {
              var fP, sP, SP, GP = {};
              if (JP[RP + AP] !== pP[19]) return JP[RP + AP];
              if (RP === AP) return pP[92];
              for (fP = pP[1]; fP < RP.length; fP++) GP[RP[fP]] === pP[19] && (GP[RP[fP]] = pP[1]), GP[AP[fP]] === pP[19] && (GP[AP[fP]] = pP[1]), WP(GP[RP[fP]]++, GP[AP[fP]]--);
              for (sP in GP)
                if (GP[sP] !== pP[1]) return JP[RP + AP] = pP[83], pP[83];
              for (SP = pP[2]; SP < RP.length; SP++)
                if (PP[-pP[91]](JP, RP.substr(pP[1], SP), AP.substr(pP[1], SP)) && PP[-pP[91]](JP, RP.substr(SP), AP.substr(SP)) || PP[-pP[91]](JP, RP.substr(pP[1], SP), AP.substr(AP.length - SP)) && PP[-pP[91]](JP, RP.substr(SP), AP.substr(pP[1], AP.length - SP))) return JP[RP + AP] = pP[92], pP[92];
              return JP[RP + AP] = pP[83], pP[83]
            }, console.log(PP[pP[33]]))
          }
          QP(199) + pP[52] in HP && CP(), eP *= jP
        }
        qP > eP && (qP = eP), WP(fP()[FP(200)](IP, IP, qP), PP[pP[17]][FP(pP[87]) + FP(202)](IP))
      }
      PP[pP[17]][JP(203) + pP[93]] = PP[pP[0]][JP(204) + JP(pP[51]) + pP[93]] * (wP ? AP : SP)
    }
  },
  41567: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      h: () => GP
    });
    var AP = RP(41569),
      fP = RP(2356);
    const sP = 2,
      SP = 1,
      GP = {
        Rg: 1,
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

    function lP(PP, JP, RP, GP, lP, wP, IP) {
      if (lP.speed) return (0, AP.d)(JP, RP, GP, lP, wP, IP, PP), void(lP.ticksToReachMaxIdleFriction = sP);
      const gP = GP.isOnGround(),
        jP = JP.bloxd.getSyncedClientOptions(JP.bloxd.getPlayerReader(RP)),
        vP = null === jP ? JP.bloxd.getClientPredictedOption(RP, "groundFrictionScale") : jP.groundFrictionScale,
        yP = null === jP ? JP.bloxd.getClientPredictedOption(RP, "airFrictionScale") : jP.airFrictionScale,
        zP = gP ? vP : yP,
        pP = Math.max(SP, zP),
        xP = lP.ticksToReachMaxIdleFriction / sP,
        LP = (0, fP.z)(pP, zP, xP);
      wP.friction = PP.standingFriction * ((null === jP ? JP.bloxd.getClientPredictedOption(RP, "airMomentumConservation") : jP.airMomentumConservation) ? LP : zP), lP.ticksToReachMaxIdleFriction > 0 && lP.ticksToReachMaxIdleFriction--
    }
  },
  42150: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => yP,
      d: () => HP,
      e: () => TP,
      h: () => DP,
      l: () => YP,
      m: () => iP,
      n: () => pP,
      o: () => vP,
      s: () => zP,
      v: () => WP,
      z: () => mP
    });
    var AP = RP(8524),
      fP = RP(40925),
      sP = RP(11649),
      SP = RP(41559);
    const GP = (0, sP.h)("Water"),
      lP = (0, sP.h)("Lava"),
      wP = (0, sP.h)("Air"),
      IP = {
        physicsState: {
          type: AP.s.CAR,
          tier: AP.k.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      gP = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function jP(PP, JP, RP) {
      return {
        meshItemName: `INTERNAL_MESH_${PP}`,
        physicsState: {
          type: AP.s.CAR,
          tier: JP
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
            icon: PP
          },
          ...RP
        }
      }
    }
    const vP = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: AP.s.BOAT,
            tier: AP.h.WOOD
          },
          validBlockIds: [GP, lP],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: AP.s.BOAT,
            tier: AP.h.OBSIDIAN
          },
          validBlockIds: [GP, lP],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: AP.s.BOAT,
            tier: AP.h.SPEED
          },
          validBlockIds: [GP],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: AP.s.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...IP,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: AP.s.CAR,
            tier: AP.k.OFF_ROADER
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
          ...gP,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: AP.s.CAR,
            tier: AP.k.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...gP,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: AP.s.CAR,
            tier: AP.k.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...gP,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: AP.s.CAR,
            tier: AP.k.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...gP,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: AP.s.CAR,
            tier: AP.k.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: AP.s.CAR,
            tier: AP.k.ARMORED_CAR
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
            type: AP.s.CAR,
            tier: AP.k.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": jP("City Mini", AP.k.CAR),
        "Muscle Car": jP("Muscle Car", AP.k.CAR),
        "Police Car": jP("Police Car", AP.k.CAR),
        "F1 Racer": jP("F1 Racer", AP.k.KART),
        Truck: jP("Truck", AP.k.ARMORED_CAR),
        "Monster Truck": jP("Monster Truck", AP.k.OFF_ROADER),
        "Amphibious Buggy": {
          ...jP("Amphibious Buggy", AP.k.OFF_ROADER, {
            Rg: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, SP.i)(AP.s.CAR, AP.k.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: jP("Motorcycle", AP.k.KART)
      },
      yP = Object.values(vP).map((PP => PP.meshItemName));

    function zP(PP) {
      for (const JP of fP.e)
        if (vP[JP].meshItemName === PP) return JP;
      return null
    }

    function pP(PP, JP) {
      const RP = PP.validBlockIds;
      if (Array.isArray(RP)) return RP.includes(JP);
      if (JP === wP) return !1;
      if ("solidBlocks" === RP) return !0 !== sP.f[JP].Tv;
      if ("solidBlocksOrFluid" === RP) return !0;
      throw new Error(`Unsupported validBlockIds for ${JP}: ${JSON.stringify(RP)}`)
    }
    const xP = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      LP = {
        "Yellow Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.YELLOW
          }
        },
        "White Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.WHITE
          }
        },
        "Red Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.RED
          }
        },
        "Purple Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.PINK
          }
        },
        "Orange Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.GREEN
          }
        },
        "Gray Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.CYAN
          }
        },
        "Brown Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.BROWN
          }
        },
        "Blue Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.BLUE
          }
        },
        "Black Balloon": {
          ...xP,
          physicsState: {
            type: AP.s.BALLOON,
            tier: AP.d.BLACK
          }
        }
      };

    function HP(PP) {
      var JP;
      return null === PP || void 0 === PP ? null : null !== (JP = LP[PP]) && void 0 !== JP ? JP : null
    }
    const ZP = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      nP = {
        "Wood Hang Glider": {
          ...ZP,
          physicsState: {
            type: AP.s.GLIDER,
            tier: AP.l.WOOD
          }
        },
        "Iron Hang Glider": {
          ...ZP,
          physicsState: {
            type: AP.s.GLIDER,
            tier: AP.l.IRON
          }
        },
        "Gold Hang Glider": {
          ...ZP,
          physicsState: {
            type: AP.s.GLIDER,
            tier: AP.l.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...ZP,
          physicsState: {
            type: AP.s.GLIDER,
            tier: AP.l.DIAMOND
          }
        }
      };

    function DP(PP, JP) {
      return null === PP ? `none:${JP}` : `${PP.physicsState.type}:${PP.physicsState.tier}:${JP}`
    }

    function TP(PP) {
      var JP;
      return null === PP || void 0 === PP ? null : null !== (JP = nP[PP]) && void 0 !== JP ? JP : null
    }
    const hP = new Set(Object.values(LP).map((PP => PP.physicsState.type))),
      aP = new Set(Object.values(nP).map((PP => PP.physicsState.type)));

    function YP(PP) {
      return hP.has(PP)
    }

    function iP(PP) {
      return aP.has(PP)
    }

    function WP(PP) {
      return PP === AP.s.DEFAULT || function(PP) {
        return hP.has(PP) || aP.has(PP)
      }(PP)
    }

    function mP(PP) {
      return !WP(PP) && PP !== AP.s.SLEEPING
    }
  },
  8524: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => fP,
      k: () => lP,
      l: () => sP,
      o: () => wP,
      s: () => AP,
      w: () => GP
    });
    let AP = function(PP) {
        return PP[PP.DEFAULT = 0] = "DEFAULT", PP[PP.BOAT = 1] = "BOAT", PP[PP.GLIDER = 2] = "GLIDER", PP[PP.BALLOON = 3] = "BALLOON", PP[PP.SLEEPING = 4] = "SLEEPING", PP[PP.RIDING_MOB = 5] = "RIDING_MOB", PP[PP.CAR = 6] = "CAR", PP[PP.HOVERCRAFT = 7] = "HOVERCRAFT", PP
      }({}),
      fP = function(PP) {
        return PP[PP.WOOD = 0] = "WOOD", PP[PP.OBSIDIAN = 1] = "OBSIDIAN", PP[PP.SPEED = 2] = "SPEED", PP
      }({}),
      sP = function(PP) {
        return PP[PP.WOOD = 0] = "WOOD", PP[PP.IRON = 1] = "IRON", PP[PP.GOLD = 2] = "GOLD", PP[PP.DIAMOND = 3] = "DIAMOND", PP
      }({}),
      SP = function(PP) {
        return PP[PP.YELLOW = 0] = "YELLOW", PP[PP.WHITE = 1] = "WHITE", PP[PP.RED = 2] = "RED", PP[PP.PURPLE = 3] = "PURPLE", PP[PP.PINK = 4] = "PINK", PP[PP.ORANGE = 5] = "ORANGE", PP[PP.MAGENTA = 6] = "MAGENTA", PP[PP.LIME = 7] = "LIME", PP[PP.LIGHT_GRAY = 8] = "LIGHT_GRAY", PP[PP.LIGHT_BLUE = 9] = "LIGHT_BLUE", PP[PP.GREEN = 10] = "GREEN", PP[PP.GRAY = 11] = "GRAY", PP[PP.CYAN = 12] = "CYAN", PP[PP.BROWN = 13] = "BROWN", PP[PP.BLUE = 14] = "BLUE", PP[PP.BLACK = 15] = "BLACK", PP
      }({}),
      GP = function(PP) {
        return PP[PP.ROTATION_1 = 0] = "ROTATION_1", PP[PP.ROTATION_2 = 1] = "ROTATION_2", PP[PP.ROTATION_3 = 2] = "ROTATION_3", PP[PP.ROTATION_4 = 3] = "ROTATION_4", PP
      }({}),
      lP = function(PP) {
        return PP[PP.KART = 0] = "KART", PP[PP.OFF_ROADER = 1] = "OFF_ROADER", PP[PP.CAR = 2] = "CAR", PP[PP.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", PP[PP.ARMORED_CAR = 4] = "ARMORED_CAR", PP[PP.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", PP[PP.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", PP[PP.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", PP
      }({});
    AP.DEFAULT, AP.BOAT, fP.SPEED, AP.GLIDER, sP.DIAMOND, AP.BALLOON, SP.BLACK, AP.SLEEPING, GP.ROTATION_4, AP.RIDING_MOB, AP.CAR, lP.MOONSTONE_MINING_DRILL, AP.HOVERCRAFT;
    let wP = function(PP) {
      return PP[PP.NORMAL = 0] = "NORMAL", PP[PP.GLIDING = 1] = "GLIDING", PP[PP.FLOATING = 2] = "FLOATING", PP
    }({})
  },
  42164: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => SP,
      i: () => fP,
      k: () => GP
    });
    var AP = RP(465);
    const fP = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...RP(762).s.map((PP => `${PP} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...AP.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      sP = ["Obby RPG"];

    function SP(PP) {
      const JP = PP.indexOf("|");
      return -1 === JP ? {
        item: PP,
        clientPredictedThrower: null
      } : {
        item: PP.slice(0, JP),
        clientPredictedThrower: PP.slice(JP + 1)
      }
    }
    const GP = [...fP, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);