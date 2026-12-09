export const id = 146;
export const ids = [146];
export const modules = {
  40483: (ee, Qe, je) => {
    function le(ee, Qe, je, le) {
      return !(je && !ee.aimable) && (!Qe || ee.gun && "head" !== le)
    }

    function Me(ee) {
      return Math.max(.1 * ee, 1)
    }

    function ae(ee, Qe) {
      return !ee && Qe
    }
    je.d(Qe, {
      c: () => ae,
      d: () => Me,
      f: () => le
    })
  },
  40486: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      f: () => Re
    });
    let le = null;
    const Me = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      ae = {
        crosshairAccuracy: ee => {
          const Qe = Me.crosshairAccuracy.at(-1);
          Qe ? Qe.hook(ee) : le = ee
        },
        turnDamageIndicators: ee => {
          var Qe;
          null === (Qe = Me.turnDamageIndicators.at(-1)) || void 0 === Qe || Qe.hook(ee)
        },
        turnSoundCues: ee => {
          var Qe;
          null === (Qe = Me.turnSoundCues.at(-1)) || void 0 === Qe || Qe.hook(ee)
        }
      };

    function Re(ee, Qe) {
      const je = {
          hook: Qe
        },
        Re = Me[ee];
      if (Re.push(je), "crosshairAccuracy" === ee && null !== le) {
        const ee = le;
        le = null, ae.crosshairAccuracy(ee)
      }
      return () => {
        const ee = Re.indexOf(je); - 1 !== ee && Re.splice(ee, 1)
      }
    }

    function ne() {
      return ae
    }
  },
  37037: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => Me
    });
    var le = je(20);

    function Me(ee, Qe) {
      return ee && !Qe
    }

    function ae() {
      return Me(le.d.get("isTouchScreen"), le.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41679: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      g: () => Re
    });
    var le = je(11662),
      Me = je(11649),
      ae = je(450);
    const Re = {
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
      ...ne("White"),
      ...ne("Orange"),
      ...ne("Magenta"),
      ...ne("Light Blue"),
      ...ne("Yellow"),
      ...ne("Lime"),
      ...ne("Pink"),
      ...ne("Gray"),
      ...ne("Light Gray"),
      ...ne("Cyan"),
      ...ne("Purple"),
      ...ne("Blue"),
      ...ne("Brown"),
      ...ne("Green"),
      ...ne("Red"),
      ...ne("Black"),
      ...ne("Draugr"),
      ...ne("Skull"),
      ...ne("Rainbow"),
      ...Ye("Sheep"),
      ...Ye("Cow"),
      ...Ye("Pig"),
      ...Ye("Horse"),
      ...Ye("Camel"),
      ...Ye("Wolf"),
      ...Ye("Deer"),
      ...Ye("Wildcat"),
      ...re("Radar"),
      ...re("Inactive Radar"),
      ...re("Active Radar"),
      ...oe("Magenta"),
      ...oe("Light Gray"),
      ...oe("Red"),
      ...oe("White"),
      ...oe("Orange"),
      ...oe("Light Blue"),
      ...oe("Yellow"),
      ...oe("Lime"),
      ...oe("Pink"),
      ...oe("Gray"),
      ...oe("Cyan"),
      ...oe("Purple"),
      ...oe("Blue"),
      ...oe("Brown"),
      ...oe("Green"),
      ...oe("Black"),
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
        const ee = "Lunite Auto Miner";
        return {
          [ee]: {
            positions: [{
              block: ee,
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
          [`${ee}|meta|rot2`]: {
            positions: [{
              block: `${ee}|meta|rot2`,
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
          [`${ee}|meta|rot3`]: {
            positions: [{
              block: `${ee}|meta|rot3`,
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
          [`${ee}|meta|rot4`]: {
            positions: [{
              block: `${ee}|meta|rot4`,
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
        const ee = {
            1: ee => ({
              x: 0,
              z: ee
            }),
            2: ee => ({
              x: ee,
              z: 0
            }),
            3: ee => ({
              x: 0,
              z: -ee
            }),
            4: ee => ({
              x: -ee,
              z: 0
            })
          },
          Qe = {};
        for (let je = 1; je <= 4; je++) {
          const Me = 1 === je ? "" : `|meta|rot${je}`;
          Qe[`${le.e[0].block}${Me}`] = {
            positions: le.e.map((Qe => {
              let {
                block: le,
                y: ae,
                z: Re
              } = Qe;
              return {
                block: `${le}${Me}`,
                y: ae,
                ...ee[je](Re)
              }
            }))
          }
        }
        return Qe
      }(),
      ... function() {
        const ee = {};
        for (let Qe = 1; Qe <= le.q; Qe++) {
          const je = (0, le.ic)(Qe),
            Me = le.t[Qe - 1],
            ae = [{
              block: je,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ee of le.l)
            for (let Qe = 1; Qe <= Me; Qe++) {
              if ("southwest" === ee && 1 === Qe) continue;
              const {
                x: je,
                z: Me
              } = le.n[ee];
              ae.push({
                block: (0, le.gc)(ee, Qe),
                x: je,
                y: Qe - 1,
                z: Me
              })
            }
          ee[je] = {
            positions: ae
          }
        }
        return ee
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

    function ne(ee) {
      return {
        [`${ee} Banner`]: {
          positions: [{
            block: `${ee} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${ee} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${ee} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${ee} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${ee} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${ee} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${ee} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${ee} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${ee} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${ee} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${ee} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ee} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${ee} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ee} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function Ye(ee) {
      const Qe = (0, ae.jc)(ee);
      return {
        [Qe]: {
          positions: [{
            block: Qe,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Qe} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Qe} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${Qe} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${Qe}|meta|rot2`]: {
          positions: [{
            block: `${Qe}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Qe} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Qe} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${Qe} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${Qe}|meta|rot3`]: {
          positions: [{
            block: `${Qe}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Qe} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Qe} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${Qe} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${Qe}|meta|rot4`]: {
          positions: [{
            block: `${Qe}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Qe} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Qe} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${Qe} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function re(ee) {
      const Qe = `_${ee} Back`,
        je = `_${ee} Dish`;
      return {
        [ee]: {
          positions: [{
            block: ee,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: Qe,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: je,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${ee}|meta|rot2`]: {
          positions: [{
            block: `${ee}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Qe}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${je}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${ee}|meta|rot3`]: {
          positions: [{
            block: `${ee}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Qe}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${je}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${ee}|meta|rot4`]: {
          positions: [{
            block: `${ee}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Qe}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${je}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function oe(ee) {
      const Qe = `Small ${ee} Pod`;
      return {
        [Qe]: {
          positions: [{
            block: Qe,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${ee} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${ee} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const ie in Re) {
      for (const ee of Re[ie].positions)
        if (ee.id = Me.l[ee.block].id, ie === ee.block && (0 !== ee.x || 0 !== ee.y || 0 !== ee.z)) throw new Error(`Multiblock "${ie}" has main block "${ee.block}" at non-origin position (${ee.x}, ${ee.y}, ${ee.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Re[Me.l[ie].id] = Re[ie]
    }
    const Ke = {};
    for (const ie in Re)
      for (const {
          block: ee,
          x: Qe,
          y: je,
          z: le
        }
        of Re[ie].positions) {
        const ae = {
          mainMultiblock: ie,
          compX: Qe,
          compY: je,
          compZ: le
        };
        Ke[ee] = ae, Ke[Me.l[ee].id] = ae
      }
  },
  42094: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => ne
    });
    var le = je(11649),
      Me = je(11686),
      ae = je(11694);
    const Re = Me.p.map((ee => {
      let {
        dx: Qe,
        dz: je
      } = ee;
      return [Qe, 0, je]
    }));

    function ne(ee) {
      const Qe = le.l[ee];
      return !!Qe && ee !== le.e && !Qe.model && !Qe.HA && !1 !== Qe.solid && !Qe.BN
    }
    class Ye {
      constructor(ee) {
        this.model = ee, this.reshapeOffsets = [...Re, [0, -1, 0]]
      }
      handles(ee) {
        const Qe = le.l[ee];
        return (null === Qe || void 0 === Qe ? void 0 : Qe.model) === this.model && void 0 !== Qe.attachedTop
      }
      affects(ee) {
        return this.handles(ee) || ne(ee) || (0, ae.u)(le.l[ee])
      }
      shape(ee, Qe, je, Re, Ye) {
        let re = this.handles(ee(Qe, je + 1, Re)) ? Me.f : 0;
        return Me.p.forEach(((Ye, oe) => {
          let {
            dx: Ke,
            dz: ie
          } = Ye;
          const Ae = ee(Qe + Ke, je, Re + ie);
          (this.handles(Ae) || ne(Ae) || function(ee, Qe) {
            const je = le.l[ee];
            return (0, ae.u)(je) && (0, ae.p)(je.meta.rot) === (0 !== Me.p[Qe].dx)
          }(Ae, oe)) && (re |= 1 << oe)
        })), (0, le.p)((0, Me.h)(le.l[Ye].meta.rootName, re))
      }
    }
  },
  41861: (ee, Qe, je) => {
    function le(ee, Qe) {
      var je;
      Qe || (Qe = {});
      const le = null !== (je = Qe.customAttributes) && void 0 !== je ? je : {};
      var Me, ae, Re;
      "Gun" === (null === ee || void 0 === ee ? void 0 : ee.type) && (le.shotsLeft = null !== (Me = null !== (ae = le.shotsLeft) && void 0 !== ae ? ae : null === (Re = le.gunStats) || void 0 === Re ? void 0 : Re.clipSize) && void 0 !== Me ? Me : ee.clipSize);
      if (le.enchantmentTier && (le.enchantmentTier = le.enchantmentTier.toString()), le.enchantments)
        for (const Ke in le.enchantments) {
          const ee = le.enchantments[Ke];
          if ("number" !== typeof ee) {
            const Qe = parseInt(ee);
            isNaN(Qe) || Qe < 0 ? le.enchantments[Ke] = void 0 : le.enchantments[Ke] = Qe > 1e9 ? 1e9 : Qe
          }
        }
      if (le.enchantmentData)
        for (const Ke in le.enchantmentData) {
          const ee = le.enchantmentData[Ke];
          if (!ee) continue;
          if ("object" !== typeof ee) {
            le.enchantmentData[Ke] = void 0;
            continue
          }
          const Qe = ee.icon,
            je = ee.description;
          var ne, Ye, re, oe;
          if ("string" !== typeof Qe) le.enchantmentData[Ke].icon = null !== (ne = null === Qe || void 0 === Qe || null === (Ye = Qe.toString) || void 0 === Ye ? void 0 : Ye.call(Qe)) && void 0 !== ne ? ne : void 0;
          if ("string" !== typeof je) le.enchantmentData[Ke].description = null !== (re = null === je || void 0 === je || null === (oe = je.toString) || void 0 === oe ? void 0 : oe.call(je)) && void 0 !== re ? re : void 0
        }
      return Qe.customAttributes = le, Qe
    }
    je.d(Qe, {
      e: () => le
    })
  },
  42089: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => he,
      g: () => Pe,
      h: () => Ye,
      j: () => Ke,
      m: () => Ge
    });
    var le = je(11649),
      Me = je(11672),
      ae = je(42094);
    const Re = (0, le.p)("Noticeboard"),
      ne = (0, le.p)("Standing Noticeboard|meta|rot4|lrud");

    function Ye(ee) {
      return Re <= ee && ee <= ne
    }
    const re = new Uint8Array(ne - Re + 1);
    for (let Fe = Re; Fe <= ne; Fe++) re[Fe - Re] = (0, Me.r)(le.l[Fe].meta.metaStr);
    const oe = 64,
      Ke = oe * oe,
      [ie, Ae, we, fe] = [0, 1, 2, 3];

    function Ne(ee) {
      var Qe, je;
      return "string" === typeof(null === ee || void 0 === ee || null === (Qe = ee.persisted) || void 0 === Qe || null === (je = Qe.shared) || void 0 === je ? void 0 : je.text)
    }

    function Pe(ee) {
      return Ne(ee) && "" !== ee.persisted.shared.text.trim()
    }

    function me(ee, Qe) {
      let [je, , le] = Qe;
      const [ae, , Re] = Me.u[ee][Ae];
      return je * ae + le * Re
    }

    function pe(ee, Qe, je) {
      return je[1] - Qe[1] || me(ee, Qe) - me(ee, je)
    }

    function ce(ee, Qe, je, ae, ne) {
      var Ye;
      let oe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee(Qe[0], Qe[1], Qe[2]);
      if (!(re[oe - Re] & 1 << je)) return null;
      const [Ke, ie, Ae] = Me.u[ne][je], we = [Qe[0] + Ke, Qe[1] + ie, Qe[2] + Ae], fe = ee(we[0], we[1], we[2]), Ne = null === (Ye = le.l[fe]) || void 0 === Ye ? void 0 : Ye.meta;
      return (null === Ne || void 0 === Ne ? void 0 : Ne.rootId) === ae && Ne.rot === ne && re[fe - Re] & 1 << (1 ^ je) ? we : null
    }

    function ve(ee, Qe, je, ae) {
      const Re = ee(Qe, je, ae);
      if (!Ye(Re)) return null;
      const {
        rootId: ne,
        rot: re
      } = le.l[Re].meta, Ke = (Qe, je) => {
        let le = Qe,
          Me = 1;
        for (let ae = ce(ee, le, je, ne, re); ae && Me < oe; ae = ce(ee, le, je, ne, re)) le = ae, Me++;
        return {
          end: le,
          cells: Me
        }
      }, Ne = Ke(Ke([Qe, je, ae], ie).end, we).end, Pe = Ke(Ne, Ae).cells, [me, , pe] = Me.u[re][Ae];
      let ve = 1;
      ee: for (; ve < oe; ve++)
        for (let Qe = 0; Qe < Pe; Qe++)
          if (!ce(ee, [Ne[0] + me * Qe, Ne[1] - ve + 1, Ne[2] + pe * Qe], fe, ne, re)) break ee;
      return {
        anchor: Ne,
        rootId: ne,
        rot: re,
        width: Pe,
        height: ve
      }
    }

    function Se(ee, Qe) {
      for (const je of function(ee) {
          let {
            anchor: Qe,
            rot: je,
            width: le,
            height: ae
          } = ee;
          const [Re, , ne] = Me.u[je][Ae], Ye = [];
          for (let Me = 0; Me < ae; Me++)
            for (let ee = 0; ee < le; ee++) Ye.push([Qe[0] + Re * ee, Qe[1] - Me, Qe[2] + ne * ee]);
          return Ye
        }(ee))
        if (Ne(Qe(je[0], je[1], je[2]))) return je;
      return null
    }

    function he(ee, Qe, je, Me, ae) {
      const Re = ee(je, Me, ae);
      if (!Ye(Re)) return null;
      const {
        rootId: ne,
        rot: re
      } = le.l[Re].meta, oe = [
        [je, Me, ae]
      ], ie = new Set([oe[0].join()]);
      let Ae = oe[0],
        we = null;
      for (let le = 0; le < oe.length; le++) {
        const je = oe[le];
        if (pe(re, je, Ae) < 0 && (Ae = je), Ne(Qe(je[0], je[1], je[2]))) {
          const Qe = ve(ee, je[0], je[1], je[2]);
          (!we || pe(re, Qe.anchor, we.anchor) < 0) && (we = Qe)
        }
        for (let Qe = 0; Qe < 4 && oe.length < Ke; Qe++) {
          const le = ce(ee, je, Qe, ne, re);
          le && !ie.has(le.join()) && (ie.add(le.join()), oe.push(le))
        }
      }
      return we ??= ve(ee, Ae[0], Ae[1], Ae[2]), {
        cells: oe,
        topLeft: Ae,
        rect: we,
        textCell: Se(we, Qe)
      }
    }

    function Ge(ee, Qe, je, Re, ne) {
      if (null !== je && Ye(je)) {
        const {
          rootName: ee,
          rot: Qe
        } = le.l[je].meta;
        if (Me.u[Qe].some((ee => {
            let [Qe, je, le] = ee;
            return Qe === Re[0] && je === Re[1] && le === Re[2]
          }))) return {
          root: ee,
          rot: Qe
        }
      }
      const [re, oe] = Me.o[ne], Ke = ee(Qe[0] - re, Qe[1], Qe[2] - oe);
      return {
        root: (0, ae.g)(Ke) ? Me.C : Me.y,
        rot: ne
      }
    }
  },
  41487: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Fe,
      d: () => Ge,
      k: () => ze,
      g: () => Be,
      o: () => Le,
      q: () => ge,
      r: () => Ue,
      v: () => Te
    });
    var le = je(8486),
      Me = je(41491),
      ae = je(450);
    const Re = {
        RK: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(ae.Bc.map((ee => [ee, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(ae.Bc.map((ee => [ee, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      ne = {
        [le.g.WOOD]: {},
        [le.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [le.g.SPEED]: {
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
      Ye = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      re = {
        RK: 2.5,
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
        steering: Ye
      },
      oe = {
        ...Ye,
        gripStrength: 5,
        turnRate: 2.2
      },
      Ke = {
        RK: 3,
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
        steering: oe,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function ie(ee, Qe) {
      return {
        ...Ke,
        speedMultiplier: Qe,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ee
        },
        horizontalBounciness: 0,
        steering: {
          ...oe,
          turnRate: 1.65
        }
      }
    }
    const Ae = {
      [le.h.KART]: {},
      [le.h.OFF_ROADER]: Ke,
      [le.h.CAR]: {
        RK: 2.75,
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
          ...Ye,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((ee => [ee, .6])))
      },
      [le.h.GOLD_MINING_DRILL]: ie("Gold Mining Drill", 5),
      [le.h.IRON_MINING_DRILL]: ie("Iron Mining Drill", 4),
      [le.h.DIAMOND_MINING_DRILL]: ie("Diamond Mining Drill", 6),
      [le.h.MOONSTONE_MINING_DRILL]: ie("Moonstone Mining Drill", 7),
      [le.h.ARMORED_CAR]: {
        RK: 4.5,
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
          ...Ye,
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

    function we(ee) {
      return {
        model: "cameraDirection",
        maxSpeed: ee,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const fe = {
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
          activeMovementType: le.n.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: we(13)
      },
      Ne = {
        [le.j.WOOD]: {},
        [le.j.IRON]: {
          airborneMovement: we(17)
        },
        [le.j.GOLD]: {
          airborneMovement: we(21)
        },
        [le.j.DIAMOND]: {
          airborneMovement: we(25)
        }
      },
      Pe = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...pe("Red"),
        airborneMode: {
          activeMovementType: le.n.FLOATING,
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
      me = {
        [le.c.YELLOW]: pe("Yellow"),
        [le.c.WHITE]: pe("White"),
        [le.c.RED]: pe("Red"),
        [le.c.PURPLE]: pe("Purple"),
        [le.c.PINK]: pe("Pink"),
        [le.c.ORANGE]: pe("Orange"),
        [le.c.MAGENTA]: pe("Magenta"),
        [le.c.LIME]: pe("Lime"),
        [le.c.LIGHT_GRAY]: pe("Light Gray"),
        [le.c.LIGHT_BLUE]: pe("Light Blue"),
        [le.c.GREEN]: pe("Green"),
        [le.c.GRAY]: pe("Gray"),
        [le.c.CYAN]: pe("Cyan"),
        [le.c.BROWN]: pe("Brown"),
        [le.c.BLUE]: pe("Blue"),
        [le.c.BLACK]: pe("Black")
      };

    function pe(ee) {
      return {
        effect: {
          name: "Floating",
          icon: `${ee} Balloon`,
          duration: 16e3
        }
      }
    }
    const ce = {
      [le.u.ROTATION_1]: {
        fixedHeading: 0
      },
      [le.u.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [le.u.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [le.u.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var ve = je(11649),
      Se = function(ee) {
        return ee[ee.Unset = 0] = "Unset", ee[ee.Off = 1] = "Off", ee[ee.On = 2] = "On", ee
      }(Se || {});
    class he {
      constructor(ee, Qe) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Me.e,
          ...ee
        };
        const je = {};
        for (const Me in Qe) {
          const ee = Number(Me);
          je[ee] = {
            ...this.baseSettings,
            ...Qe[ee]
          }
        }
        this.tierSettings = {
          ...je
        };
        const le = {},
          ae = {};
        for (const Me in this.baseSettings) {
          const ee = this.baseSettings[Me];
          if ("number" !== typeof ee) continue;
          let Qe = ee,
            je = ee;
          for (const le in this.tierSettings) {
            const ee = this.tierSettings[le][Me];
            "number" === typeof ee && (ee > je && (je = ee), ee < Qe && (Qe = ee))
          }
          le[Me] = Qe, ae[Me] = je
        }
        this.minSettings = {
          ...le
        }, this.maxSettings = {
          ...ae
        };
        const Re = this.buildTierLookups((ee => ee.speedMultiplierByBlock), Ge),
          ne = this.buildTierLookups((ee => ee.canAutoStepByBlock), Fe);
        this.baseBlockLookups = {
          speedMultiplier: Re.base,
          canAutoStep: ne.base
        };
        const Ye = {};
        for (const Me in this.tierSettings) {
          const ee = Number(Me);
          Ye[ee] = {
            speedMultiplier: Re.tiers[ee],
            canAutoStep: ne.tiers[ee]
          }
        }
        this.tierBlockLookups = Ye
      }
      getAllSettingsForTier(ee) {
        return null === ee ? this.baseSettings : this.tierSettings[ee]
      }
      getBlockLookupsForTier(ee) {
        return null === ee ? this.baseBlockLookups : this.tierBlockLookups[ee]
      }
      getMinSetting(ee) {
        return this.minSettings[ee]
      }
      getMaxSetting(ee) {
        return this.maxSettings[ee]
      }
      buildTierLookups(ee, Qe) {
        const je = ee(this.baseSettings),
          le = Qe(je),
          Me = {};
        for (const ae in this.tierSettings) {
          const Re = Number(ae),
            ne = ee(this.tierSettings[Re]);
          Me[Re] = ne === je ? le : Qe(ne)
        }
        return {
          base: le,
          tiers: Me
        }
      }
    }

    function Ge(ee) {
      return (0, ae.Gc)(ee) ? null : (0, ae.fb)(ve.s, (Qe => {
        var je;
        return null !== (je = ee[(0, ve.i)(Qe)]) && void 0 !== je ? je : 1
      }), Float64Array)
    }

    function Fe(ee) {
      return (0, ae.Gc)(ee) ? null : (0, ae.fb)(ve.s, (Qe => {
        const je = ee[(0, ve.i)(Qe)];
        return void 0 === je ? Se.Unset : je ? Se.On : Se.Off
      }), Uint8Array)
    }

    function ge(ee, Qe, je) {
      if (ee) {
        let je = !1;
        for (let le = 0; le < Qe.length; le++) {
          const Me = ee[Qe[le]];
          if (Me === Se.On) return !0;
          Me === Se.Off && (je = !0)
        }
        if (je) return !1
      }
      return je
    }
    const te = {
      [le.r.DEFAULT]: new he(Me.e, {}),
      [le.r.BOAT]: new he(Re, ne),
      [le.r.GLIDER]: new he(fe, Ne),
      [le.r.BALLOON]: new he(Pe, me),
      [le.r.SLEEPING]: new he({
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
      }, ce),
      [le.r.RIDING_MOB]: new he({
        RK: 1,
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
      [le.r.CAR]: new he(re, Ae),
      [le.r.HOVERCRAFT]: new he({
        RK: .5,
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

    function Be(ee) {
      return te[ee]
    }

    function ze(ee, Qe) {
      return te[ee].getAllSettingsForTier(Qe)
    }

    function* Le() {
      for (const ee in te) {
        const Qe = Number(ee);
        yield Qe
      }
    }

    function Te(ee, Qe, je) {
      const le = Qe ? ee.fluidSpeedMultiplier : je ? ee.landSpeedMultiplier : ee.airSpeedMultiplier;
      return ee.speedMultiplier * le
    }

    function Ue(ee, Qe, je) {
      return null !== ee.fixedHeading ? ee.fixedHeading : ee.steering ? Qe : je
    }
  },
  41499: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(458),
      Me = je.n(le),
      ae = je(2311);
    let Re;
    var ne, Ye, re, oe, Ke, ie, Ae, we, fe;
    const Ne = [2, 0, 1, "h", 3, 168, 9, 7, 174, 6, "d", 8, 255, "length", "b", "c", 187, "a", "e", "undefined", void 0, 108, 15, 63, "fromCodePoint", 12, "push", 102, 11, 69, 91, "f", 8191, 88, 13, 14, 41, 5, 4, 111, 119, 120, 121, null, 127, 128, 126, 122, 123, 124, 125, 137, 138, 116, 117, 118, 78, "i", 160, 57, 224, 114, "g", "j", 175, 50, 244, 210, "fi", 157, 218, 238, 196, 10, "on"];

    function Pe(...ee) {
      return ee[Ne[13]] = Ne[2], typeof ne[ee[Ne[1]]] === Ne[19] ? ne[ee[Ne[1]]] = function(...ee) {
        for (Be(ee[Ne[13]] = Ne[2], ee[-Ne[5]] = 'L<EpRArGFgohBlMKZYSJuv$@wb;CI}1T`W~)6|X]m37(xQ!Hy2:"*%ie/.D4q,td&n+#z[k8>{NUa^cs=0?P_Of5jV9', ee[Ne[0]] = "" + (ee[Ne[1]] || ""), ee[Ne[4]] = ee[Ne[0]].length, ee[Ne[10]] = [], ee[Ne[8]] = Ne[1], ee[Ne[9]] = Ne[1], ee[Ne[7]] = -Ne[2]), ee[Ne[3]] = Ne[1]; ee[Ne[3]] < ee[Ne[4]]; ee[Ne[3]]++)
          if (ee[Ne[6]] = ee[-Ne[5]].indexOf(ee[Ne[0]][ee[Ne[3]]]), ee[Ne[6]] !== -Ne[2])
            if (ee[Ne[7]] < Ne[1]) ee[Ne[7]] = ee[Ne[6]];
            else {
              Be(ee[Ne[7]] += ee[Ne[6]] * Ne[30], ee[Ne[8]] |= ee[Ne[7]] << ee[Ne[9]], ee[Ne[9]] += (ee[Ne[7]] & Ne[32]) > Ne[33] ? Ne[34] : Ne[35]);
              do {
                Be(ee[Ne[10]].push(ee[Ne[8]] & Ne[12]), ee[Ne[8]] >>= Ne[11], ee[Ne[9]] -= Ne[11])
              } while (ee[Ne[9]] > Ne[7]);
              ee[Ne[7]] = -Ne[2]
            } return ee[Ne[7]] > -Ne[2] && ee[Ne[10]].push((ee[Ne[8]] | ee[Ne[7]] << ee[Ne[9]]) & Ne[12]), me(ee[Ne[10]])
      }(Ye[ee[Ne[1]]]) : ne[ee[Ne[1]]]
    }

    function me(...ee) {
      return ee[Ne[13]] = Ne[2], typeof oe !== Ne[19] && oe ? (new oe).decode(new Ke(ee[Ne[1]])) : typeof ie !== Ne[19] && ie ? ie.from(ee[Ne[1]]).toString("utf-8") : fe(ee[Ne[1]])
    }

    function pe() {}
    Be(ne = {}, Ye = ['CquotylHNtbtIp{SO"MTsP,lIn?$%R', '<}<ra[P}hu`p0=D}0k+"%>d}x%D464QCxrT*(U/SX&/a]HF', "CN1ev.o67uhz*Z8T@;<CJXBSyqgz?;F", '|g#`F6zB9Y}Gg611"|iR6,Jl<B#dFCT|dME`Ya2<*g#%eM$)b<', '/"}Rseh[Si]aBHW@rd,eReJH>Yu[g0y]"|vN"d0lbYAz/Z%3h`wg>t(.ch', 'g2&"pf0GYdlCap', "JK4%DDtSl+ch3Ri)f49^i]>!`S", "#@J`*]L", "J}!T4sKH9Y0hyKK]AzqosQV)#qzqaKf)E`daCX6D*ia%Y6TY4u~>&yd3PB", "A)d2E_`=?i,+5kBX_rYr`4}HYd]T(E8|C|e*4s43qt;>xp4I", "YmKW2^sl5uHTlZy;h`p", '.zE"Xi2d=BM?^wS~l`]2>N]H}4WTe?!mkpw{>ywwVY/k.[)bFd<', '&I3")=?w+.vn<q5)J8NFq]WGzl2aOwj)(.!IvOGlqF.kdPd|Opwr^Q5Y!K,d<', "%yxGS0Ab,4Ksj8N;snS`ds})HS?%JEfC+geaNNI=BM>#eK,}", "DM~`wc&1nggn+[8|6}I^x)Y}!+<W5E`}", "`(H2D%,df&+kMA", "t@`iH?Dw)qQ[aCOm6yuohN_*Q4gzN;+wvd@*_a:E", 'tIz;:D"36&&hzC)SeQ&rjcFS&gX*M|~Y', 'Yr>i^[%GZg5Nj).)];$I~O#"tK^6v>]S', "T~P`bm8<GoX[7?e}<viR", "zp]a,DE&OJ0d@M.@]|s{8qm*3t@TSAC}o`E", "m.823=L1l+WsPM&|JS<UEtwE", 'LK8RzytD=d^K,y=CLKo"EtF6ZS2/)kSuzyE>MN^GKKF1xCZumyTg', 'hmLi%%/!Ri?%sMq77;p^V{&wth~+"M4@bn]r08L', "8TR^.ke@4YfS%yGSV~B}0[l0R", 'u"<ratx*QMJ>LqyC~qHiKa)[Uh5Sup', 'RzQTRt^<~g#I8Xh]r)E>=8cBs/G"[6C}', "j{RN`=;w?B1aX|]|vd<", "YB={[>MwvDTMvyN;VQsgK6aw)geG{R<TIuQo", "_TgCm/w1_g|s54o", "v!3U7)$*#&/*(DlC0k1TY.A37Y%R<", 'WyrG0*.ltF,<%R?C~zU:FeZ6pqy));K;|"#FWH[<HBv>>yC@p.f2!?%}Zg', 'v"N"!?$FUnc!pk.33}(`?t;6R', '0/zos853cSzdD|}6W"Aa!|JldFHe.60mkzni_QIS=KY1?[wI{L', 'FR+"OQ2H:BHRDl{Xsuz;v', 'Zq4o.k3)eu=<$0Ew/gY"qqxE', 'wNQN^:0);tSr64d@8hV"9Qp5".A~*p', "qMu}Q=+S4hc<0RK", "krp`(?!D=S_h<", "!.JNwcF&9MS1r|.3.igr@.tr%JNk^R=]|qaNkN`6pJ|", 'r.si#~i**&*R`C11(m+"!dS!il%+,yI)3n(o_QXS?J`Y~2T|RS8*L!VY8uU}<', "_nU%:|W){tx=lArwQ(mgB", "R.di/>9~=.Yt]D$I%.!aay{}~K", "@qO:UX>*klV<k2r", ",4LU$*<)Vu[+*P`SF@$R!^e@<B>kz6F", '_TD"?:K%rJ.`tl?mYm,eY0:S#J_/C?oX1KMG3)MF,M8`w4)b^@;CCHL', 'Sq+%;{uD0goC=4.@8"Vr_coSNMZuV6||qTJ}E%#U@l', 'u.xG"U#UYK', "e.hN72/mR&DkIp/}jFcR3{9B~g#`$,V)o!7C*D<b/u=#5K}1L(]{G6L", 'pS8{?0>rEgbltlmJJ}@2w.AG0i^N8;9Z6(!TQ"[Uf&HRB4T7LvT*hfy&Gl)', "PIR:I)$6ZS3*E07X4MHIZ", 'W.lTK.{}"i&=|ZE1bi!I;a/1dS)w{RYm!mU^00C3Un}G=C&w', ">QLigqzN).Ks,w+1B@Ioz%;E", "e.E}[%HGflpc:bFbx@qok%|.,%o,$Ao]0{fR)2&rCuc<Zp", ')q|eS[*!BMiG"D{Jv!G1}=])VuCuyH<(0Qle2|R1f&)vH?n|gN9`Y', ";8caAs!DaYZs:kQC$ziG7k/mh47", "[T}eZ6KJCng>z60m_4W>ik0[u&BZ,6~1x|fG", "Eg~ULsZ*%DB>1Ax;oBH{8NDz=qF@I4vI;~h^FfMky+=dx4FXK.E", '}BrGK6Sf_&u~aPC7?"[82zX1q%?k=R;}az&{K._wxMMC(D#Yhm~`||mwG', "e8}R`*wwcK_`:,_IpR/r", "KK31o.V@<.j#~A+6L)cR~)>B0gzS/pXbh<", "9y%Iekf~qFK1<", "Cqf*[~_!,Sk=KMKCAd~`;aINndQo&CzSb`T*d~Z*ZS", 'Gi,R0Xm=CY2aCHhJ1~5*st{.8lsq@X|JOrE"))7DSKt*ICfC', 'Y;FiuaME^/YyekgJ*T;>)cO@5u$sf;61:8>{h[66`v#/f["~zzs*d~{}2+e', '];V"]zmEe&p@*Cq1ur)`EqU3cSIn7,)T5niG', 'ziW>]zN1&q/IwPwIMSJ}pyEDQtp?u4W6X"$Ru', "<(saJ[aS3Y[Sg>b@*rF1YP/Dr", '`N;U8tm6{ud{&4yCvdO8c:v)YgByCM[Tq8#%%"F6.M!oHko', "{@kI>eW3r&AzV0@~fyFrLqM6(u^`l>k|V{*}Ya.@t4p@)E1}Kip^_aEwyB/", "Dt;Ch.`B)B.{m>%Cers{+>@HGe9k_Pl", '""E^c.cBIM(+Fp', "zy#:OWo1^/)[wHum|zp", "!u9`}Pr*R", "GBm18%!ma/+{F6d1V4OIaXU}Md;u<qiI+L", "OM`1H?PGddTs)Mm;eM*o9{+BPJva<", "P~YiLq,}U/f^`CYuztE", '~qw"1i{"onhp)MHC#Qb19cO@{DIG`Cn6v8*Nt^o6PJ|a>KC)!ts2keQJ#B,', "SrMG?[#}q/oUb,GX1~1Iw", "Hn8{J4}HQ+Y[AqF;#z6TSXu!oM|suH<Y", "MK@*ayKG>lh|`P11Evs*$cW.Ji0k0quIbq<iKX3d$&0k?;B", "{tp:=:c*Sds<[q[wHB~`()|dbY?FxpE@", "}(5I]d`1z&op8kYuENA:ctfm,4El<", "gN|e5PJ}(nrlPMN;UQp^P8pbCtx[cMt6I8_:/!i!kly{FZG", '}!~"VWo1KS_d8MPmE.<>32FF1+>I+0x;fkXT_a7!ltS>}A~@[g4`t>L', "CuYrHz)lsF=2ypj3@.ITsXAb<K|wZHE1F}{i!?Pl4uY1&C:Ir(Yr}", "[{[;I)a!/n([DXA|QzS}CH]Uu&hnQR6XHio}zyl[MS~w2R3X", 'X@zA,q}%|JT>UMrwF(cTX?fmIn<1~A"3NL', 'Sd4Fx=@}0q^^qyd754LCl[UGpgS[5;~|^Mo"AsL', '0TO8EyIFEq,+BKeI.tINJ8@%S.c<Z8L(S"/g7kH)cS![N[B', "(zqe)OI6Olme0w/Id|/iFN3G|J[^)E^JFB+`O4#[bY", "PQ9ApfO33YFU/yn6dnf8&!O<+.>k[2yCcL", "_4<Cd]oFPB|oekuIw@tTZ.#.ng", "E+a8&!3.Z+#%EA", '~(*N4%G<#qHhXb,)%rc*7z|J!+4/.yBJc"t2%d30@lB>$A`}l<', "3@ZW9.L", "snt2Pt9m<dqMjp", '&4TgHd")Rg6', "p.ig{s>*pBm", '"~`2Q^lH)BQ[8p', "I!S`s:J))i8<,wFSxnCNRy^d;ugu<qq6XY@R22{<Utwn}y4@tY5IdNb%p", "@K~`W4O3HvOKZpXw]()}#svGp", '+"XT^0uE', '|("`Hz~E', "c8W9", ",D_9#Fe", "c<!}", "a~>gqkL", "SKvoZaBE", "p]T`.A/D", "]]Cw", "rm_RZba", "n]~35s|D", "u]yr/rzD", "x$~3o0BD", "g+W3z", 'n]~3/r$">J', "E8Bg`bdJ1W", "@/oTUUke>J", "bcVg)3nD", ">cAr3UzD", "`$3}O~mD", "n]~3/rzD", "x$2wpKWD", "|ES#gAnD", "KxSgg0|D", "7ET`@KzD", "g^ArZ3f6", "=qqg(", '"]2w', "C]~}J", 'E+7g"', "`MNc2B8D", "VZkR(", "n]~35sVJT", "@/:C9}NKT", "++4R]}JUT", "7EcgiQFD", 'gRc#"Aa', '7Ecg(0;">J', "gZ/3I0VJrd", "9%c#]}JUT", "7Ecg(0pD", "x$Sgor+6", "`$PgjKMD", '"^ArZ3a', "VyV.HXpP", "dky:B)7w", "xk2asi>1(5./n8DGR%JwNNSz|&+Pg<DG|jA)|RxmyhP96?Rk<kdXw", "@3+r{_Jp)P].!B[qb=gXFF`(HRKvdD[q.*Qc##UTb{]1y>!:xS", 'NT;R7nx"fuOhx', "Ro4v63SrKDGys", "+o?b^ZGitm<Vs", "|h$w", "DLep", "MY~?", ")5Kl", "jx~?", "MYsl3", "r%.l", "I=6p", "yZP#", ".]W30UED", "6Ghw8=;D", "p/brUU/D", "PR?#", "XEkR", ">+cgX~mD", "V}?#", "p+?gsrWD", "+^ki+KFD", ")>zwKUzD", "NmbyjKa", "qF^k+<Ra", "U[^@", "vj:?YOco", ",QqW]xa", "&1Yy#D/a", "EM^k6roa", "x<NgGOAN", "V[{@$4A", "8+>[qg<t", "D{n5~", "QcAr3UzD", "p+?gP3&D"]), Be(re = function(...ee) {
      Be(ee[Ne[13]] = Ne[1], ee[Ne[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ee[Ne[14]] = Ne[20], ee[Ne[15]] = []);
      try {
        Be(ee[Ne[14]] = Object, ee[Ne[15]][Ne[26]]("".__proto__.constructor.name))
      } catch (Ye) {}
      ee: for (ee[-Ne[16]] = Ne[1]; ee[-Ne[16]] < ee[Ne[17]][Ne[13]]; ee[-Ne[16]]++) try {
        for (ee[Ne[14]] = ee[Ne[17]][ee[-Ne[16]]](), ee[Ne[18]] = Ne[1]; ee[Ne[18]] < ee[Ne[15]][Ne[13]]; ee[Ne[18]]++)
          if (typeof ee[Ne[14]][ee[Ne[15]][ee[Ne[18]]]] === Ne[19]) continue ee;
        return ee[Ne[14]]
      } catch (Ye) {}
      return ee[Ne[14]] || this
    }() || {}, oe = re.TextDecoder, Ke = re.Uint8Array, ie = re.AK, Ae = re.String || String, we = re.Array || Array, fe = function(...ee) {
      return Be(ee[Ne[13]] = Ne[1], ee[-Ne[22]] = new we(Ne[45]), ee[Ne[2]] = Ae[Ne[24]] || Ae.fromCharCode, ee[Ne[15]] = []),
        function(...Qe) {
          for (Be(Qe[Ne[13]] = Ne[2], Qe[Ne[2]] = Ne[20], Qe[-Ne[21]] = Ne[20], Qe[Ne[15]] = Qe[Ne[1]][Ne[13]], ee[Ne[15]][Ne[13]] = Ne[1]), Qe[Ne[10]] = Ne[1]; Qe[Ne[10]] < Qe[Ne[15]];) Be(Qe[-Ne[21]] = Qe[Ne[1]][Qe[Ne[10]]++], Qe[-Ne[21]] <= Ne[44] ? Qe[Ne[2]] = Qe[-Ne[21]] : Qe[-Ne[21]] <= 223 ? Qe[Ne[2]] = (31 & Qe[-Ne[21]]) << Ne[9] | Qe[Ne[1]][Qe[Ne[10]]++] & Ne[23] : Qe[-Ne[21]] <= 239 ? Qe[Ne[2]] = (Qe[-Ne[21]] & Ne[22]) << Ne[25] | (Qe[Ne[1]][Qe[Ne[10]]++] & Ne[23]) << Ne[9] | Qe[Ne[1]][Qe[Ne[10]]++] & Ne[23] : Ae[Ne[24]] ? Qe[Ne[2]] = (Qe[-Ne[21]] & Ne[7]) << 18 | (Qe[Ne[1]][Qe[Ne[10]]++] & Ne[23]) << Ne[25] | (Qe[Ne[1]][Qe[Ne[10]]++] & Ne[23]) << Ne[9] | Qe[Ne[1]][Qe[Ne[10]]++] & Ne[23] : (Qe[Ne[2]] = Ne[23], Qe[Ne[10]] += Ne[4]), ee[Ne[15]][Ne[26]](ee[-Ne[22]][Qe[Ne[2]]] || (ee[-Ne[22]][Qe[Ne[2]]] = ee[Ne[2]](Qe[Ne[2]]))));
          return ee[Ne[15]].join("")
        }
    }());
    const ce = Me()[Pe(Ne[27])](),
      ve = Me()[Pe(Ne[27])](),
      Se = Me()[Pe(Ne[27])](),
      he = Me()[Pe(Ne[27])](),
      Ge = Me()[Pe(Ne[27])](),
      Fe = Me()[Pe(Ne[27])](),
      ge = Me()[Pe(Ne[27])](),
      te = (ee, Qe, je) => {
        function le(...ee) {
          return ee[Ne[13]] = Ne[2], typeof ne[ee[Ne[1]]] === Ne[19] ? ne[ee[Ne[1]]] = function(...ee) {
            for (Be(ee[Ne[13]] = Ne[2], ee[Ne[29]] = 'eNGx=Tjg9D}A*Bw%Z?q|;!O~VlEcb/#P5nLz]U$&M.6<Ca)(R"v_X`mrtd{@37I1,0uJy+pF:i84QSK^k>sWfYoHh2[', ee[-Ne[28]] = "" + (ee[Ne[1]] || ""), ee[Ne[4]] = ee[-Ne[28]].length, ee[Ne[10]] = [], ee[Ne[18]] = Ne[1], ee[Ne[31]] = Ne[1], ee[Ne[7]] = -Ne[2]), ee[Ne[3]] = Ne[1]; ee[Ne[3]] < ee[Ne[4]]; ee[Ne[3]]++)
              if (ee[Ne[6]] = ee[Ne[29]].indexOf(ee[-Ne[28]][ee[Ne[3]]]), ee[Ne[6]] !== -Ne[2])
                if (ee[Ne[7]] < Ne[1]) ee[Ne[7]] = ee[Ne[6]];
                else {
                  Be(ee[Ne[7]] += ee[Ne[6]] * Ne[30], ee[Ne[18]] |= ee[Ne[7]] << ee[Ne[31]], ee[Ne[31]] += (ee[Ne[7]] & Ne[32]) > Ne[33] ? Ne[34] : Ne[35]);
                  do {
                    Be(ee[Ne[10]].push(ee[Ne[18]] & Ne[12]), ee[Ne[18]] >>= Ne[11], ee[Ne[31]] -= Ne[11])
                  } while (ee[Ne[31]] > Ne[7]);
                  ee[Ne[7]] = -Ne[2]
                } return ee[Ne[7]] > -Ne[2] && ee[Ne[10]].push((ee[Ne[18]] | ee[Ne[7]] << ee[Ne[31]]) & Ne[12]), me(ee[Ne[10]])
          }(Ye[ee[Ne[1]]]) : ne[ee[Ne[1]]]
        }
        const ae = Fe;
        return Me()[Pe(103) + le(104)](ae, je), Me()[le(105)](ee, ae, Me()[le(106)](ae, Qe))
      };

    function Be() {
      Be = function() {}
    }
    Re = (ee, Qe, je, le, Re, re, oe, Ke) => {
      function ie(...ee) {
        return ee[Ne[13]] = Ne[2], typeof ne[ee[Ne[1]]] === Ne[19] ? ne[ee[Ne[1]]] = function(...ee) {
          for (Be(ee[Ne[13]] = Ne[2], ee[Ne[17]] = 'a6DqGCT<#Rw,/9u]FdnJW2I.&(EVz5"yg@m7p>|[$j1+Ox8X;vBc*hM`{^LPZH)%kY!S~QbA_i}fr304KU=?:seltoN', ee[Ne[0]] = "" + (ee[Ne[1]] || ""), ee[Ne[15]] = ee[Ne[0]].length, ee[Ne[38]] = [], ee[Ne[37]] = Ne[1], ee[Ne[31]] = Ne[1], ee[Ne[7]] = -Ne[2]), ee[Ne[36]] = Ne[1]; ee[Ne[36]] < ee[Ne[15]]; ee[Ne[36]]++)
            if (ee[Ne[6]] = ee[Ne[17]].indexOf(ee[Ne[0]][ee[Ne[36]]]), ee[Ne[6]] !== -Ne[2])
              if (ee[Ne[7]] < Ne[1]) ee[Ne[7]] = ee[Ne[6]];
              else {
                Be(ee[Ne[7]] += ee[Ne[6]] * Ne[30], ee[Ne[37]] |= ee[Ne[7]] << ee[Ne[31]], ee[Ne[31]] += (ee[Ne[7]] & Ne[32]) > Ne[33] ? Ne[34] : Ne[35]);
                do {
                  Be(ee[Ne[38]].push(ee[Ne[37]] & Ne[12]), ee[Ne[37]] >>= Ne[11], ee[Ne[31]] -= Ne[11])
                } while (ee[Ne[31]] > Ne[7]);
                ee[Ne[7]] = -Ne[2]
              } return ee[Ne[7]] > -Ne[2] && ee[Ne[38]].push((ee[Ne[37]] | ee[Ne[7]] << ee[Ne[31]]) & Ne[12]), me(ee[Ne[38]])
        }(Ye[ee[Ne[1]]]) : ne[ee[Ne[1]]]
      }
      const Ae = ee[Pe(107)][Pe(Ne[21]) + ie(109) + ie(110)](Qe);
      let we = ee[ie(Ne[39])][ie(112) + ie(113) + ie(Ne[61]) + ie(115)](Ae);
      const fe = we === Ne[43] ? ee[ie(Ne[39])][ie(Ne[53]) + ie(Ne[54]) + ie(Ne[55])](Qe, ie(Ne[40]) + ie(Ne[41]) + ie(Ne[42]) + Ne[18]) : we[ie(Ne[40]) + ie(Ne[41]) + ie(Ne[42]) + Ne[18]],
        Fe = we === Ne[43] ? ee[ie(Ne[39])][ie(Ne[47]) + ie(Ne[48]) + ie(Ne[49]) + ie(Ne[50])](Qe, ie(Ne[46]) + ie(Ne[44]) + ie(Ne[45])) : we[ie(Ne[46]) + ie(Ne[44]) + ie(Ne[45])];
      Be(Me()[ie(129)](ce, Ne[1], Ne[1], re), Me().GA(ce, ce, Me()[ie(130)], le.heading), Me()[ie(131)](ge, Re.TN), ge[Ne[2]] = Ne[1]);
      const ze = je[ie(132) + ie(133)]();
      we = ee[ie(Ne[39])][ie(134) + ie(135) + ie(136) + "s"](Ae);
      let Le = we === Ne[43] ? ee[ie(Ne[39])][ie(Ne[47]) + ie(Ne[48]) + ie(Ne[49]) + ie(Ne[50])](Qe, ie(Ne[51]) + ie(Ne[52])) : we[ie(Ne[51]) + ie(Ne[52])];
      if (!ze && Me()[Ne[68]](ge) && (we === Ne[43] ? ee[ie(Ne[39])][ie(Ne[53]) + ie(Ne[54]) + ie(Ne[55])](Qe, ie(139) + ie(140) + ie(141)) : we[ie(142) + ie(143) + ie(144) + ie(145)])) {
        function Ce(...ee) {
          for (Be(ee[Ne[13]] = Ne[2], ee[Ne[2]] = 'OrP+%sS|p?lc=:RYuBEtvKHMq8x)3IGDi0F$VA^WNU_5nJQjT2kfg.@mZXbeLC4h~>;wad`y*796}1!/[(z&#<,{]"o', ee[Ne[14]] = "" + (ee[Ne[1]] || ""), ee[-Ne[56]] = ee[Ne[14]].length, ee[-Ne[60]] = [], ee[Ne[37]] = Ne[1], ee[-Ne[59]] = Ne[1], ee[Ne[58]] = -Ne[2]), ee[Ne[11]] = Ne[1]; ee[Ne[11]] < ee[-Ne[56]]; ee[Ne[11]]++)
            if (ee[Ne[57]] = ee[Ne[2]].indexOf(ee[Ne[14]][ee[Ne[11]]]), ee[Ne[57]] !== -Ne[2])
              if (ee[Ne[58]] < Ne[1]) ee[Ne[58]] = ee[Ne[57]];
              else {
                Be(ee[Ne[58]] += ee[Ne[57]] * Ne[30], ee[Ne[37]] |= ee[Ne[58]] << ee[-Ne[59]], ee[-Ne[59]] += (ee[Ne[58]] & Ne[32]) > Ne[33] ? Ne[34] : Ne[35]);
                do {
                  Be(ee[-Ne[60]].push(ee[Ne[37]] & Ne[12]), ee[Ne[37]] >>= Ne[11], ee[-Ne[59]] -= Ne[11])
                } while (ee[-Ne[59]] > Ne[7]);
                ee[Ne[58]] = -Ne[2]
              } return ee[Ne[58]] > -Ne[2] && ee[-Ne[60]].push((ee[Ne[37]] | ee[Ne[58]] << ee[-Ne[59]]) & Ne[12]), me(ee[-Ne[60]])
        }

        function ye(...ee) {
          return ee[Ne[13]] = Ne[2], typeof ne[ee[Ne[1]]] === Ne[19] ? ne[ee[Ne[1]]] = Ce(Ye[ee[Ne[1]]]) : ne[ee[Ne[1]]]
        }

        function Ie(...ee) {
          ee[Ne[13]] = Ne[1]
        }
        ye(146) in pe && Ie(), Be(te(ve, ce, ge), te(Se, ge, ce), Me()[ye(154)](he, ge, Se));
        const He = Me()[ye(155)](ge),
          se = Me()[ye(156)](ce, ge) / re / He,
          be = Math[ye(Ne[69])](se, Ne[1]) + Ne[2];
        re * re < Me()[Ne[68]](Se) && Me()[ye(158)](ce, ce, Se, be), Be(Le = (0, ae.z)(Le, 1, Math[ye(Ne[69])](Ne[2], Math[ye(159)](Ne[1], -se, Ne[2] - He / re))), Me()[ye(Ne[58])](ce, ce, he))
      }
      const Te = Ge;
      Be(Me()[ie(161)](Te, ce, ge), Te[Ne[2]] = Ne[1]);
      let Ue = Me()[ie(162)](Te);
      ze || (Ue *= Le);
      const qe = oe[ie(163) + ie(164) + ie(165)],
        Je = qe ? Math[ie(166)](qe, Ue) : Ue;
      Me()[ie(167) + ie(Ne[5])](Te, Te);
      const We = Ke !== Ne[43] && void 0 !== Ke ? Ke : oe[ie(169) + ie(170) + ie(171) + ie(172)];
      if (Je > Ne[1]) {
        function de(ee) {
          var Qe, je, le, Me, ae, Re, ne;
          for (Be(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = Ne[1], ae = Ne[1], Re = -Ne[2]), ne = Ne[1]; ne < je; ne++) {
            var Ye = 'Ata)*,z8@[y.]Y}13fh2o:n|O~MXB&$5kG#QqT/jRu=Fiv+c7<L{mEPK0?6x!CWUVeZIH_N4Sdsp"rDJ>bl^9g`w%(;'.indexOf(Qe[ne]);
            if (Ye !== -Ne[2])
              if (Re < Ne[1]) Re = Ye;
              else {
                Be(Re += Ye * Ne[30], Me |= Re << ae, ae += (Re & Ne[32]) > Ne[33] ? Ne[34] : Ne[35]);
                do {
                  Be(le.push(Me & Ne[12]), Me >>= Ne[11], ae -= Ne[11])
                } while (ae > Ne[7]);
                Re = -Ne[2]
              }
          }
          return Re > -Ne[2] && le.push((Me | Re << ae) & Ne[12]), me(le)
        }

        function ke(...ee) {
          return ee[Ne[13]] = Ne[2], typeof ne[ee[Ne[1]]] === Ne[19] ? ne[ee[Ne[1]]] = de(Ye[ee[Ne[1]]]) : ne[ee[Ne[1]]]
        }
        let Oe = je[ke(173) + ke(Ne[8])] * We;
        if (!ze) {
          function xe(...ee) {
            for (Be(ee[Ne[13]] = Ne[2], ee[Ne[17]] = 'aNo0Dd!U*}W1S5$pX)6u^fzHZYj9q@r+?=bvJQi&nKI<yA4s"PE:LFcth3C.k_,me(TBR2g>G#~VMwO7]x;[8%|/`l{', ee[Ne[14]] = "" + (ee[Ne[1]] || ""), ee[Ne[15]] = ee[Ne[14]].length, ee[Ne[38]] = [], ee[Ne[37]] = Ne[1], ee[Ne[27]] = Ne[1], ee[Ne[62]] = -Ne[2]), ee[Ne[3]] = Ne[1]; ee[Ne[3]] < ee[Ne[15]]; ee[Ne[3]]++)
              if (ee[-Ne[70]] = ee[Ne[17]].indexOf(ee[Ne[14]][ee[Ne[3]]]), ee[-Ne[70]] !== -Ne[2])
                if (ee[Ne[62]] < Ne[1]) ee[Ne[62]] = ee[-Ne[70]];
                else {
                  Be(ee[Ne[62]] += ee[-Ne[70]] * Ne[30], ee[Ne[37]] |= ee[Ne[62]] << ee[Ne[27]], ee[Ne[27]] += (ee[Ne[62]] & Ne[32]) > Ne[33] ? Ne[34] : Ne[35]);
                  do {
                    Be(ee[Ne[38]].push(ee[Ne[37]] & Ne[12]), ee[Ne[37]] >>= Ne[11], ee[Ne[27]] -= Ne[11])
                  } while (ee[Ne[27]] > Ne[7]);
                  ee[Ne[62]] = -Ne[2]
                } return ee[Ne[62]] > -Ne[2] && ee[Ne[38]].push((ee[Ne[37]] | ee[Ne[62]] << ee[Ne[27]]) & Ne[12]), me(ee[Ne[38]])
          }

          function Ee(...ee) {
            return ee[Ne[13]] = Ne[2], typeof ne[ee[Ne[1]]] === Ne[19] ? ne[ee[Ne[1]]] = xe(Ye[ee[Ne[1]]]) : ne[ee[Ne[1]]]
          }
          Oe *= je[Ee(Ne[64]) + Ee(176)]
        }
        let Xe = je[ke(177) + ke(178) + "ss"] * Je;
        if (Je < .3) {
          function Ve(ee) {
            var Qe, je, le, Me, ae, Re, ne;
            for (Be(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = Ne[1], ae = Ne[1], Re = -Ne[2]), ne = Ne[1]; ne < je; ne++) {
              var Ye = '}NfFeAgoIbXBV&j3x:~r.*ky2?P>H[6E)8w(O9]Ca/!qd7vKl_1WhJ`p={$|<Yi"tun%TMDL#GRSUcQZ0+;,m^5@4zs'.indexOf(Qe[ne]);
              if (Ye !== -Ne[2])
                if (Re < Ne[1]) Re = Ye;
                else {
                  Be(Re += Ye * Ne[30], Me |= Re << ae, ae += (Re & Ne[32]) > Ne[33] ? Ne[34] : Ne[35]);
                  do {
                    Be(le.push(Me & Ne[12]), Me >>= Ne[11], ae -= Ne[11])
                  } while (ae > Ne[7]);
                  Re = -Ne[2]
                }
            }
            return Re > -Ne[2] && le.push((Me | Re << ae) & Ne[12]), me(le)
          }

          function ue(...ee) {
            return ee[Ne[13]] = Ne[2], typeof ne[ee[Ne[1]]] === Ne[19] ? ne[ee[Ne[1]]] = Ve(Ye[ee[Ne[1]]]) : ne[ee[Ne[1]]]
          }

          function Ze() {
            var ee;

            function Qe() {}
            Be(ee = function(...ee) {
              for (Be(ee[Ne[13]] = Ne[0], ee[-Ne[72]] = Ne[1], ee[Ne[14]] = Ne[1], ee[-Ne[71]] = new Qe(Ne[1]), ee[Ne[37]] = ee[-Ne[71]], ee[-Ne[38]] = ee[Ne[1]], ee[Ne[31]] = ee[Ne[2]]); ee[-Ne[38]] !== Ne[43] || ee[Ne[31]] !== Ne[43];) Be(ee[Ne[14]] = (ee[-Ne[38]] ? ee[-Ne[38]].val : Ne[1]) + (ee[Ne[31]] ? ee[Ne[31]].val : Ne[1]) + ee[-Ne[72]], ee[-Ne[72]] = Math.floor(ee[Ne[14]] / Ne[73]), ee[Ne[37]].next = new Qe(ee[Ne[14]] % Ne[73]), ee[Ne[37]] = ee[Ne[37]].next, ee[-Ne[38]] = ee[-Ne[38]] ? ee[-Ne[38]].next : Ne[43], ee[Ne[31]] = ee[Ne[31]] ? ee[Ne[31]].next : Ne[43]);
              return ee[-Ne[72]] && (ee[Ne[37]].next = new Qe(ee[-Ne[72]])), ee[-Ne[71]].next
            }, console.log(ee))
          }
          ue(179) in pe && Ze(), Xe *= Je
        }
        Oe > Xe && (Oe = Xe), Be(Me()[ke(180)](Te, Te, Oe), Re[ke(181) + ke(182)](Te))
      }
      Re[ie(183) + Ne[74]] = je[ie(184) + ie(Ne[41]) + Ne[74]] * (ze ? fe : Fe)
    }
  },
  41491: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      e: () => ne
    });
    var le = je(41499),
      Me = je(2311);
    const ae = 2,
      Re = 1,
      ne = {
        RK: 1,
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

    function Ye(ee, Qe, je, ne, Ye, re, oe) {
      if (Ye.speed) return (0, le.c)(Qe, je, ne, Ye, re, oe, ee), void(Ye.ticksToReachMaxIdleFriction = ae);
      const Ke = ne.isOnGround(),
        ie = Qe.bloxd.getSyncedClientOptions(Qe.bloxd.getPlayerReader(je)),
        Ae = null === ie ? Qe.bloxd.getClientPredictedOption(je, "groundFrictionScale") : ie.groundFrictionScale,
        we = null === ie ? Qe.bloxd.getClientPredictedOption(je, "airFrictionScale") : ie.airFrictionScale,
        fe = Ke ? Ae : we,
        Ne = Math.max(Re, fe),
        Pe = Ye.ticksToReachMaxIdleFriction / ae,
        me = (0, Me.z)(Ne, fe, Pe);
      re.friction = ee.standingFriction * ((null === ie ? Qe.bloxd.getClientPredictedOption(je, "airMomentumConservation") : ie.airMomentumConservation) ? me : fe), Ye.ticksToReachMaxIdleFriction > 0 && Ye.ticksToReachMaxIdleFriction--
    }
  },
  42082: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Be,
      D: () => ze,
      H: () => we,
      e: () => pe,
      f: () => he,
      i: () => Se,
      k: () => ge,
      n: () => te,
      o: () => Ne,
      s: () => Ae,
      w: () => fe
    });
    var le = je(8486),
      Me = je(40854),
      ae = je(11649),
      Re = je(41487);
    const ne = (0, ae.p)("Water"),
      Ye = (0, ae.p)("Lava"),
      re = (0, ae.p)("Air"),
      oe = {
        physicsState: {
          type: le.r.CAR,
          tier: le.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      Ke = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function ie(ee, Qe, je) {
      return {
        meshItemName: `INTERNAL_MESH_${ee}`,
        physicsState: {
          type: le.r.CAR,
          tier: Qe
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
            icon: ee
          },
          ...je
        }
      }
    }
    const Ae = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: le.r.BOAT,
            tier: le.g.WOOD
          },
          validBlockIds: [ne, Ye],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: le.r.BOAT,
            tier: le.g.OBSIDIAN
          },
          validBlockIds: [ne, Ye],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: le.r.BOAT,
            tier: le.g.SPEED
          },
          validBlockIds: [ne],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: le.r.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...oe,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: le.r.CAR,
            tier: le.h.OFF_ROADER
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
          ...Ke,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: le.r.CAR,
            tier: le.h.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...Ke,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: le.r.CAR,
            tier: le.h.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...Ke,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: le.r.CAR,
            tier: le.h.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...Ke,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: le.r.CAR,
            tier: le.h.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: le.r.CAR,
            tier: le.h.ARMORED_CAR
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
            type: le.r.CAR,
            tier: le.h.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": ie("City Mini", le.h.CAR),
        "Muscle Car": ie("Muscle Car", le.h.CAR),
        "Police Car": ie("Police Car", le.h.CAR),
        "F1 Racer": ie("F1 Racer", le.h.KART),
        Truck: ie("Truck", le.h.ARMORED_CAR),
        "Monster Truck": ie("Monster Truck", le.h.OFF_ROADER),
        "Amphibious Buggy": {
          ...ie("Amphibious Buggy", le.h.OFF_ROADER, {
            RK: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, Re.k)(le.r.CAR, le.h.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: ie("Motorcycle", le.h.KART)
      },
      we = Object.values(Ae).map((ee => ee.meshItemName));

    function fe(ee) {
      for (const Qe of Me.d)
        if (Ae[Qe].meshItemName === ee) return Qe;
      return null
    }

    function Ne(ee, Qe) {
      const je = ee.validBlockIds;
      if (Array.isArray(je)) return je.includes(Qe);
      if (Qe === re) return !1;
      if ("solidBlocks" === je) return !0 !== ae.l[Qe].HA;
      if ("solidBlocksOrFluid" === je) return !0;
      throw new Error(`Unsupported validBlockIds for ${Qe}: ${JSON.stringify(je)}`)
    }
    const Pe = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      me = {
        "Yellow Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.YELLOW
          }
        },
        "White Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.WHITE
          }
        },
        "Red Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.RED
          }
        },
        "Purple Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.PURPLE
          }
        },
        "Pink Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.PINK
          }
        },
        "Orange Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.LIME
          }
        },
        "Light Gray Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.GREEN
          }
        },
        "Gray Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.GRAY
          }
        },
        "Cyan Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.CYAN
          }
        },
        "Brown Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.BROWN
          }
        },
        "Blue Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.BLUE
          }
        },
        "Black Balloon": {
          ...Pe,
          physicsState: {
            type: le.r.BALLOON,
            tier: le.c.BLACK
          }
        }
      };

    function pe(ee) {
      var Qe;
      return null === ee || void 0 === ee ? null : null !== (Qe = me[ee]) && void 0 !== Qe ? Qe : null
    }
    const ce = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      ve = {
        "Wood Hang Glider": {
          ...ce,
          physicsState: {
            type: le.r.GLIDER,
            tier: le.j.WOOD
          }
        },
        "Iron Hang Glider": {
          ...ce,
          physicsState: {
            type: le.r.GLIDER,
            tier: le.j.IRON
          }
        },
        "Gold Hang Glider": {
          ...ce,
          physicsState: {
            type: le.r.GLIDER,
            tier: le.j.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...ce,
          physicsState: {
            type: le.r.GLIDER,
            tier: le.j.DIAMOND
          }
        }
      };

    function Se(ee, Qe) {
      return null === ee ? `none:${Qe}` : `${ee.physicsState.type}:${ee.physicsState.tier}:${Qe}`
    }

    function he(ee) {
      var Qe;
      return null === ee || void 0 === ee ? null : null !== (Qe = ve[ee]) && void 0 !== Qe ? Qe : null
    }
    const Ge = new Set(Object.values(me).map((ee => ee.physicsState.type))),
      Fe = new Set(Object.values(ve).map((ee => ee.physicsState.type)));

    function ge(ee) {
      return Ge.has(ee)
    }

    function te(ee) {
      return Fe.has(ee)
    }

    function Be(ee) {
      return ee === le.r.DEFAULT || function(ee) {
        return Ge.has(ee) || Fe.has(ee)
      }(ee)
    }

    function ze(ee) {
      return !Be(ee) && ee !== le.r.SLEEPING
    }
  },
  8486: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      g: () => Me,
      h: () => Ye,
      j: () => ae,
      n: () => re,
      r: () => le,
      u: () => ne
    });
    let le = function(ee) {
        return ee[ee.DEFAULT = 0] = "DEFAULT", ee[ee.BOAT = 1] = "BOAT", ee[ee.GLIDER = 2] = "GLIDER", ee[ee.BALLOON = 3] = "BALLOON", ee[ee.SLEEPING = 4] = "SLEEPING", ee[ee.RIDING_MOB = 5] = "RIDING_MOB", ee[ee.CAR = 6] = "CAR", ee[ee.HOVERCRAFT = 7] = "HOVERCRAFT", ee
      }({}),
      Me = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.OBSIDIAN = 1] = "OBSIDIAN", ee[ee.SPEED = 2] = "SPEED", ee
      }({}),
      ae = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.IRON = 1] = "IRON", ee[ee.GOLD = 2] = "GOLD", ee[ee.DIAMOND = 3] = "DIAMOND", ee
      }({}),
      Re = function(ee) {
        return ee[ee.YELLOW = 0] = "YELLOW", ee[ee.WHITE = 1] = "WHITE", ee[ee.RED = 2] = "RED", ee[ee.PURPLE = 3] = "PURPLE", ee[ee.PINK = 4] = "PINK", ee[ee.ORANGE = 5] = "ORANGE", ee[ee.MAGENTA = 6] = "MAGENTA", ee[ee.LIME = 7] = "LIME", ee[ee.LIGHT_GRAY = 8] = "LIGHT_GRAY", ee[ee.LIGHT_BLUE = 9] = "LIGHT_BLUE", ee[ee.GREEN = 10] = "GREEN", ee[ee.GRAY = 11] = "GRAY", ee[ee.CYAN = 12] = "CYAN", ee[ee.BROWN = 13] = "BROWN", ee[ee.BLUE = 14] = "BLUE", ee[ee.BLACK = 15] = "BLACK", ee
      }({}),
      ne = function(ee) {
        return ee[ee.ROTATION_1 = 0] = "ROTATION_1", ee[ee.ROTATION_2 = 1] = "ROTATION_2", ee[ee.ROTATION_3 = 2] = "ROTATION_3", ee[ee.ROTATION_4 = 3] = "ROTATION_4", ee
      }({}),
      Ye = function(ee) {
        return ee[ee.KART = 0] = "KART", ee[ee.OFF_ROADER = 1] = "OFF_ROADER", ee[ee.CAR = 2] = "CAR", ee[ee.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ee[ee.ARMORED_CAR = 4] = "ARMORED_CAR", ee[ee.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ee[ee.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ee[ee.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ee
      }({});
    le.DEFAULT, le.BOAT, Me.SPEED, le.GLIDER, ae.DIAMOND, le.BALLOON, Re.BLACK, le.SLEEPING, ne.ROTATION_4, le.RIDING_MOB, le.CAR, Ye.MOONSTONE_MINING_DRILL, le.HOVERCRAFT;
    let re = function(ee) {
      return ee[ee.NORMAL = 0] = "NORMAL", ee[ee.GLIDING = 1] = "GLIDING", ee[ee.FLOATING = 2] = "FLOATING", ee
    }({})
  },
  42099: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      h: () => Re,
      i: () => Me,
      l: () => ne
    });
    var le = je(452);
    const Me = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...je(726).w.map((ee => `${ee} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...le.h, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      ae = ["Obby RPG"];

    function Re(ee) {
      const Qe = ee.indexOf("|");
      return -1 === Qe ? {
        item: ee,
        clientPredictedThrower: null
      } : {
        item: ee.slice(0, Qe),
        clientPredictedThrower: ee.slice(Qe + 1)
      }
    }
    const ne = [...Me, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);