export const id = 145;
export const ids = [145];
export const modules = {
  40210: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb, Yb) {
      return !(Qb && !bb.aimable) && (!Lb || bb.gun && "head" !== Yb)
    }

    function Vb(bb) {
      return Math.max(.1 * bb, 1)
    }

    function Hb(bb, Lb) {
      return !bb && Lb
    }
    Qb.d(Lb, {
      b: () => Hb,
      d: () => Vb,
      g: () => Yb
    })
  },
  40217: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      g: () => Sb
    });
    let Yb = null;
    const Vb = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Hb = {
        crosshairAccuracy: bb => {
          const Lb = Vb.crosshairAccuracy.at(-1);
          Lb ? Lb.hook(bb) : Yb = bb
        },
        turnDamageIndicators: bb => {
          var Lb;
          null === (Lb = Vb.turnDamageIndicators.at(-1)) || void 0 === Lb || Lb.hook(bb)
        },
        turnSoundCues: bb => {
          var Lb;
          null === (Lb = Vb.turnSoundCues.at(-1)) || void 0 === Lb || Lb.hook(bb)
        }
      };

    function Sb(bb, Lb) {
      const Qb = {
          hook: Lb
        },
        Sb = Vb[bb];
      if (Sb.push(Qb), "crosshairAccuracy" === bb && null !== Yb) {
        const bb = Yb;
        Yb = null, Hb.crosshairAccuracy(bb)
      }
      return () => {
        const bb = Sb.indexOf(Qb); - 1 !== bb && Sb.splice(bb, 1)
      }
    }

    function rb() {
      return Hb
    }
  },
  36742: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      c: () => Vb
    });
    var Yb = Qb(23);

    function Vb(bb, Lb) {
      return bb && !Lb
    }

    function Hb() {
      return Vb(Yb.c.get("isTouchScreen"), Yb.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41402: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      g: () => Sb
    });
    var Yb = Qb(11521),
      Vb = Qb(11506),
      Hb = Qb(445);
    const Sb = {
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
      ...rb("White"),
      ...rb("Orange"),
      ...rb("Magenta"),
      ...rb("Light Blue"),
      ...rb("Yellow"),
      ...rb("Lime"),
      ...rb("Pink"),
      ...rb("Gray"),
      ...rb("Light Gray"),
      ...rb("Cyan"),
      ...rb("Purple"),
      ...rb("Blue"),
      ...rb("Brown"),
      ...rb("Green"),
      ...rb("Red"),
      ...rb("Black"),
      ...rb("Draugr"),
      ...rb("Skull"),
      ...rb("Rainbow"),
      ...fb("Sheep"),
      ...fb("Cow"),
      ...fb("Pig"),
      ...fb("Horse"),
      ...fb("Camel"),
      ...fb("Wolf"),
      ...fb("Deer"),
      ...fb("Wildcat"),
      ...mb("Radar"),
      ...mb("Inactive Radar"),
      ...mb("Active Radar"),
      ...Ab("Magenta"),
      ...Ab("Light Gray"),
      ...Ab("Red"),
      ...Ab("White"),
      ...Ab("Orange"),
      ...Ab("Light Blue"),
      ...Ab("Yellow"),
      ...Ab("Lime"),
      ...Ab("Pink"),
      ...Ab("Gray"),
      ...Ab("Cyan"),
      ...Ab("Purple"),
      ...Ab("Blue"),
      ...Ab("Brown"),
      ...Ab("Green"),
      ...Ab("Black"),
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
        const bb = "Lunite Auto Miner";
        return {
          [bb]: {
            positions: [{
              block: bb,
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
          [`${bb}|meta|rot2`]: {
            positions: [{
              block: `${bb}|meta|rot2`,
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
          [`${bb}|meta|rot3`]: {
            positions: [{
              block: `${bb}|meta|rot3`,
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
          [`${bb}|meta|rot4`]: {
            positions: [{
              block: `${bb}|meta|rot4`,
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
        const bb = {
            1: bb => ({
              x: 0,
              z: bb
            }),
            2: bb => ({
              x: bb,
              z: 0
            }),
            3: bb => ({
              x: 0,
              z: -bb
            }),
            4: bb => ({
              x: -bb,
              z: 0
            })
          },
          Lb = {};
        for (let Qb = 1; Qb <= 4; Qb++) {
          const Vb = 1 === Qb ? "" : `|meta|rot${Qb}`;
          Lb[`${Yb.e[0].block}${Vb}`] = {
            positions: Yb.e.map((Lb => {
              let {
                block: Yb,
                y: Hb,
                z: Sb
              } = Lb;
              return {
                block: `${Yb}${Vb}`,
                y: Hb,
                ...bb[Qb](Sb)
              }
            }))
          }
        }
        return Lb
      }(),
      ... function() {
        const bb = {};
        for (let Lb = 1; Lb <= Yb.o; Lb++) {
          const Qb = (0, Yb.hc)(Lb),
            Vb = Yb.s[Lb - 1],
            Hb = [{
              block: Qb,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const bb of Yb.j)
            for (let Lb = 1; Lb <= Vb; Lb++) {
              if ("southwest" === bb && 1 === Lb) continue;
              const {
                x: Qb,
                z: Vb
              } = Yb.m[bb];
              Hb.push({
                block: (0, Yb.dc)(bb, Lb),
                x: Qb,
                y: Lb - 1,
                z: Vb
              })
            }
          bb[Qb] = {
            positions: Hb
          }
        }
        return bb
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

    function rb(bb) {
      return {
        [`${bb} Banner`]: {
          positions: [{
            block: `${bb} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${bb} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${bb} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${bb} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${bb} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${bb} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${bb} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${bb} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${bb} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${bb} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${bb} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${bb} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${bb} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bb} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function fb(bb) {
      const Lb = (0, Hb.ic)(bb);
      return {
        [Lb]: {
          positions: [{
            block: Lb,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Lb} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Lb} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${Lb} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${Lb}|meta|rot2`]: {
          positions: [{
            block: `${Lb}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Lb} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Lb} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${Lb} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${Lb}|meta|rot3`]: {
          positions: [{
            block: `${Lb}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Lb} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Lb} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${Lb} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${Lb}|meta|rot4`]: {
          positions: [{
            block: `${Lb}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Lb} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Lb} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${Lb} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function mb(bb) {
      const Lb = `_${bb} Back`,
        Qb = `_${bb} Dish`;
      return {
        [bb]: {
          positions: [{
            block: bb,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: Lb,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Qb,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${bb}|meta|rot2`]: {
          positions: [{
            block: `${bb}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Lb}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Qb}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${bb}|meta|rot3`]: {
          positions: [{
            block: `${bb}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Lb}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Qb}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${bb}|meta|rot4`]: {
          positions: [{
            block: `${bb}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Lb}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Qb}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function Ab(bb) {
      const Lb = `Small ${bb} Pod`;
      return {
        [Lb]: {
          positions: [{
            block: Lb,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${bb} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${bb} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const wb in Sb) {
      for (const bb of Sb[wb].positions)
        if (bb.id = Vb.f[bb.block].id, wb === bb.block && (0 !== bb.x || 0 !== bb.y || 0 !== bb.z)) throw new Error(`Multiblock "${wb}" has main block "${bb.block}" at non-origin position (${bb.x}, ${bb.y}, ${bb.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Sb[Vb.f[wb].id] = Sb[wb]
    }
    const Fb = {};
    for (const wb in Sb)
      for (const {
          block: bb,
          x: Lb,
          y: Qb,
          z: Yb
        }
        of Sb[wb].positions) {
        const Hb = {
          mainMultiblock: wb,
          compX: Lb,
          compY: Qb,
          compZ: Yb
        };
        Fb[bb] = Hb, Fb[Vb.f[bb].id] = Hb
      }
  },
  41814: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      f: () => rb
    });
    var Yb = Qb(11506),
      Vb = Qb(11542),
      Hb = Qb(11551);
    const Sb = Vb.q.map((bb => {
      let {
        dx: Lb,
        dz: Qb
      } = bb;
      return [Lb, 0, Qb]
    }));

    function rb(bb) {
      const Lb = Yb.f[bb];
      return !!Lb && bb !== Yb.b && !Lb.model && !Lb.lX && !1 !== Lb.solid && !Lb.Ak
    }
    class fb {
      constructor(bb) {
        this.model = bb, this.reshapeOffsets = [...Sb, [0, -1, 0]]
      }
      handles(bb) {
        const Lb = Yb.f[bb];
        return (null === Lb || void 0 === Lb ? void 0 : Lb.model) === this.model && void 0 !== Lb.attachedTop
      }
      affects(bb) {
        return this.handles(bb) || rb(bb) || (0, Hb.v)(Yb.f[bb])
      }
      shape(bb, Lb, Qb, Sb, fb) {
        let mb = this.handles(bb(Lb, Qb + 1, Sb)) ? Vb.g : 0;
        return Vb.q.forEach(((fb, Ab) => {
          let {
            dx: Fb,
            dz: wb
          } = fb;
          const Xb = bb(Lb + Fb, Qb, Sb + wb);
          (this.handles(Xb) || rb(Xb) || function(bb, Lb) {
            const Qb = Yb.f[bb];
            return (0, Hb.v)(Qb) && (0, Hb.p)(Qb.meta.rot) === (0 !== Vb.q[Lb].dx)
          }(Xb, Ab)) && (mb |= 1 << Ab)
        })), (0, Yb.j)((0, Vb.h)(Yb.f[fb].meta.rootName, mb))
      }
    }
  },
  41595: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      var Qb;
      Lb || (Lb = {});
      const Yb = null !== (Qb = Lb.customAttributes) && void 0 !== Qb ? Qb : {};
      var Vb, Hb, Sb;
      "Gun" === (null === bb || void 0 === bb ? void 0 : bb.type) && (Yb.shotsLeft = null !== (Vb = null !== (Hb = Yb.shotsLeft) && void 0 !== Hb ? Hb : null === (Sb = Yb.gunStats) || void 0 === Sb ? void 0 : Sb.clipSize) && void 0 !== Vb ? Vb : bb.clipSize);
      if (Yb.enchantmentTier && (Yb.enchantmentTier = Yb.enchantmentTier.toString()), Yb.enchantments)
        for (const Fb in Yb.enchantments) {
          const bb = Yb.enchantments[Fb];
          if ("number" !== typeof bb) {
            const Lb = parseInt(bb);
            isNaN(Lb) || Lb < 0 ? Yb.enchantments[Fb] = void 0 : Yb.enchantments[Fb] = Lb > 1e9 ? 1e9 : Lb
          }
        }
      if (Yb.enchantmentData)
        for (const Fb in Yb.enchantmentData) {
          const bb = Yb.enchantmentData[Fb];
          if (!bb) continue;
          if ("object" !== typeof bb) {
            Yb.enchantmentData[Fb] = void 0;
            continue
          }
          const Lb = bb.icon,
            Qb = bb.description;
          var rb, fb, mb, Ab;
          if ("string" !== typeof Lb) Yb.enchantmentData[Fb].icon = null !== (rb = null === Lb || void 0 === Lb || null === (fb = Lb.toString) || void 0 === fb ? void 0 : fb.call(Lb)) && void 0 !== rb ? rb : void 0;
          if ("string" !== typeof Qb) Yb.enchantmentData[Fb].description = null !== (mb = null === Qb || void 0 === Qb || null === (Ab = Qb.toString) || void 0 === Ab ? void 0 : Ab.call(Qb)) && void 0 !== mb ? mb : void 0
        }
      return Lb.customAttributes = Yb, Lb
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  41807: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => zb,
      e: () => ib,
      f: () => fb,
      g: () => Fb,
      j: () => Pb
    });
    var Yb = Qb(11506),
      Vb = Qb(11526),
      Hb = Qb(41814);
    const Sb = (0, Yb.j)("Noticeboard"),
      rb = (0, Yb.j)("Standing Noticeboard|meta|rot4|lrud");

    function fb(bb) {
      return Sb <= bb && bb <= rb
    }
    const mb = new Uint8Array(rb - Sb + 1);
    for (let gb = Sb; gb <= rb; gb++) mb[gb - Sb] = (0, Vb.u)(Yb.f[gb].meta.metaStr);
    const Ab = 64,
      Fb = Ab * Ab,
      [wb, Xb, Gb, Tb] = [0, 1, 2, 3];

    function kb(bb) {
      var Lb, Qb;
      return "string" === typeof(null === bb || void 0 === bb || null === (Lb = bb.persisted) || void 0 === Lb || null === (Qb = Lb.shared) || void 0 === Qb ? void 0 : Qb.text)
    }

    function ib(bb) {
      return kb(bb) && "" !== bb.persisted.shared.text.trim()
    }

    function ab(bb, Lb) {
      let [Qb, , Yb] = Lb;
      const [Hb, , Sb] = Vb.w[bb][Xb];
      return Qb * Hb + Yb * Sb
    }

    function lb(bb, Lb, Qb) {
      return Qb[1] - Lb[1] || ab(bb, Lb) - ab(bb, Qb)
    }

    function Nb(bb, Lb, Qb, Hb, rb) {
      var fb;
      let Ab = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bb(Lb[0], Lb[1], Lb[2]);
      if (!(mb[Ab - Sb] & 1 << Qb)) return null;
      const [Fb, wb, Xb] = Vb.w[rb][Qb], Gb = [Lb[0] + Fb, Lb[1] + wb, Lb[2] + Xb], Tb = bb(Gb[0], Gb[1], Gb[2]), kb = null === (fb = Yb.f[Tb]) || void 0 === fb ? void 0 : fb.meta;
      return (null === kb || void 0 === kb ? void 0 : kb.rootId) === Hb && kb.rot === rb && mb[Tb - Sb] & 1 << (1 ^ Qb) ? Gb : null
    }

    function sb(bb, Lb, Qb, Hb) {
      const Sb = bb(Lb, Qb, Hb);
      if (!fb(Sb)) return null;
      const {
        rootId: rb,
        rot: mb
      } = Yb.f[Sb].meta, Fb = (Lb, Qb) => {
        let Yb = Lb,
          Vb = 1;
        for (let Hb = Nb(bb, Yb, Qb, rb, mb); Hb && Vb < Ab; Hb = Nb(bb, Yb, Qb, rb, mb)) Yb = Hb, Vb++;
        return {
          end: Yb,
          cells: Vb
        }
      }, kb = Fb(Fb([Lb, Qb, Hb], wb).end, Gb).end, ib = Fb(kb, Xb).cells, [ab, , lb] = Vb.w[mb][Xb];
      let sb = 1;
      bb: for (; sb < Ab; sb++)
        for (let Lb = 0; Lb < ib; Lb++)
          if (!Nb(bb, [kb[0] + ab * Lb, kb[1] - sb + 1, kb[2] + lb * Lb], Tb, rb, mb)) break bb;
      return {
        anchor: kb,
        rootId: rb,
        rot: mb,
        width: ib,
        height: sb
      }
    }

    function xb(bb, Lb) {
      for (const Qb of function(bb) {
          let {
            anchor: Lb,
            rot: Qb,
            width: Yb,
            height: Hb
          } = bb;
          const [Sb, , rb] = Vb.w[Qb][Xb], fb = [];
          for (let Vb = 0; Vb < Hb; Vb++)
            for (let bb = 0; bb < Yb; bb++) fb.push([Lb[0] + Sb * bb, Lb[1] - Vb, Lb[2] + rb * bb]);
          return fb
        }(bb))
        if (kb(Lb(Qb[0], Qb[1], Qb[2]))) return Qb;
      return null
    }

    function zb(bb, Lb, Qb, Vb, Hb) {
      const Sb = bb(Qb, Vb, Hb);
      if (!fb(Sb)) return null;
      const {
        rootId: rb,
        rot: mb
      } = Yb.f[Sb].meta, Ab = [
        [Qb, Vb, Hb]
      ], wb = new Set([Ab[0].join()]);
      let Xb = Ab[0],
        Gb = null;
      for (let Yb = 0; Yb < Ab.length; Yb++) {
        const Qb = Ab[Yb];
        if (lb(mb, Qb, Xb) < 0 && (Xb = Qb), kb(Lb(Qb[0], Qb[1], Qb[2]))) {
          const Lb = sb(bb, Qb[0], Qb[1], Qb[2]);
          (!Gb || lb(mb, Lb.anchor, Gb.anchor) < 0) && (Gb = Lb)
        }
        for (let Lb = 0; Lb < 4 && Ab.length < Fb; Lb++) {
          const Yb = Nb(bb, Qb, Lb, rb, mb);
          Yb && !wb.has(Yb.join()) && (wb.add(Yb.join()), Ab.push(Yb))
        }
      }
      return Gb ??= sb(bb, Xb[0], Xb[1], Xb[2]), {
        cells: Ab,
        topLeft: Xb,
        rect: Gb,
        textCell: xb(Gb, Lb)
      }
    }

    function Pb(bb, Lb, Qb, Sb, rb) {
      if (null !== Qb && fb(Qb)) {
        const {
          rootName: bb,
          rot: Lb
        } = Yb.f[Qb].meta;
        if (Vb.w[Lb].some((bb => {
            let [Lb, Qb, Yb] = bb;
            return Lb === Sb[0] && Qb === Sb[1] && Yb === Sb[2]
          }))) return {
          root: bb,
          rot: Lb
        }
      }
      const [mb, Ab] = Vb.n[rb], Fb = bb(Lb[0] - mb, Lb[1], Lb[2] - Ab);
      return {
        root: (0, Hb.f)(Fb) ? Vb.y : Vb.x,
        rot: rb
      }
    }
  },
  41232: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => gb,
      d: () => Pb,
      f: () => pb,
      e: () => Kb,
      h: () => Mb,
      i: () => Jb,
      m: () => jb,
      n: () => ob
    });
    var Yb = Qb(8465),
      Vb = Qb(41237),
      Hb = Qb(445);
    const Sb = {
        MS: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(Hb.Cc.map((bb => [bb, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(Hb.Cc.map((bb => [bb, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      rb = {
        [Yb.e.WOOD]: {},
        [Yb.e.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Yb.e.SPEED]: {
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
      fb = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      mb = {
        MS: 2.5,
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
        steering: fb
      },
      Ab = {
        ...fb,
        gripStrength: 5,
        turnRate: 2.2
      },
      Fb = {
        MS: 3,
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
        steering: Ab,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function wb(bb, Lb) {
      return {
        ...Fb,
        speedMultiplier: Lb,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: bb
        },
        horizontalBounciness: 0,
        steering: {
          ...Ab,
          turnRate: 1.65
        }
      }
    }
    const Xb = {
      [Yb.g.KART]: {},
      [Yb.g.OFF_ROADER]: Fb,
      [Yb.g.CAR]: {
        MS: 2.75,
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
          ...fb,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((bb => [bb, .6])))
      },
      [Yb.g.GOLD_MINING_DRILL]: wb("Gold Mining Drill", 5),
      [Yb.g.IRON_MINING_DRILL]: wb("Iron Mining Drill", 4),
      [Yb.g.DIAMOND_MINING_DRILL]: wb("Diamond Mining Drill", 6),
      [Yb.g.MOONSTONE_MINING_DRILL]: wb("Moonstone Mining Drill", 7),
      [Yb.g.ARMORED_CAR]: {
        MS: 4.5,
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
          ...fb,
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

    function Gb(bb) {
      return {
        model: "cameraDirection",
        maxSpeed: bb,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Tb = {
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
          activeMovementType: Yb.l.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Gb(13)
      },
      kb = {
        [Yb.h.WOOD]: {},
        [Yb.h.IRON]: {
          airborneMovement: Gb(17)
        },
        [Yb.h.GOLD]: {
          airborneMovement: Gb(21)
        },
        [Yb.h.DIAMOND]: {
          airborneMovement: Gb(25)
        }
      },
      ib = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...lb("Red"),
        airborneMode: {
          activeMovementType: Yb.l.FLOATING,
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
      ab = {
        [Yb.d.YELLOW]: lb("Yellow"),
        [Yb.d.WHITE]: lb("White"),
        [Yb.d.RED]: lb("Red"),
        [Yb.d.PURPLE]: lb("Purple"),
        [Yb.d.PINK]: lb("Pink"),
        [Yb.d.ORANGE]: lb("Orange"),
        [Yb.d.MAGENTA]: lb("Magenta"),
        [Yb.d.LIME]: lb("Lime"),
        [Yb.d.LIGHT_GRAY]: lb("Light Gray"),
        [Yb.d.LIGHT_BLUE]: lb("Light Blue"),
        [Yb.d.GREEN]: lb("Green"),
        [Yb.d.GRAY]: lb("Gray"),
        [Yb.d.CYAN]: lb("Cyan"),
        [Yb.d.BROWN]: lb("Brown"),
        [Yb.d.BLUE]: lb("Blue"),
        [Yb.d.BLACK]: lb("Black")
      };

    function lb(bb) {
      return {
        effect: {
          name: "Floating",
          icon: `${bb} Balloon`,
          duration: 16e3
        }
      }
    }
    const Nb = {
      [Yb.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [Yb.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Yb.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Yb.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var sb = Qb(11506),
      xb = function(bb) {
        return bb[bb.Unset = 0] = "Unset", bb[bb.Off = 1] = "Off", bb[bb.On = 2] = "On", bb
      }(xb || {});
    class zb {
      constructor(bb, Lb) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Vb.c,
          ...bb
        };
        const Qb = {};
        for (const Vb in Lb) {
          const bb = Number(Vb);
          Qb[bb] = {
            ...this.baseSettings,
            ...Lb[bb]
          }
        }
        this.tierSettings = {
          ...Qb
        };
        const Yb = {},
          Hb = {};
        for (const Vb in this.baseSettings) {
          const bb = this.baseSettings[Vb];
          if ("number" !== typeof bb) continue;
          let Lb = bb,
            Qb = bb;
          for (const Yb in this.tierSettings) {
            const bb = this.tierSettings[Yb][Vb];
            "number" === typeof bb && (bb > Qb && (Qb = bb), bb < Lb && (Lb = bb))
          }
          Yb[Vb] = Lb, Hb[Vb] = Qb
        }
        this.minSettings = {
          ...Yb
        }, this.maxSettings = {
          ...Hb
        };
        const Sb = this.buildTierLookups((bb => bb.speedMultiplierByBlock), Pb),
          rb = this.buildTierLookups((bb => bb.canAutoStepByBlock), gb);
        this.baseBlockLookups = {
          speedMultiplier: Sb.base,
          canAutoStep: rb.base
        };
        const fb = {};
        for (const Vb in this.tierSettings) {
          const bb = Number(Vb);
          fb[bb] = {
            speedMultiplier: Sb.tiers[bb],
            canAutoStep: rb.tiers[bb]
          }
        }
        this.tierBlockLookups = fb
      }
      getAllSettingsForTier(bb) {
        return null === bb ? this.baseSettings : this.tierSettings[bb]
      }
      getBlockLookupsForTier(bb) {
        return null === bb ? this.baseBlockLookups : this.tierBlockLookups[bb]
      }
      getMinSetting(bb) {
        return this.minSettings[bb]
      }
      getMaxSetting(bb) {
        return this.maxSettings[bb]
      }
      buildTierLookups(bb, Lb) {
        const Qb = bb(this.baseSettings),
          Yb = Lb(Qb),
          Vb = {};
        for (const Hb in this.tierSettings) {
          const Sb = Number(Hb),
            rb = bb(this.tierSettings[Sb]);
          Vb[Sb] = rb === Qb ? Yb : Lb(rb)
        }
        return {
          base: Yb,
          tiers: Vb
        }
      }
    }

    function Pb(bb) {
      return (0, Hb.Fc)(bb) ? null : (0, Hb.db)(sb.l, (Lb => {
        var Qb;
        return null !== (Qb = bb[(0, sb.c)(Lb)]) && void 0 !== Qb ? Qb : 1
      }), Float64Array)
    }

    function gb(bb) {
      return (0, Hb.Fc)(bb) ? null : (0, Hb.db)(sb.l, (Lb => {
        const Qb = bb[(0, sb.c)(Lb)];
        return void 0 === Qb ? xb.Unset : Qb ? xb.On : xb.Off
      }), Uint8Array)
    }

    function Jb(bb, Lb, Qb) {
      if (bb) {
        let Qb = !1;
        for (let Yb = 0; Yb < Lb.length; Yb++) {
          const Vb = bb[Lb[Yb]];
          if (Vb === xb.On) return !0;
          Vb === xb.Off && (Qb = !0)
        }
        if (Qb) return !1
      }
      return Qb
    }
    const eb = {
      [Yb.p.DEFAULT]: new zb(Vb.c, {}),
      [Yb.p.BOAT]: new zb(Sb, rb),
      [Yb.p.GLIDER]: new zb(Tb, kb),
      [Yb.p.BALLOON]: new zb(ib, ab),
      [Yb.p.SLEEPING]: new zb({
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
      }, Nb),
      [Yb.p.RIDING_MOB]: new zb({
        MS: 1,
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
      [Yb.p.CAR]: new zb(mb, Xb),
      [Yb.p.HOVERCRAFT]: new zb({
        MS: .5,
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

    function Kb(bb) {
      return eb[bb]
    }

    function pb(bb, Lb) {
      return eb[bb].getAllSettingsForTier(Lb)
    }

    function* Mb() {
      for (const bb in eb) {
        const Lb = Number(bb);
        yield Lb
      }
    }

    function ob(bb, Lb, Qb) {
      const Yb = Lb ? bb.fluidSpeedMultiplier : Qb ? bb.landSpeedMultiplier : bb.airSpeedMultiplier;
      return bb.speedMultiplier * Yb
    }

    function jb(bb, Lb, Qb) {
      return null !== bb.fixedHeading ? bb.fixedHeading : bb.steering ? Lb : Qb
    }
  },
  41240: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(453),
      Vb = Qb.n(Yb),
      Hb = Qb(2364);
    let Sb;
    var rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb;
    const kb = [1, 237, 0, 185, "c", 9, "g", "e", "f", 4, 8, 255, "length", "d", 3, "undefined", void 0, 2, 63, 6, "fromCodePoint", 7, 12, "push", "a", 119, "b", 91, 115, 8191, 88, 13, 14, 167, 146, 46, 79, 193, 127, 128, 126, 137, 138, 139, null, 143, 144, 145, 133, 134, 135, 136, 155, 156, 112, 212, 5, "RT", 183, "h", 248, "i", 105, 34, 168, 228, 67, 186, 10, 244, "on"];

    function ib(...bb) {
      return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = function(...bb) {
        for (Kb(bb[kb[12]] = kb[0], bb[kb[0]] = 'u1,valDcP+)$O;|y%KA/7.#WbJ*H{<2E3r6_R=Tsg5!0`&jS>n[Ndt}F"]q^9IG@Bx8:CwkYLMVQ~p4mzZeX?if(hUo', bb[-kb[1]] = "" + (bb[kb[2]] || ""), bb[kb[4]] = bb[-kb[1]].length, bb[kb[9]] = [], bb[kb[7]] = kb[2], bb[kb[8]] = kb[2], bb[kb[6]] = -kb[0]), bb[kb[3]] = kb[2]; bb[kb[3]] < bb[kb[4]]; bb[kb[3]]++)
          if (bb[kb[5]] = bb[kb[0]].indexOf(bb[-kb[1]][bb[kb[3]]]), bb[kb[5]] !== -kb[0])
            if (bb[kb[6]] < kb[2]) bb[kb[6]] = bb[kb[5]];
            else {
              Kb(bb[kb[6]] += bb[kb[5]] * kb[27], bb[kb[7]] |= bb[kb[6]] << bb[kb[8]], bb[kb[8]] += (bb[kb[6]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
              do {
                Kb(bb[kb[9]].push(bb[kb[7]] & kb[11]), bb[kb[7]] >>= kb[10], bb[kb[8]] -= kb[10])
              } while (bb[kb[8]] > kb[21]);
              bb[kb[6]] = -kb[0]
            } return bb[kb[6]] > -kb[0] && bb[kb[9]].push((bb[kb[7]] | bb[kb[6]] << bb[kb[8]]) & kb[11]), ab(bb[kb[9]])
      }(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
    }

    function ab(...bb) {
      return bb[kb[12]] = kb[0], typeof Ab !== kb[15] && Ab ? (new Ab).decode(new Fb(bb[kb[2]])) : typeof wb !== kb[15] && wb ? wb.from(bb[kb[2]]).toString("utf-8") : Tb(bb[kb[2]])
    }

    function lb() {}
    Kb(rb = {}, fb = ["y+HLDGkq/+h]BX^!WYZN0}Q1", "bCi~uLlJA@Nw>vRE}>MNV>S]Ox%x?^pH;gY~gn$;n+Ga:|$7vWv", "57a[jIgOvBCy~^u0D}t~5_c/VGB{}J)", "c_r21>ZcNBLj7^yH46a)*Mvtn+", '(&63B>gdV$#D=>"{9|x}.[|,&AN', "+@~pkZ5c%AmP;R0/57V3G9U1a+Z$[;CJtvv32i!BJxx$izz*EC,", "&Y:txm,23AxMP??6B{C*QGFc!^$H^|h#", "[O9)2g}qa+M1hS@<i|T{g@tW_+T", "13fE}=m<wqhRIbo_7<WdhraA;.v}F|mso{<EvZS;_9Ga$[6=1.kcBs7Rl", "l],p2SDdc", "UxSdyF,2;8bF$T@<3}>nCm~D>9G|Zb^WA+$<GskAl/q", '_=({MmI5o|F8#l{WM^>HEMcZj">dendHQD+Q8Zv59tg^_,', "9^4nX[I;X/e1;>zs_<u+", 'QCG+)GE@./[._qkA19t~?Y"z+x6w2nGR!<Yd99M1+qp@BXe6|AJD>?{,', "ZkTM%R1_u.yF`Y#5)jnP[jx<:}>$xb%gWVTd6dy5H74VTnaT}C2M/YfOP)", "PA+41>8A&t#7/TV*<7C)+R5cr]:3xLdg+j:)&N_S}/lCHTc=jGaFz[(5[y3~1", 'N=u}z~1;OKY{"Xl0+n<V*Xkq~"5ds,uKHj4{0@Aju]n^t>Q/e6O)', "j=!HRIWwX]c}zy}5m=TdfwgO6O+26II_8DG{ewE<a]+vTJYTEg+}wL/<F;Fd1", 'IE+HW]KcBA(/q=._?xx3gzM;%yEw<=3!U$3nIqgj"K&dm,}Hzv12L6u', '(^*QU49b9Ki]veuWL&`)bdgj`Pk3n>PTw+K4)T|P^"Dq1', '.xCcsngbcB@jjJvR/DW{q?N_!K{q.RI_n}7)qL?j@"t_=%NgMGaV!n}ArOj{1', 'QG8<?[5Zr+v,"H[{7<w[PV4b#/o*NeS*3v?*YZUKa;xzA*PE.VX<j"F<9^R', 'jEf{CRx]p^SFt%:bZ"2EatNQ<.bF;9v=?{>}g}_c/]>a|ZRbx+c+&_S]8@.;1', '_C<F`"3B/]D6p9F<,ye3|~q,1};KewgA;gIF4wN;}B/;"HvK>+l[/GYcl)VVu', "LWv<p>X5S9Z3eJ2bDCp~8ZBqi}*", "@D+4E^_]rA}8p9O", "P*CpTn!bSyxku%C=g>j{yXCOh;7mPLB!i>EaH_T,A@Zl`SGKG+tFE4{Pv", "$goPr^6O=}*", "b}#+hT2bB+)HqnY=!WbM!M3fx]KK;%M*kM4EDw@@P)lqz_d{)OzD*]5/l", "X7R)zGv5S.?A4J,Ai>VpgM51", "I+l)=ic5tBOxZ9)", "zMfETn51!K.m1", "0NFD[nu", "Jgsn,fN;/]4JtawTgYT~hYGzSt[_q=b{p&~E{_ubZO?kQXf#Xu", ".YidEMu", "BCPH3gG,7//D%^s/H}NV[=u", "qKWaTMVDC;", 'L}>n"j#P/++xRS%s5C$)/w#Ry9kp#=t_r]~<xRncd]De+9iHpu', "{=3}TSi_K9JF*lsTcn%Q}6BAB9*q4ZDJ1gbr_SX;IA8M.=@K", '[N4Y["DR19(#.9O7ZEGaa6)dpGh<yTD=r0v', "e{4Y8L46q$%vsqo5#jaFRQ=w`P=m5J)/Y!1Q#T01", "T+Hpb4.;19Y$F|{5WY1", 'U>@}@q*RR}RLN|>6[]wVW]BD,+CJMb62+A5H"s51', "PO5DP[bz[}xMkk0JZ^Wr!IU1", '&NAQZ&xws;q"JaS*=>.cNQ~f6OW6BX6=t7}a', "_>(+1><S>9CMbSfgR=i[96I5=}2ms|#_NN(+", "MNvVzXLbKy$Q~>z*Uxo<JYZ1", 'ikS+1R"qa};6%X3R&]|c4[=/I$SnFe32]WW~bYQ5=qHqy|?gbxzD<ii1', "1AIc{X__v", "&ELMV]scjtj|I>(#8E$34T#fq7@.4w~s8{/3JMgb=qD;j;vEP1", "&DX3QFI@CBfVbRQTikw~RgGz?}xMmXcAL}}n*", "8}]}e]ObA}Uk!eu!<Of~zY!O=}PLU9:E39n}X]/1lq$WF|REt}_V3_t;j$", "<9D~P>/tz]Yk6kDT_+>nGqHcK+", "YCQt+fhC0$ALcy&*0CH3!zl11AuQn>v0=DRV`N3R=B,e1", '$3eNi[R2p"two*YA]|KD2ifga+!wnLv2)]dc', "@6UN}k@<)^;K#Z~/[xHL,69,LK4A1", '#9<Fk9t_Vx@kVT0/o"g2uV1tx@8zsY;/t&`E[""V!Gol2lE<', '{xgN*g7bk;{Lk|yHCMWn!k<5DqZ"Osd{u0T~snFS4@6m1', "G|%ryFaq&$9nFTH!3NC)", "/A1}eXWcB94#pL]W[Ysd4w(mJxqc@|Z*wWtV<", ";g;F$G(1", '`E~Vh432]Gk{eJ<Rr<Q<=iWSU7M"KLf{v@3N*^Oq@@.;+Lz6nvwVW^#,', ">NNVVwAbl;xnLvh_g0Y+6Ix1", ":K=VmG#f7}7bLX2R+*:lse.tx9VjxL,K=}Tamw6bk/#>eJ>*_0yrxju", "T}nHmwWZbqSM]a|", "4GnNAR827+itAZJ5(s+Qa>Jc*GN{7H$/4NdVATu", "&7C<%Z&c8/TM/v@=7YG+b]`2V|UkU9aA", "_N[NzV*Bgq1+[IlbZMzDuR+/oxaLsTmH{0Ta8jM;&8j^xbE2MN[<0=W1", ">}vl]m+tC+5FY|ERLGrLkwZ]~P!)iRuR3vd)KR3V./@d1", ":KJ4Ym5QPq3m^^9W(kPre4$;QPPQiz`s(s5Q&ei]r@V3C^h%{1", "_>W{|~BD1O;QJ%,08K+}aVW<l", "6NsD<SRqR/2HgYT=kC*HLGM<[/:3CX~siskE1Zu", "FYb2@V)k:]@_PHF{,VEdmZVbqGxMu", "4K2F4Z`OC;.EOyL=@gma", "NNS+vGm<C/ipl?f{", '#Cw)}pm1L;OmuY>sqY[3^p>do|,;t>7g">`Vt=7Vq7', "9ED~lZU5l", "A*gMBLD2>y]", 'Z";E~[(_Jx9zILaEuA/37XaPo7}{,ZKs(N|+Ne8j0$', "(^(~RCKJWBr~aRKHk!m{4>qAG$S{fZ@<1ALnZX22C/~j4J#6.xhnBFqq/O", "LK>}SqIW}qMj%XD=}Cb+DZdAz9p@Ma$7w!6QuRX;p$]a1", "@GTEU]1(z9?9xbj*;ar}+9R,", "QCS{<X7P~$tzu", "g*8N|]Ec:}$m8kKsanTaedK<!^ZAp>_AR>!p;", 'pJ"D>N|PN/;2?ysJz=jEeXAq";', "cnp[4>32O.GA/|vK8{W+", "L=#drnX_h7hkQY@=2Wk{od$1H7", "Pn.~0}&cfB`Ena)", "7YRVqLLd>yKQvTo#IG5}dq)f(;Z:Se*ROjQP0}hg+)[K8wI_", "NOb}h4U_`$okn%u=@D2a*d{,&GYn>y[g]&9F<z@S6yHw3Y$Ts+Dd^t3RPK*F1", '}goNw>9jm9u%q;<2!x2d$V7j>]7;NqQJ,}CE/w`g"KBA,l]W73,H.]I1c', "#}IE>k>dy9Vzl>iHg]Gn7", "{*AH1jhjGy{Fy,", ".9ePyY*,", ";]bHtp`d2AlCG;o5i>z}<M;15|}", 'U{k{:V516+N"1', 'J0b2"q}2SAK=1', 'tgZDG9m;&A<d3HlJm7#FlZ)jIPHD#ZJ5U"uHoM[qMxmA>S5E', "j0l)Z]<@t;jG?vGKnxi~6Mich7.>sq._>+bMdQi_^|*Hmk1KRW,", 'Zx1}["U_<8}Ej=U52ymdorTRr}sMye1WwDJ4Dmdd8O<F0*b{[>acH', "%jTag}t;&G#xE|I_%}B}UM+t+xoBVJ)*lVm{L9g2wB[_zyF_DCv", "os{)[C@;R}xp}JpT}*@dY[=wUK", "ZM}ErCX;Q7OCk|e{3gV399x_JGcC@y)", ")YiENeTd0PN~u", "%}CFvGUiv]Yz{>aT0G[H&_@<(7K>H,jHm&REY[(mDB#e)I]WOav", "mMsd7X_@,9V:.L)", 'QN13RSuzK]U1{S&HjY`VR_Ab;.b77y"{ay[H*', "z^E}8L2d[O=duyl0_y>}(~nSG^(V7vYbPnbQb~i5o^$xaH2R,8=)", 'g=#aWiVd%y5^1>A6B{}d&"&cE9O6OXEK|1', "r}I)nsLdJqOx=aD", "u@S+B?*R0Ps)T=ps}>WrSpu", "+YZ3O[tcy8m$19Gb]^wF,jt<$^WxOYfgRWpEFt^;s70", "L7iVid1t9Kj~pJU6z^,<BjBA#qnEpa", "v9^)%Z{2Gt)L{v", "`Y2c5Q4jB]4A*l9!PY$pU~Z]v}6)Pv", '8!;EWY2AcB)6?ypsxE=Ft"ySv}vqCH;7jEcr&C?qI$OCnnRbP]0VLF!OD', "M^E+ewh6_/3mo*zHGG4n{gNcSP", '.O|c&"|RUqAL$yU6_<,', "T*1Hf[*b*^4$(*[{?7H3YR$;7}!_hXvK}NLDZY~gzA:|,I%H", "8NTEpZ7,", "MVZ<<:#u", "=Z`r(!cu", "[{*@", ",~`@81A", "[ZD<", "9(O9K@?,", "|yRk[KA", "%*CT~|!,", "]*9HlQ!,", "**vT", "%*)x&8EP9", "c!Wv3f{n9", "44mk*fPO9", "%*)x!|6,", "GeCT]nb,", "FisudQ%,", "nGsddhF,", "KZEdUx%,", "_ZQ|xO6,", "Hexf?)y,", "%*)x!|e^_P", "i.pdHKBPgb", 'c!}9OO"V_P', "oi9Hcn6,", "dIQ|[xa/", "`77dY", "^*CT", "v*)fP", "i4od^", "HJ{ZCp.,", 'E["kY', "%*)x&8F,", "0*z|!|6,", "Ge)x}hp,", "d4bx6", "oiZd15~,", "dkZu^QA", "oiZdYhw^_P", "d[!xrhEP|B", "3jZu*fPO9", "oiZdYh],", "Gesd}|4/", "Heqd+nJ,", "^IQ|[xA", "S[oh", "i<vH", "?%jl", "QsvH", "cA*Sj_6u", ":UpH#N[9", "8{d_loZZ", "#DNhi", "eu2l", "Tw5h", "z[qu", "l*bxhOi,", "/(@T.`w,", "]!K|OO!,", "qkSu", 'ti"k', "_4Zdt)y,", "EfSu", "]4Sd8|b,", '4I"14n~,', "U_6TnO6,", "{yKz+nA", "]4Sd.=e,", "jkSu", "zA|2hf./", ",D52K;E/", "0pHV^!j", "c*^z1aJ;", "[~e=2Bt;", "T.0Hm]j", '_v".no}+', "a0w:|", "5ZQ|xO6,", "]4SdqxD,"]), Kb(mb = function(...bb) {
      Kb(bb[kb[12]] = kb[2], bb[kb[4]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], bb[kb[13]] = kb[16], bb[kb[7]] = []);
      try {
        Kb(bb[kb[13]] = Object, bb[kb[7]][kb[23]]("".__proto__.constructor.name))
      } catch (fb) {}
      bb: for (bb[kb[14]] = kb[2]; bb[kb[14]] < bb[kb[4]][kb[12]]; bb[kb[14]]++) try {
        for (bb[kb[13]] = bb[kb[4]][bb[kb[14]]](), bb[kb[9]] = kb[2]; bb[kb[9]] < bb[kb[7]][kb[12]]; bb[kb[9]]++)
          if (typeof bb[kb[13]][bb[kb[7]][bb[kb[9]]]] === kb[15]) continue bb;
        return bb[kb[13]]
      } catch (fb) {}
      return bb[kb[13]] || this
    }() || {}, Ab = mb.TextDecoder, Fb = mb.Uint8Array, wb = mb.VF, Xb = mb.String || String, Gb = mb.Array || Array, Tb = function(...bb) {
      return Kb(bb[kb[12]] = kb[2], bb[kb[24]] = new Gb(kb[39]), bb[kb[0]] = Xb[kb[20]] || Xb.fromCharCode, bb[kb[17]] = []),
        function(...Lb) {
          for (Kb(Lb[kb[12]] = kb[0], Lb[kb[0]] = kb[16], Lb[kb[17]] = kb[16], Lb[kb[4]] = Lb[kb[2]][kb[12]], bb[kb[17]][kb[12]] = kb[2]), Lb[kb[13]] = kb[2]; Lb[kb[13]] < Lb[kb[4]];) Kb(Lb[kb[17]] = Lb[kb[2]][Lb[kb[13]]++], Lb[kb[17]] <= kb[38] ? Lb[kb[0]] = Lb[kb[17]] : Lb[kb[17]] <= 223 ? Lb[kb[0]] = (31 & Lb[kb[17]]) << kb[19] | Lb[kb[2]][Lb[kb[13]]++] & kb[18] : Lb[kb[17]] <= 239 ? Lb[kb[0]] = (15 & Lb[kb[17]]) << kb[22] | (Lb[kb[2]][Lb[kb[13]]++] & kb[18]) << kb[19] | Lb[kb[2]][Lb[kb[13]]++] & kb[18] : Xb[kb[20]] ? Lb[kb[0]] = (Lb[kb[17]] & kb[21]) << 18 | (Lb[kb[2]][Lb[kb[13]]++] & kb[18]) << kb[22] | (Lb[kb[2]][Lb[kb[13]]++] & kb[18]) << kb[19] | Lb[kb[2]][Lb[kb[13]]++] & kb[18] : (Lb[kb[0]] = kb[18], Lb[kb[13]] += kb[14]), bb[kb[17]][kb[23]](bb[kb[24]][Lb[kb[0]]] || (bb[kb[24]][Lb[kb[0]]] = bb[kb[0]](Lb[kb[0]]))));
          return bb[kb[17]].join("")
        }
    }());
    const Nb = Vb()[ib(kb[25])](),
      sb = Vb()[ib(kb[25])](),
      xb = Vb()[ib(kb[25])](),
      zb = Vb()[ib(kb[25])](),
      Pb = Vb()[ib(kb[25])](),
      gb = Vb()[ib(kb[25])](),
      Jb = Vb()[ib(kb[25])](),
      eb = (...bb) => {
        function Lb(...bb) {
          return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = function(...bb) {
            for (Kb(bb[kb[12]] = kb[0], bb[kb[0]] = 'A.uBq+;?@~<Q"ChvMSUwfDxgOEN[0s8Wr5cte=dojn$Zi)p(Yb]`#m4>I}&F^2|V,7Jk!y%16R{/lTX39:L*PHz_aKG', bb[kb[26]] = "" + (bb[kb[2]] || ""), bb[kb[14]] = bb[kb[26]].length, bb[kb[13]] = [], bb[kb[7]] = kb[2], bb[-kb[28]] = kb[2], bb[kb[21]] = -kb[0]), bb[kb[10]] = kb[2]; bb[kb[10]] < bb[kb[14]]; bb[kb[10]]++)
              if (bb[kb[5]] = bb[kb[0]].indexOf(bb[kb[26]][bb[kb[10]]]), bb[kb[5]] !== -kb[0])
                if (bb[kb[21]] < kb[2]) bb[kb[21]] = bb[kb[5]];
                else {
                  Kb(bb[kb[21]] += bb[kb[5]] * kb[27], bb[kb[7]] |= bb[kb[21]] << bb[-kb[28]], bb[-kb[28]] += (bb[kb[21]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
                  do {
                    Kb(bb[kb[13]].push(bb[kb[7]] & kb[11]), bb[kb[7]] >>= kb[10], bb[-kb[28]] -= kb[10])
                  } while (bb[-kb[28]] > kb[21]);
                  bb[kb[21]] = -kb[0]
                } return bb[kb[21]] > -kb[0] && bb[kb[13]].push((bb[kb[7]] | bb[kb[21]] << bb[-kb[28]]) & kb[11]), ab(bb[kb[13]])
          }(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
        }
        bb[kb[12]] = kb[14], Lb(120) + "S" in lb && function(...bb) {
          bb[kb[12]] = kb[2]
        }();
        const Qb = gb;
        return Vb()[Lb(121) + Lb(122)](Qb, bb[kb[17]]), Vb()[Lb(123)](bb[kb[2]], Qb, Vb()[Lb(124)](Qb, bb[kb[0]]))
      };

    function Kb() {
      Kb = function() {}
    }
    Sb = (...bb) => {
      function Lb(...bb) {
        return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = function(...bb) {
          for (Kb(bb[kb[12]] = kb[0], bb[-kb[35]] = 'A/,7(v9#ukT:!30*~B%PbCrlDYiE6&^zdcyo]_FXe+g4?G.tw=pZ$@JH2I<q[>Uj"NLs)5KQR1fa|xhmnO`SW8VM;}{', bb[kb[33]] = "" + (bb[kb[2]] || ""), bb[kb[14]] = bb[kb[33]].length, bb[kb[13]] = [], bb[kb[7]] = kb[2], bb[kb[8]] = kb[2], bb[kb[6]] = -kb[0]), bb[-kb[34]] = kb[2]; bb[-kb[34]] < bb[kb[14]]; bb[-kb[34]]++)
            if (bb[kb[36]] = bb[-kb[35]].indexOf(bb[kb[33]][bb[-kb[34]]]), bb[kb[36]] !== -kb[0])
              if (bb[kb[6]] < kb[2]) bb[kb[6]] = bb[kb[36]];
              else {
                Kb(bb[kb[6]] += bb[kb[36]] * kb[27], bb[kb[7]] |= bb[kb[6]] << bb[kb[8]], bb[kb[8]] += (bb[kb[6]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
                do {
                  Kb(bb[kb[13]].push(bb[kb[7]] & kb[11]), bb[kb[7]] >>= kb[10], bb[kb[8]] -= kb[10])
                } while (bb[kb[8]] > kb[21]);
                bb[kb[6]] = -kb[0]
              } return bb[kb[6]] > -kb[0] && bb[kb[13]].push((bb[kb[7]] | bb[kb[6]] << bb[kb[8]]) & kb[11]), ab(bb[kb[13]])
        }(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
      }
      bb[kb[12]] = kb[10], Lb(125) in lb && function(...bb) {
        bb[kb[12]] = kb[2]
      }();
      const Qb = bb[kb[2]][Lb(kb[40])][Lb(kb[38]) + Lb(kb[39]) + Lb(129)](bb[kb[0]]);
      bb[kb[24]] = bb[kb[2]][Lb(kb[40])][Lb(130) + Lb(131) + Lb(132) + "s"](Qb);
      const Yb = bb[kb[24]] === kb[44] ? bb[kb[2]][Lb(kb[40])][Lb(kb[48]) + Lb(kb[49]) + Lb(kb[50]) + Lb(kb[51])](bb[kb[0]], Lb(kb[41]) + Lb(kb[42]) + Lb(kb[43]) + kb[7]) : bb[kb[24]][Lb(kb[41]) + Lb(kb[42]) + Lb(kb[43]) + kb[7]],
        Sb = bb[kb[24]] === kb[44] ? bb[kb[2]][Lb(kb[40])][Lb(140) + Lb(141) + Lb(142)](bb[kb[0]], Lb(kb[45]) + Lb(kb[46]) + Lb(kb[47])) : bb[kb[24]][Lb(kb[45]) + Lb(kb[46]) + Lb(kb[47])];
      Kb(Vb()[Lb(kb[34])](Nb, kb[2], kb[2], bb[kb[56]]), Vb().Lk(Nb, Nb, Vb()[Lb(147)], bb[kb[14]].heading), Vb()[Lb(148)](Jb, bb[kb[9]].Xk), Jb[kb[0]] = kb[2]);
      const mb = bb[kb[17]][Lb(149) + Lb(150)]();
      if (Kb(bb[kb[24]] = bb[kb[2]][Lb(kb[40])][Lb(151) + Lb(152) + Lb(153) + Lb(154)](Qb), bb[kb[5]] = bb[kb[24]] === kb[44] ? bb[kb[2]][Lb(kb[40])][Lb(kb[48]) + Lb(kb[49]) + Lb(kb[50]) + Lb(kb[51])](bb[kb[0]], Lb(kb[52]) + Lb(kb[53])) : bb[kb[24]][Lb(kb[52]) + Lb(kb[53])]), !mb && Vb()[kb[57]](Jb) && (bb[kb[24]] === kb[44] ? bb[kb[2]][Lb(kb[40])][Lb(kb[48]) + Lb(kb[49]) + Lb(kb[50]) + Lb(kb[51])](bb[kb[0]], Lb(157) + Lb(158) + Lb(159)) : bb[kb[24]][Lb(160) + Lb(161) + Lb(162) + Lb(163)])) {
        function Gb(...bb) {
          for (Kb(bb[kb[12]] = kb[0], bb[kb[54]] = 'ne9xuCzphHl]wfq<GK1V+j:iLPs?/TdS{@7#mWJIR,Z%yFBQ;UY.k2"gr~co[aXEvO0_t6N$D8M5=!A|43()>`}&*b^', bb[kb[26]] = "" + (bb[kb[2]] || ""), bb[kb[4]] = bb[kb[26]].length, bb[kb[9]] = [], bb[kb[7]] = kb[2], bb[kb[8]] = kb[2], bb[kb[55]] = -kb[0]), bb[kb[10]] = kb[2]; bb[kb[10]] < bb[kb[4]]; bb[kb[10]]++)
            if (bb[-kb[5]] = bb[kb[54]].indexOf(bb[kb[26]][bb[kb[10]]]), bb[-kb[5]] !== -kb[0])
              if (bb[kb[55]] < kb[2]) bb[kb[55]] = bb[-kb[5]];
              else {
                Kb(bb[kb[55]] += bb[-kb[5]] * kb[27], bb[kb[7]] |= bb[kb[55]] << bb[kb[8]], bb[kb[8]] += (bb[kb[55]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
                do {
                  Kb(bb[kb[9]].push(bb[kb[7]] & kb[11]), bb[kb[7]] >>= kb[10], bb[kb[8]] -= kb[10])
                } while (bb[kb[8]] > kb[21]);
                bb[kb[55]] = -kb[0]
              } return bb[kb[55]] > -kb[0] && bb[kb[9]].push((bb[kb[7]] | bb[kb[55]] << bb[kb[8]]) & kb[11]), ab(bb[kb[9]])
        }

        function Tb(...bb) {
          return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = Gb(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
        }
        Kb(eb(sb, Nb, Jb), eb(xb, Jb, Nb), Vb()[Tb(164)](zb, Jb, xb));
        const ib = Vb()[Tb(165)](Jb),
          gb = Vb()[Tb(166)](Nb, Jb) / bb[kb[56]] / ib,
          pb = Math[Tb(kb[33])](gb, kb[2]) + kb[0];
        if (bb[kb[56]] * bb[kb[56]] < Vb()[kb[57]](xb)) {
          function Mb(...bb) {
            for (Kb(bb[kb[12]] = kb[0], bb[kb[24]] = 'pJuMUNARtzhP%gnD6*I/)L.#8,V4ib0l2:F_Od5Gvf|jB9Q]Z{3S}?YEa+HT@Xw`KCm(xq^[c7=er;W<&y>so1k!~$"', bb[-kb[58]] = "" + (bb[kb[2]] || ""), bb[kb[60]] = bb[-kb[58]].length, bb[kb[13]] = [], bb[kb[62]] = kb[2], bb[kb[19]] = kb[2], bb[kb[25]] = -kb[0]), bb[kb[59]] = kb[2]; bb[kb[59]] < bb[kb[60]]; bb[kb[59]]++)
              if (bb[kb[61]] = bb[kb[24]].indexOf(bb[-kb[58]][bb[kb[59]]]), bb[kb[61]] !== -kb[0])
                if (bb[kb[25]] < kb[2]) bb[kb[25]] = bb[kb[61]];
                else {
                  Kb(bb[kb[25]] += bb[kb[61]] * kb[27], bb[kb[62]] |= bb[kb[25]] << bb[kb[19]], bb[kb[19]] += (bb[kb[25]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
                  do {
                    Kb(bb[kb[13]].push(bb[kb[62]] & kb[11]), bb[kb[62]] >>= kb[10], bb[kb[19]] -= kb[10])
                  } while (bb[kb[19]] > kb[21]);
                  bb[kb[25]] = -kb[0]
                } return bb[kb[25]] > -kb[0] && bb[kb[13]].push((bb[kb[62]] | bb[kb[25]] << bb[kb[19]]) & kb[11]), ab(bb[kb[13]])
          }

          function ob(...bb) {
            return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = Mb(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
          }

          function jb(...bb) {
            function Lb(...bb) {
              return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = function(...bb) {
                for (Kb(bb[kb[12]] = kb[0], bb[kb[24]] = 'GZ9gQK~An{2=TrpjSi[3vPI6mk1X,;O#_Rt?b7*U+.`}^>8]zH(0/@ylx4JqfB"%VaYd&$oNeM!FCuWL5:<DhEs)|wc', bb[kb[26]] = "" + (bb[kb[2]] || ""), bb[kb[4]] = bb[kb[26]].length, bb[kb[0]] = [], bb[kb[63]] = kb[2], bb[kb[19]] = kb[2], bb[kb[21]] = -kb[0]), bb[kb[10]] = kb[2]; bb[kb[10]] < bb[kb[4]]; bb[kb[10]]++)
                  if (bb[kb[5]] = bb[kb[24]].indexOf(bb[kb[26]][bb[kb[10]]]), bb[kb[5]] !== -kb[0])
                    if (bb[kb[21]] < kb[2]) bb[kb[21]] = bb[kb[5]];
                    else {
                      Kb(bb[kb[21]] += bb[kb[5]] * kb[27], bb[kb[63]] |= bb[kb[21]] << bb[kb[19]], bb[kb[19]] += (bb[kb[21]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
                      do {
                        Kb(bb[kb[0]].push(bb[kb[63]] & kb[11]), bb[kb[63]] >>= kb[10], bb[kb[19]] -= kb[10])
                      } while (bb[kb[19]] > kb[21]);
                      bb[kb[21]] = -kb[0]
                    } return bb[kb[21]] > -kb[0] && bb[kb[0]].push((bb[kb[63]] | bb[kb[21]] << bb[kb[19]]) & kb[11]), ab(bb[kb[0]])
              }(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
            }
            bb[kb[12]] = kb[2];
            const Qb = require("path"),
              {
                version: Yb
              } = require("../../package"),
              {
                version: Vb
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Hb
              } = require("@redacted/components/package"),
              {
                sdkVersion: Sb
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Qb.resolve(__dirname, Lb(169) + Lb(170) + "js")
          }
          ob(kb[64]) + "4" in lb && jb(), Vb()[ob(171)](Nb, Nb, xb, pb)
        }
        Kb(bb[kb[5]] = (0, Hb.w)(bb[kb[5]], 1, Math[Tb(kb[33])](kb[0], Math[Tb(172)](kb[2], -gb, kb[0] - ib / bb[kb[56]]))), Vb()[Tb(173)](Nb, Nb, zb))
      }
      const Ab = Pb;
      Kb(Vb()[Lb(174)](Ab, Nb, Jb), Ab[kb[0]] = kb[2], bb[kb[4]] = Vb()[Lb(175)](Ab)), mb || (bb[kb[4]] *= bb[kb[5]]);
      const Fb = bb[kb[19]][Lb(176) + Lb(177) + Lb(178)],
        wb = Fb ? Math[Lb(179)](Fb, bb[kb[4]]) : bb[kb[4]];
      Vb()[Lb(180) + Lb(181)](Ab, Ab);
      const Xb = bb[kb[21]] !== kb[44] && void 0 !== bb[kb[21]] ? bb[kb[21]] : bb[kb[19]][Lb(182) + Lb(kb[58]) + Lb(184) + Lb(kb[3])];
      if (wb > kb[2]) {
        function Ib(...bb) {
          for (Kb(bb[kb[12]] = kb[0], bb[-kb[37]] = 'j+;Xl/G_H.zdR^#*F8xrtgwW`|~7Vcm:=q1?n$J>(L&kiOvEh}S0![Z9u%2)@s4<T{,DUCI]f3K65Bay"pYeNoPQbAM', bb[kb[64]] = "" + (bb[kb[2]] || ""), bb[kb[4]] = bb[kb[64]].length, bb[kb[9]] = [], bb[kb[7]] = kb[2], bb[kb[8]] = kb[2], bb[kb[65]] = -kb[0]), bb[kb[59]] = kb[2]; bb[kb[59]] < bb[kb[4]]; bb[kb[59]]++)
            if (bb[kb[61]] = bb[-kb[37]].indexOf(bb[kb[64]][bb[kb[59]]]), bb[kb[61]] !== -kb[0])
              if (bb[kb[65]] < kb[2]) bb[kb[65]] = bb[kb[61]];
              else {
                Kb(bb[kb[65]] += bb[kb[61]] * kb[27], bb[kb[7]] |= bb[kb[65]] << bb[kb[8]], bb[kb[8]] += (bb[kb[65]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
                do {
                  Kb(bb[kb[9]].push(bb[kb[7]] & kb[11]), bb[kb[7]] >>= kb[10], bb[kb[8]] -= kb[10])
                } while (bb[kb[8]] > kb[21]);
                bb[kb[65]] = -kb[0]
              } return bb[kb[65]] > -kb[0] && bb[kb[9]].push((bb[kb[7]] | bb[kb[65]] << bb[kb[8]]) & kb[11]), ab(bb[kb[9]])
        }

        function Eb(...bb) {
          return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = Ib(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
        }
        let Ob = bb[kb[17]][Lb(kb[67]) + Lb(187)] * Xb;
        if (!mb) {
          function hb(...bb) {
            for (Kb(bb[kb[12]] = kb[0], bb[kb[24]] = 'j4/)Icaxg=VOS1&Wo(?LAqP:%KDwH#$M2n8,epYkQm{~.Bs<RhU5zTE}@b[Cl]0ZN+v6fFJt`i3|"G;u^!_*X97dyr>', bb[kb[17]] = "" + (bb[kb[2]] || ""), bb[kb[14]] = bb[kb[17]].length, bb[kb[9]] = [], bb[-kb[36]] = kb[2], bb[-kb[66]] = kb[2], bb[kb[21]] = -kb[0]), bb[kb[59]] = kb[2]; bb[kb[59]] < bb[kb[14]]; bb[kb[59]]++)
              if (bb[kb[5]] = bb[kb[24]].indexOf(bb[kb[17]][bb[kb[59]]]), bb[kb[5]] !== -kb[0])
                if (bb[kb[21]] < kb[2]) bb[kb[21]] = bb[kb[5]];
                else {
                  Kb(bb[kb[21]] += bb[kb[5]] * kb[27], bb[-kb[36]] |= bb[kb[21]] << bb[-kb[66]], bb[-kb[66]] += (bb[kb[21]] & kb[29]) > kb[30] ? kb[31] : kb[32]);
                  do {
                    Kb(bb[kb[9]].push(bb[-kb[36]] & kb[11]), bb[-kb[36]] >>= kb[10], bb[-kb[66]] -= kb[10])
                  } while (bb[-kb[66]] > kb[21]);
                  bb[kb[21]] = -kb[0]
                } return bb[kb[21]] > -kb[0] && bb[kb[9]].push((bb[-kb[36]] | bb[kb[21]] << bb[-kb[66]]) & kb[11]), ab(bb[kb[9]])
          }

          function tb(...bb) {
            return bb[kb[12]] = kb[0], typeof rb[bb[kb[2]]] === kb[15] ? rb[bb[kb[2]]] = hb(fb[bb[kb[2]]]) : rb[bb[kb[2]]]
          }

          function Cb(...bb) {
            function Lb() {}
            bb[kb[12]] = kb[2], Kb(bb[kb[69]] = function(...bb) {
              for (Kb(bb[kb[12]] = kb[17], bb[kb[24]] = kb[2], bb[kb[54]] = kb[2], bb[kb[4]] = new Lb(kb[2]), bb[kb[56]] = bb[kb[4]], bb[kb[19]] = bb[kb[2]], bb[-kb[67]] = bb[kb[0]]); bb[kb[19]] !== kb[44] || bb[-kb[67]] !== kb[44];) Kb(bb[kb[54]] = (bb[kb[19]] ? bb[kb[19]].val : kb[2]) + (bb[-kb[67]] ? bb[-kb[67]].val : kb[2]) + bb[kb[24]], bb[kb[24]] = Math.floor(bb[kb[54]] / kb[68]), bb[kb[56]].next = new Lb(bb[kb[54]] % kb[68]), bb[kb[56]] = bb[kb[56]].next, bb[kb[19]] = bb[kb[19]] ? bb[kb[19]].next : kb[44], bb[-kb[67]] = bb[-kb[67]] ? bb[-kb[67]].next : kb[44]);
              return bb[kb[24]] && (bb[kb[56]].next = new Lb(bb[kb[24]])), bb[kb[4]].next
            }, console.log(bb[kb[69]]))
          }
          tb(188) + "U" in lb && Cb(), Ob *= bb[kb[17]][tb(189) + tb(190)]
        }
        let Bb = bb[kb[17]][Eb(191) + Eb(192) + "ss"] * wb;
        wb < .3 && (Bb *= wb), Ob > Bb && (Ob = Bb), Kb(Vb()[Eb(kb[37])](Ab, Ab, Ob), bb[kb[9]][Eb(194) + Eb(195)](Ab))
      }
      bb[kb[9]][Lb(196) + kb[70]] = bb[kb[17]][Lb(197) + Lb(kb[42]) + kb[70]] * (mb ? Yb : Sb)
    }
  },
  41237: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      c: () => rb
    });
    var Yb = Qb(41240),
      Vb = Qb(2364);
    const Hb = 2,
      Sb = 1,
      rb = {
        MS: 1,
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

    function fb(bb, Lb, Qb, rb, fb, mb, Ab) {
      if (fb.speed) return (0, Yb.d)(Lb, Qb, rb, fb, mb, Ab, bb), void(fb.ticksToReachMaxIdleFriction = Hb);
      const Fb = rb.isOnGround(),
        wb = Lb.bloxd.getSyncedClientOptions(Lb.bloxd.getPlayerReader(Qb)),
        Xb = null === wb ? Lb.bloxd.getClientPredictedOption(Qb, "groundFrictionScale") : wb.groundFrictionScale,
        Gb = null === wb ? Lb.bloxd.getClientPredictedOption(Qb, "airFrictionScale") : wb.airFrictionScale,
        Tb = Fb ? Xb : Gb,
        kb = Math.max(Sb, Tb),
        ib = fb.ticksToReachMaxIdleFriction / Hb,
        ab = (0, Vb.w)(kb, Tb, ib);
      mb.friction = bb.standingFriction * ((null === wb ? Lb.bloxd.getClientPredictedOption(Qb, "airMomentumConservation") : wb.airMomentumConservation) ? ab : Tb), fb.ticksToReachMaxIdleFriction > 0 && fb.ticksToReachMaxIdleFriction--
    }
  },
  41798: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => pb,
      C: () => Gb,
      d: () => lb,
      g: () => zb,
      i: () => xb,
      m: () => Jb,
      n: () => eb,
      o: () => kb,
      r: () => Xb,
      v: () => Tb,
      y: () => Kb
    });
    var Yb = Qb(8465),
      Vb = Qb(40575),
      Hb = Qb(11506),
      Sb = Qb(41232);
    const rb = (0, Hb.j)("Water"),
      fb = (0, Hb.j)("Lava"),
      mb = (0, Hb.j)("Air"),
      Ab = {
        physicsState: {
          type: Yb.p.CAR,
          tier: Yb.g.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      Fb = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function wb(bb, Lb, Qb) {
      return {
        meshItemName: `INTERNAL_MESH_${bb}`,
        physicsState: {
          type: Yb.p.CAR,
          tier: Lb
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
            icon: bb
          },
          ...Qb
        }
      }
    }
    const Xb = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: Yb.p.BOAT,
            tier: Yb.e.WOOD
          },
          validBlockIds: [rb, fb],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: Yb.p.BOAT,
            tier: Yb.e.OBSIDIAN
          },
          validBlockIds: [rb, fb],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: Yb.p.BOAT,
            tier: Yb.e.SPEED
          },
          validBlockIds: [rb],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: Yb.p.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...Ab,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: Yb.p.CAR,
            tier: Yb.g.OFF_ROADER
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
          ...Fb,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: Yb.p.CAR,
            tier: Yb.g.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...Fb,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: Yb.p.CAR,
            tier: Yb.g.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...Fb,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: Yb.p.CAR,
            tier: Yb.g.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...Fb,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: Yb.p.CAR,
            tier: Yb.g.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: Yb.p.CAR,
            tier: Yb.g.ARMORED_CAR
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
            type: Yb.p.CAR,
            tier: Yb.g.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": wb("City Mini", Yb.g.CAR),
        "Muscle Car": wb("Muscle Car", Yb.g.CAR),
        "Police Car": wb("Police Car", Yb.g.CAR),
        "F1 Racer": wb("F1 Racer", Yb.g.KART),
        Truck: wb("Truck", Yb.g.ARMORED_CAR),
        "Monster Truck": wb("Monster Truck", Yb.g.OFF_ROADER),
        "Amphibious Buggy": {
          ...wb("Amphibious Buggy", Yb.g.OFF_ROADER, {
            MS: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, Sb.f)(Yb.p.CAR, Yb.g.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: wb("Motorcycle", Yb.g.KART)
      },
      Gb = Object.values(Xb).map((bb => bb.meshItemName));

    function Tb(bb) {
      for (const Lb of Vb.b)
        if (Xb[Lb].meshItemName === bb) return Lb;
      return null
    }

    function kb(bb, Lb) {
      const Qb = bb.validBlockIds;
      if (Array.isArray(Qb)) return Qb.includes(Lb);
      if (Lb === mb) return !1;
      if ("solidBlocks" === Qb) return !0 !== Hb.f[Lb].lX;
      if ("solidBlocksOrFluid" === Qb) return !0;
      throw new Error(`Unsupported validBlockIds for ${Lb}: ${JSON.stringify(Qb)}`)
    }
    const ib = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      ab = {
        "Yellow Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.YELLOW
          }
        },
        "White Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.WHITE
          }
        },
        "Red Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.RED
          }
        },
        "Purple Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.PINK
          }
        },
        "Orange Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.GREEN
          }
        },
        "Gray Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.CYAN
          }
        },
        "Brown Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.BROWN
          }
        },
        "Blue Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.BLUE
          }
        },
        "Black Balloon": {
          ...ib,
          physicsState: {
            type: Yb.p.BALLOON,
            tier: Yb.d.BLACK
          }
        }
      };

    function lb(bb) {
      var Lb;
      return null === bb || void 0 === bb ? null : null !== (Lb = ab[bb]) && void 0 !== Lb ? Lb : null
    }
    const Nb = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      sb = {
        "Wood Hang Glider": {
          ...Nb,
          physicsState: {
            type: Yb.p.GLIDER,
            tier: Yb.h.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Nb,
          physicsState: {
            type: Yb.p.GLIDER,
            tier: Yb.h.IRON
          }
        },
        "Gold Hang Glider": {
          ...Nb,
          physicsState: {
            type: Yb.p.GLIDER,
            tier: Yb.h.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Nb,
          physicsState: {
            type: Yb.p.GLIDER,
            tier: Yb.h.DIAMOND
          }
        }
      };

    function xb(bb, Lb) {
      return null === bb ? `none:${Lb}` : `${bb.physicsState.type}:${bb.physicsState.tier}:${Lb}`
    }

    function zb(bb) {
      var Lb;
      return null === bb || void 0 === bb ? null : null !== (Lb = sb[bb]) && void 0 !== Lb ? Lb : null
    }
    const Pb = new Set(Object.values(ab).map((bb => bb.physicsState.type))),
      gb = new Set(Object.values(sb).map((bb => bb.physicsState.type)));

    function Jb(bb) {
      return Pb.has(bb)
    }

    function eb(bb) {
      return gb.has(bb)
    }

    function Kb(bb) {
      return bb === Yb.p.DEFAULT || function(bb) {
        return Pb.has(bb) || gb.has(bb)
      }(bb)
    }

    function pb(bb) {
      return !Kb(bb) && bb !== Yb.p.SLEEPING
    }
  },
  8465: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      e: () => Vb,
      g: () => fb,
      h: () => Hb,
      l: () => mb,
      p: () => Yb,
      r: () => rb
    });
    let Yb = function(bb) {
        return bb[bb.DEFAULT = 0] = "DEFAULT", bb[bb.BOAT = 1] = "BOAT", bb[bb.GLIDER = 2] = "GLIDER", bb[bb.BALLOON = 3] = "BALLOON", bb[bb.SLEEPING = 4] = "SLEEPING", bb[bb.RIDING_MOB = 5] = "RIDING_MOB", bb[bb.CAR = 6] = "CAR", bb[bb.HOVERCRAFT = 7] = "HOVERCRAFT", bb
      }({}),
      Vb = function(bb) {
        return bb[bb.WOOD = 0] = "WOOD", bb[bb.OBSIDIAN = 1] = "OBSIDIAN", bb[bb.SPEED = 2] = "SPEED", bb
      }({}),
      Hb = function(bb) {
        return bb[bb.WOOD = 0] = "WOOD", bb[bb.IRON = 1] = "IRON", bb[bb.GOLD = 2] = "GOLD", bb[bb.DIAMOND = 3] = "DIAMOND", bb
      }({}),
      Sb = function(bb) {
        return bb[bb.YELLOW = 0] = "YELLOW", bb[bb.WHITE = 1] = "WHITE", bb[bb.RED = 2] = "RED", bb[bb.PURPLE = 3] = "PURPLE", bb[bb.PINK = 4] = "PINK", bb[bb.ORANGE = 5] = "ORANGE", bb[bb.MAGENTA = 6] = "MAGENTA", bb[bb.LIME = 7] = "LIME", bb[bb.LIGHT_GRAY = 8] = "LIGHT_GRAY", bb[bb.LIGHT_BLUE = 9] = "LIGHT_BLUE", bb[bb.GREEN = 10] = "GREEN", bb[bb.GRAY = 11] = "GRAY", bb[bb.CYAN = 12] = "CYAN", bb[bb.BROWN = 13] = "BROWN", bb[bb.BLUE = 14] = "BLUE", bb[bb.BLACK = 15] = "BLACK", bb
      }({}),
      rb = function(bb) {
        return bb[bb.ROTATION_1 = 0] = "ROTATION_1", bb[bb.ROTATION_2 = 1] = "ROTATION_2", bb[bb.ROTATION_3 = 2] = "ROTATION_3", bb[bb.ROTATION_4 = 3] = "ROTATION_4", bb
      }({}),
      fb = function(bb) {
        return bb[bb.KART = 0] = "KART", bb[bb.OFF_ROADER = 1] = "OFF_ROADER", bb[bb.CAR = 2] = "CAR", bb[bb.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", bb[bb.ARMORED_CAR = 4] = "ARMORED_CAR", bb[bb.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", bb[bb.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", bb[bb.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", bb
      }({});
    Yb.DEFAULT, Yb.BOAT, Vb.SPEED, Yb.GLIDER, Hb.DIAMOND, Yb.BALLOON, Sb.BLACK, Yb.SLEEPING, rb.ROTATION_4, Yb.RIDING_MOB, Yb.CAR, fb.MOONSTONE_MINING_DRILL, Yb.HOVERCRAFT;
    let mb = function(bb) {
      return bb[bb.NORMAL = 0] = "NORMAL", bb[bb.GLIDING = 1] = "GLIDING", bb[bb.FLOATING = 2] = "FLOATING", bb
    }({})
  },
  41817: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      d: () => Sb,
      h: () => Vb,
      k: () => rb
    });
    var Yb = Qb(448);
    const Vb = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Qb(740).v.map((bb => `${bb} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Yb.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      Hb = ["Obby RPG"];

    function Sb(bb) {
      const Lb = bb.indexOf("|");
      return -1 === Lb ? {
        item: bb,
        clientPredictedThrower: null
      } : {
        item: bb.slice(0, Lb),
        clientPredictedThrower: bb.slice(Lb + 1)
      }
    }
    const rb = [...Vb, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);