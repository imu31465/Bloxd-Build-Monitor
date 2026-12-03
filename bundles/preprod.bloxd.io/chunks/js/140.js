export const id = 140;
export const ids = [140];
export const modules = {
  39809: (II, RI, sI) => {
    function WI(II, RI, sI, WI) {
      return !(sI && !II.aimable) && (!RI || II.gun && "head" !== WI)
    }

    function QI(II) {
      return Math.max(.1 * II, 1)
    }

    function TI(II, RI) {
      return !II && RI
    }
    sI.d(RI, {
      e: () => TI,
      h: () => QI,
      j: () => WI
    })
  },
  39818: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      g: () => eI
    });
    let WI = null;
    const QI = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      TI = {
        crosshairAccuracy: II => {
          const RI = QI.crosshairAccuracy.at(-1);
          RI ? RI.hook(II) : WI = II
        },
        turnDamageIndicators: II => {
          var RI;
          null === (RI = QI.turnDamageIndicators.at(-1)) || void 0 === RI || RI.hook(II)
        },
        turnSoundCues: II => {
          var RI;
          null === (RI = QI.turnSoundCues.at(-1)) || void 0 === RI || RI.hook(II)
        }
      };

    function eI(II, RI) {
      const sI = {
          hook: RI
        },
        eI = QI[II];
      if (eI.push(sI), "crosshairAccuracy" === II && null !== WI) {
        const II = WI;
        WI = null, TI.crosshairAccuracy(II)
      }
      return () => {
        const II = eI.indexOf(sI); - 1 !== II && eI.splice(II, 1)
      }
    }

    function gI() {
      return TI
    }
  },
  36537: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => QI
    });
    var WI = sI(30);

    function QI(II, RI) {
      return II && !RI
    }

    function TI() {
      return QI(WI.b.get("isTouchScreen"), WI.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40977: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      i: () => eI
    });
    var WI = sI(11334),
      QI = sI(11309),
      TI = sI(421);
    const eI = {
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
      ...gI("White"),
      ...gI("Orange"),
      ...gI("Magenta"),
      ...gI("Light Blue"),
      ...gI("Yellow"),
      ...gI("Lime"),
      ...gI("Pink"),
      ...gI("Gray"),
      ...gI("Light Gray"),
      ...gI("Cyan"),
      ...gI("Purple"),
      ...gI("Blue"),
      ...gI("Brown"),
      ...gI("Green"),
      ...gI("Red"),
      ...gI("Black"),
      ...gI("Draugr"),
      ...gI("Skull"),
      ...gI("Rainbow"),
      ...MI("Sheep"),
      ...MI("Cow"),
      ...MI("Pig"),
      ...MI("Horse"),
      ...MI("Camel"),
      ...MI("Wolf"),
      ...MI("Deer"),
      ...MI("Wildcat"),
      ...OI("Radar"),
      ...OI("Inactive Radar"),
      ...OI("Active Radar"),
      ...lI("Magenta"),
      ...lI("Light Gray"),
      ...lI("Red"),
      ...lI("White"),
      ...lI("Orange"),
      ...lI("Light Blue"),
      ...lI("Yellow"),
      ...lI("Lime"),
      ...lI("Pink"),
      ...lI("Gray"),
      ...lI("Cyan"),
      ...lI("Purple"),
      ...lI("Blue"),
      ...lI("Brown"),
      ...lI("Green"),
      ...lI("Black"),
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
        const II = "Lunite Auto Miner";
        return {
          [II]: {
            positions: [{
              block: II,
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
          [`${II}|meta|rot2`]: {
            positions: [{
              block: `${II}|meta|rot2`,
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
          [`${II}|meta|rot3`]: {
            positions: [{
              block: `${II}|meta|rot3`,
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
          [`${II}|meta|rot4`]: {
            positions: [{
              block: `${II}|meta|rot4`,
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
        const II = {
            1: II => ({
              x: 0,
              z: II
            }),
            2: II => ({
              x: II,
              z: 0
            }),
            3: II => ({
              x: 0,
              z: -II
            }),
            4: II => ({
              x: -II,
              z: 0
            })
          },
          RI = {};
        for (let sI = 1; sI <= 4; sI++) {
          const QI = 1 === sI ? "" : `|meta|rot${sI}`;
          RI[`${WI.b[0].block}${QI}`] = {
            positions: WI.b.map((RI => {
              let {
                block: WI,
                y: TI,
                z: eI
              } = RI;
              return {
                block: `${WI}${QI}`,
                y: TI,
                ...II[sI](eI)
              }
            }))
          }
        }
        return RI
      }(),
      ... function() {
        const II = {};
        for (let RI = 1; RI <= WI.h; RI++) {
          const sI = (0, WI.Xb)(RI),
            QI = WI.l[RI - 1],
            TI = [{
              block: sI,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const II of WI.e)
            for (let RI = 1; RI <= QI; RI++) {
              if ("southwest" === II && 1 === RI) continue;
              const {
                x: sI,
                z: QI
              } = WI.g[II];
              TI.push({
                block: (0, WI.Vb)(II, RI),
                x: sI,
                y: RI - 1,
                z: QI
              })
            }
          II[sI] = {
            positions: TI
          }
        }
        return II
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

    function gI(II) {
      return {
        [`${II} Banner`]: {
          positions: [{
            block: `${II} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${II} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${II} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${II} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${II} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${II} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${II} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${II} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function MI(II) {
      const RI = (0, TI.nc)(II);
      return {
        [RI]: {
          positions: [{
            block: RI,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${RI} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${RI} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${RI} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${RI}|meta|rot2`]: {
          positions: [{
            block: `${RI}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${RI} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${RI} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${RI} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${RI}|meta|rot3`]: {
          positions: [{
            block: `${RI}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${RI} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${RI} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${RI} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${RI}|meta|rot4`]: {
          positions: [{
            block: `${RI}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${RI} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${RI} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${RI} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function OI(II) {
      const RI = `_${II} Back`,
        sI = `_${II} Dish`;
      return {
        [II]: {
          positions: [{
            block: II,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: RI,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: sI,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${II}|meta|rot2`]: {
          positions: [{
            block: `${II}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${RI}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${sI}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${II}|meta|rot3`]: {
          positions: [{
            block: `${II}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${RI}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${sI}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${II}|meta|rot4`]: {
          positions: [{
            block: `${II}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${RI}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${sI}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function lI(II) {
      const RI = `Small ${II} Pod`;
      return {
        [RI]: {
          positions: [{
            block: RI,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${II} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${II} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const cI in eI) {
      for (const II of eI[cI].positions)
        if (II.id = QI.l[II.block].id, cI === II.block && (0 !== II.x || 0 !== II.y || 0 !== II.z)) throw new Error(`Multiblock "${cI}" has main block "${II.block}" at non-origin position (${II.x}, ${II.y}, ${II.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      eI[QI.l[cI].id] = eI[cI]
    }
    const AI = {};
    for (const cI in eI)
      for (const {
          block: II,
          x: RI,
          y: sI,
          z: WI
        }
        of eI[cI].positions) {
        const TI = {
          mainMultiblock: cI,
          compX: RI,
          compY: sI,
          compZ: WI
        };
        AI[II] = TI, AI[QI.l[II].id] = TI
      }
  },
  41405: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      g: () => gI
    });
    var WI = sI(11309),
      QI = sI(11357),
      TI = sI(11359);
    const eI = QI.s.map((II => {
      let {
        dx: RI,
        dz: sI
      } = II;
      return [RI, 0, sI]
    }));

    function gI(II) {
      const RI = WI.l[II];
      return !!RI && II !== WI.e && !RI.model && !RI.Sz && !1 !== RI.solid && !RI.cX
    }
    class MI {
      constructor(II) {
        this.model = II, this.reshapeOffsets = [...eI, [0, -1, 0]]
      }
      handles(II) {
        const RI = WI.l[II];
        return (null === RI || void 0 === RI ? void 0 : RI.model) === this.model && void 0 !== RI.attachedTop
      }
      affects(II) {
        return this.handles(II) || gI(II) || (0, TI.x)(WI.l[II])
      }
      shape(II, RI, sI, eI, MI) {
        let OI = this.handles(II(RI, sI + 1, eI)) ? QI.i : 0;
        return QI.s.forEach(((MI, lI) => {
          let {
            dx: AI,
            dz: cI
          } = MI;
          const zI = II(RI + AI, sI, eI + cI);
          (this.handles(zI) || gI(zI) || function(II, RI) {
            const sI = WI.l[II];
            return (0, TI.x)(sI) && (0, TI.p)(sI.meta.rot) === (0 !== QI.s[RI].dx)
          }(zI, lI)) && (OI |= 1 << lI)
        })), (0, WI.p)((0, QI.m)(WI.l[MI].meta.rootName, OI))
      }
    }
  },
  41176: (II, RI, sI) => {
    function WI(II, RI) {
      var sI;
      RI || (RI = {});
      const WI = null !== (sI = RI.customAttributes) && void 0 !== sI ? sI : {};
      var QI, TI, eI;
      "Gun" === (null === II || void 0 === II ? void 0 : II.type) && (WI.shotsLeft = null !== (QI = null !== (TI = WI.shotsLeft) && void 0 !== TI ? TI : null === (eI = WI.gunStats) || void 0 === eI ? void 0 : eI.clipSize) && void 0 !== QI ? QI : II.clipSize);
      if (WI.enchantmentTier && (WI.enchantmentTier = WI.enchantmentTier.toString()), WI.enchantments)
        for (const AI in WI.enchantments) {
          const II = WI.enchantments[AI];
          if ("number" !== typeof II) {
            const RI = parseInt(II);
            isNaN(RI) || RI < 0 ? WI.enchantments[AI] = void 0 : WI.enchantments[AI] = RI > 1e9 ? 1e9 : RI
          }
        }
      if (WI.enchantmentData)
        for (const AI in WI.enchantmentData) {
          const II = WI.enchantmentData[AI];
          if (!II) continue;
          if ("object" !== typeof II) {
            WI.enchantmentData[AI] = void 0;
            continue
          }
          const RI = II.icon,
            sI = II.description;
          var gI, MI, OI, lI;
          if ("string" !== typeof RI) WI.enchantmentData[AI].icon = null !== (gI = null === RI || void 0 === RI || null === (MI = RI.toString) || void 0 === MI ? void 0 : MI.call(RI)) && void 0 !== gI ? gI : void 0;
          if ("string" !== typeof sI) WI.enchantmentData[AI].description = null !== (OI = null === sI || void 0 === sI || null === (lI = sI.toString) || void 0 === lI ? void 0 : lI.call(sI)) && void 0 !== OI ? OI : void 0
        }
      return RI.customAttributes = WI, RI
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  41397: (II, RI, sI) => {
    sI.d(RI, {
      b: () => HI,
      d: () => wI,
      e: () => MI,
      g: () => AI,
      h: () => pI
    });
    var WI = sI(11309),
      QI = sI(11343),
      TI = sI(41405);
    const eI = (0, WI.p)("Noticeboard"),
      gI = (0, WI.p)("Standing Noticeboard|meta|rot4|lrud");

    function MI(II) {
      return eI <= II && II <= gI
    }
    const OI = new Uint8Array(gI - eI + 1);
    for (let vI = eI; vI <= gI; vI++) OI[vI - eI] = (0, QI.t)(WI.l[vI].meta.metaStr);
    const lI = 64,
      AI = lI * lI,
      [cI, zI, JI, qI] = [0, 1, 2, 3];

    function XI(II) {
      var RI, sI;
      return "string" === typeof(null === II || void 0 === II || null === (RI = II.persisted) || void 0 === RI || null === (sI = RI.shared) || void 0 === sI ? void 0 : sI.text)
    }

    function wI(II) {
      return XI(II) && "" !== II.persisted.shared.text.trim()
    }

    function EI(II, RI) {
      let [sI, , WI] = RI;
      const [TI, , eI] = QI.z[II][zI];
      return sI * TI + WI * eI
    }

    function kI(II, RI, sI) {
      return sI[1] - RI[1] || EI(II, RI) - EI(II, sI)
    }

    function bI(II, RI, sI, TI, gI) {
      var MI;
      let lI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II(RI[0], RI[1], RI[2]);
      if (!(OI[lI - eI] & 1 << sI)) return null;
      const [AI, cI, zI] = QI.z[gI][sI], JI = [RI[0] + AI, RI[1] + cI, RI[2] + zI], qI = II(JI[0], JI[1], JI[2]), XI = null === (MI = WI.l[qI]) || void 0 === MI ? void 0 : MI.meta;
      return (null === XI || void 0 === XI ? void 0 : XI.rootId) === TI && XI.rot === gI && OI[qI - eI] & 1 << (1 ^ sI) ? JI : null
    }

    function xI(II, RI, sI, TI) {
      const eI = II(RI, sI, TI);
      if (!MI(eI)) return null;
      const {
        rootId: gI,
        rot: OI
      } = WI.l[eI].meta, AI = (RI, sI) => {
        let WI = RI,
          QI = 1;
        for (let TI = bI(II, WI, sI, gI, OI); TI && QI < lI; TI = bI(II, WI, sI, gI, OI)) WI = TI, QI++;
        return {
          end: WI,
          cells: QI
        }
      }, XI = AI(AI([RI, sI, TI], cI).end, JI).end, wI = AI(XI, zI).cells, [EI, , kI] = QI.z[OI][zI];
      let xI = 1;
      II: for (; xI < lI; xI++)
        for (let RI = 0; RI < wI; RI++)
          if (!bI(II, [XI[0] + EI * RI, XI[1] - xI + 1, XI[2] + kI * RI], qI, gI, OI)) break II;
      return {
        anchor: XI,
        rootId: gI,
        rot: OI,
        width: wI,
        height: xI
      }
    }

    function SI(II, RI) {
      for (const sI of function(II) {
          let {
            anchor: RI,
            rot: sI,
            width: WI,
            height: TI
          } = II;
          const [eI, , gI] = QI.z[sI][zI], MI = [];
          for (let QI = 0; QI < TI; QI++)
            for (let II = 0; II < WI; II++) MI.push([RI[0] + eI * II, RI[1] - QI, RI[2] + gI * II]);
          return MI
        }(II))
        if (XI(RI(sI[0], sI[1], sI[2]))) return sI;
      return null
    }

    function HI(II, RI, sI, QI, TI) {
      const eI = II(sI, QI, TI);
      if (!MI(eI)) return null;
      const {
        rootId: gI,
        rot: OI
      } = WI.l[eI].meta, lI = [
        [sI, QI, TI]
      ], cI = new Set([lI[0].join()]);
      let zI = lI[0],
        JI = null;
      for (let WI = 0; WI < lI.length; WI++) {
        const sI = lI[WI];
        if (kI(OI, sI, zI) < 0 && (zI = sI), XI(RI(sI[0], sI[1], sI[2]))) {
          const RI = xI(II, sI[0], sI[1], sI[2]);
          (!JI || kI(OI, RI.anchor, JI.anchor) < 0) && (JI = RI)
        }
        for (let RI = 0; RI < 4 && lI.length < AI; RI++) {
          const WI = bI(II, sI, RI, gI, OI);
          WI && !cI.has(WI.join()) && (cI.add(WI.join()), lI.push(WI))
        }
      }
      return JI ??= xI(II, zI[0], zI[1], zI[2]), {
        cells: lI,
        topLeft: zI,
        rect: JI,
        textCell: SI(JI, RI)
      }
    }

    function pI(II, RI, sI, eI, gI) {
      if (null !== sI && MI(sI)) {
        const {
          rootName: II,
          rot: RI
        } = WI.l[sI].meta;
        if (QI.z[RI].some((II => {
            let [RI, sI, WI] = II;
            return RI === eI[0] && sI === eI[1] && WI === eI[2]
          }))) return {
          root: II,
          rot: RI
        }
      }
      const [OI, lI] = QI.p[gI], AI = II(RI[0] - OI, RI[1], RI[2] - lI);
      return {
        root: (0, TI.g)(AI) ? QI.F : QI.C,
        rot: gI
      }
    }
  },
  40808: (II, RI, sI) => {
    sI.d(RI, {
      e: () => vI,
      h: () => pI,
      k: () => jI,
      i: () => dI,
      m: () => nI,
      p: () => KI,
      r: () => LI,
      t: () => ZI
    });
    var WI = sI(8205),
      QI = sI(40815),
      TI = sI(421);
    const eI = {
        yl: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(TI.Pc.map((II => [II, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(TI.Pc.map((II => [II, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      gI = {
        [WI.e.WOOD]: {},
        [WI.e.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [WI.e.SPEED]: {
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
      MI = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      OI = {
        yl: 2.5,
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
        steering: MI
      },
      lI = {
        ...MI,
        gripStrength: 5,
        turnRate: 2.2
      },
      AI = {
        yl: 3,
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
        steering: lI,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function cI(II, RI) {
      return {
        ...AI,
        speedMultiplier: RI,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: II
        },
        horizontalBounciness: 0,
        steering: {
          ...lI,
          turnRate: 1.65
        }
      }
    }
    const zI = {
      [WI.h.KART]: {},
      [WI.h.OFF_ROADER]: AI,
      [WI.h.CAR]: {
        yl: 2.75,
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
          ...MI,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((II => [II, .6])))
      },
      [WI.h.GOLD_MINING_DRILL]: cI("Gold Mining Drill", 5),
      [WI.h.IRON_MINING_DRILL]: cI("Iron Mining Drill", 4),
      [WI.h.DIAMOND_MINING_DRILL]: cI("Diamond Mining Drill", 6),
      [WI.h.MOONSTONE_MINING_DRILL]: cI("Moonstone Mining Drill", 7),
      [WI.h.ARMORED_CAR]: {
        yl: 4.5,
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
          ...MI,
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

    function JI(II) {
      return {
        model: "cameraDirection",
        maxSpeed: II,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const qI = {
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
          activeMovementType: WI.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: JI(13)
      },
      XI = {
        [WI.j.WOOD]: {},
        [WI.j.IRON]: {
          airborneMovement: JI(17)
        },
        [WI.j.GOLD]: {
          airborneMovement: JI(21)
        },
        [WI.j.DIAMOND]: {
          airborneMovement: JI(25)
        }
      },
      wI = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...kI("Red"),
        airborneMode: {
          activeMovementType: WI.m.FLOATING,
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
      EI = {
        [WI.c.YELLOW]: kI("Yellow"),
        [WI.c.WHITE]: kI("White"),
        [WI.c.RED]: kI("Red"),
        [WI.c.PURPLE]: kI("Purple"),
        [WI.c.PINK]: kI("Pink"),
        [WI.c.ORANGE]: kI("Orange"),
        [WI.c.MAGENTA]: kI("Magenta"),
        [WI.c.LIME]: kI("Lime"),
        [WI.c.LIGHT_GRAY]: kI("Light Gray"),
        [WI.c.LIGHT_BLUE]: kI("Light Blue"),
        [WI.c.GREEN]: kI("Green"),
        [WI.c.GRAY]: kI("Gray"),
        [WI.c.CYAN]: kI("Cyan"),
        [WI.c.BROWN]: kI("Brown"),
        [WI.c.BLUE]: kI("Blue"),
        [WI.c.BLACK]: kI("Black")
      };

    function kI(II) {
      return {
        effect: {
          name: "Floating",
          icon: `${II} Balloon`,
          duration: 16e3
        }
      }
    }
    const bI = {
      [WI.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [WI.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [WI.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [WI.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var xI = sI(11309),
      SI = function(II) {
        return II[II.Unset = 0] = "Unset", II[II.Off = 1] = "Off", II[II.On = 2] = "On", II
      }(SI || {});
    class HI {
      constructor(II, RI) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...QI.d,
          ...II
        };
        const sI = {};
        for (const QI in RI) {
          const II = Number(QI);
          sI[II] = {
            ...this.baseSettings,
            ...RI[II]
          }
        }
        this.tierSettings = {
          ...sI
        };
        const WI = {},
          TI = {};
        for (const QI in this.baseSettings) {
          const II = this.baseSettings[QI];
          if ("number" !== typeof II) continue;
          let RI = II,
            sI = II;
          for (const WI in this.tierSettings) {
            const II = this.tierSettings[WI][QI];
            "number" === typeof II && (II > sI && (sI = II), II < RI && (RI = II))
          }
          WI[QI] = RI, TI[QI] = sI
        }
        this.minSettings = {
          ...WI
        }, this.maxSettings = {
          ...TI
        };
        const eI = this.buildTierLookups((II => II.speedMultiplierByBlock), pI),
          gI = this.buildTierLookups((II => II.canAutoStepByBlock), vI);
        this.baseBlockLookups = {
          speedMultiplier: eI.base,
          canAutoStep: gI.base
        };
        const MI = {};
        for (const QI in this.tierSettings) {
          const II = Number(QI);
          MI[II] = {
            speedMultiplier: eI.tiers[II],
            canAutoStep: gI.tiers[II]
          }
        }
        this.tierBlockLookups = MI
      }
      getAllSettingsForTier(II) {
        return null === II ? this.baseSettings : this.tierSettings[II]
      }
      getBlockLookupsForTier(II) {
        return null === II ? this.baseBlockLookups : this.tierBlockLookups[II]
      }
      getMinSetting(II) {
        return this.minSettings[II]
      }
      getMaxSetting(II) {
        return this.maxSettings[II]
      }
      buildTierLookups(II, RI) {
        const sI = II(this.baseSettings),
          WI = RI(sI),
          QI = {};
        for (const TI in this.tierSettings) {
          const eI = Number(TI),
            gI = II(this.tierSettings[eI]);
          QI[eI] = gI === sI ? WI : RI(gI)
        }
        return {
          base: WI,
          tiers: QI
        }
      }
    }

    function pI(II) {
      return (0, TI.Wc)(II) ? null : (0, TI.ib)(xI.t, (RI => {
        var sI;
        return null !== (sI = II[(0, xI.i)(RI)]) && void 0 !== sI ? sI : 1
      }), Float64Array)
    }

    function vI(II) {
      return (0, TI.Wc)(II) ? null : (0, TI.ib)(xI.t, (RI => {
        const sI = II[(0, xI.i)(RI)];
        return void 0 === sI ? SI.Unset : sI ? SI.On : SI.Off
      }), Uint8Array)
    }

    function KI(II, RI, sI) {
      if (II) {
        let sI = !1;
        for (let WI = 0; WI < RI.length; WI++) {
          const QI = II[RI[WI]];
          if (QI === SI.On) return !0;
          QI === SI.Off && (sI = !0)
        }
        if (sI) return !1
      }
      return sI
    }
    const rI = {
      [WI.q.DEFAULT]: new HI(QI.d, {}),
      [WI.q.BOAT]: new HI(eI, gI),
      [WI.q.GLIDER]: new HI(qI, XI),
      [WI.q.BALLOON]: new HI(wI, EI),
      [WI.q.SLEEPING]: new HI({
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
      }, bI),
      [WI.q.RIDING_MOB]: new HI({
        yl: 1,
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
      [WI.q.CAR]: new HI(OI, zI),
      [WI.q.HOVERCRAFT]: new HI({
        yl: .5,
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

    function dI(II) {
      return rI[II]
    }

    function jI(II, RI) {
      return rI[II].getAllSettingsForTier(RI)
    }

    function* nI() {
      for (const II in rI) {
        const RI = Number(II);
        yield RI
      }
    }

    function ZI(II, RI, sI) {
      const WI = RI ? II.fluidSpeedMultiplier : sI ? II.landSpeedMultiplier : II.airSpeedMultiplier;
      return II.speedMultiplier * WI
    }

    function LI(II, RI, sI) {
      return null !== II.fixedHeading ? II.fixedHeading : II.steering ? RI : sI
    }
  },
  40818: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(437),
      QI = sI.n(WI),
      TI = sI(2399);
    let eI;
    var gI, MI, OI, lI, AI, cI, zI, JI, qI;
    const XI = [2, 0, 1, 52, 59, "a", "i", 7, 5, "f", 4, 8, 255, "length", "e", 3, "c", "undefined", void 0, 109, 198, 63, 6, "fromCodePoint", 12, "push", 238, "b", 60, 102, null, 117, 241, 142, 216, 187, 91, 8191, 88, 13, 14, "d", "=", ";", 133, 165, 9, "g", 83, "h", 239, 240, 33, 41, 111, 1023, 183, 65536, 58, 10, 55296, 56320, 127, 128, 78, 31, 15, 18, 178, 140, 97, 235, 138, 208, 70, 192, 62, 224, 181, 103, !1, 151, 152, 153, 147, 148, 149, 150, 154, 155, 156, 161, 166, 167, 168, 169, 170, 171, 120, 232, 54, 248, 242, 24, 1e3, "s=", "/", "sq", 157, 93, 237, 230, 28, 219, 47, 16, 179, 146, 134, 79, 177, 205, 112, 11, 85, 89, 126, 512, 137, 131, 229, 50, 212, 129, 74, 124, 182, 172, 132, 164, 56319, 57343, 65535, 214, 68, 190, 32, 19, 17, 64, 67, 223, 163, 180, 77, " ", "on"];

    function wI(...II) {
      return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = function(...II) {
        for (jI(II[XI[13]] = XI[2], II[XI[5]] = 'bpdeDAVcKXRNMHZ;g8<Y:krJuSv6@Iq5|Bi3f`j^tC9P>Wn4~=h(xl%m})?E2a1s{L#0G"_F+7OQTo].&z/w!y[,*U$', II[XI[0]] = "" + (II[XI[1]] || ""), II[-XI[4]] = II[XI[0]].length, II[XI[10]] = [], II[XI[8]] = XI[1], II[XI[9]] = XI[1], II[XI[7]] = -XI[2]), II[XI[3]] = XI[1]; II[XI[3]] < II[-XI[4]]; II[XI[3]]++)
          if (II[XI[6]] = II[XI[5]].indexOf(II[XI[0]][II[XI[3]]]), II[XI[6]] !== -XI[2])
            if (II[XI[7]] < XI[1]) II[XI[7]] = II[XI[6]];
            else {
              jI(II[XI[7]] += II[XI[6]] * XI[36], II[XI[8]] |= II[XI[7]] << II[XI[9]], II[XI[9]] += (II[XI[7]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
              do {
                jI(II[XI[10]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[XI[9]] -= XI[11])
              } while (II[XI[9]] > XI[7]);
              II[XI[7]] = -XI[2]
            } return II[XI[7]] > -XI[2] && II[XI[10]].push((II[XI[8]] | II[XI[7]] << II[XI[9]]) & XI[12]), EI(II[XI[10]])
      }(MI[II[XI[1]]]) : gI[II[XI[1]]]
    }

    function EI(...II) {
      return II[XI[13]] = XI[2], typeof lI !== XI[17] && lI ? (new lI).decode(new AI(II[XI[1]])) : typeof cI !== XI[17] && cI ? cI.from(II[XI[1]]).toString("utf-8") : qI(II[XI[1]])
    }

    function kI(...II) {
      if (II[XI[13]] = XI[15], II[XI[1]] === wI(XI[122]) + XI[49]) return II[XI[2]] + II[XI[0]]
    }

    function bI() {}
    jI(gI = {}, MI = ["Z;xom(53(Xz056#u28J=qx(I)8bdmZZY!b", 'F%%=[j@K2Ky|a+}9Nt/|T")H=;K:Nd0f"~I@W=yp(2[MSD', 'S;b%<"YC.s$|LD8:.Sl53yDKV', '9`wAfygfVYh31z{u{`d+_"C3/s)oJ6tSTV}=g)34W1MGDfxte#S]q7=4H#=}p', 'SL[Ddf&MML<QpA?@^LB((oa3"{^EP?[@', "|(l5Qwm42N3.C=$C_90|w)7(}HJ.e;:@", 'iODIuhvqXL9Eou1IRsjcc""cuH<Qi`tY;n`@~?=Hp%p+Rvnt2t%m$Tb', "pssVj4mcO1,sqa35HPqcu4I3y?i~{e", "8X@RXTdft:@", "{V.@TmWpTE]OUSMjP`MO)nzH7Z:+&F$I<vWOjydup<pQ&&58V|V5dl7C;k?", "PV;TE.%x2EQlYva8^L]=}/xd|;QD*wgi[~`@Ff&OD", 'Ue~%.O{uaN6"*ueue3HmX)ap{;%kvA', '0V>o*w1n"%3e(?Ov&@gX:j*&AH|xAf5J):1@s?ZnP},ooDp5fVYo[B:fns%', 't~"xj&;cp<8(`g<:gX[xl+wyMZH8z+;6O8,=C7wp', "WMlcn=V{?:&r@4UI_(y@*)d&#M&;FZ_Y`~$KC3sCD", 'O9$KEnn?~Mp%Xfpf62h|"m4y8X]D(Zc5uPBQBysJ~;ExA!fq', 'M<}V~(@<)8"}%SB8!eJ=<', "9INo:FdK7:_7k`Pj#tDhB&@f02t&FedJsE#l&1,3GHfT#?0`&b", "15*Vrxb", 'f%"F``HpP}&=,j=^5IGvsO9<;#ofK;}ItJ0IR[kH#sV?"f?fnV|X', "]L$Kqt]u#sJ5QjOjw9%D~_!ugXdi+6gtT`,x,43Ig2P", '8Vov_O=3ns6RLD$I~:0l/16zi2q5"fgv4)y@4=kC2Z?|)f!6O~!c2(;cP:', 'J%whR2P)O:Cx"2A`>Lt(|Fff4MLKrzECkp', 'o:]xGfQc"H', "(XwIsOCc:{TOof#qktn@kF{n>k<1&wc`", "s%g]ryKuhY:5L+aIU9Im)sGVZ;!KWgSIhv~VK.}t.}D%y~UJ5)e", "2@ImAmD?z;f.FF[@y(XV%ss4EZLk5jAYN`Dom?f?g<", "A2U|/wl3()ws{;W^#V7(NjAl<)^7k`xiG1e", "n`}%t4oHe{3cb;+Sv2+=?n&x1NLS;Z*9F(yhcf{MD", "~([7rxC4bk9mEZ1u!i6I~QFHa<}NPjOv", ']5]5B=N"d2778ag^?%GA', "_8TI6y@<4}66raG<", "i~zK5%(IK8V:k~@3}1`5`EZ[f{4Eb^h@_W^%tsW3z<1cvAi8(5g%<", "32B6R[d?<sGop+<i9)=|l?jd", "XGQ|l+;H;#[)#zDuVsOK/z9d", "n:t7oWmCX82D+wRS)GLV.j~<B;dQ&u,3`Xm=zzb", 'tG"RItb', "g)y@)((YbsYu5Z)@k2kckx?d{sC&mZu3~e1TOjzc#)_rx;^u", "7(LVUwpCBXQ&M^05sid", "IJ]@vx}ns;3+eF=^<sTo;TGncH0<p", '_W(RF"83B2UpUuv@RIpV>a830M*nnSYC8`5TAO8C<%Dd,vf8Ee=%.mb', "_GOlJwC4x)qxmjo6e;d|$w`421<._jSI=P2lf4rnl%O_*e[@T:d", '0XdQC}!t6Ze6k~23+~e++T8I$Z5:pf"Y{~n5}_YCcH^7DFF`oE.@*)K?61}Sp', 'u2%=MTkcB)r.nau@0(XV:"a"^Hs=*3c<Y;"O<]op4M8((ZK', "CM>R67XSPLWEYZDSp|+X6%1<gsCmjHli@G5VzfK<EZZLFZ&vZp", 'eD!Igm2q>Z&_"DK<mXAh"+BCA', "?EG5R15cOEA4%=7^1`nTWGFH1K", "@2kOUjVfE:vehH|<6Io5M", "P(?(&zF(L)^", "07[53%QH?EOo?ac5,(TAs!eC.;b]`SRSPV@RY1y3VR", 'oWhlR~yc4lyfsZ@Ik:sx^/"JTEcGT6T^`2;xpzRq@k', 'r)"@c[aJH#gq:;Kvt%[Dgx"p>lTOK!G5*^<|2n@xQE}', "_Ls=;wwp5M`.aS?I]V>I~QOqr?/|Za*ro1J@8m?OeY{nB~vC", 'B2FXgjx<^?4#+FQY`O"Oa!>q2E@~wZp8(Fg]hnBQ68tx*3$9b)Vx;mqd', 'si_m,TTnd2x7Dg3u&eO|zBcC?N]}PZ7SqO]5Mf5zr{HmVA>j%G"D', "b#g%b.^YO8ITP6#uNspV", ";`_mqF{?2}=7XAk6[em7^/`37L9#te", '{1S6]m"(];]oFv!i<M=%uh!i/Ml#p~,rOE!IF2Cs0)X:s?@f', "?%6It4Sck%FpEj86TG4%uT9n2l3RGEv@{~FD", "$iyc{.?qP}RqauR:UW[@^sBIwY?oiHt5GWi(Xf=Cns0N#HeSS|}7R)S4A", 'UZ*%4^Uc#;o|O=xt?%p6R[!u;s|"8~Y6t~d', "f~>IxoczYY8qR`c5oW9oGOgf`H", "7}jmaibKE19R#Hd<PPu=^7gd}8", "9vLVGO8YhX", "62[=Rj>M|kaD,v95kp", "KJt%X[NSLMVa!4^Y6nTvcf@KME8Lcj$CZ`UVIy[u;<C~Q_~i3GGFa?0p", ">(4@J)b", "aL|Qi=:x4<(@C+U@zi]T^47QTKY/NZ1IhtF=[hi[D", "QJ]x{f3HHk2cn`y3|X7V54(po<", 'QWeotQ]t9:wstwnt#1)K#~GnU?55|F,C&}t=>%BIQ:wnq`qf;F"ha?xd', ")({=a+XsLX3RT;N^", "bO_D%!M<Q:", "cDs@%!sC/)+&eFl3!(Do#~{OWN(1g;[rh:q5HwwIL;2=p", '}8]xDl9twY[09=z6<sSVft/tI1gQjd`uuGkRp!jfzs$r?"?@U8e', "=%S6K[^)OL[O[Z,@8n>c|%Ap", "bs(R12Vf];sp^Z^uEJwK`}jdW}0leh)CSG6Ov%{ng2,29`H", "(:$K}s1u3MbVYZ5u$WEIL.`Hc", '71_D@w`"bM|xMFjSr|`m/W!n{laZ#=pJ]7(K#nhq/%LN[SD<nP.D|ElCV', ",:5TD._uPLwsMe9Y^eThgFkpU1*_)+aJ5`TAZ", 'tLkTzxes[?e(pgTY(v~Xw"B)<2[|y&TvsJJ712PHNL8~(jgi)eCV', "jG_@9QXSKm<17u6@Gie", 'a5d6!htt$1Y"yu[C15Im2()pYMZRoD', "S%IxOzWQ]<@i26jSL5h|:1fu{)U_2~{JaFY+}_eCJ:AVp", ";X@R`3[1wXumFjK<i(kOuF*t.<2E{6e`52Eo%n5Q@Z]SzuM:|nzK", "XF,=)nh[O1G;zDx6xvcXElLH>Z=}4d", '~e#KW`A"e)_pa2+YgvuV*4pz9Zh"F6(tIFU(JE4)Q1`.XA', 'SG0OMf~<Y)"pg4nvtJFX0iNHQL|6"~wicF9Qiy5YaKjcwv5Jq)d', "wE9+YFf?QZ1pSD", "U^9(1^3QV{j", "Z;]FN~Y4~<~k?=Du17{%t=FCA", '5)_m/w:?e)hZ26yC"VncenBYm?==h=FYXPY+;moHS:Da=gi<{~S]o"b', "%G=(<)yp9ND+mZC<q%q@,Eyc1E3TWH{fhFb(x^Md", "I%jc!FxqV{$z:eOS", "}E#|>s}&kY{D(ZX", "Y<_D$T@&6E?3=D+<IilOfEOu4#eQkf)@WF|(aibf4M]fh`)J", 'kXp];FvK}LDaZ`ZtxMGIQ)[iPLvu/"|JbPpV@tZnHZyO]=mC]E"x1+L"z;M6p', "rG.@s!b", '(W4xp23YH<:"meb9|~n=W=6Y0{dQ2D~i?F^qpmPYjHVg]"XY', 'Giz(C=qx5MYQmwaf%)ZcH"bK71+2>4c</e}=}_,p', "WLwKvT/ibXBeGwD5GW#|CQ~<A%Y/.d", 'FV96)sh[7Lk8(/"S7LCVN~&tw)/0#`q9*WS]=!Hpw%KgK^7S:MR+4G#<a<Onp', "mZpqlokp`?q+<jK", "$:Zczj(cm:<V(__jw9.D!]s)@8)=i`Yi*b", "s%;qe~sHzMBESgI8._U|g", 't~L%StS"al1@y&;^7ee|&w.)XRM6Sg8^H|xR', ":VJ71iz(M1S+af,iPi6oi=G?R1re^?63CF:Im/@qG{LEp", "2J8(r]OiV", '6tS]``#qfXbd]"&6W:C(8', 'K))%UwhduLk"+f*gfJgV6t_n~)#|&6;', "|e9(!T@ff)(cuw6IROHR%!{[3X", "]EA5?lb9DXE<5Zt`YODAJ]JlIkd]b~+YuO=(om]MW1[),ZnYrJpQ]1b", "}Jh6jGfx{2/<>FZtvPO|Eib", "AP=68wgd", 'B`_x."gd', ")G3|9&:d", "2W(K975p", "aJP|diYp", "#(j5oz:d", "Jpv1*}@l", "L8*<svEl", "[y!K", "tI*K9:i", "[8Hk", "uKuX[*9u", "RAJwWVqi", "]d~bokei", "Ihw5AQH", "Y5U[ybSi", "57P;+r}i", "z,~!8VMi", "z,zw5", "0+g#1sn!mxFEyWL5l+}~WQ=", 'L`y=X*J_N]2<}:k%z^7GZJD$FcP"I~M', "q=s|G9*X<o+!K0@BI=>40V3", 'N]4hp+i3vCMc*)IO/R~}9i7FK"to^D_', '`<!K%Md)0=~@#4kh[E8SIdwW_DV"(;H', "r0X@>3HBLY5}@f8!FmXI@~]B3rY", "%}xh1@>", "|6XQuLC{", "$TO^", "xaL/8@t", "&TmqDxh{", "ZT2NoYh{", "TTrq", "&T*1KS,z2", "%h:rj;#02", "!!`/T;zk2", "&T*1hxC{", "M6mqZ0]{", "gvs^IY&{", "0MsII3g{", "@H,Il1&{", "[HYx1kC{", "N61;w*a{", "cv2N%0C{", "I9Yx81Ou", "7~~I$", "XTmq", "rT*;z", "v!cIX", "N_#Hm4n{", ",8B/$", "&T*1KSg{", "PTQxhxC{", "M6*1=34{", "I!]1C", "cvHI5WD{", "I/H^XYt", "cvHI$3Z{", "M6sI=x!u", "N6EIp0_{", "X9Yx81t", "]8/`^&kJ", "8J|Ay+GP", "0<@oy3xu", "c<X#", "h_x0", "BfbA", "!Zx0", "_$WwV,pJ", "m6O%QSoB", "lw/GQ#5A", "%x,_E", "JmaA", "dFp#", "Q8E^", "oT]13kv{", "@uJ<m.xT", "u)yqn7F{", "Zh@xkkh{", "E/(^", "RvB/", "[!HIR*a{", ",;(^", "Z!(ISx]{", "!9B5!0D{", "l[Cq0kC{", "#a@Qp0t", "0Mie?^LA", "=uij", "dg#/4_3O", "(?}twsVO", ",.[5|AC", "J6aDoq9A", "wYieNGzA", "8ou(t)<B", "=hIj", "+OQcboL,xP2woaSoW6Cj", "t&fh{tOn;(zK%,/MMOSW", 'fBy0La{gW"P;z!oYt0/f', "E3IW]0$t)f<xLChMtk8f", "XM^(Wi1A", "{O:]xi@k", "zlczu,Sk", "ap25=", "zlczWoTD", "X_:yB", "yhiX3#[L3l_g7O", "UU0]MbOa)gx/>O", "`+%~P+[idCw5T0", "P2YXrXGOkiT.^S", "c,Ma]*7kct8.(^", "}DCT}$YQa~o", "a2WvHE~5", "%uCj/Hx", "T?Su0s^B", "qCKyt", "WHYx1kC{", "Z!(IE1V{"]), jI(OI = function(...II) {
      jI(II[XI[13]] = XI[1], II[XI[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], II[XI[2]] = XI[18], II[XI[14]] = []);
      try {
        jI(II[XI[2]] = Object, II[XI[14]][XI[25]]("".__proto__.constructor.name))
      } catch (MI) {}
      II: for (II[XI[15]] = XI[1]; II[XI[15]] < II[XI[16]][XI[13]]; II[XI[15]]++) try {
        for (II[XI[2]] = II[XI[16]][II[XI[15]]](), II[XI[10]] = XI[1]; II[XI[10]] < II[XI[14]][XI[13]]; II[XI[10]]++)
          if (typeof II[XI[2]][II[XI[14]][II[XI[10]]]] === XI[17]) continue II;
        return II[XI[2]]
      } catch (MI) {}
      return II[XI[2]] || this
    }() || {}, lI = OI.TextDecoder, AI = OI.Uint8Array, cI = OI.TA, zI = OI.String || String, JI = OI.Array || Array, qI = function(...II) {
      return jI(II[XI[13]] = XI[1], II[-XI[26]] = new JI(XI[63]), II[XI[27]] = zI[XI[23]] || zI.fromCharCode, II[XI[0]] = []),
        function(...RI) {
          for (jI(RI[XI[13]] = XI[2], RI[-XI[20]] = XI[18], RI[XI[0]] = XI[18], RI[XI[16]] = RI[XI[1]][XI[13]], II[XI[0]][XI[13]] = XI[1]), RI[XI[19]] = XI[1]; RI[XI[19]] < RI[XI[16]];) jI(RI[XI[0]] = RI[XI[1]][RI[XI[19]]++], RI[XI[0]] <= XI[62] ? RI[-XI[20]] = RI[XI[0]] : RI[XI[0]] <= XI[151] ? RI[-XI[20]] = (RI[XI[0]] & XI[65]) << XI[22] | RI[XI[1]][RI[XI[19]]++] & XI[21] : RI[XI[0]] <= XI[50] ? RI[-XI[20]] = (RI[XI[0]] & XI[66]) << XI[24] | (RI[XI[1]][RI[XI[19]]++] & XI[21]) << XI[22] | RI[XI[1]][RI[XI[19]]++] & XI[21] : zI[XI[23]] ? RI[-XI[20]] = (RI[XI[0]] & XI[7]) << XI[67] | (RI[XI[1]][RI[XI[19]]++] & XI[21]) << XI[24] | (RI[XI[1]][RI[XI[19]]++] & XI[21]) << XI[22] | RI[XI[1]][RI[XI[19]]++] & XI[21] : (RI[-XI[20]] = XI[21], RI[XI[19]] += XI[15]), II[XI[0]][XI[25]](II[-XI[26]][RI[-XI[20]]] || (II[-XI[26]][RI[-XI[20]]] = II[XI[27]](RI[-XI[20]]))));
          return II[XI[0]].join("")
        }
    }()), wI(113) in bI && function(...II) {
      II[XI[13]] = XI[1]
    }();
    const xI = QI()[wI(XI[31])](),
      SI = QI()[wI(XI[31])](),
      HI = QI()[wI(XI[31])](),
      pI = QI()[wI(XI[31])](),
      vI = QI()[wI(XI[31])](),
      KI = QI()[wI(XI[31])](),
      rI = QI()[wI(XI[31])](),
      dI = (...II) => {
        function RI(...II) {
          return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = function(...II) {
            for (jI(II[XI[13]] = XI[2], II[XI[2]] = 'iYljAFfZKIkcWrTbDeVnaHBPw+@[=x90<3EodLJ}Mq28m(OsXNC*QS6hU#?g%RG{tp]&v)`:>;yu514^7,"!~|z$._/', II[XI[0]] = "" + (II[XI[1]] || ""), II[XI[33]] = II[XI[0]].length, II[XI[41]] = [], II[XI[8]] = XI[1], II[XI[22]] = XI[1], II[-XI[35]] = -XI[2]), II[-XI[32]] = XI[1]; II[-XI[32]] < II[XI[33]]; II[-XI[32]]++)
              if (II[XI[34]] = II[XI[2]].indexOf(II[XI[0]][II[-XI[32]]]), II[XI[34]] !== -XI[2])
                if (II[-XI[35]] < XI[1]) II[-XI[35]] = II[XI[34]];
                else {
                  jI(II[-XI[35]] += II[XI[34]] * XI[36], II[XI[8]] |= II[-XI[35]] << II[XI[22]], II[XI[22]] += (II[-XI[35]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                  do {
                    jI(II[XI[41]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[XI[22]] -= XI[11])
                  } while (II[XI[22]] > XI[7]);
                  II[-XI[35]] = -XI[2]
                } return II[-XI[35]] > -XI[2] && II[XI[41]].push((II[XI[8]] | II[-XI[35]] << II[XI[22]]) & XI[12]), EI(II[XI[41]])
          }(MI[II[XI[1]]]) : gI[II[XI[1]]]
        }
        II[XI[13]] = XI[15], RI(118) in bI && function(...II) {
          II[XI[13]] = XI[1]
        }();
        const sI = KI;
        return QI()[RI(119) + RI(XI[98])](sI, II[XI[0]]), QI()[RI(121)](II[XI[1]], sI, QI()[RI(122)](sI, II[XI[2]]))
      };

    function jI() {
      jI = function() {}
    }
    eI = (...II) => {
      function RI(...II) {
        return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = function(...II) {
          for (jI(II[XI[13]] = XI[2], II[XI[5]] = 'tu{~)r2>^/qJhjPTDe&z]mUoV$v,CKXQI%acZ[gb6p}!wMnRF"4Hfy_N.9?E8|l+BAis*W@YL5;Ox13`0k7(:SdG<=#', II[-XI[44]] = "" + (II[XI[1]] || ""), II[XI[16]] = II[-XI[44]].length, II[XI[10]] = [], II[XI[8]] = XI[1], II[-XI[48]] = XI[1], II[XI[47]] = -XI[2]), II[-XI[45]] = XI[1]; II[-XI[45]] < II[XI[16]]; II[-XI[45]]++)
            if (II[XI[46]] = II[XI[5]].indexOf(II[-XI[44]][II[-XI[45]]]), II[XI[46]] !== -XI[2])
              if (II[XI[47]] < XI[1]) II[XI[47]] = II[XI[46]];
              else {
                jI(II[XI[47]] += II[XI[46]] * XI[36], II[XI[8]] |= II[XI[47]] << II[-XI[48]], II[-XI[48]] += (II[XI[47]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                do {
                  jI(II[XI[10]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[-XI[48]] -= XI[11])
                } while (II[-XI[48]] > XI[7]);
                II[XI[47]] = -XI[2]
              } return II[XI[47]] > -XI[2] && II[XI[10]].push((II[XI[8]] | II[XI[47]] << II[-XI[48]]) & XI[12]), EI(II[XI[10]])
        }(MI[II[XI[1]]]) : gI[II[XI[1]]]
      }
      II[XI[13]] = XI[11], RI(123) + "p" in bI && function() {
        ! function(...II) {
          function RI(...II) {
            for (jI(II[XI[13]] = XI[2], II[-XI[51]] = '>02*yu.7+^|<pR&KCYlJe`xGoIjD4n6t$@Br=kf}NQ[HTL;5Phg~UmAc:s?Z]O,8zqEw3!d"bX{i9M#V1(Fa)S%_vW/', II[XI[27]] = "" + (II[XI[1]] || ""), II[XI[16]] = II[XI[27]].length, II[XI[10]] = [], II[XI[53]] = XI[1], II[XI[54]] = XI[1], II[-XI[52]] = -XI[2]), II[XI[49]] = XI[1]; II[XI[49]] < II[XI[16]]; II[XI[49]]++)
              if (II[-XI[50]] = II[-XI[51]].indexOf(II[XI[27]][II[XI[49]]]), II[-XI[50]] !== -XI[2])
                if (II[-XI[52]] < XI[1]) II[-XI[52]] = II[-XI[50]];
                else {
                  jI(II[-XI[52]] += II[-XI[50]] * XI[36], II[XI[53]] |= II[-XI[52]] << II[XI[54]], II[XI[54]] += (II[-XI[52]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                  do {
                    jI(II[XI[10]].push(II[XI[53]] & XI[12]), II[XI[53]] >>= XI[11], II[XI[54]] -= XI[11])
                  } while (II[XI[54]] > XI[7]);
                  II[-XI[52]] = -XI[2]
                } return II[-XI[52]] > -XI[2] && II[XI[10]].push((II[XI[53]] | II[-XI[52]] << II[XI[54]]) & XI[12]), EI(II[XI[10]])
          }

          function sI(...II) {
            return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = RI(MI[II[XI[1]]]) : gI[II[XI[1]]]
          }

          function WI(...II) {
            for (jI(II[XI[13]] = XI[2], II[XI[5]] = [], II[XI[27]] = XI[1], II[XI[29]] = II[XI[1]].length, II[XI[10]] = XI[18], II[XI[14]] = XI[18]); II[XI[27]] < II[XI[29]];) jI(II[XI[10]] = II[XI[1]].charCodeAt(II[XI[27]]++), II[XI[10]] >= XI[60] && II[XI[10]] <= XI[140] && II[XI[27]] < II[XI[29]] ? (II[XI[14]] = II[XI[1]].charCodeAt(II[XI[27]]++), (64512 & II[XI[14]]) == XI[61] ? II[XI[5]].push(((II[XI[10]] & XI[55]) << XI[59]) + (II[XI[14]] & XI[55]) + XI[57]) : (II[XI[5]].push(II[XI[10]]), II[XI[27]]--)) : II[XI[5]].push(II[XI[10]]));
            return II[XI[5]]
          }

          function QI(...RI) {
            for (jI(RI[XI[13]] = XI[2], RI[XI[5]] = RI[XI[1]].length, RI[XI[0]] = -XI[2], RI[XI[56]] = XI[18], RI[XI[10]] = ""); ++RI[XI[0]] < RI[XI[5]];) RI[XI[56]] = RI[XI[1]][RI[XI[0]]], RI[XI[56]] > XI[142] && jI(RI[XI[56]] -= XI[57], RI[XI[10]] += II[-XI[58]](RI[XI[56]] >>> XI[59] & XI[55] | XI[60]), RI[XI[56]] = XI[61] | RI[XI[56]] & XI[55]), RI[XI[10]] += II[-XI[58]](RI[XI[56]]);
            return RI[XI[10]]
          }

          function TI(...II) {
            if (II[XI[13]] = XI[2], II[XI[1]] >= XI[60] && II[XI[1]] <= XI[141]) {
              function RI(II) {
                var RI, sI, WI, QI, TI, eI, gI, MI = 'H7iRjpuv;@[#eU>h}ZEJ%aV9_5&D`CQIw1,(Bxf$SycANO30qPmd~!MlFK)X6Ys=nLTog:{Wk"8z/bt4r<?2]*|.+^G';
                for (jI(RI = "" + (II || ""), sI = RI.length, WI = [], QI = XI[1], TI = XI[1], eI = -XI[2]), gI = XI[1]; gI < sI; gI++) {
                  var OI = MI.indexOf(RI[gI]);
                  if (OI !== -XI[2])
                    if (eI < XI[1]) eI = OI;
                    else {
                      jI(eI += OI * XI[36], QI |= eI << TI, TI += (eI & XI[37]) > XI[38] ? XI[39] : XI[40]);
                      do {
                        jI(WI.push(QI & XI[12]), QI >>= XI[11], TI -= XI[11])
                      } while (TI > XI[7]);
                      eI = -XI[2]
                    }
                }
                return eI > -XI[2] && WI.push((QI | eI << TI) & XI[12]), EI(WI)
              }

              function sI(...II) {
                return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = RI(MI[II[XI[1]]]) : gI[II[XI[1]]]
              }
              throw Error(sI(XI[135]) + sI(125) + sI(XI[126]) + II[XI[1]].toString(XI[115]).toUpperCase() + (sI(XI[62]) + sI(XI[63]) + sI(XI[133]) + sI(130)))
            }
          }

          function eI(...RI) {
            return RI[XI[13]] = XI[0], II[-XI[58]](RI[XI[1]] >> RI[XI[2]] & XI[21] | XI[63])
          }

          function OI(...RI) {
            return RI[XI[13]] = XI[2], (4294967168 & RI[XI[1]]) == XI[1] ? II[-XI[58]](RI[XI[1]]) : (RI[-XI[64]] = "", (4294965248 & RI[XI[1]]) == XI[1] ? RI[-XI[64]] = II[-XI[58]](RI[XI[1]] >> XI[22] & XI[65] | XI[75]) : (4294901760 & RI[XI[1]]) == XI[1] ? jI(TI(RI[XI[1]]), RI[-XI[64]] = II[-XI[58]](RI[XI[1]] >> XI[24] & XI[66] | XI[77]), RI[-XI[64]] += eI(RI[XI[1]], XI[22])) : (4292870144 & RI[XI[1]]) == XI[1] && jI(RI[-XI[64]] = II[-XI[58]](RI[XI[1]] >> XI[67] & XI[7] | XI[51]), RI[-XI[64]] += eI(RI[XI[1]], XI[24]), RI[-XI[64]] += eI(RI[XI[1]], XI[22])), RI[-XI[64]] += II[-XI[58]](RI[XI[1]] & XI[21] | XI[63]), RI[-XI[64]])
          }

          function lI(...II) {
            for (jI(II[XI[13]] = XI[2], II[XI[5]] = WI(II[XI[1]]), II[XI[68]] = II[XI[5]].length, II[XI[16]] = -XI[2], II[XI[10]] = XI[18], II[XI[14]] = ""); ++II[XI[16]] < II[XI[68]];) jI(II[XI[10]] = II[XI[5]][II[XI[16]]], II[XI[14]] += OI(II[XI[10]]));
            return II[XI[14]]
          }

          function AI(...RI) {
            function sI(...II) {
              for (jI(II[XI[13]] = XI[2], II[XI[2]] = '[YpEQcAkGHegMjCZVLlDX@>!_Bzq354{=8ITK%u+`Umf6(W;v:]7|9S0&1/2^~aFNP<b.Rw)thJo*i}s"$xyn#dr?,O', II[XI[31]] = "" + (II[XI[1]] || ""), II[XI[69]] = II[XI[31]].length, II[XI[71]] = [], II[XI[14]] = XI[1], II[XI[70]] = XI[1], II[-XI[62]] = -XI[2]), II[XI[49]] = XI[1]; II[XI[49]] < II[XI[69]]; II[XI[49]]++)
                if (II[XI[6]] = II[XI[2]].indexOf(II[XI[31]][II[XI[49]]]), II[XI[6]] !== -XI[2])
                  if (II[-XI[62]] < XI[1]) II[-XI[62]] = II[XI[6]];
                  else {
                    jI(II[-XI[62]] += II[XI[6]] * XI[36], II[XI[14]] |= II[-XI[62]] << II[XI[70]], II[XI[70]] += (II[-XI[62]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                    do {
                      jI(II[XI[71]].push(II[XI[14]] & XI[12]), II[XI[14]] >>= XI[11], II[XI[70]] -= XI[11])
                    } while (II[XI[70]] > XI[7]);
                    II[-XI[62]] = -XI[2]
                  } return II[-XI[62]] > -XI[2] && II[XI[71]].push((II[XI[14]] | II[-XI[62]] << II[XI[70]]) & XI[12]), EI(II[XI[71]])
            }

            function WI(...II) {
              return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = sI(MI[II[XI[1]]]) : gI[II[XI[1]]]
            }
            if (RI[XI[13]] = XI[1], II[-XI[74]] >= II[XI[15]]) {
              function QI(...II) {
                for (jI(II[XI[13]] = XI[2], II[XI[44]] = '=3.u<x>?[4|5w])v:08/12"{!%6@;(}~#9yLhA7,+zB$&HdcTlUZYeDrCVKObWqmoFSaXItkPfnpsiJRENjgQ`*_G^M', II[XI[0]] = "" + (II[XI[1]] || ""), II[XI[66]] = II[XI[0]].length, II[XI[41]] = [], II[XI[8]] = XI[1], II[-XI[52]] = XI[1], II[-XI[73]] = -XI[2]), II[XI[49]] = XI[1]; II[XI[49]] < II[XI[66]]; II[XI[49]]++)
                  if (II[XI[72]] = II[XI[44]].indexOf(II[XI[0]][II[XI[49]]]), II[XI[72]] !== -XI[2])
                    if (II[-XI[73]] < XI[1]) II[-XI[73]] = II[XI[72]];
                    else {
                      jI(II[-XI[73]] += II[XI[72]] * XI[36], II[XI[8]] |= II[-XI[73]] << II[-XI[52]], II[-XI[52]] += (II[-XI[73]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                      do {
                        jI(II[XI[41]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[-XI[52]] -= XI[11])
                      } while (II[-XI[52]] > XI[7]);
                      II[-XI[73]] = -XI[2]
                    } return II[-XI[73]] > -XI[2] && II[XI[41]].push((II[XI[8]] | II[-XI[73]] << II[-XI[52]]) & XI[12]), EI(II[XI[41]])
              }

              function TI(...II) {
                return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = QI(MI[II[XI[1]]]) : gI[II[XI[1]]]
              }
              throw Error(TI(XI[129]))
            }
            if (jI(RI[XI[5]] = II[XI[41]][II[-XI[74]]] & XI[12], II[-XI[74]]++), (RI[XI[5]] & XI[75]) == XI[63]) return RI[XI[5]] & XI[21];
            throw Error(WI(XI[138]))
          }

          function cI(...RI) {
            function sI(II) {
              var RI, sI, WI, QI, TI, eI, gI, MI = 'W6v_{&*:IjZm<PKz1r?!>uy[B+i"}n;$@w)bdxMA0Rp=`t,^(VY|7/5FaNhf92]OL%.U84C~E#Hl3ksgJDoXSqQeTGc';
              for (jI(RI = "" + (II || ""), sI = RI.length, WI = [], QI = XI[1], TI = XI[1], eI = -XI[2]), gI = XI[1]; gI < sI; gI++) {
                var OI = MI.indexOf(RI[gI]);
                if (OI !== -XI[2])
                  if (eI < XI[1]) eI = OI;
                  else {
                    jI(eI += OI * XI[36], QI |= eI << TI, TI += (eI & XI[37]) > XI[38] ? XI[39] : XI[40]);
                    do {
                      jI(WI.push(QI & XI[12]), QI >>= XI[11], TI -= XI[11])
                    } while (TI > XI[7]);
                    eI = -XI[2]
                  }
              }
              return eI > -XI[2] && WI.push((QI | eI << TI) & XI[12]), EI(WI)
            }

            function WI(...II) {
              return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = sI(MI[II[XI[1]]]) : gI[II[XI[1]]]
            }
            if (RI[XI[13]] = XI[1], jI(RI[-XI[3]] = XI[18], RI[XI[27]] = XI[18], RI[XI[38]] = XI[18], RI[-XI[29]] = XI[18], RI[XI[10]] = XI[18]), II[-XI[74]] > II[XI[15]]) {
              function QI(...II) {
                for (jI(II[XI[13]] = XI[2], II[XI[5]] = '3DZlioWRTjfBbnHhAqFLG51%X.,rCp>4|tK@)"YM=O;_uvz/EIgwx]y8#PQ`20k<J+c[{N&?:6*S9da(!emsV$}^~U7', II[XI[27]] = "" + (II[XI[1]] || ""), II[XI[15]] = II[XI[27]].length, II[XI[10]] = [], II[-XI[76]] = XI[1], II[XI[9]] = XI[1], II[XI[47]] = -XI[2]), II[XI[49]] = XI[1]; II[XI[49]] < II[XI[15]]; II[XI[49]]++)
                  if (II[XI[6]] = II[XI[5]].indexOf(II[XI[27]][II[XI[49]]]), II[XI[6]] !== -XI[2])
                    if (II[XI[47]] < XI[1]) II[XI[47]] = II[XI[6]];
                    else {
                      jI(II[XI[47]] += II[XI[6]] * XI[36], II[-XI[76]] |= II[XI[47]] << II[XI[9]], II[XI[9]] += (II[XI[47]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                      do {
                        jI(II[XI[10]].push(II[-XI[76]] & XI[12]), II[-XI[76]] >>= XI[11], II[XI[9]] -= XI[11])
                      } while (II[XI[9]] > XI[7]);
                      II[XI[47]] = -XI[2]
                    } return II[XI[47]] > -XI[2] && II[XI[10]].push((II[-XI[76]] | II[XI[47]] << II[XI[9]]) & XI[12]), EI(II[XI[10]])
              }

              function eI(II) {
                return typeof gI[II] === XI[17] ? gI[II] = QI(MI[II]) : gI[II]
              }
              throw Error(eI(XI[44]))
            }
            if (II[-XI[74]] == II[XI[15]]) return XI[80];
            if (jI(RI[-XI[3]] = II[XI[41]][II[-XI[74]]] & XI[12], II[-XI[74]]++), (RI[-XI[3]] & XI[63]) == XI[1]) return RI[-XI[3]];
            if ((RI[-XI[3]] & XI[77]) == XI[75]) {
              if (jI(RI[XI[27]] = AI(), RI[XI[10]] = (RI[-XI[3]] & XI[65]) << XI[22] | RI[XI[27]]), RI[XI[10]] >= XI[63]) return RI[XI[10]];
              {
                function OI(...II) {
                  for (jI(II[XI[13]] = XI[2], II[-XI[78]] = 'xqdTB"@I}ZsS_za9WN57pQ?:3f/rY.;,h(^gkOLJ][w<#!U%y)C~86H1b`PMRD|KvtcA>mu=GXi&+V*EoF04jn$l{2e', II[XI[0]] = "" + (II[XI[1]] || ""), II[XI[16]] = II[XI[0]].length, II[XI[41]] = [], II[XI[8]] = XI[1], II[XI[22]] = XI[1], II[XI[47]] = -XI[2]), II[XI[32]] = XI[1]; II[XI[32]] < II[XI[16]]; II[XI[32]]++)
                    if (II[-XI[79]] = II[-XI[78]].indexOf(II[XI[0]][II[XI[32]]]), II[-XI[79]] !== -XI[2])
                      if (II[XI[47]] < XI[1]) II[XI[47]] = II[-XI[79]];
                      else {
                        jI(II[XI[47]] += II[-XI[79]] * XI[36], II[XI[8]] |= II[XI[47]] << II[XI[22]], II[XI[22]] += (II[XI[47]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                        do {
                          jI(II[XI[41]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[XI[22]] -= XI[11])
                        } while (II[XI[22]] > XI[7]);
                        II[XI[47]] = -XI[2]
                      } return II[XI[47]] > -XI[2] && II[XI[41]].push((II[XI[8]] | II[XI[47]] << II[XI[22]]) & XI[12]), EI(II[XI[41]])
                }

                function lI(...II) {
                  return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = OI(MI[II[XI[1]]]) : gI[II[XI[1]]]
                }
                throw Error(lI(XI[118]))
              }
            }
            if ((RI[-XI[3]] & XI[51]) == XI[77]) {
              if (jI(RI[XI[27]] = AI(), RI[XI[38]] = AI(), RI[XI[10]] = (RI[-XI[3]] & XI[66]) << XI[24] | RI[XI[27]] << XI[22] | RI[XI[38]]), RI[XI[10]] >= 2048) return TI(RI[XI[10]]), RI[XI[10]];
              {
                function cI(...II) {
                  for (jI(II[XI[13]] = XI[2], II[XI[5]] = '1sABnDGkSaqbHiRIo`Xw%>/?).[NU:v5K](Luh{r<p|67Z,mT4=8^y+xzCj~E;g_0V@P2Yc&e}d$Mf#F"WQ!J3t9lO*', II[XI[0]] = "" + (II[XI[1]] || ""), II[XI[16]] = II[XI[0]].length, II[XI[41]] = [], II[XI[8]] = XI[1], II[XI[22]] = XI[1], II[XI[7]] = -XI[2]), II[XI[49]] = XI[1]; II[XI[49]] < II[XI[16]]; II[XI[49]]++)
                    if (II[XI[6]] = II[XI[5]].indexOf(II[XI[0]][II[XI[49]]]), II[XI[6]] !== -XI[2])
                      if (II[XI[7]] < XI[1]) II[XI[7]] = II[XI[6]];
                      else {
                        jI(II[XI[7]] += II[XI[6]] * XI[36], II[XI[8]] |= II[XI[7]] << II[XI[22]], II[XI[22]] += (II[XI[7]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                        do {
                          jI(II[XI[41]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[XI[22]] -= XI[11])
                        } while (II[XI[22]] > XI[7]);
                        II[XI[7]] = -XI[2]
                      } return II[XI[7]] > -XI[2] && II[XI[41]].push((II[XI[8]] | II[XI[7]] << II[XI[22]]) & XI[12]), EI(II[XI[41]])
                }

                function zI(...II) {
                  return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = cI(MI[II[XI[1]]]) : gI[II[XI[1]]]
                }
                throw Error(zI(135))
              }
            }
            if ((RI[-XI[3]] & XI[101]) == XI[51] && (jI(RI[XI[27]] = AI(), RI[XI[38]] = AI(), RI[-XI[29]] = AI(), RI[XI[10]] = (RI[-XI[3]] & XI[7]) << XI[67] | RI[XI[27]] << XI[24] | RI[XI[38]] << XI[22] | RI[-XI[29]]), RI[XI[10]] >= XI[57] && RI[XI[10]] <= 1114111)) return RI[XI[10]];
            throw Error(WI(136))
          }

          function zI(RI) {
            var sI, TI;
            for (jI(II[XI[41]] = WI(RI), II[XI[15]] = II[XI[41]].length, II[-XI[74]] = XI[1], sI = [], TI = void 0);
              (TI = cI()) !== XI[80];) sI.push(TI);
            return QI(sI)
          }
          II[XI[13]] = XI[2], II[-XI[58]] = String.fromCharCode, jI(II[XI[41]] = XI[18], II[XI[15]] = XI[18], II[-XI[74]] = XI[18]), jI(II[XI[1]].version = sI(XI[128]), II[XI[1]].encode = lI, II[XI[1]].decode = zI)
        }(typeof exports === RI(XI[72]) + RI(139) ? this.utf8 = {} : exports)
      }();
      const sI = II[XI[1]][RI(XI[69])][RI(141) + RI(XI[33]) + RI(143)](II[XI[2]]);
      II[XI[5]] = II[XI[1]][RI(XI[69])][RI(144) + RI(145) + RI(XI[117]) + "s"](sI);
      const WI = II[XI[5]] === XI[30] ? II[XI[1]][RI(XI[69])][RI(XI[84]) + RI(XI[85]) + RI(XI[86]) + RI(XI[87])](II[XI[2]], RI(XI[81]) + RI(XI[82]) + RI(XI[83]) + XI[14]) : II[XI[5]][RI(XI[81]) + RI(XI[82]) + RI(XI[83]) + XI[14]],
        eI = II[XI[5]] === XI[30] ? II[XI[1]][RI(XI[69])][RI(XI[84]) + RI(XI[85]) + RI(XI[86]) + RI(XI[87])](II[XI[2]], RI(XI[88]) + RI(XI[89]) + RI(XI[90])) : II[XI[5]][RI(XI[88]) + RI(XI[89]) + RI(XI[90])];
      jI(QI()[RI(XI[108])](xI, XI[1], XI[1], II[XI[8]]), QI().WX(xI, xI, QI()[RI(158)], II[XI[15]].heading), QI()[RI(159)](rI, II[XI[10]].qX), rI[XI[2]] = XI[1]);
      const OI = II[XI[0]][RI(160) + RI(XI[91])]();
      if (jI(II[XI[5]] = II[XI[1]][RI(XI[69])][RI(162) + RI(XI[152]) + RI(XI[139]) + RI(XI[45])](sI), II[XI[91]] = II[XI[5]] === XI[30] ? II[XI[1]][RI(XI[69])][RI(XI[84]) + RI(XI[85]) + RI(XI[86]) + RI(XI[87])](II[XI[2]], RI(XI[92]) + RI(XI[93])) : II[XI[5]][RI(XI[92]) + RI(XI[93])]), !OI && QI()[XI[107]](rI) && (II[XI[5]] === XI[30] ? II[XI[1]][RI(XI[69])][RI(XI[84]) + RI(XI[85]) + RI(XI[86]) + RI(XI[87])](II[XI[2]], RI(XI[94]) + RI(XI[95]) + RI(XI[96]) + RI(XI[97])) : II[XI[5]][RI(XI[94]) + RI(XI[95]) + RI(XI[96]) + RI(XI[97])])) {
        function JI(...II) {
          for (jI(II[XI[13]] = XI[2], II[XI[99]] = '2JK.mrVP#0A{FQD_U~$k/bEhWRZB^dwc]Iv&1G;L[=6fCl8!MH4}@aq"y%+X<u9)x:tT>Oe5Nn`pSz7,g(|ijs?Y3*o', II[XI[27]] = "" + (II[XI[1]] || ""), II[XI[15]] = II[XI[27]].length, II[-XI[98]] = [], II[XI[8]] = XI[1], II[XI[22]] = XI[1], II[XI[7]] = -XI[2]), II[XI[49]] = XI[1]; II[XI[49]] < II[XI[15]]; II[XI[49]]++)
            if (II[XI[46]] = II[XI[99]].indexOf(II[XI[27]][II[XI[49]]]), II[XI[46]] !== -XI[2])
              if (II[XI[7]] < XI[1]) II[XI[7]] = II[XI[46]];
              else {
                jI(II[XI[7]] += II[XI[46]] * XI[36], II[XI[8]] |= II[XI[7]] << II[XI[22]], II[XI[22]] += (II[XI[7]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                do {
                  jI(II[-XI[98]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[XI[22]] -= XI[11])
                } while (II[XI[22]] > XI[7]);
                II[XI[7]] = -XI[2]
              } return II[XI[7]] > -XI[2] && II[-XI[98]].push((II[XI[8]] | II[XI[7]] << II[XI[22]]) & XI[12]), EI(II[-XI[98]])
        }

        function qI(...II) {
          return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = JI(MI[II[XI[1]]]) : gI[II[XI[1]]]
        }

        function wI(...II) {
          II[XI[13]] = XI[1]
        }
        qI(XI[137]) in bI && wI(), jI(dI(SI, xI, rI), dI(HI, rI, xI), QI()[qI(175)](pI, rI, HI));
        const KI = QI()[qI(176)](rI),
          nI = QI()[qI(XI[120])](xI, rI) / II[XI[8]] / KI,
          ZI = Math[qI(XI[68])](nI, XI[1]) + XI[2];
        if (II[XI[8]] * II[XI[8]] < QI()[XI[107]](HI)) {
          function LI(...II) {
            for (jI(II[XI[13]] = XI[2], II[XI[87]] = 'Nz!^:,(=8u_"v1wx;{b7of?%e9s@EMpW*DnOYUrRm6l/J}qt.03d]XS>Kc[aTH`GLiB2#ACZI)h|P&yjkVQ45$~F+g<', II[XI[27]] = "" + (II[XI[1]] || ""), II[XI[15]] = II[XI[27]].length, II[XI[10]] = [], II[XI[8]] = XI[1], II[-XI[70]] = XI[1], II[XI[47]] = -XI[2]), II[-XI[108]] = XI[1]; II[-XI[108]] < II[XI[15]]; II[-XI[108]]++)
              if (II[XI[6]] = II[XI[87]].indexOf(II[XI[27]][II[-XI[108]]]), II[XI[6]] !== -XI[2])
                if (II[XI[47]] < XI[1]) II[XI[47]] = II[XI[6]];
                else {
                  jI(II[XI[47]] += II[XI[6]] * XI[36], II[XI[8]] |= II[XI[47]] << II[-XI[70]], II[-XI[70]] += (II[XI[47]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                  do {
                    jI(II[XI[10]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[-XI[70]] -= XI[11])
                  } while (II[-XI[70]] > XI[7]);
                  II[XI[47]] = -XI[2]
                } return II[XI[47]] > -XI[2] && II[XI[10]].push((II[XI[8]] | II[XI[47]] << II[-XI[70]]) & XI[12]), EI(II[XI[10]])
          }

          function CI(II) {
            return typeof gI[II] === XI[17] ? gI[II] = LI(MI[II]) : gI[II]
          }

          function FI(...II) {
            II[XI[13]] = XI[1]
          }
          qI(XI[116]) in bI && FI(), QI()[CI(XI[136])](xI, xI, HI, ZI)
        }
        jI(II[XI[91]] = (0, TI.u)(II[XI[91]], 1, Math[qI(XI[68])](XI[2], Math[qI(XI[56])](XI[1], -nI, XI[2] - KI / II[XI[8]]))), QI()[qI(184)](xI, xI, pI))
      }
      const lI = vI;
      if (jI(QI()[RI(185)](lI, xI, rI), lI[XI[2]] = XI[1], II[XI[16]] = QI()[RI(186)](lI)), !OI) {
        function iI(...II) {
          for (jI(II[XI[13]] = XI[2], II[-XI[111]] = 'f>T51dBAbe)Oq(4i+pQrKG|l`nD!zkg6I:MX#u.V$E%_;"Y^j8h0?w~CRUxsL[@*cPv7atW9N<2,H}=3y&/mZF{]JSo', II[XI[0]] = "" + (II[XI[1]] || ""), II[XI[16]] = II[XI[0]].length, II[XI[10]] = [], II[XI[14]] = XI[1], II[XI[22]] = XI[1], II[XI[47]] = -XI[2]), II[XI[75]] = XI[1]; II[XI[75]] < II[XI[16]]; II[XI[75]]++)
            if (II[XI[6]] = II[-XI[111]].indexOf(II[XI[0]][II[XI[75]]]), II[XI[6]] !== -XI[2])
              if (II[XI[47]] < XI[1]) II[XI[47]] = II[XI[6]];
              else {
                jI(II[XI[47]] += II[XI[6]] * XI[36], II[XI[14]] |= II[XI[47]] << II[XI[22]], II[XI[22]] += (II[XI[47]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                do {
                  jI(II[XI[10]].push(II[XI[14]] & XI[12]), II[XI[14]] >>= XI[11], II[XI[22]] -= XI[11])
                } while (II[XI[22]] > XI[7]);
                II[XI[47]] = -XI[2]
              } return II[XI[47]] > -XI[2] && II[XI[10]].push((II[XI[14]] | II[XI[47]] << II[XI[22]]) & XI[12]), EI(II[XI[10]])
        }

        function mI(...II) {
          return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = iI(MI[II[XI[1]]]) : gI[II[XI[1]]]
        }

        function VI(...II) {
          jI(II[XI[13]] = XI[1], II[XI[27]] = function(...II) {
            for (jI(II[XI[13]] = XI[2], II[-XI[112]] = II[XI[1]].length, II[XI[113]] = [], II[XI[114]] = XI[1]), II[XI[41]] = XI[1]; II[XI[41]] < II[-XI[112]]; II[XI[41]]++) II[XI[113]].push(II[XI[41]] !== XI[1] && II[XI[1]][II[XI[41]]] > II[XI[1]][II[XI[41]] - XI[2]] ? II[XI[113]][II[XI[41]] - XI[2]] + XI[2] : XI[2]);
            for (II[XI[8]] = II[-XI[112]] - XI[2]; II[XI[8]] >= XI[1]; II[XI[8]]--) II[XI[8]] !== II[-XI[112]] - XI[2] && II[XI[1]][II[XI[8]]] > II[XI[1]][II[XI[8]] + XI[2]] && (II[XI[113]][II[XI[8]]] = Math.max(II[XI[113]][II[XI[8]]], II[XI[113]][II[XI[8]] + XI[2]] + XI[2])), II[XI[114]] += II[XI[113]][II[XI[8]]];
            return II[XI[114]]
          }, console.log(II[XI[27]]))
        }
        mI(XI[35]) + "9" in bI && VI(), II[XI[16]] *= II[XI[91]]
      }
      const AI = II[XI[22]][RI(188) + RI(189) + RI(XI[145])],
        cI = AI ? Math[RI(191)](AI, II[XI[16]]) : II[XI[16]];
      QI()[RI(XI[75]) + RI(193)](lI, lI);
      const zI = II[XI[7]] !== XI[30] && void 0 !== II[XI[7]] ? II[XI[7]] : II[XI[22]][RI(194) + RI(195) + RI(196) + RI(197)];
      if (cI > XI[1]) {
        function DI(...II) {
          for (jI(II[XI[13]] = XI[2], II[-XI[99]] = 'xBAOcXhTjuD<,ag61WPrzvK!VtY(7J/ye`o@0U9pLR_Mkf?n#^EC:w|{blN)&~}=%3$I;24H>8]5FGqQS+Zi[s*".md', II[-XI[115]] = "" + (II[XI[1]] || ""), II[XI[15]] = II[-XI[115]].length, II[XI[14]] = [], II[XI[8]] = XI[1], II[XI[47]] = XI[1], II[XI[7]] = -XI[2]), II[-XI[21]] = XI[1]; II[-XI[21]] < II[XI[15]]; II[-XI[21]]++)
            if (II[XI[46]] = II[-XI[99]].indexOf(II[-XI[115]][II[-XI[21]]]), II[XI[46]] !== -XI[2])
              if (II[XI[7]] < XI[1]) II[XI[7]] = II[XI[46]];
              else {
                jI(II[XI[7]] += II[XI[46]] * XI[36], II[XI[8]] |= II[XI[7]] << II[XI[47]], II[XI[47]] += (II[XI[7]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                do {
                  jI(II[XI[14]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[XI[47]] -= XI[11])
                } while (II[XI[47]] > XI[7]);
                II[XI[7]] = -XI[2]
              } return II[XI[7]] > -XI[2] && II[XI[14]].push((II[XI[8]] | II[XI[7]] << II[XI[47]]) & XI[12]), EI(II[XI[14]])
        }

        function BI(II) {
          return typeof gI[II] === XI[17] ? gI[II] = DI(MI[II]) : gI[II]
        }
        let tI = II[XI[0]][BI(XI[20]) + BI(199)] * zI;
        if (!OI) {
          function YI(...II) {
            for (jI(II[XI[13]] = XI[2], II[XI[2]] = 'CjOx=Zk+K25du@LcYh>o6H1zXw?e[#$0tmb(4.GWprv&yUEiB<~}3IVf^9"Sg7,%QNT;Pa:`!_R{/*s8|AqF)JDMnl]', II[-XI[116]] = "" + (II[XI[1]] || ""), II[XI[16]] = II[-XI[116]].length, II[XI[117]] = [], II[-XI[7]] = XI[1], II[XI[119]] = XI[1], II[-XI[118]] = -XI[2]), II[XI[59]] = XI[1]; II[XI[59]] < II[XI[16]]; II[XI[59]]++)
              if (II[XI[46]] = II[XI[2]].indexOf(II[-XI[116]][II[XI[59]]]), II[XI[46]] !== -XI[2])
                if (II[-XI[118]] < XI[1]) II[-XI[118]] = II[XI[46]];
                else {
                  jI(II[-XI[118]] += II[XI[46]] * XI[36], II[-XI[7]] |= II[-XI[118]] << II[XI[119]], II[XI[119]] += (II[-XI[118]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                  do {
                    jI(II[XI[117]].push(II[-XI[7]] & XI[12]), II[-XI[7]] >>= XI[11], II[XI[119]] -= XI[11])
                  } while (II[XI[119]] > XI[7]);
                  II[-XI[118]] = -XI[2]
                } return II[-XI[118]] > -XI[2] && II[XI[117]].push((II[-XI[7]] | II[-XI[118]] << II[XI[119]]) & XI[12]), EI(II[XI[117]])
          }

          function UI(II) {
            return typeof gI[II] === XI[17] ? gI[II] = YI(MI[II]) : gI[II]
          }

          function GI(...II) {
            jI(II[XI[13]] = XI[1], II[XI[125]] = function(...II) {
              if (jI(II[XI[13]] = XI[2], II[XI[2]] = II[XI[1]].length), II[XI[2]] < XI[0]) return XI[1];
              if (jI(II[XI[120]] = Math.max(...II[XI[1]]), II[XI[15]] = Math.min(...II[XI[1]])), II[XI[120]] === II[XI[15]]) return XI[1];
              for (jI(II[XI[10]] = Array(II[XI[2]] - XI[2]).fill(Number.MAX_SAFE_INTEGER), II[XI[121]] = Array(II[XI[2]] - XI[2]).fill(Number.MIN_SAFE_INTEGER), II[XI[9]] = Math.ceil((II[XI[120]] - II[XI[15]]) / (II[XI[2]] - XI[2])), II[XI[47]] = XI[1]), II[XI[11]] = XI[1]; II[XI[11]] < II[XI[2]]; II[XI[11]]++) II[XI[1]][II[XI[11]]] !== II[XI[15]] && II[XI[1]][II[XI[11]]] !== II[XI[120]] && jI(II[XI[47]] = Math.floor((II[XI[1]][II[XI[11]]] - II[XI[15]]) / II[XI[9]]), II[XI[10]][II[XI[47]]] = Math.min(II[XI[10]][II[XI[47]]], II[XI[1]][II[XI[11]]]), II[XI[121]][II[XI[47]]] = Math.max(II[XI[121]][II[XI[47]]], II[XI[1]][II[XI[11]]]));
              for (jI(II[XI[122]] = Number.MIN_SAFE_INTEGER, II[-XI[124]] = II[XI[15]]), II[XI[123]] = XI[1]; II[XI[123]] < II[XI[2]] - XI[2]; II[XI[123]]++) II[XI[10]][II[XI[123]]] === Number.MAX_SAFE_INTEGER && II[XI[121]][II[XI[123]]] === Number.MIN_SAFE_INTEGER || jI(II[XI[122]] = Math.max(II[XI[122]], II[XI[10]][II[XI[123]]] - II[-XI[124]]), II[-XI[124]] = II[XI[121]][II[XI[123]]]);
              return II[XI[122]] = Math.max(II[XI[122]], II[XI[120]] - II[-XI[124]]), II[XI[122]]
            }, console.log(II[XI[125]]))
          }
          UI(200) + "8" in bI && GI(), tI *= II[XI[0]][UI(201) + UI(202)]
        }
        let fI = II[XI[0]][BI(203) + BI(204) + "ss"] * cI;
        if (cI < .3) {
          function uI(...II) {
            jI(II[XI[13]] = XI[1], II[XI[5]] = function(...II) {
              function RI(...II) {
                return II[XI[13]] = XI[0], TI(WI(eI(II[XI[1]]), eI(II[XI[2]])))
              }

              function sI(II, RI, sI) {
                return function(...II) {
                  var RI, sI, WI, QI;
                  for (jI(II[XI[13]] = XI[0], II[XI[0]] = II[XI[2]].length, II[XI[27]] = Array()), II[XI[10]] = Array(Math.ceil(II[XI[1]].length / XI[0])), RI = XI[1]; RI < II[XI[10]].length; RI++) II[XI[10]][RI] = II[XI[1]].charCodeAt(RI * XI[0]) << XI[11] | II[XI[1]].charCodeAt(RI * XI[0] + XI[2]);
                  for (; II[XI[10]].length > XI[1];) {
                    for (jI(QI = Array(), WI = XI[1]), RI = XI[1]; RI < II[XI[10]].length; RI++) jI(WI = (WI << XI[115]) + II[XI[10]][RI], sI = Math.floor(WI / II[XI[0]]), WI -= sI * II[XI[0]]), (QI.length > XI[1] || sI > XI[1]) && (QI[QI.length] = sI);
                    jI(II[XI[27]][II[XI[27]].length] = WI, II[XI[10]] = QI)
                  }
                  for (II[-XI[120]] = "", RI = II[XI[27]].length - XI[2]; RI >= XI[1]; RI--) II[-XI[120]] += II[XI[2]].charAt(II[XI[27]][RI]);
                  for (II[XI[14]] = Math.ceil(II[XI[1]].length * XI[11] / (Math.log(II[XI[2]].length) / Math.log(XI[0]))), RI = II[-XI[120]].length; RI < II[XI[14]]; RI++) II[-XI[120]] = II[XI[2]][XI[1]] + II[-XI[120]];
                  return II[-XI[120]]
                }(WI(eI(II), eI(RI)), sI)
              }

              function WI(...II) {
                jI(II[XI[13]] = XI[0], II[XI[5]] = OI(II[XI[1]])), II[XI[5]].length > XI[115] && (II[XI[5]] = SI(II[XI[5]], II[XI[1]].length * XI[11]));
                var RI = Array(XI[115]),
                  sI = Array(XI[115]);
                for (II[XI[27]] = XI[1]; II[XI[27]] < XI[115]; II[XI[27]]++) jI(RI[II[XI[27]]] = 909522486 ^ II[XI[5]][II[XI[27]]], sI[II[XI[27]]] = 1549556828 ^ II[XI[5]][II[XI[27]]]);
                return II[XI[16]] = SI(RI.concat(OI(II[XI[2]])), XI[127] + II[XI[2]].length * XI[11]), lI(SI(sI.concat(II[XI[16]]), kI(BI(211) + XI[49], XI[127], 256)))
              }

              function QI(...RI) {
                function WI(II) {
                  return typeof gI[II] === XI[17] ? gI[II] = function(...II) {
                    for (jI(II[XI[13]] = XI[2], II[XI[130]] = 'PkDYjCQ(d2Jp_hT@R=[)H!b}FBMzZL"X{IWmi^+9cSNs?,wtOEq5Kyv71nAge~fVxlG#oUr]$;&%.|<u0/64:3>8*`a', II[XI[27]] = "" + (II[XI[1]] || ""), II[XI[128]] = II[XI[27]].length, II[XI[10]] = [], II[XI[14]] = XI[1], II[-XI[131]] = XI[1], II[XI[7]] = -XI[2]), II[XI[11]] = XI[1]; II[XI[11]] < II[XI[128]]; II[XI[11]]++)
                      if (II[-XI[129]] = II[XI[130]].indexOf(II[XI[27]][II[XI[11]]]), II[-XI[129]] !== -XI[2])
                        if (II[XI[7]] < XI[1]) II[XI[7]] = II[-XI[129]];
                        else {
                          jI(II[XI[7]] += II[-XI[129]] * XI[36], II[XI[14]] |= II[XI[7]] << II[-XI[131]], II[-XI[131]] += (II[XI[7]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                          do {
                            jI(II[XI[10]].push(II[XI[14]] & XI[12]), II[XI[14]] >>= XI[11], II[-XI[131]] -= XI[11])
                          } while (II[-XI[131]] > XI[7]);
                          II[XI[7]] = -XI[2]
                        } return II[XI[7]] > -XI[2] && II[XI[10]].push((II[XI[14]] | II[XI[7]] << II[-XI[131]]) & XI[12]), EI(II[XI[10]])
                  }(MI[II]) : gI[II]
                }
                RI[XI[13]] = XI[2];
                try {
                  II[XI[94]]
                } catch (sI) {
                  II[XI[94]] = XI[1]
                }
                for (jI(RI[XI[5]] = II[XI[94]] ? WI(XI[132]) + WI(213) + WI(XI[143]) : WI(XI[132]) + WI(215) + WI(XI[34]), RI[XI[27]] = "", RI[XI[133]] = XI[18]), RI[XI[41]] = XI[1]; RI[XI[41]] < RI[XI[1]].length; RI[XI[41]]++) jI(RI[XI[133]] = RI[XI[1]].charCodeAt(RI[XI[41]]), RI[XI[27]] += RI[XI[5]].charAt(RI[XI[133]] >>> XI[10] & XI[66]) + RI[XI[5]].charAt(RI[XI[133]] & XI[66]));
                return RI[XI[27]]
              }

              function TI(...RI) {
                function WI(II) {
                  return typeof gI[II] === XI[17] ? gI[II] = function(...II) {
                    for (jI(II[XI[13]] = XI[2], II[XI[2]] = 'w]^[0Sh)fz93vZWGU8(i:tron726luM;@Is1b<$NHFP`|eEqcTJQ~k5aD,#"d?C=!VKj+.{_4mB}Xp%Y/ORx*>gA&Ly', II[XI[134]] = "" + (II[XI[1]] || ""), II[XI[67]] = II[XI[134]].length, II[XI[41]] = [], II[XI[8]] = XI[1], II[XI[135]] = XI[1], II[XI[47]] = -XI[2]), II[-XI[88]] = XI[1]; II[-XI[88]] < II[XI[67]]; II[-XI[88]]++)
                      if (II[XI[136]] = II[XI[2]].indexOf(II[XI[134]][II[-XI[88]]]), II[XI[136]] !== -XI[2])
                        if (II[XI[47]] < XI[1]) II[XI[47]] = II[XI[136]];
                        else {
                          jI(II[XI[47]] += II[XI[136]] * XI[36], II[XI[8]] |= II[XI[47]] << II[XI[135]], II[XI[135]] += (II[XI[47]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                          do {
                            jI(II[XI[41]].push(II[XI[8]] & XI[12]), II[XI[8]] >>= XI[11], II[XI[135]] -= XI[11])
                          } while (II[XI[135]] > XI[7]);
                          II[XI[47]] = -XI[2]
                        } return II[XI[47]] > -XI[2] && II[XI[41]].push((II[XI[8]] | II[XI[47]] << II[XI[135]]) & XI[12]), EI(II[XI[41]])
                  }(MI[II]) : gI[II]
                }
                RI[XI[13]] = XI[2];
                try {
                  II[XI[63]]
                } catch (sI) {
                  II[XI[63]] = ""
                }
                for (jI(RI[XI[5]] = BI(217) + BI(218) + WI(XI[113]) + WI(220) + WI(221) + WI(222), RI[-XI[137]] = "", RI[-XI[138]] = RI[XI[1]].length), RI[XI[10]] = XI[1]; RI[XI[10]] < RI[-XI[138]]; RI[XI[10]] += XI[15])
                  for (RI[XI[14]] = RI[XI[1]].charCodeAt(RI[XI[10]]) << XI[115] | (RI[XI[10]] + XI[2] < RI[-XI[138]] ? RI[XI[1]].charCodeAt(RI[XI[10]] + XI[2]) << XI[11] : XI[1]) | (RI[XI[10]] + XI[0] < RI[-XI[138]] ? RI[XI[1]].charCodeAt(RI[XI[10]] + XI[0]) : XI[1]), RI[-XI[139]] = XI[1]; RI[-XI[139]] < XI[10]; RI[-XI[139]]++) RI[XI[10]] * XI[11] + RI[-XI[139]] * XI[22] > RI[XI[1]].length * XI[11] ? RI[-XI[137]] += II[XI[63]] : RI[-XI[137]] += RI[XI[5]].charAt(RI[XI[14]] >>> XI[22] * (XI[15] - RI[-XI[139]]) & XI[21]);
                return RI[-XI[137]]
              }

              function eI(...II) {
                var RI, sI;
                for (jI(II[XI[13]] = XI[2], II[XI[5]] = "", II[XI[0]] = -XI[2]); ++II[XI[0]] < II[XI[1]].length;) jI(RI = II[XI[1]].charCodeAt(II[XI[0]]), sI = II[XI[0]] + XI[2] < II[XI[1]].length ? II[XI[1]].charCodeAt(II[XI[0]] + XI[2]) : XI[1]), XI[60] <= RI && RI <= XI[140] && XI[61] <= sI && sI <= XI[141] && jI(RI = XI[57] + ((RI & XI[55]) << XI[59]) + (sI & XI[55]), II[XI[0]]++), RI <= XI[62] ? II[XI[5]] += String.fromCharCode(RI) : RI <= 2047 ? II[XI[5]] += String.fromCharCode(XI[75] | RI >>> XI[22] & XI[65], XI[63] | RI & XI[21]) : RI <= XI[142] ? II[XI[5]] += String.fromCharCode(XI[77] | RI >>> XI[24] & XI[66], XI[63] | RI >>> XI[22] & XI[21], XI[63] | RI & XI[21]) : RI <= 2097151 && (II[XI[5]] += String.fromCharCode(XI[51] | RI >>> XI[67] & XI[7], XI[63] | RI >>> XI[24] & XI[21], XI[63] | RI >>> XI[22] & XI[21], XI[63] | RI & XI[21]));
                return II[XI[5]]
              }

              function OI(...II) {
                for (jI(II[XI[13]] = XI[2], II[XI[35]] = Array(II[XI[1]].length >> XI[0])), II[XI[0]] = XI[1]; II[XI[0]] < II[XI[35]].length; II[XI[0]]++) II[XI[35]][II[XI[0]]] = XI[1];
                for (II[XI[0]] = XI[1]; II[XI[0]] < II[XI[1]].length * XI[11]; II[XI[0]] += XI[11]) II[XI[35]][II[XI[0]] >> XI[8]] |= (II[XI[1]].charCodeAt(II[XI[0]] / XI[11]) & XI[12]) << XI[103] - II[XI[0]] % XI[146];
                return II[XI[35]]
              }

              function lI(...II) {
                for (jI(II[XI[13]] = XI[2], II[XI[2]] = ""), II[-XI[145]] = XI[1]; II[-XI[145]] < II[XI[1]].length * XI[146]; II[-XI[145]] += XI[11]) II[XI[2]] += String.fromCharCode(II[XI[1]][II[-XI[145]] >> XI[8]] >>> XI[103] - II[-XI[145]] % XI[146] & XI[12]);
                return II[XI[2]]
              }

              function AI(...II) {
                return II[XI[13]] = XI[0], II[XI[1]] >>> II[XI[2]] | II[XI[1]] << XI[146] - II[XI[2]]
              }

              function cI(...II) {
                return II[XI[13]] = XI[0], II[XI[1]] >>> II[XI[2]]
              }

              function zI(...II) {
                return II[XI[13]] = XI[15], II[XI[1]] & II[XI[2]] ^ ~II[XI[1]] & II[XI[0]]
              }

              function JI(...II) {
                return II[XI[13]] = XI[15], II[XI[1]] & II[XI[2]] ^ II[XI[1]] & II[XI[0]] ^ II[XI[2]] & II[XI[0]]
              }

              function qI(...II) {
                return II[XI[13]] = XI[2], AI(II[XI[1]], XI[0]) ^ AI(II[XI[1]], XI[39]) ^ AI(II[XI[1]], 22)
              }

              function wI(II) {
                return AI(II, XI[22]) ^ AI(II, XI[123]) ^ AI(II, 25)
              }

              function bI(...II) {
                return II[XI[13]] = XI[2], AI(II[XI[1]], XI[7]) ^ AI(II[XI[1]], XI[67]) ^ cI(II[XI[1]], XI[15])
              }

              function xI(...II) {
                return II[XI[13]] = XI[2], AI(II[XI[1]], XI[148]) ^ AI(II[XI[1]], XI[147]) ^ cI(II[XI[1]], XI[59])
              }

              function SI(...RI) {
                var sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, EI;
                for (jI(RI[XI[13]] = XI[0], RI[XI[150]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), RI[XI[27]] = new Array(XI[149])), jI(RI[XI[1]][RI[XI[2]] >> XI[8]] |= XI[63] << XI[103] - RI[XI[2]] % XI[146], RI[XI[1]][(RI[XI[2]] + XI[149] >> XI[46] << XI[10]) + XI[66]] = RI[XI[2]]), lI = XI[1]; lI < RI[XI[1]].length; lI += XI[115]) {
                  for (jI(sI = RI[XI[150]][XI[1]], WI = RI[XI[150]][XI[2]], QI = RI[XI[150]][XI[0]], TI = RI[XI[150]][XI[15]], eI = RI[XI[150]][XI[10]], gI = RI[XI[150]][XI[8]], MI = RI[XI[150]][XI[22]], OI = RI[XI[150]][XI[7]]), AI = XI[1]; AI < XI[149]; AI++) jI(RI[XI[27]][AI] = AI < XI[115] ? RI[XI[1]][AI + lI] : HI(HI(HI(xI(RI[XI[27]][AI - XI[0]]), RI[XI[27]][AI - XI[7]]), bI(RI[XI[27]][AI - XI[66]])), RI[XI[27]][AI - XI[115]]), cI = HI(HI(HI(HI(OI, wI(eI)), zI(eI, gI, MI)), II[-XI[148]][AI]), RI[XI[27]][AI]), EI = HI(qI(sI), JI(sI, WI, QI)), OI = MI, MI = gI, gI = eI, eI = HI(TI, cI), TI = QI, QI = WI, WI = sI, sI = HI(cI, EI));
                  jI(RI[XI[150]][XI[1]] = HI(sI, RI[XI[150]][XI[1]]), RI[XI[150]][XI[2]] = HI(WI, RI[XI[150]][XI[2]]), RI[XI[150]][XI[0]] = HI(QI, RI[XI[150]][XI[0]]), RI[XI[150]][XI[15]] = HI(TI, RI[XI[150]][XI[15]]), RI[XI[150]][XI[10]] = HI(eI, RI[XI[150]][XI[10]]), RI[XI[150]][XI[8]] = HI(gI, RI[XI[150]][XI[8]]), RI[XI[150]][XI[22]] = HI(MI, RI[XI[150]][XI[22]]), RI[XI[150]][XI[7]] = HI(OI, RI[XI[150]][XI[7]]))
                }
                return RI[XI[150]]
              }

              function HI(...II) {
                return jI(II[XI[13]] = XI[0], II[XI[0]] = (II[XI[1]] & XI[142]) + (II[XI[2]] & XI[142]), II[XI[27]] = (II[XI[1]] >> XI[115]) + (II[XI[2]] >> XI[115]) + (II[XI[0]] >> XI[115])), II[XI[27]] << XI[115] | II[XI[0]] & XI[142]
              }
              return jI(II[XI[13]] = XI[1], II[XI[94]] = XI[1], II[XI[63]] = ""), II[-XI[148]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...II) {
                  return II[XI[13]] = XI[2], QI(function(...II) {
                    return II[XI[13]] = XI[2], lI(SI(OI(II[XI[1]]), II[XI[1]].length * XI[11]))
                  }(eI(II[XI[1]])))
                },
                b64: RI,
                any: sI,
                hex_hmac: function(...II) {
                  return II[XI[13]] = XI[0], QI(WI(eI(II[XI[1]]), eI(II[XI[2]])))
                },
                b64_hmac: RI,
                any_hmac: sI
              }
            }(), console.log(II[XI[5]]))
          }
          BI(XI[121]) in bI && uI(), fI *= cI
        }
        if (tI > fI) {
          function NI(...II) {
            for (jI(II[XI[13]] = XI[2], II[XI[2]] = 'P5,(Fd+L*9NUys}rG1t{O"uBh)>?]V3#v0%Hn27!AY.x=wlKIpgz&c$|T~W^:4i8S/_Dkb[@CEaReMJ;o<`6jqfQXZm', II[XI[0]] = "" + (II[XI[1]] || ""), II[XI[15]] = II[XI[0]].length, II[XI[41]] = [], II[XI[14]] = XI[1], II[XI[22]] = XI[1], II[XI[7]] = -XI[2]), II[-XI[48]] = XI[1]; II[-XI[48]] < II[XI[15]]; II[-XI[48]]++)
              if (II[XI[6]] = II[XI[2]].indexOf(II[XI[0]][II[-XI[48]]]), II[XI[6]] !== -XI[2])
                if (II[XI[7]] < XI[1]) II[XI[7]] = II[XI[6]];
                else {
                  jI(II[XI[7]] += II[XI[6]] * XI[36], II[XI[14]] |= II[XI[7]] << II[XI[22]], II[XI[22]] += (II[XI[7]] & XI[37]) > XI[38] ? XI[39] : XI[40]);
                  do {
                    jI(II[XI[41]].push(II[XI[14]] & XI[12]), II[XI[14]] >>= XI[11], II[XI[22]] -= XI[11])
                  } while (II[XI[22]] > XI[7]);
                  II[XI[7]] = -XI[2]
                } return II[XI[7]] > -XI[2] && II[XI[41]].push((II[XI[14]] | II[XI[7]] << II[XI[22]]) & XI[12]), EI(II[XI[41]])
          }

          function aI(...II) {
            return II[XI[13]] = XI[2], typeof gI[II[XI[1]]] === XI[17] ? gI[II[XI[1]]] = NI(MI[II[XI[1]]]) : gI[II[XI[1]]]
          }
          aI(XI[151]), tI = fI
        }
        jI(QI()[BI(XI[77])](lI, lI, tI), II[XI[10]][BI(225) + BI(226)](lI))
      }
      II[XI[10]][RI(227) + XI[156]] = II[XI[0]][RI(228) + RI(XI[82]) + XI[156]] * (OI ? WI : eI)
    }
  },
  40815: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      d: () => gI
    });
    var WI = sI(40818),
      QI = sI(2399);
    const TI = 2,
      eI = 1,
      gI = {
        yl: 1,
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

    function MI(II, RI, sI, gI, MI, OI, lI) {
      if (MI.speed) return (0, WI.e)(RI, sI, gI, MI, OI, lI, II), void(MI.ticksToReachMaxIdleFriction = TI);
      const AI = gI.isOnGround(),
        cI = RI.bloxd.getSyncedClientOptions(RI.bloxd.getPlayerReader(sI)),
        zI = null === cI ? RI.bloxd.getClientPredictedOption(sI, "groundFrictionScale") : cI.groundFrictionScale,
        JI = null === cI ? RI.bloxd.getClientPredictedOption(sI, "airFrictionScale") : cI.airFrictionScale,
        qI = AI ? zI : JI,
        XI = Math.max(eI, qI),
        wI = MI.ticksToReachMaxIdleFriction / TI,
        EI = (0, QI.u)(XI, qI, wI);
      OI.friction = II.standingFriction * ((null === cI ? RI.bloxd.getClientPredictedOption(sI, "airMomentumConservation") : cI.airMomentumConservation) ? EI : qI), MI.ticksToReachMaxIdleFriction > 0 && MI.ticksToReachMaxIdleFriction--
    }
  },
  41391: (II, RI, sI) => {
    sI.d(RI, {
      c: () => kI,
      e: () => SI,
      f: () => vI,
      h: () => KI,
      i: () => XI,
      m: () => zI,
      q: () => qI,
      t: () => rI,
      v: () => dI,
      x: () => JI
    });
    var WI = sI(8205),
      QI = sI(40196),
      TI = sI(11309),
      eI = sI(40808);
    const gI = (0, TI.p)("Water"),
      MI = (0, TI.p)("Lava"),
      OI = (0, TI.p)("Air"),
      lI = {
        physicsState: {
          type: WI.q.CAR,
          tier: WI.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      AI = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function cI(II, RI, sI) {
      return {
        meshItemName: `INTERNAL_MESH_${II}`,
        physicsState: {
          type: WI.q.CAR,
          tier: RI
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
            icon: II
          },
          ...sI
        }
      }
    }
    const zI = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: WI.q.BOAT,
            tier: WI.e.WOOD
          },
          validBlockIds: [gI, MI],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: WI.q.BOAT,
            tier: WI.e.OBSIDIAN
          },
          validBlockIds: [gI, MI],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: WI.q.BOAT,
            tier: WI.e.SPEED
          },
          validBlockIds: [gI],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: WI.q.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...lI,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: WI.q.CAR,
            tier: WI.h.OFF_ROADER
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
          ...AI,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: WI.q.CAR,
            tier: WI.h.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...AI,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: WI.q.CAR,
            tier: WI.h.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...AI,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: WI.q.CAR,
            tier: WI.h.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...AI,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: WI.q.CAR,
            tier: WI.h.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: WI.q.CAR,
            tier: WI.h.ARMORED_CAR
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
            type: WI.q.CAR,
            tier: WI.h.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": cI("City Mini", WI.h.CAR),
        "Muscle Car": cI("Muscle Car", WI.h.CAR),
        "Police Car": cI("Police Car", WI.h.CAR),
        "F1 Racer": cI("F1 Racer", WI.h.KART),
        Truck: cI("Truck", WI.h.ARMORED_CAR),
        "Monster Truck": cI("Monster Truck", WI.h.OFF_ROADER),
        "Amphibious Buggy": {
          ...cI("Amphibious Buggy", WI.h.OFF_ROADER, {
            yl: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, eI.k)(WI.q.CAR, WI.h.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: cI("Motorcycle", WI.h.KART)
      },
      JI = Object.values(zI).map((II => II.meshItemName));

    function qI(II) {
      for (const RI of QI.b)
        if (zI[RI].meshItemName === II) return RI;
      return null
    }

    function XI(II, RI) {
      const sI = II.validBlockIds;
      if (Array.isArray(sI)) return sI.includes(RI);
      if (RI === OI) return !1;
      if ("solidBlocks" === sI) return !0 !== TI.l[RI].Sz;
      if ("solidBlocksOrFluid" === sI) return !0;
      throw new Error(`Unsupported validBlockIds for ${RI}: ${JSON.stringify(sI)}`)
    }
    const wI = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      EI = {
        "Yellow Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.YELLOW
          }
        },
        "White Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.WHITE
          }
        },
        "Red Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.RED
          }
        },
        "Purple Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.PURPLE
          }
        },
        "Pink Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.PINK
          }
        },
        "Orange Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.ORANGE
          }
        },
        "Magenta Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.MAGENTA
          }
        },
        "Lime Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.LIME
          }
        },
        "Light Gray Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.GREEN
          }
        },
        "Gray Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.GRAY
          }
        },
        "Cyan Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.CYAN
          }
        },
        "Brown Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.BROWN
          }
        },
        "Blue Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.BLUE
          }
        },
        "Black Balloon": {
          ...wI,
          physicsState: {
            type: WI.q.BALLOON,
            tier: WI.c.BLACK
          }
        }
      };

    function kI(II) {
      var RI;
      return null === II || void 0 === II ? null : null !== (RI = EI[II]) && void 0 !== RI ? RI : null
    }
    const bI = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      xI = {
        "Wood Hang Glider": {
          ...bI,
          physicsState: {
            type: WI.q.GLIDER,
            tier: WI.j.WOOD
          }
        },
        "Iron Hang Glider": {
          ...bI,
          physicsState: {
            type: WI.q.GLIDER,
            tier: WI.j.IRON
          }
        },
        "Gold Hang Glider": {
          ...bI,
          physicsState: {
            type: WI.q.GLIDER,
            tier: WI.j.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...bI,
          physicsState: {
            type: WI.q.GLIDER,
            tier: WI.j.DIAMOND
          }
        }
      };

    function SI(II) {
      var RI;
      return null === II || void 0 === II ? null : null !== (RI = xI[II]) && void 0 !== RI ? RI : null
    }
    const HI = new Set(Object.values(EI).map((II => II.physicsState.type))),
      pI = new Set(Object.values(xI).map((II => II.physicsState.type)));

    function vI(II) {
      return HI.has(II)
    }

    function KI(II) {
      return pI.has(II)
    }

    function rI(II) {
      return II === WI.q.DEFAULT || function(II) {
        return HI.has(II) || pI.has(II)
      }(II)
    }

    function dI(II) {
      return !rI(II) && II !== WI.q.SLEEPING
    }
  },
  8205: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      e: () => QI,
      h: () => MI,
      j: () => TI,
      m: () => OI,
      q: () => WI,
      t: () => gI
    });
    let WI = function(II) {
        return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
      }({}),
      QI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
      }({}),
      TI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
      }({}),
      eI = function(II) {
        return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", II[II.LIGHT_BLUE = 9] = "LIGHT_BLUE", II[II.GREEN = 10] = "GREEN", II[II.GRAY = 11] = "GRAY", II[II.CYAN = 12] = "CYAN", II[II.BROWN = 13] = "BROWN", II[II.BLUE = 14] = "BLUE", II[II.BLACK = 15] = "BLACK", II
      }({}),
      gI = function(II) {
        return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
      }({}),
      MI = function(II) {
        return II[II.KART = 0] = "KART", II[II.OFF_ROADER = 1] = "OFF_ROADER", II[II.CAR = 2] = "CAR", II[II.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", II[II.ARMORED_CAR = 4] = "ARMORED_CAR", II[II.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", II[II.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", II[II.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", II
      }({});
    WI.DEFAULT, WI.BOAT, QI.SPEED, WI.GLIDER, TI.DIAMOND, WI.BALLOON, eI.BLACK, WI.SLEEPING, gI.ROTATION_4, WI.RIDING_MOB, WI.CAR, MI.MOONSTONE_MINING_DRILL, WI.HOVERCRAFT;
    let OI = function(II) {
      return II[II.NORMAL = 0] = "NORMAL", II[II.GLIDING = 1] = "GLIDING", II[II.FLOATING = 2] = "FLOATING", II
    }({})
  },
  41407: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      c: () => eI,
      d: () => QI,
      f: () => gI
    });
    var WI = sI(428);
    const QI = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...sI(735).q.map((II => `${II} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...WI.m, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      TI = ["Obby RPG"];

    function eI(II) {
      const RI = II.indexOf("|");
      return -1 === RI ? {
        item: II,
        clientPredictedThrower: null
      } : {
        item: II.slice(0, RI),
        clientPredictedThrower: II.slice(RI + 1)
      }
    }
    const gI = [...QI, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);