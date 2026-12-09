export const id = 146;
export const ids = [146];
export const modules = {
  40813: (tt, pt, ht) => {
    function Lt(tt, pt, ht, Lt) {
      return !(ht && !tt.aimable) && (!pt || tt.gun && "head" !== Lt)
    }

    function Rt(tt) {
      return Math.max(.1 * tt, 1)
    }

    function At(tt, pt) {
      return !tt && pt
    }
    ht.d(pt, {
      c: () => At,
      f: () => Rt,
      j: () => Lt
    })
  },
  40822: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      h: () => bt
    });
    let Lt = null;
    const Rt = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      At = {
        crosshairAccuracy: tt => {
          const pt = Rt.crosshairAccuracy.at(-1);
          pt ? pt.hook(tt) : Lt = tt
        },
        turnDamageIndicators: tt => {
          var pt;
          null === (pt = Rt.turnDamageIndicators.at(-1)) || void 0 === pt || pt.hook(tt)
        },
        turnSoundCues: tt => {
          var pt;
          null === (pt = Rt.turnSoundCues.at(-1)) || void 0 === pt || pt.hook(tt)
        }
      };

    function bt(tt, pt) {
      const ht = {
          hook: pt
        },
        bt = Rt[tt];
      if (bt.push(ht), "crosshairAccuracy" === tt && null !== Lt) {
        const tt = Lt;
        Lt = null, At.crosshairAccuracy(tt)
      }
      return () => {
        const tt = bt.indexOf(ht); - 1 !== tt && bt.splice(tt, 1)
      }
    }

    function Ut() {
      return At
    }
  },
  37375: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Rt
    });
    var Lt = ht(22);

    function Rt(tt, pt) {
      return tt && !pt
    }

    function At() {
      return Rt(Lt.b.get("isTouchScreen"), Lt.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  42006: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => mt,
      h: () => bt
    });
    var Lt = ht(11959),
      Rt = ht(11932),
      At = ht(432);
    const bt = {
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
      ...Ut("White"),
      ...Ut("Orange"),
      ...Ut("Magenta"),
      ...Ut("Light Blue"),
      ...Ut("Yellow"),
      ...Ut("Lime"),
      ...Ut("Pink"),
      ...Ut("Gray"),
      ...Ut("Light Gray"),
      ...Ut("Cyan"),
      ...Ut("Purple"),
      ...Ut("Blue"),
      ...Ut("Brown"),
      ...Ut("Green"),
      ...Ut("Red"),
      ...Ut("Black"),
      ...Ut("Draugr"),
      ...Ut("Skull"),
      ...Ut("Rainbow"),
      ...Gt("Sheep"),
      ...Gt("Cow"),
      ...Gt("Pig"),
      ...Gt("Horse"),
      ...Gt("Camel"),
      ...Gt("Wolf"),
      ...Gt("Deer"),
      ...Gt("Wildcat"),
      ...et("Radar"),
      ...et("Inactive Radar"),
      ...et("Active Radar"),
      ...kt("Magenta"),
      ...kt("Light Gray"),
      ...kt("Red"),
      ...kt("White"),
      ...kt("Orange"),
      ...kt("Light Blue"),
      ...kt("Yellow"),
      ...kt("Lime"),
      ...kt("Pink"),
      ...kt("Gray"),
      ...kt("Cyan"),
      ...kt("Purple"),
      ...kt("Blue"),
      ...kt("Brown"),
      ...kt("Green"),
      ...kt("Black"),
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
        const tt = "Lunite Auto Miner";
        return {
          [tt]: {
            positions: [{
              block: tt,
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
          [`${tt}|meta|rot2`]: {
            positions: [{
              block: `${tt}|meta|rot2`,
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
          [`${tt}|meta|rot3`]: {
            positions: [{
              block: `${tt}|meta|rot3`,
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
          [`${tt}|meta|rot4`]: {
            positions: [{
              block: `${tt}|meta|rot4`,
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
        const tt = {
            1: tt => ({
              x: 0,
              z: tt
            }),
            2: tt => ({
              x: tt,
              z: 0
            }),
            3: tt => ({
              x: 0,
              z: -tt
            }),
            4: tt => ({
              x: -tt,
              z: 0
            })
          },
          pt = {};
        for (let ht = 1; ht <= 4; ht++) {
          const Rt = 1 === ht ? "" : `|meta|rot${ht}`;
          pt[`${Lt.d[0].block}${Rt}`] = {
            positions: Lt.d.map((pt => {
              let {
                block: Lt,
                y: At,
                z: bt
              } = pt;
              return {
                block: `${Lt}${Rt}`,
                y: At,
                ...tt[ht](bt)
              }
            }))
          }
        }
        return pt
      }(),
      ... function() {
        const tt = {};
        for (let pt = 1; pt <= Lt.r; pt++) {
          const ht = (0, Lt.jc)(pt),
            Rt = Lt.t[pt - 1],
            At = [{
              block: ht,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const tt of Lt.l)
            for (let pt = 1; pt <= Rt; pt++) {
              if ("southwest" === tt && 1 === pt) continue;
              const {
                x: ht,
                z: Rt
              } = Lt.p[tt];
              At.push({
                block: (0, Lt.hc)(tt, pt),
                x: ht,
                y: pt - 1,
                z: Rt
              })
            }
          tt[ht] = {
            positions: At
          }
        }
        return tt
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

    function Ut(tt) {
      return {
        [`${tt} Banner`]: {
          positions: [{
            block: `${tt} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${tt} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${tt} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${tt} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function Gt(tt) {
      const pt = (0, At.lc)(tt);
      return {
        [pt]: {
          positions: [{
            block: pt,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pt} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pt} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${pt} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${pt}|meta|rot2`]: {
          positions: [{
            block: `${pt}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pt} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pt} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${pt} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${pt}|meta|rot3`]: {
          positions: [{
            block: `${pt}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pt} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pt} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${pt} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${pt}|meta|rot4`]: {
          positions: [{
            block: `${pt}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pt} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pt} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${pt} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function et(tt) {
      const pt = `_${tt} Back`,
        ht = `_${tt} Dish`;
      return {
        [tt]: {
          positions: [{
            block: tt,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: pt,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: ht,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${tt}|meta|rot2`]: {
          positions: [{
            block: `${tt}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${pt}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${ht}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${tt}|meta|rot3`]: {
          positions: [{
            block: `${tt}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${pt}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${ht}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${tt}|meta|rot4`]: {
          positions: [{
            block: `${tt}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${pt}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${ht}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function kt(tt) {
      const pt = `Small ${tt} Pod`;
      return {
        [pt]: {
          positions: [{
            block: pt,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${tt} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${tt} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const Tt in bt) {
      for (const tt of bt[Tt].positions)
        if (tt.id = Rt.g[tt.block].id, Tt === tt.block && (0 !== tt.x || 0 !== tt.y || 0 !== tt.z)) throw new Error(`Multiblock "${Tt}" has main block "${tt.block}" at non-origin position (${tt.x}, ${tt.y}, ${tt.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      bt[Rt.g[Tt].id] = bt[Tt]
    }
    const mt = {};
    for (const Tt in bt)
      for (const {
          block: tt,
          x: pt,
          y: ht,
          z: Lt
        }
        of bt[Tt].positions) {
        const At = {
          mainMultiblock: Tt,
          compX: pt,
          compY: ht,
          compZ: Lt
        };
        mt[tt] = At, mt[Rt.g[tt].id] = At
      }
  },
  42432: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => Ut
    });
    var Lt = ht(11932),
      Rt = ht(11987),
      At = ht(11991);
    const bt = Rt.s.map((tt => {
      let {
        dx: pt,
        dz: ht
      } = tt;
      return [pt, 0, ht]
    }));

    function Ut(tt) {
      const pt = Lt.g[tt];
      return !!pt && tt !== Lt.b && !pt.model && !pt.sO && !1 !== pt.solid && !pt.jK
    }
    class Gt {
      constructor(tt) {
        this.model = tt, this.reshapeOffsets = [...bt, [0, -1, 0]]
      }
      handles(tt) {
        const pt = Lt.g[tt];
        return (null === pt || void 0 === pt ? void 0 : pt.model) === this.model && void 0 !== pt.attachedTop
      }
      affects(tt) {
        return this.handles(tt) || Ut(tt) || (0, At.t)(Lt.g[tt])
      }
      shape(tt, pt, ht, bt, Gt) {
        let et = this.handles(tt(pt, ht + 1, bt)) ? Rt.h : 0;
        return Rt.s.forEach(((Gt, kt) => {
          let {
            dx: mt,
            dz: Tt
          } = Gt;
          const Ot = tt(pt + mt, ht, bt + Tt);
          (this.handles(Ot) || Ut(Ot) || function(tt, pt) {
            const ht = Lt.g[tt];
            return (0, At.t)(ht) && (0, At.o)(ht.meta.rot) === (0 !== Rt.s[pt].dx)
          }(Ot, kt)) && (et |= 1 << kt)
        })), (0, Lt.h)((0, Rt.k)(Lt.g[Gt].meta.rootName, et))
      }
    }
  },
  42209: (tt, pt, ht) => {
    function Lt(tt, pt) {
      var ht;
      pt || (pt = {});
      const Lt = null !== (ht = pt.customAttributes) && void 0 !== ht ? ht : {};
      var Rt, At, bt;
      "Gun" === (null === tt || void 0 === tt ? void 0 : tt.type) && (Lt.shotsLeft = null !== (Rt = null !== (At = Lt.shotsLeft) && void 0 !== At ? At : null === (bt = Lt.gunStats) || void 0 === bt ? void 0 : bt.clipSize) && void 0 !== Rt ? Rt : tt.clipSize);
      if (Lt.enchantmentTier && (Lt.enchantmentTier = Lt.enchantmentTier.toString()), Lt.enchantments)
        for (const mt in Lt.enchantments) {
          const tt = Lt.enchantments[mt];
          if ("number" !== typeof tt) {
            const pt = parseInt(tt);
            isNaN(pt) || pt < 0 ? Lt.enchantments[mt] = void 0 : Lt.enchantments[mt] = pt > 1e9 ? 1e9 : pt
          }
        }
      if (Lt.enchantmentData)
        for (const mt in Lt.enchantmentData) {
          const tt = Lt.enchantmentData[mt];
          if (!tt) continue;
          if ("object" !== typeof tt) {
            Lt.enchantmentData[mt] = void 0;
            continue
          }
          const pt = tt.icon,
            ht = tt.description;
          var Ut, Gt, et, kt;
          if ("string" !== typeof pt) Lt.enchantmentData[mt].icon = null !== (Ut = null === pt || void 0 === pt || null === (Gt = pt.toString) || void 0 === Gt ? void 0 : Gt.call(pt)) && void 0 !== Ut ? Ut : void 0;
          if ("string" !== typeof ht) Lt.enchantmentData[mt].description = null !== (et = null === ht || void 0 === ht || null === (kt = ht.toString) || void 0 === kt ? void 0 : kt.call(ht)) && void 0 !== et ? et : void 0
        }
      return pt.customAttributes = Lt, pt
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  42423: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Bt,
      g: () => it,
      j: () => Gt,
      l: () => mt,
      m: () => Dt
    });
    var Lt = ht(11932),
      Rt = ht(11969),
      At = ht(42432);
    const bt = (0, Lt.h)("Noticeboard"),
      Ut = (0, Lt.h)("Standing Noticeboard|meta|rot4|lrud");

    function Gt(tt) {
      return bt <= tt && tt <= Ut
    }
    const et = new Uint8Array(Ut - bt + 1);
    for (let Mt = bt; Mt <= Ut; Mt++) et[Mt - bt] = (0, Rt.w)(Lt.g[Mt].meta.metaStr);
    const kt = 64,
      mt = kt * kt,
      [Tt, Ot, rt, ft] = [0, 1, 2, 3];

    function Kt(tt) {
      var pt, ht;
      return "string" === typeof(null === tt || void 0 === tt || null === (pt = tt.persisted) || void 0 === pt || null === (ht = pt.shared) || void 0 === ht ? void 0 : ht.text)
    }

    function it(tt) {
      return Kt(tt) && "" !== tt.persisted.shared.text.trim()
    }

    function qt(tt, pt) {
      let [ht, , Lt] = pt;
      const [At, , bt] = Rt.A[tt][Ot];
      return ht * At + Lt * bt
    }

    function ot(tt, pt, ht) {
      return ht[1] - pt[1] || qt(tt, pt) - qt(tt, ht)
    }

    function It(tt, pt, ht, At, Ut) {
      var Gt;
      let kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt(pt[0], pt[1], pt[2]);
      if (!(et[kt - bt] & 1 << ht)) return null;
      const [mt, Tt, Ot] = Rt.A[Ut][ht], rt = [pt[0] + mt, pt[1] + Tt, pt[2] + Ot], ft = tt(rt[0], rt[1], rt[2]), Kt = null === (Gt = Lt.g[ft]) || void 0 === Gt ? void 0 : Gt.meta;
      return (null === Kt || void 0 === Kt ? void 0 : Kt.rootId) === At && Kt.rot === Ut && et[ft - bt] & 1 << (1 ^ ht) ? rt : null
    }

    function Qt(tt, pt, ht, At) {
      const bt = tt(pt, ht, At);
      if (!Gt(bt)) return null;
      const {
        rootId: Ut,
        rot: et
      } = Lt.g[bt].meta, mt = (pt, ht) => {
        let Lt = pt,
          Rt = 1;
        for (let At = It(tt, Lt, ht, Ut, et); At && Rt < kt; At = It(tt, Lt, ht, Ut, et)) Lt = At, Rt++;
        return {
          end: Lt,
          cells: Rt
        }
      }, Kt = mt(mt([pt, ht, At], Tt).end, rt).end, it = mt(Kt, Ot).cells, [qt, , ot] = Rt.A[et][Ot];
      let Qt = 1;
      tt: for (; Qt < kt; Qt++)
        for (let pt = 0; pt < it; pt++)
          if (!It(tt, [Kt[0] + qt * pt, Kt[1] - Qt + 1, Kt[2] + ot * pt], ft, Ut, et)) break tt;
      return {
        anchor: Kt,
        rootId: Ut,
        rot: et,
        width: it,
        height: Qt
      }
    }

    function Yt(tt, pt) {
      for (const ht of function(tt) {
          let {
            anchor: pt,
            rot: ht,
            width: Lt,
            height: At
          } = tt;
          const [bt, , Ut] = Rt.A[ht][Ot], Gt = [];
          for (let Rt = 0; Rt < At; Rt++)
            for (let tt = 0; tt < Lt; tt++) Gt.push([pt[0] + bt * tt, pt[1] - Rt, pt[2] + Ut * tt]);
          return Gt
        }(tt))
        if (Kt(pt(ht[0], ht[1], ht[2]))) return ht;
      return null
    }

    function Bt(tt, pt, ht, Rt, At) {
      const bt = tt(ht, Rt, At);
      if (!Gt(bt)) return null;
      const {
        rootId: Ut,
        rot: et
      } = Lt.g[bt].meta, kt = [
        [ht, Rt, At]
      ], Tt = new Set([kt[0].join()]);
      let Ot = kt[0],
        rt = null;
      for (let Lt = 0; Lt < kt.length; Lt++) {
        const ht = kt[Lt];
        if (ot(et, ht, Ot) < 0 && (Ot = ht), Kt(pt(ht[0], ht[1], ht[2]))) {
          const pt = Qt(tt, ht[0], ht[1], ht[2]);
          (!rt || ot(et, pt.anchor, rt.anchor) < 0) && (rt = pt)
        }
        for (let pt = 0; pt < 4 && kt.length < mt; pt++) {
          const Lt = It(tt, ht, pt, Ut, et);
          Lt && !Tt.has(Lt.join()) && (Tt.add(Lt.join()), kt.push(Lt))
        }
      }
      return rt ??= Qt(tt, Ot[0], Ot[1], Ot[2]), {
        cells: kt,
        topLeft: Ot,
        rect: rt,
        textCell: Yt(rt, pt)
      }
    }

    function Dt(tt, pt, ht, bt, Ut) {
      if (null !== ht && Gt(ht)) {
        const {
          rootName: tt,
          rot: pt
        } = Lt.g[ht].meta;
        if (Rt.A[pt].some((tt => {
            let [pt, ht, Lt] = tt;
            return pt === bt[0] && ht === bt[1] && Lt === bt[2]
          }))) return {
          root: tt,
          rot: pt
        }
      }
      const [et, kt] = Rt.p[Ut], mt = tt(pt[0] - et, pt[1], pt[2] - kt);
      return {
        root: (0, At.f)(mt) ? Rt.H : Rt.E,
        rot: Ut
      }
    }
  },
  41837: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Mt,
      e: () => Dt,
      m: () => Xt,
      i: () => lt,
      q: () => st,
      r: () => Ct,
      s: () => Wt,
      t: () => dt
    });
    var Lt = ht(8831),
      Rt = ht(41846),
      At = ht(432);
    const bt = {
        He: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(At.Hc.map((tt => [tt, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(At.Hc.map((tt => [tt, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Ut = {
        [Lt.e.WOOD]: {},
        [Lt.e.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Lt.e.SPEED]: {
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
      Gt = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      et = {
        He: 2.5,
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
        steering: Gt
      },
      kt = {
        ...Gt,
        gripStrength: 5,
        turnRate: 2.2
      },
      mt = {
        He: 3,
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
        steering: kt,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Tt(tt, pt) {
      return {
        ...mt,
        speedMultiplier: pt,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: tt
        },
        horizontalBounciness: 0,
        steering: {
          ...kt,
          turnRate: 1.65
        }
      }
    }
    const Ot = {
      [Lt.g.KART]: {},
      [Lt.g.OFF_ROADER]: mt,
      [Lt.g.CAR]: {
        He: 2.75,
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
          ...Gt,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((tt => [tt, .6])))
      },
      [Lt.g.GOLD_MINING_DRILL]: Tt("Gold Mining Drill", 5),
      [Lt.g.IRON_MINING_DRILL]: Tt("Iron Mining Drill", 4),
      [Lt.g.DIAMOND_MINING_DRILL]: Tt("Diamond Mining Drill", 6),
      [Lt.g.MOONSTONE_MINING_DRILL]: Tt("Moonstone Mining Drill", 7),
      [Lt.g.ARMORED_CAR]: {
        He: 4.5,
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
          ...Gt,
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

    function rt(tt) {
      return {
        model: "cameraDirection",
        maxSpeed: tt,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const ft = {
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
          activeMovementType: Lt.l.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: rt(13)
      },
      Kt = {
        [Lt.h.WOOD]: {},
        [Lt.h.IRON]: {
          airborneMovement: rt(17)
        },
        [Lt.h.GOLD]: {
          airborneMovement: rt(21)
        },
        [Lt.h.DIAMOND]: {
          airborneMovement: rt(25)
        }
      },
      it = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...ot("Red"),
        airborneMode: {
          activeMovementType: Lt.l.FLOATING,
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
      qt = {
        [Lt.b.YELLOW]: ot("Yellow"),
        [Lt.b.WHITE]: ot("White"),
        [Lt.b.RED]: ot("Red"),
        [Lt.b.PURPLE]: ot("Purple"),
        [Lt.b.PINK]: ot("Pink"),
        [Lt.b.ORANGE]: ot("Orange"),
        [Lt.b.MAGENTA]: ot("Magenta"),
        [Lt.b.LIME]: ot("Lime"),
        [Lt.b.LIGHT_GRAY]: ot("Light Gray"),
        [Lt.b.LIGHT_BLUE]: ot("Light Blue"),
        [Lt.b.GREEN]: ot("Green"),
        [Lt.b.GRAY]: ot("Gray"),
        [Lt.b.CYAN]: ot("Cyan"),
        [Lt.b.BROWN]: ot("Brown"),
        [Lt.b.BLUE]: ot("Blue"),
        [Lt.b.BLACK]: ot("Black")
      };

    function ot(tt) {
      return {
        effect: {
          name: "Floating",
          icon: `${tt} Balloon`,
          duration: 16e3
        }
      }
    }
    const It = {
      [Lt.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [Lt.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Lt.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Lt.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Qt = ht(11932),
      Yt = function(tt) {
        return tt[tt.Unset = 0] = "Unset", tt[tt.Off = 1] = "Off", tt[tt.On = 2] = "On", tt
      }(Yt || {});
    class Bt {
      constructor(tt, pt) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Rt.f,
          ...tt
        };
        const ht = {};
        for (const Rt in pt) {
          const tt = Number(Rt);
          ht[tt] = {
            ...this.baseSettings,
            ...pt[tt]
          }
        }
        this.tierSettings = {
          ...ht
        };
        const Lt = {},
          At = {};
        for (const Rt in this.baseSettings) {
          const tt = this.baseSettings[Rt];
          if ("number" !== typeof tt) continue;
          let pt = tt,
            ht = tt;
          for (const Lt in this.tierSettings) {
            const tt = this.tierSettings[Lt][Rt];
            "number" === typeof tt && (tt > ht && (ht = tt), tt < pt && (pt = tt))
          }
          Lt[Rt] = pt, At[Rt] = ht
        }
        this.minSettings = {
          ...Lt
        }, this.maxSettings = {
          ...At
        };
        const bt = this.buildTierLookups((tt => tt.speedMultiplierByBlock), Dt),
          Ut = this.buildTierLookups((tt => tt.canAutoStepByBlock), Mt);
        this.baseBlockLookups = {
          speedMultiplier: bt.base,
          canAutoStep: Ut.base
        };
        const Gt = {};
        for (const Rt in this.tierSettings) {
          const tt = Number(Rt);
          Gt[tt] = {
            speedMultiplier: bt.tiers[tt],
            canAutoStep: Ut.tiers[tt]
          }
        }
        this.tierBlockLookups = Gt
      }
      getAllSettingsForTier(tt) {
        return null === tt ? this.baseSettings : this.tierSettings[tt]
      }
      getBlockLookupsForTier(tt) {
        return null === tt ? this.baseBlockLookups : this.tierBlockLookups[tt]
      }
      getMinSetting(tt) {
        return this.minSettings[tt]
      }
      getMaxSetting(tt) {
        return this.maxSettings[tt]
      }
      buildTierLookups(tt, pt) {
        const ht = tt(this.baseSettings),
          Lt = pt(ht),
          Rt = {};
        for (const At in this.tierSettings) {
          const bt = Number(At),
            Ut = tt(this.tierSettings[bt]);
          Rt[bt] = Ut === ht ? Lt : pt(Ut)
        }
        return {
          base: Lt,
          tiers: Rt
        }
      }
    }

    function Dt(tt) {
      return (0, At.Nc)(tt) ? null : (0, At.cb)(Qt.l, (pt => {
        var ht;
        return null !== (ht = tt[(0, Qt.d)(pt)]) && void 0 !== ht ? ht : 1
      }), Float64Array)
    }

    function Mt(tt) {
      return (0, At.Nc)(tt) ? null : (0, At.cb)(Qt.l, (pt => {
        const ht = tt[(0, Qt.d)(pt)];
        return void 0 === ht ? Yt.Unset : ht ? Yt.On : Yt.Off
      }), Uint8Array)
    }

    function Ct(tt, pt, ht) {
      if (tt) {
        let ht = !1;
        for (let Lt = 0; Lt < pt.length; Lt++) {
          const Rt = tt[pt[Lt]];
          if (Rt === Yt.On) return !0;
          Rt === Yt.Off && (ht = !0)
        }
        if (ht) return !1
      }
      return ht
    }
    const jt = {
      [Lt.o.DEFAULT]: new Bt(Rt.f, {}),
      [Lt.o.BOAT]: new Bt(bt, Ut),
      [Lt.o.GLIDER]: new Bt(ft, Kt),
      [Lt.o.BALLOON]: new Bt(it, qt),
      [Lt.o.SLEEPING]: new Bt({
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
      }, It),
      [Lt.o.RIDING_MOB]: new Bt({
        He: 1,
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
      [Lt.o.CAR]: new Bt(et, Ot),
      [Lt.o.HOVERCRAFT]: new Bt({
        He: .5,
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

    function lt(tt) {
      return jt[tt]
    }

    function Xt(tt, pt) {
      return jt[tt].getAllSettingsForTier(pt)
    }

    function* st() {
      for (const tt in jt) {
        const pt = Number(tt);
        yield pt
      }
    }

    function dt(tt, pt, ht) {
      const Lt = pt ? tt.fluidSpeedMultiplier : ht ? tt.landSpeedMultiplier : tt.airSpeedMultiplier;
      return tt.speedMultiplier * Lt
    }

    function Wt(tt, pt, ht) {
      return null !== tt.fixedHeading ? tt.fixedHeading : tt.steering ? pt : ht
    }
  },
  41855: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(441),
      Rt = ht.n(Lt),
      At = ht(2345);
    let bt;
    var Ut, Gt, et, kt, mt, Tt, Ot, rt, ft;
    const Kt = [1, 154, 0, "h", 233, "g", 5, 6, 57, 8, 255, "length", "b", 2, "d", 187, "e", "undefined", 222, 63, "fromCodePoint", 7, 12, "push", "c", void 0, 73, 3, 161, 125, 130, "a", 9, 91, 205, 8191, 88, 13, 14, 4, 21, 126, 127, 128, 44, 200, 102, 211, 47, 18, 184, "f", 203, 134, 53, 146, 147, 148, null, 142, 143, 144, 145, 149, 150, 151, 138, 139, 140, 141, 157, 158, 186, "i", 113, 56, "gr", 170, 173, 168, 245, 84, 58, 10, 174, 95, 74, 111, !1, 103, !0, 66, 178, 24, 49, "on"];

    function it(...tt) {
      return tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17] ? Ut[tt[Kt[2]]] = function(...tt) {
        for (lt(tt[Kt[11]] = Kt[0], tt[Kt[0]] = '3AOfTMqXBQRCeanNLir~x@pD,c$!5gv`#1/>YEF){"z94s0lU2(KGV}udbhZ+Pm?&jo;[7.HW=|y<8*IJw^%_St6]k:', tt[-Kt[1]] = "" + (tt[Kt[2]] || ""), tt[Kt[1]] = tt[-Kt[1]].length, tt[-Kt[8]] = [], tt[Kt[6]] = Kt[2], tt[Kt[7]] = Kt[2], tt[Kt[5]] = -Kt[0]), tt[Kt[3]] = Kt[2]; tt[Kt[3]] < tt[Kt[1]]; tt[Kt[3]]++)
          if (tt[-Kt[4]] = tt[Kt[0]].indexOf(tt[-Kt[1]][tt[Kt[3]]]), tt[-Kt[4]] !== -Kt[0])
            if (tt[Kt[5]] < Kt[2]) tt[Kt[5]] = tt[-Kt[4]];
            else {
              lt(tt[Kt[5]] += tt[-Kt[4]] * Kt[33], tt[Kt[6]] |= tt[Kt[5]] << tt[Kt[7]], tt[Kt[7]] += (tt[Kt[5]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
              do {
                lt(tt[-Kt[8]].push(tt[Kt[6]] & Kt[10]), tt[Kt[6]] >>= Kt[9], tt[Kt[7]] -= Kt[9])
              } while (tt[Kt[7]] > Kt[21]);
              tt[Kt[5]] = -Kt[0]
            } return tt[Kt[5]] > -Kt[0] && tt[-Kt[8]].push((tt[Kt[6]] | tt[Kt[5]] << tt[Kt[7]]) & Kt[10]), qt(tt[-Kt[8]])
      }(Gt[tt[Kt[2]]]) : Ut[tt[Kt[2]]]
    }

    function qt(...tt) {
      return tt[Kt[11]] = Kt[0], typeof kt !== Kt[17] && kt ? (new kt).decode(new mt(tt[Kt[2]])) : typeof Tt !== Kt[17] && Tt ? Tt.from(tt[Kt[2]]).toString("utf-8") : ft(tt[Kt[2]])
    }

    function ot() {}
    lt(Ut = {}, Gt = ['9EdQYSZ>{i%VkU")#e*X?0.r5n', '8mMutH|rw?3l}agiKK/#!ZqBDaD<[WD>yd_(<Y6"Qh/o`^#Ye[=q', "a{62Db$tHax77+q", "+}[gMU5rJr@W1LN$uZLvP_3,=ismw+@{S3", "C[)}cZSglNOy%n_!`+,=Qw>aBRWc!F2)bHy$?0`gmB:w+f{ra0V<2[%gnr", "hs:B|YuXM}m5l.oElQ}GD(Lh_QcqzE.,nEnupGTvCiS._T~5Fi`5p", "!Q2}rwf?<dl=df", "$N[V*UT,+C3x`O", ">K7<rFg~LN~vHh5>&=VX", ">fv<l?e,$n6;dNC~O99gRtqv5@uT*cr!.QygA+k>f", "x}C#9>)l<nNDIFf9YQmu_sRBv@2Z}aV5ux{v67x0[ak;9H+vf}&Q~", '@K/KK^Qa^}k&X$FFzef#z2+rdj}T>n$D}}T`Rmq,#N"JAPZza+`vp*3', 'ubCW5HYhamrUF2Ai`qfWqw{,M~C[|cD/8mcW%ZXcK~hZ,ly$Eg|K"2Q"t~', '%q}G8U3Y]iP5sLOY&{7X>S#eu&UZTf+",9LQCmzOziW=llD"Ob%M@7x0`+H#A', "AQ`2Cm)7KQ", "ImQ*NFXXN@bcefL)_jU!2)GviNS#ET@5$D#vXISA", '(qKgqYor(}ooYf+")gO', "$x`QCw,t|mTOJ!Tv4{gXE>G{#e.8_Ne)Xr}`,%=?INs<S7/vpA", "*d0T77lXenvjkY]>x|O", "~?{2o_t0.~qISc+YQEfWJbllib/I3", '"{yB})Br?BbCuhS!Sz2qI|wKEas<xL.F', 'VjN1u8{r5m_+;nd"gQc}|w`bn@e/GN!z#Et<.u<{kx', "0mmTI(KSRmKXP+F,x+.`F^7A", "7}cvsKLB~buJFn;itZQ!i", ":sNQGhSgzx~vLlU${eKV92sa4ndCjT@>jK;(>l:[7~y0A", 'DDIQVE6XIe"mYfB~<[v5u^r,^eG', "Fx5|n|4,`@8JMPor%/vTs83", "@gRWQmtG;}uZWN$>1QX<i", "=`,*,lSSMa", 'cN:K"}AVm?caYf7`}HT`$<)~3r:&%$hzn+%#U^dG3+Xl5!WF#KAvqIOJT', ']zCW{>lyfQ]wynXE1qF<>>&qnN07PWh"4j*QjIp&yi)mG%@5bmPT/PvO', "ym,Kn(r,UQDm<N6g{Hd}[I@aBabdNF.,Sz=}X|y7$mqjA", "[}Z8*7rJ}h[N.wV!$QfM[|1l8Z<CV+.EZ/c}7uDVq", '"j7X[W[eWx&Tt2}"nEBQV)ZlRm/,e)J!P{,=5', "T[gT_*$Yq", "CgtHMu,B9Ci7t.[`SU;gr7<|yjqlUNI))m5XjwqG2}&CNO", "P/7ux(rY(bDKNFp/@en<x%x,km==j7>cr$f", "T9`<e%/YhmbJ!n<F)$m<{>DgFafI7aB", 'u{!8P8?at~+rf./rv/58M7%"9xm2pws)b/}59?QXf', '"e629PR0AQ9Uf(d/SzFT!*Ib=jgG%O[vJ.05.W5esZH5y$ZiSUTu1[J/f', '.jQva7jA=n|A"Lec&UQ#+Ko|&eo#Y%qc=EI2.UmvgZMa0aG!XD[Mn', '{[KgtH.r1Q3x>n,5sewKXY#e,i=gdNV5M?X}g=w"<n#G5!AzeDfM{?o,1?MIA', 'zb;VxG6>fQ#<$^")hx8`xH2aN?uJo2{~S.*T.||vPZ]YDnl{L$jq', "C[.GpSQV^NZJFO", "<K%$|72>>e5`+f", "Xg/WYJT&Kbf}`$?EymTud+XVvo$jpPQ`N9AqwbUtwbpjWNw{O9tGT/J{6xY", "+5qu.m6bV}(7PUH`dKS`GW^h$nu.%lB", "@xmT$S2l/+;C2We", "{|B*9>q0mBK5V+5Dhm@u2K#J]hrU>h;i3o!#TtSiIVniPUOE(`tX3|3Bo~$", "5Hp2;|IaM&%rG!)~VDQq/=~>zx`xhPCF", "E+05bVja^?Q}mw!i65?TI<,GN@j=#LQ`50}G|UKA_aHAQ_[v3}Pu@HY&3r2", 'UeT(p(uDQnj@#f"~nH.G_s.hU@t?IO1,L0Dqp', "|`@|n(Wv/~>W3NaFv[f", "Mbs|bVQXkizn+%kD6mjB_%1X0r3[NZ!DoU8T", "AoS<P/Rr3N!", '"i?5G8FGA+YX`F1DVQ5R([3,0?(dA', "^sQ!+V@l2e1", "X?cK/*Fegn6gJNv,fT_$3+:|2?h", "MHbBnYIan?WC`n?YNrrKe<E~mCTy.n&Y>g[8%H&0>e", "u{g|F^8?!iBh9FB", "G$<$3hGhWhN!cLp{FQXGe", '`}_`gZy"ibqldZcg@[;B!', "7K#}PKHgf+y0)h=)ON1K{llAynaD!^1Y>$l<@", "!9I=1G$Y>}?=Van!_x(!x<%bio3E)$?Y}D[V1Z^J@~s,OML)U3", "{}j#>*ug)hKd)nHFuxgRh_uS1Q+CvEzcp|2q", "RH?5]*6AU@i^]HhYcx;#nFo08BhJFhX`:zyg6FjA", 'r#R#P/[h{xV5=WDgK}W=V^7"4dqPtwi{aH$gj_$,|x=5]f', "/9O!j_`l>}^V<N6>DjjKO+hvvNDxB)XrZmn1b_aXJ?RE[Nl$<EAKE=3", "<DC#CF4vyn|2)$|FWqryks&r0BTyF^#zFx3Q", "!{(!jY#O", '6.T(KEBvZn2dx!vzW`.H9yi"9iDmGf1r_UU2^1Ib{aeuBf', "jU)TJu2l??XQt7P>+xU2Awn,M", '`+"qq(4raZR/oan)jqa`>yhvVh=BVTX,4by||U7D<j^CA', "?[}`uIAysV/", 'Yq:Kx(!"<d972UR$2E>W>JSAXR*2$2L{%EPRqISgda', "Sq6=D(|h|iaW%>N$h{b}=mLO", "32rKB/n,r}6gaL0{Fg#Q3_V?+n%(~FtpJ=Uq", 'hx!#:byg4i,UUfPzED_g$*6"%}m5CnWFmU}GWY1?5mJ2&f{c"Ez!^bNXyCu', "C?EX0[,&sCDKA", "4H}5yb@g1rb=Z^3,R998_(jaancKA", 'GQq<N<c~q~>`C^@>1}1#=75e@h9``(]LlK2B%Fjgw}Lj+f%"', "@xZVYd]{l?3[MYf9J`98nY/O", '$0nX%F7"ONF`qMYvNA', "!j$K(.#rRuY<jcy)Nr2}dWL06a?o)$PihmogM+cg5i@qu^x5", "g{r#gl1~`rXx/ax!tsv`Y{K>|mYWaLa$d[P``}<h3N", "y[hV]%N7Oe,fkU5vQT<$i<@XN+2``nB~uQu5^w2ST}S.A", "vbr#VEl~uaQ}J%l)V}yM1*Orr}Tx5%mgrA", "9Eo#QwwA", "5|&=a7K>;~h#4Z8~=E&q`SXa9db#V+R$Vs%VXtVSqR{n2WB", 'MQv<dK6AY~~IWTug,#*XhVZ"=iZ>ln({p0<`Bt4O', '~}LKWw3Y&QeWWNI)wUTgUd:,:ifIGZ%!`QXQ[VN"IBBy<H[Fu3', '@HGV:1MXvrDK`$S"=fDQ', "IEQyQ7Q?CZ6.TH[vN0}T`}&0yj&G$M#E#K]}j0BBCZW8n^1i", ',{U=z.ki(+)uU%"~pgm<sdmvUQL[lZt5"qR!NFD",x', "O?kK+.a~|ix`m2J!?qLqUK_{4B==.wFE/{fMHwoq>eAy4L`vU}vT+./O?+V", ">fb}77u>x~[=m.oE3?O", '=ZKW/SD"(~trwTaxU/i*xG.,PZ`fbL`DmxPu=7({9Ci,B!ug<C#qU[3', "yDZ#_Z.|g@)XQ_XcoQ7R,<|ryZsmtc?gc{2q}^3", "$D`2d^9?O}(", '}j|80^^eydAOUl:g=j+|kGSAS&,q?Fnx?{Bq[W&,"m#G/ajr', ".s4ufmk7Ci}.5W=cR|T(p", "tcqujw(O", "FghB@GWqL@H8DO", "E$N1D7G{<i4", '$x6Gau%SAbfytwd5$[%V5{@"LQE<YW#rC07<@HQV%eC/0a/DTb(B#lUtIN', "zxJQH(3r.~vi+%[,Yqv<;V4OLb/mbWY,lj#K87*{#rD^_lN)vA", "Id@GNwV?o}CU}c#gKEuQG)p&oe7N;FOE`qauomhv2}*+kY[,o=)5~", "zDq`)>ZlWiALCFqEF[P|/24vCxTKA+kDL+7HC(mr5n4TA", "h[IT#>+Oxa|B#ZV5&UoV}EvGIe7coc`zDgA*5", 'M+C8|(M"K}6Y)O', "VbvX,ZBvio<+d!Ziyj_MXt7b4C>", 's[z!i7Qwdh:.~%S>yiM("[ISq', '}qx8r*Z"PZS;cL=cyq>g30&hKQwpUN,g5A', "Xg0G$SO&o}+?)nWc5A", "b$;8n<OrM", "K{&qP8#|`N!UBN%/I5I5|+o0Cneu&N8)iK>#7Ufc~})<#L5gIx~8Q7aA", '"x98oU*e^~5/hwjENei}dK#JhnxU$EjEa2>8Yd2azn4', "6smG]b9>#+yAoEjDAo]2|bSbiN6rkJcD~}0Q7|ZA", 'diH20ED"cxAQxlf`pNdqk=%AGaDa]NU{Te2!L%t{??r7^$D"djjq', 'vbGuau|e{h+?gThDPZGgS1"aHx+deN3r3|7R}dRhi+5', 'lxL*%(">s@Y<lnCx0/PRNw<h]a', "$|MuGE<0jQ]YX^/Y8sw#u/4rT", "Ei*`d.+,M", "tfAK~7qv<dSbgTAr#/yM5%|qFa5x[%3z<x2q7|<ePn0Gu^I)Y[Qy&I~~ZC", "D#n<d02A", "oKF`8wxO", '"%VHy{z0', "U^:T~,p0", "A[@9", "]4:9OM=", "A^hQ", "gLG]M%Od", "{h}[QT|N", "5V*%AHff", "U,V]NRC", "oL+B*Uad", "<L:G{2ad", "LLuB", "oL64;.Od", "vL)UaUgd", "m_64tKsd", "P5J4g", "oL64aUgd", "m_+B<|Jd", "Or81P2od", "|m8PPKOd", "RESP&4od", "7E2U4ygd", "G_4%W6,d", "zr:G!|gd", "Ph2UN4xb", "9ZZPH", "XL+B", "uL6%F", "r5zPX", 'Gw"E+s>d', "SNf]H", "zrEP([*d", "P]E1X2C", "zrEPHK`X7F", "PNa4^KSFU#", "M=E1L%Fy:", "zrEPHK<d", "m_8PtU5b", "G_TPA|wd", "Xh2UN4C", "^${Av=mt", "!$cY", "xwue", "3_7V", "Lsue", "xwdVa", "tG<V", "(bMY", ")NT1", "{LJ4Kyrd", "i7ET8F,n", "bkqB>9`d", "<aRUyyad", "T]}1", "?rf]", "75EP?6,d", "S%}1", "<5}P.UJd", "5hf(5|*d", "&7gB|ygd", '",R)A|C', "PhCw0>tb", "u5K?)2xj5#&D7kQQXh*]KK9~xYFEena", "S+U62qw||/y", "q?,xz8^<", "f`p%V%[<", "q?<%rW6<", "<5}P>n_d", "ljhX", "3My.gIFH", "R[B@KE1d", "OD3c3vYd", "=*h{T4Jy", '@^%]t"IH', "Fi*6ZUY", "sG0D`&|,", "!vh}y{w,", "YwY/&Ix,", 'Wj"X/tO', "]LYjIK^:", '&"@k*', "[E2U4ygd", "<5}PT4ld"]), lt(et = function(...tt) {
      lt(tt[Kt[11]] = Kt[2], tt[Kt[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], tt[Kt[12]] = Kt[25], tt[Kt[13]] = []);
      try {
        lt(tt[Kt[12]] = Object, tt[Kt[13]][Kt[23]]("".__proto__.constructor.name))
      } catch (Gt) {}
      tt: for (tt[Kt[14]] = Kt[2]; tt[Kt[14]] < tt[Kt[15]][Kt[11]]; tt[Kt[14]]++) try {
        for (tt[Kt[12]] = tt[Kt[15]][tt[Kt[14]]](), tt[Kt[16]] = Kt[2]; tt[Kt[16]] < tt[Kt[13]][Kt[11]]; tt[Kt[16]]++)
          if (typeof tt[Kt[12]][tt[Kt[13]][tt[Kt[16]]]] === Kt[17]) continue tt;
        return tt[Kt[12]]
      } catch (Gt) {}
      return tt[Kt[12]] || this
    }() || {}, kt = et.TextDecoder, mt = et.Uint8Array, Tt = et.Um, Ot = et.String || String, rt = et.Array || Array, ft = function(...tt) {
      return lt(tt[Kt[11]] = Kt[2], tt[Kt[12]] = new rt(Kt[43]), tt[Kt[24]] = Ot[Kt[20]] || Ot.fromCharCode, tt[-Kt[18]] = []),
        function(pt) {
          var ht, Lt, Rt, At;
          for (lt(Lt = void 0, Rt = pt[Kt[11]], tt[-Kt[18]][Kt[11]] = Kt[2]), At = Kt[2]; At < Rt;) lt(Lt = pt[At++], Lt <= Kt[42] ? ht = Lt : Lt <= 223 ? ht = (31 & Lt) << Kt[7] | pt[At++] & Kt[19] : Lt <= 239 ? ht = (15 & Lt) << Kt[22] | (pt[At++] & Kt[19]) << Kt[7] | pt[At++] & Kt[19] : Ot[Kt[20]] ? ht = (Lt & Kt[21]) << Kt[49] | (pt[At++] & Kt[19]) << Kt[22] | (pt[At++] & Kt[19]) << Kt[7] | pt[At++] & Kt[19] : (ht = Kt[19], At += Kt[27]), tt[-Kt[18]][Kt[23]](tt[Kt[12]][ht] || (tt[Kt[12]][ht] = tt[Kt[24]](ht))));
          return tt[-Kt[18]].join("")
        }
    }()), it(124) in ot && function(...tt) {
      tt[Kt[11]] = Kt[2];
      const pt = require("big-integer");
      lt(tt[Kt[28]] = class {
        static randomPrime(...tt) {
          tt[Kt[11]] = Kt[0];
          const ht = pt.one.shiftLeft(tt[Kt[2]] - Kt[0]),
            Lt = pt.one.shiftLeft(tt[Kt[2]]).prev();
          for (; Kt[90];) {
            let tt = pt.randBetween(ht, Lt);
            if (tt.isProbablePrime(256)) return tt
          }
        }
        static generate(...tt) {
          tt[Kt[11]] = Kt[0];
          const ht = pt(65537);
          let Lt, Rt;
          tt[-Kt[26]] = Kt[25];
          do {
            lt(Lt = this.randomPrime(tt[Kt[2]] / Kt[13]), Rt = this.randomPrime(tt[Kt[2]] / Kt[13]), tt[-Kt[26]] = pt.lcm(Lt.prev(), Rt.prev()))
          } while (pt.gcd(ht, tt[-Kt[26]]).notEquals(Kt[0]) || Lt.minus(Rt).abs().shiftRight(tt[Kt[2]] / Kt[13] - 100).isZero());
          return {
            e: ht,
            n: Lt.multiply(Rt),
            d: ht.modInv(tt[-Kt[26]])
          }
        }
        static encrypt(...tt) {
          return tt[Kt[11]] = Kt[27], pt(tt[Kt[2]]).modPow(tt[Kt[13]], tt[Kt[0]])
        }
        static decrypt(...tt) {
          return tt[Kt[11]] = Kt[27], pt(tt[Kt[2]]).modPow(tt[Kt[0]], tt[Kt[13]])
        }
        static encode(...tt) {
          tt[Kt[11]] = Kt[0];
          const ht = tt[Kt[2]].split("").map((tt => tt.charCodeAt())).join("");
          return pt(ht)
        }
        static decode(...tt) {
          tt[Kt[11]] = Kt[0];
          const pt = tt[Kt[2]].toString();
          tt[Kt[0]] = "";
          for (let ht = Kt[2]; ht < pt.length; ht += Kt[13]) {
            let Lt = Number(pt.substr(ht, Kt[13]));
            Lt <= 30 ? (tt[Kt[0]] += String.fromCharCode(Number(pt.substr(ht, Kt[27]))), ht++) : tt[Kt[0]] += String.fromCharCode(Lt)
          }
          return tt[Kt[0]]
        }
      }, module.exports = tt[Kt[28]])
    }();
    const It = Rt()[it(Kt[29])](),
      Qt = Rt()[it(Kt[29])](),
      Yt = Rt()[it(Kt[29])](),
      Bt = Rt()[it(Kt[29])](),
      Dt = Rt()[it(Kt[29])](),
      Mt = Rt()[it(Kt[29])](),
      Ct = Rt()[it(Kt[29])](),
      jt = (...tt) => {
        function pt(...tt) {
          return tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17] ? Ut[tt[Kt[2]]] = function(...tt) {
            for (lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = '=80GXcvH94Q(.#|jzl"ethRqxb;A&%O?TIpfKU$d26s^)V5~1W_:ynrBFC3E!*`w]kDo,/JM{}[mau7+>ZS@LYPg<Ni', tt[Kt[12]] = "" + (tt[Kt[2]] || ""), tt[Kt[27]] = tt[Kt[12]].length, tt[Kt[14]] = [], tt[Kt[34]] = Kt[2], tt[Kt[7]] = Kt[2], tt[Kt[5]] = -Kt[0]), tt[Kt[30]] = Kt[2]; tt[Kt[30]] < tt[Kt[27]]; tt[Kt[30]]++)
              if (tt[Kt[32]] = tt[Kt[31]].indexOf(tt[Kt[12]][tt[Kt[30]]]), tt[Kt[32]] !== -Kt[0])
                if (tt[Kt[5]] < Kt[2]) tt[Kt[5]] = tt[Kt[32]];
                else {
                  lt(tt[Kt[5]] += tt[Kt[32]] * Kt[33], tt[Kt[34]] |= tt[Kt[5]] << tt[Kt[7]], tt[Kt[7]] += (tt[Kt[5]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                  do {
                    lt(tt[Kt[14]].push(tt[Kt[34]] & Kt[10]), tt[Kt[34]] >>= Kt[9], tt[Kt[7]] -= Kt[9])
                  } while (tt[Kt[7]] > Kt[21]);
                  tt[Kt[5]] = -Kt[0]
                } return tt[Kt[5]] > -Kt[0] && tt[Kt[14]].push((tt[Kt[34]] | tt[Kt[5]] << tt[Kt[7]]) & Kt[10]), qt(tt[Kt[14]])
          }(Gt[tt[Kt[2]]]) : Ut[tt[Kt[2]]]
        }
        tt[Kt[11]] = Kt[27], pt(Kt[41]) + "y" in ot && function(...tt) {
          lt(tt[Kt[11]] = Kt[2], tt[Kt[31]] = function(...tt) {
            for (lt(tt[Kt[11]] = Kt[0], tt[Kt[40]] = tt[Kt[2]].length, tt[Kt[12]] = [], tt[Kt[27]] = Kt[2]), tt[Kt[39]] = Kt[2]; tt[Kt[39]] < tt[Kt[40]]; tt[Kt[39]]++) tt[Kt[12]].push(tt[Kt[39]] !== Kt[2] && tt[Kt[2]][tt[Kt[39]]] > tt[Kt[2]][tt[Kt[39]] - Kt[0]] ? tt[Kt[12]][tt[Kt[39]] - Kt[0]] + Kt[0] : Kt[0]);
            for (tt[Kt[41]] = tt[Kt[40]] - Kt[0]; tt[Kt[41]] >= Kt[2]; tt[Kt[41]]--) tt[Kt[41]] !== tt[Kt[40]] - Kt[0] && tt[Kt[2]][tt[Kt[41]]] > tt[Kt[2]][tt[Kt[41]] + Kt[0]] && (tt[Kt[12]][tt[Kt[41]]] = Math.max(tt[Kt[12]][tt[Kt[41]]], tt[Kt[12]][tt[Kt[41]] + Kt[0]] + Kt[0])), tt[Kt[27]] += tt[Kt[12]][tt[Kt[41]]];
            return tt[Kt[27]]
          }, console.log(tt[Kt[31]]))
        }();
        const ht = Mt;
        return Rt()[pt(Kt[42]) + pt(Kt[43])](ht, tt[Kt[13]]), Rt()[pt(129)](tt[Kt[2]], ht, Rt()[pt(Kt[30])](ht, tt[Kt[0]]))
      };

    function lt() {
      lt = function() {}
    }
    bt = (...tt) => {
      function pt(tt) {
        return typeof Ut[tt] === Kt[17] ? Ut[tt] = function(...tt) {
          for (lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = 'CbdZku:j1]B3aMvL*#oFJ+^{lHrSg;X)P!,z<7OQ_Ae5Wm>?`nsEDqwGIhcTNi&=fY086[R2V(%xU4Kp|y9}/.~$@t"', tt[Kt[13]] = "" + (tt[Kt[2]] || ""), tt[-Kt[45]] = tt[Kt[13]].length, tt[Kt[39]] = [], tt[-Kt[46]] = Kt[2], tt[-Kt[47]] = Kt[2], tt[Kt[5]] = -Kt[0]), tt[-Kt[44]] = Kt[2]; tt[-Kt[44]] < tt[-Kt[45]]; tt[-Kt[44]]++)
            if (tt[Kt[32]] = tt[Kt[31]].indexOf(tt[Kt[13]][tt[-Kt[44]]]), tt[Kt[32]] !== -Kt[0])
              if (tt[Kt[5]] < Kt[2]) tt[Kt[5]] = tt[Kt[32]];
              else {
                lt(tt[Kt[5]] += tt[Kt[32]] * Kt[33], tt[-Kt[46]] |= tt[Kt[5]] << tt[-Kt[47]], tt[-Kt[47]] += (tt[Kt[5]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                do {
                  lt(tt[Kt[39]].push(tt[-Kt[46]] & Kt[10]), tt[-Kt[46]] >>= Kt[9], tt[-Kt[47]] -= Kt[9])
                } while (tt[-Kt[47]] > Kt[21]);
                tt[Kt[5]] = -Kt[0]
              } return tt[Kt[5]] > -Kt[0] && tt[Kt[39]].push((tt[-Kt[46]] | tt[Kt[5]] << tt[-Kt[47]]) & Kt[10]), qt(tt[Kt[39]])
        }(Gt[tt]) : Ut[tt]
      }
      tt[Kt[11]] = Kt[9], pt(131) + "1" in ot && function(...tt) {
        function pt(...tt) {
          for (lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = 'PfNWcB=w6V^,D9}v7"|btxG`r8z.CK+Q%Zk!4;ih3Fu0y25(E[$mYpUA&Rda)@>SL#q*~lHTgMO]IXnJ/{esj:?_1o<', tt[Kt[48]] = "" + (tt[Kt[2]] || ""), tt[Kt[27]] = tt[Kt[48]].length, tt[Kt[52]] = [], tt[Kt[16]] = Kt[2], tt[Kt[51]] = Kt[2], tt[Kt[50]] = -Kt[0]), tt[Kt[49]] = Kt[2]; tt[Kt[49]] < tt[Kt[27]]; tt[Kt[49]]++)
            if (tt[Kt[32]] = tt[Kt[31]].indexOf(tt[Kt[48]][tt[Kt[49]]]), tt[Kt[32]] !== -Kt[0])
              if (tt[Kt[50]] < Kt[2]) tt[Kt[50]] = tt[Kt[32]];
              else {
                lt(tt[Kt[50]] += tt[Kt[32]] * Kt[33], tt[Kt[16]] |= tt[Kt[50]] << tt[Kt[51]], tt[Kt[51]] += (tt[Kt[50]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                do {
                  lt(tt[Kt[52]].push(tt[Kt[16]] & Kt[10]), tt[Kt[16]] >>= Kt[9], tt[Kt[51]] -= Kt[9])
                } while (tt[Kt[51]] > Kt[21]);
                tt[Kt[50]] = -Kt[0]
              } return tt[Kt[50]] > -Kt[0] && tt[Kt[52]].push((tt[Kt[16]] | tt[Kt[50]] << tt[Kt[51]]) & Kt[10]), qt(tt[Kt[52]])
        }

        function ht(...tt) {
          return tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17] ? Ut[tt[Kt[2]]] = pt(Gt[tt[Kt[2]]]) : Ut[tt[Kt[2]]]
        }
        tt[Kt[11]] = Kt[2];
        const Lt = require("path"),
          {
            version: Rt
          } = require("../../package"),
          {
            version: At
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: bt
          } = require("@redacted/components/package"),
          {
            sdkVersion: et
          } = require("@redacted/enterprise-plugin");
        require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Lt.resolve(__dirname, ht(132) + ht(133) + "js")
      }();
      const ht = tt[Kt[2]][pt(Kt[53])][pt(135) + pt(136) + pt(137)](tt[Kt[0]]);
      tt[-Kt[54]] = tt[Kt[2]][pt(Kt[53])][pt(Kt[66]) + pt(Kt[67]) + pt(Kt[68]) + pt(Kt[69])](ht);
      const Lt = tt[-Kt[54]] === Kt[58] ? tt[Kt[2]][pt(Kt[53])][pt(Kt[59]) + pt(Kt[60]) + pt(Kt[61]) + pt(Kt[62])](tt[Kt[0]], pt(Kt[55]) + pt(Kt[56]) + pt(Kt[57]) + Kt[16]) : tt[-Kt[54]][pt(Kt[55]) + pt(Kt[56]) + pt(Kt[57]) + Kt[16]],
        bt = tt[-Kt[54]] === Kt[58] ? tt[Kt[2]][pt(Kt[53])][pt(Kt[59]) + pt(Kt[60]) + pt(Kt[61]) + pt(Kt[62])](tt[Kt[0]], pt(Kt[63]) + pt(Kt[64]) + pt(Kt[65])) : tt[-Kt[54]][pt(Kt[63]) + pt(Kt[64]) + pt(Kt[65])];
      lt(Rt()[pt(152)](It, Kt[2], Kt[2], tt[Kt[6]]), Rt().qK(It, It, Rt()[pt(153)], tt[Kt[27]].heading), Rt()[pt(Kt[1])](Ct, tt[Kt[39]].sK), Ct[Kt[0]] = Kt[2]);
      const et = tt[Kt[13]][pt(155) + pt(156)]();
      if (lt(tt[-Kt[54]] = tt[Kt[2]][pt(Kt[53])][pt(Kt[66]) + pt(Kt[67]) + pt(Kt[68]) + pt(Kt[69])](ht), tt[Kt[12]] = tt[-Kt[54]] === Kt[58] ? tt[Kt[2]][pt(Kt[53])][pt(Kt[59]) + pt(Kt[60]) + pt(Kt[61]) + pt(Kt[62])](tt[Kt[0]], pt(Kt[70]) + pt(Kt[71])) : tt[-Kt[54]][pt(Kt[70]) + pt(Kt[71])]), !et && Rt()[Kt[76]](Ct) && (tt[-Kt[54]] === Kt[58] ? tt[Kt[2]][pt(Kt[53])][pt(Kt[59]) + pt(Kt[60]) + pt(Kt[61]) + pt(Kt[62])](tt[Kt[0]], pt(159) + pt(160) + pt(Kt[28])) : tt[-Kt[54]][pt(162) + pt(163) + pt(164) + pt(165)])) {
        function rt(...tt) {
          for (lt(tt[Kt[11]] = Kt[0], tt[Kt[0]] = 'RtXkGdrAYeVfb%yw}/p^I7zxT+s3a(g!vqo=DC0254Q_jWiL`98Bl<JPOK>c$]S|uH@[U)FE1h&M6n.m?N#*:{"Z~;,', tt[-Kt[72]] = "" + (tt[Kt[2]] || ""), tt[Kt[24]] = tt[-Kt[72]].length, tt[Kt[14]] = [], tt[-Kt[74]] = Kt[2], tt[-Kt[75]] = Kt[2], tt[Kt[21]] = -Kt[0]), tt[Kt[3]] = Kt[2]; tt[Kt[3]] < tt[Kt[24]]; tt[Kt[3]]++)
            if (tt[Kt[73]] = tt[Kt[0]].indexOf(tt[-Kt[72]][tt[Kt[3]]]), tt[Kt[73]] !== -Kt[0])
              if (tt[Kt[21]] < Kt[2]) tt[Kt[21]] = tt[Kt[73]];
              else {
                lt(tt[Kt[21]] += tt[Kt[73]] * Kt[33], tt[-Kt[74]] |= tt[Kt[21]] << tt[-Kt[75]], tt[-Kt[75]] += (tt[Kt[21]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                do {
                  lt(tt[Kt[14]].push(tt[-Kt[74]] & Kt[10]), tt[-Kt[74]] >>= Kt[9], tt[-Kt[75]] -= Kt[9])
                } while (tt[-Kt[75]] > Kt[21]);
                tt[Kt[21]] = -Kt[0]
              } return tt[Kt[21]] > -Kt[0] && tt[Kt[14]].push((tt[-Kt[74]] | tt[Kt[21]] << tt[-Kt[75]]) & Kt[10]), qt(tt[Kt[14]])
        }

        function ft(...tt) {
          return tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17] ? Ut[tt[Kt[2]]] = rt(Gt[tt[Kt[2]]]) : Ut[tt[Kt[2]]]
        }

        function it(...tt) {
          tt[Kt[11]] = Kt[2]
        }
        ft(166) + "7" in ot && it(), lt(jt(Qt, It, Ct), jt(Yt, Ct, It), Rt()[ft(167)](Bt, Ct, Yt));
        const Mt = Rt()[ft(Kt[79])](Ct),
          Xt = Rt()[ft(169)](It, Ct) / tt[Kt[6]] / Mt,
          st = Math[ft(Kt[77])](Xt, Kt[2]) + Kt[0];
        tt[Kt[6]] * tt[Kt[6]] < Rt()[Kt[76]](Yt) && Rt()[ft(171)](It, It, Yt, st), lt(tt[Kt[12]] = (0, At.q)(tt[Kt[12]], 1, Math[ft(Kt[77])](Kt[0], Math[ft(172)](Kt[2], -Xt, Kt[0] - Mt / tt[Kt[6]]))), Rt()[ft(Kt[78])](It, It, Bt))
      }
      const kt = Dt;
      if (lt(Rt()[pt(Kt[84])](kt, It, Ct), kt[Kt[0]] = Kt[2], tt[Kt[83]] = Rt()[pt(175)](kt)), !et) {
        function dt(...tt) {
          for (lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = '6RndUDEIpqz~]"x.5bJ@<2}Zgr*C)t!?9>yGNK$Q,P&7/uiva%V=TOeF:#1[Lks3cj({w_`f|SWHB+8l4o0YM^h;mAX', tt[-Kt[21]] = "" + (tt[Kt[2]] || ""), tt[-Kt[78]] = tt[-Kt[21]].length, tt[Kt[39]] = [], tt[-Kt[82]] = Kt[2], tt[-Kt[79]] = Kt[2], tt[-Kt[81]] = -Kt[0]), tt[Kt[80]] = Kt[2]; tt[Kt[80]] < tt[-Kt[78]]; tt[Kt[80]]++)
            if (tt[Kt[32]] = tt[Kt[31]].indexOf(tt[-Kt[21]][tt[Kt[80]]]), tt[Kt[32]] !== -Kt[0])
              if (tt[-Kt[81]] < Kt[2]) tt[-Kt[81]] = tt[Kt[32]];
              else {
                lt(tt[-Kt[81]] += tt[Kt[32]] * Kt[33], tt[-Kt[82]] |= tt[-Kt[81]] << tt[-Kt[79]], tt[-Kt[79]] += (tt[-Kt[81]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                do {
                  lt(tt[Kt[39]].push(tt[-Kt[82]] & Kt[10]), tt[-Kt[82]] >>= Kt[9], tt[-Kt[79]] -= Kt[9])
                } while (tt[-Kt[79]] > Kt[21]);
                tt[-Kt[81]] = -Kt[0]
              } return tt[-Kt[81]] > -Kt[0] && tt[Kt[39]].push((tt[-Kt[82]] | tt[-Kt[81]] << tt[-Kt[79]]) & Kt[10]), qt(tt[Kt[39]])
        }

        function Wt(...tt) {
          return tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17] ? Ut[tt[Kt[2]]] = dt(Gt[tt[Kt[2]]]) : Ut[tt[Kt[2]]]
        }

        function ut(...tt) {
          lt(tt[Kt[11]] = Kt[2], tt[Kt[31]] = function(...tt) {
            for (lt(tt[Kt[11]] = Kt[0], tt[Kt[0]] = tt[Kt[2]].length, tt[Kt[12]] = [], tt[Kt[27]] = Kt[2]), tt[Kt[14]] = Kt[2]; tt[Kt[14]] < tt[Kt[0]]; tt[Kt[14]]++) tt[Kt[12]].push(tt[Kt[14]] !== Kt[2] && tt[Kt[2]][tt[Kt[14]]] > tt[Kt[2]][tt[Kt[14]] - Kt[0]] ? tt[Kt[12]][tt[Kt[14]] - Kt[0]] + Kt[0] : Kt[0]);
            for (tt[-Kt[70]] = tt[Kt[0]] - Kt[0]; tt[-Kt[70]] >= Kt[2]; tt[-Kt[70]]--) tt[-Kt[70]] !== tt[Kt[0]] - Kt[0] && tt[Kt[2]][tt[-Kt[70]]] > tt[Kt[2]][tt[-Kt[70]] + Kt[0]] && (tt[Kt[12]][tt[-Kt[70]]] = Math.max(tt[Kt[12]][tt[-Kt[70]]], tt[Kt[12]][tt[-Kt[70]] + Kt[0]] + Kt[0])), tt[Kt[27]] += tt[Kt[12]][tt[-Kt[70]]];
            return tt[Kt[27]]
          }, console.log(tt[Kt[31]]))
        }
        Wt(176) + "K" in ot && ut(), tt[Kt[83]] *= tt[Kt[12]]
      }
      const mt = tt[Kt[7]][pt(177) + pt(Kt[92]) + pt(179)],
        Tt = mt ? Math[pt(180)](mt, tt[Kt[83]]) : tt[Kt[83]];
      Rt()[pt(181) + pt(182)](kt, kt);
      const Ot = tt[Kt[21]] !== Kt[58] && void 0 !== tt[Kt[21]] ? tt[Kt[21]] : tt[Kt[7]][pt(183) + pt(Kt[50]) + pt(185) + pt(Kt[72])];
      if (Tt > Kt[2]) {
        function Pt(...tt) {
          for (lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = 'O:,1T[n]XjD)Q0gG>+VewA@3_*v$Rs/k}Z`pI6|mx.CrUbLf(^E"2!5<u4ySB=%lWzPc9?~t8NF#7{&MY;HhdKiqJoa', tt[Kt[13]] = "" + (tt[Kt[2]] || ""), tt[Kt[24]] = tt[Kt[13]].length, tt[-Kt[62]] = [], tt[Kt[16]] = Kt[2], tt[Kt[51]] = Kt[2], tt[Kt[84]] = -Kt[0]), tt[Kt[9]] = Kt[2]; tt[Kt[9]] < tt[Kt[24]]; tt[Kt[9]]++)
            if (tt[Kt[85]] = tt[Kt[31]].indexOf(tt[Kt[13]][tt[Kt[9]]]), tt[Kt[85]] !== -Kt[0])
              if (tt[Kt[84]] < Kt[2]) tt[Kt[84]] = tt[Kt[85]];
              else {
                lt(tt[Kt[84]] += tt[Kt[85]] * Kt[33], tt[Kt[16]] |= tt[Kt[84]] << tt[Kt[51]], tt[Kt[51]] += (tt[Kt[84]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                do {
                  lt(tt[-Kt[62]].push(tt[Kt[16]] & Kt[10]), tt[Kt[16]] >>= Kt[9], tt[Kt[51]] -= Kt[9])
                } while (tt[Kt[51]] > Kt[21]);
                tt[Kt[84]] = -Kt[0]
              } return tt[Kt[84]] > -Kt[0] && tt[-Kt[62]].push((tt[Kt[16]] | tt[Kt[84]] << tt[Kt[51]]) & Kt[10]), qt(tt[-Kt[62]])
        }

        function gt(...tt) {
          return tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17] ? Ut[tt[Kt[2]]] = Pt(Gt[tt[Kt[2]]]) : Ut[tt[Kt[2]]]
        }
        pt(Kt[15]) + "6" in ot && (module.exports = async (tt = () => {
          throw new Error(pt(188))
        }) => {
          const ht = new Set(process.argv.slice(Kt[13]));
          if (!ht.has(function(...tt) {
              if (tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17]) return Ut[tt[Kt[2]]] = function(...tt) {
                for (lt(tt[Kt[11]] = Kt[0], tt[Kt[87]] = 'm?LC*kS^~iR&0fEw:B4/%uv"j1!lT#$p67s`h+d(P2oY;zt}{VFQI|DycbN3JG.gx_]nZ>[aW9M)H8X@qUeArK,5=<O', tt[Kt[13]] = "" + (tt[Kt[2]] || ""), tt[Kt[27]] = tt[Kt[13]].length, tt[Kt[14]] = [], tt[Kt[16]] = Kt[2], tt[Kt[51]] = Kt[2], tt[Kt[5]] = -Kt[0]), tt[-Kt[86]] = Kt[2]; tt[-Kt[86]] < tt[Kt[27]]; tt[-Kt[86]]++)
                  if (tt[Kt[73]] = tt[Kt[87]].indexOf(tt[Kt[13]][tt[-Kt[86]]]), tt[Kt[73]] !== -Kt[0])
                    if (tt[Kt[5]] < Kt[2]) tt[Kt[5]] = tt[Kt[73]];
                    else {
                      lt(tt[Kt[5]] += tt[Kt[73]] * Kt[33], tt[Kt[16]] |= tt[Kt[5]] << tt[Kt[51]], tt[Kt[51]] += (tt[Kt[5]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                      do {
                        lt(tt[Kt[14]].push(tt[Kt[16]] & Kt[10]), tt[Kt[16]] >>= Kt[9], tt[Kt[51]] -= Kt[9])
                      } while (tt[Kt[51]] > Kt[21]);
                      tt[Kt[5]] = -Kt[0]
                    } tt[Kt[5]] > -Kt[0] && tt[Kt[14]].push((tt[Kt[16]] | tt[Kt[5]] << tt[Kt[51]]) & Kt[10]);
                return qt(tt[Kt[14]])
              }(Gt[tt[Kt[2]]]);
              return Ut[tt[Kt[2]]]
            }(189))) {
            if (ht.size !== Kt[0]) return Kt[88];
            if (!ht.has("-v")) return Kt[88]
          }
          return await (async () => {
            function pt(...tt) {
              return tt[Kt[11]] = Kt[0], typeof Ut[tt[Kt[2]]] === Kt[17] ? Ut[tt[Kt[2]]] = function(...tt) {
                for (lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = 'aC<`p3{0)lx,6B~LbHmO[h?k_.$|@;e+:PwF&s^GKj9y(12}XzENI"vRY*#gV/tZ=i5]8W>4QcuTD%qn7JofrdSAMU!', tt[Kt[12]] = "" + (tt[Kt[2]] || ""), tt[Kt[24]] = tt[Kt[12]].length, tt[Kt[39]] = [], tt[Kt[16]] = Kt[2], tt[Kt[7]] = Kt[2], tt[Kt[78]] = -Kt[0]), tt[Kt[9]] = Kt[2]; tt[Kt[9]] < tt[Kt[24]]; tt[Kt[9]]++)
                  if (tt[Kt[89]] = tt[Kt[31]].indexOf(tt[Kt[12]][tt[Kt[9]]]), tt[Kt[89]] !== -Kt[0])
                    if (tt[Kt[78]] < Kt[2]) tt[Kt[78]] = tt[Kt[89]];
                    else {
                      lt(tt[Kt[78]] += tt[Kt[89]] * Kt[33], tt[Kt[16]] |= tt[Kt[78]] << tt[Kt[7]], tt[Kt[7]] += (tt[Kt[78]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                      do {
                        lt(tt[Kt[39]].push(tt[Kt[16]] & Kt[10]), tt[Kt[16]] >>= Kt[9], tt[Kt[7]] -= Kt[9])
                      } while (tt[Kt[7]] > Kt[21]);
                      tt[Kt[78]] = -Kt[0]
                    } tt[Kt[78]] > -Kt[0] && tt[Kt[39]].push((tt[Kt[16]] | tt[Kt[78]] << tt[Kt[7]]) & Kt[10]);
                return qt(tt[Kt[39]])
              }(Gt[tt[Kt[2]]]) : Ut[tt[Kt[2]]]
            }
            return void 0 === await tt() ? pt(192) + "l)" : ""
          })(), Kt[90]
        });
        let Ft = tt[Kt[13]][pt(193) + gt(194)] * Ot;
        if (!et) {
          function vt(...tt) {
            for (lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = 'Y&Ho2fjW[J6!_$0ave+<}buM1t^7*xS{]8Q@zihD,nRLGw/)p(;%d.I>`E~yP4FOqC3=#95mTB?|s:"lZUNXKVkcrAg', tt[Kt[12]] = "" + (tt[Kt[2]] || ""), tt[-Kt[91]] = tt[Kt[12]].length, tt[Kt[39]] = [], tt[Kt[6]] = Kt[2], tt[Kt[93]] = Kt[2], tt[Kt[21]] = -Kt[0]), tt[Kt[9]] = Kt[2]; tt[Kt[9]] < tt[-Kt[91]]; tt[Kt[9]]++)
              if (tt[-Kt[92]] = tt[Kt[31]].indexOf(tt[Kt[12]][tt[Kt[9]]]), tt[-Kt[92]] !== -Kt[0])
                if (tt[Kt[21]] < Kt[2]) tt[Kt[21]] = tt[-Kt[92]];
                else {
                  lt(tt[Kt[21]] += tt[-Kt[92]] * Kt[33], tt[Kt[6]] |= tt[Kt[21]] << tt[Kt[93]], tt[Kt[93]] += (tt[Kt[21]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                  do {
                    lt(tt[Kt[39]].push(tt[Kt[6]] & Kt[10]), tt[Kt[6]] >>= Kt[9], tt[Kt[93]] -= Kt[9])
                  } while (tt[Kt[93]] > Kt[21]);
                  tt[Kt[21]] = -Kt[0]
                } return tt[Kt[21]] > -Kt[0] && tt[Kt[39]].push((tt[Kt[6]] | tt[Kt[21]] << tt[Kt[93]]) & Kt[10]), qt(tt[Kt[39]])
          }

          function Zt(tt) {
            return typeof Ut[tt] === Kt[17] ? Ut[tt] = vt(Gt[tt]) : Ut[tt]
          }

          function yt(...tt) {
            function pt(tt) {
              return typeof Ut[tt] === Kt[17] ? Ut[tt] = function(...tt) {
                for (lt(tt[Kt[11]] = Kt[0], tt[Kt[0]] = 'Udy&"e@%Jh7fAk0iF#nPor:RBH>Ij`Ctz?D|QgZ/~1pOX*wYG,v{<8TEb+4}a(^]9x!2WNKs)Lqc.=_uS3Ml$V56[;m', tt[Kt[13]] = "" + (tt[Kt[2]] || ""), tt[Kt[24]] = tt[Kt[13]].length, tt[Kt[14]] = [], tt[Kt[6]] = Kt[2], tt[Kt[7]] = Kt[2], tt[-Kt[63]] = -Kt[0]), tt[-Kt[94]] = Kt[2]; tt[-Kt[94]] < tt[Kt[24]]; tt[-Kt[94]]++)
                  if (tt[Kt[73]] = tt[Kt[0]].indexOf(tt[Kt[13]][tt[-Kt[94]]]), tt[Kt[73]] !== -Kt[0])
                    if (tt[-Kt[63]] < Kt[2]) tt[-Kt[63]] = tt[Kt[73]];
                    else {
                      lt(tt[-Kt[63]] += tt[Kt[73]] * Kt[33], tt[Kt[6]] |= tt[-Kt[63]] << tt[Kt[7]], tt[Kt[7]] += (tt[-Kt[63]] & Kt[35]) > Kt[36] ? Kt[37] : Kt[38]);
                      do {
                        lt(tt[Kt[14]].push(tt[Kt[6]] & Kt[10]), tt[Kt[6]] >>= Kt[9], tt[Kt[7]] -= Kt[9])
                      } while (tt[Kt[7]] > Kt[21]);
                      tt[-Kt[63]] = -Kt[0]
                    } return tt[-Kt[63]] > -Kt[0] && tt[Kt[14]].push((tt[Kt[6]] | tt[-Kt[63]] << tt[Kt[7]]) & Kt[10]), qt(tt[Kt[14]])
              }(Gt[tt]) : Ut[tt]
            }

            function ht(...tt) {
              if (tt[Kt[11]] = Kt[0], !tt[Kt[2]]) return -Kt[0];
              const pt = ht(tt[Kt[2]].left),
                Lt = ht(tt[Kt[2]].right),
                Rt = Math.abs(pt - Lt);
              if (pt === 1 / 0 || Lt === 1 / 0 || Rt > Kt[0]) return 1 / 0;
              return Math.max(pt, Lt) + Kt[0]
            }
            tt[Kt[11]] = Kt[2], window[pt(196) + pt(197) + pt(198) + "_"] = {
              buildCharacterMap: function(...tt) {
                tt[Kt[11]] = Kt[0];
                const pt = {};
                for (let ht of tt[Kt[2]].replace(/[^w]/g, "").toLowerCase()) pt[ht] = pt[ht] + Kt[0] || Kt[0];
                return pt
              },
              isAnagrams: function(...tt) {
                tt[Kt[11]] = Kt[13];
                const pt = buildCharMap(tt[Kt[2]]),
                  ht = buildCharMap(tt[Kt[0]]);
                for (let Lt in pt)
                  if (pt[Lt] !== ht[Lt]) return Kt[88];
                return Object.keys(pt).length !== Object.keys(ht).length ? Kt[88] : Kt[90]
              },
              isBalanced: function(tt) {
                return ht(tt) !== 1 / 0
              },
              getHeightBalanced: ht
            }
          }
          Zt(195) in ot && yt(), Ft *= tt[Kt[13]][Zt(199) + Zt(Kt[45])]
        }
        let nt = tt[Kt[13]][gt(201) + gt(202) + "ss"] * Tt;
        if (Tt < .3) {
          function Nt(...tt) {
            var pt;
            lt(tt[Kt[11]] = Kt[2], pt = function(...tt) {
              lt(tt[Kt[11]] = Kt[0], this.capacity = tt[Kt[2]], this.length = Kt[2], this.map = {}, this.head = Kt[58], this.tail = Kt[58])
            }, pt.prototype.get = function(...tt) {
              var pt;
              return lt(tt[Kt[11]] = Kt[0], pt = this.map[tt[Kt[2]]]), pt ? (this.remove(pt), this.insert(pt.key, pt.val), pt.val) : -Kt[0]
            }, pt.prototype.put = function(...tt) {
              lt(tt[Kt[11]] = Kt[13], this.map[tt[Kt[2]]] ? (this.remove(this.map[tt[Kt[2]]]), this.insert(tt[Kt[2]], tt[Kt[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(tt[Kt[2]], tt[Kt[0]])) : (this.insert(tt[Kt[2]], tt[Kt[0]]), this.length++))
            }, pt.prototype.remove = function(...tt) {
              lt(tt[Kt[11]] = Kt[0], tt[Kt[31]] = tt[Kt[2]].prev, tt[Kt[13]] = tt[Kt[2]].next), tt[Kt[13]] && (tt[Kt[13]].prev = tt[Kt[31]]), tt[Kt[31]] && (tt[Kt[31]].next = tt[Kt[13]]), this.head === tt[Kt[2]] && (this.head = tt[Kt[13]]), this.tail === tt[Kt[2]] && (this.tail = tt[Kt[31]]), delete this.map[tt[Kt[2]].key]
            }, pt.prototype.insert = function(...tt) {
              lt(tt[Kt[11]] = Kt[13], tt[Kt[30]] = new List(tt[Kt[2]], tt[Kt[0]]), this.tail ? (this.tail.next = tt[Kt[30]], tt[Kt[30]].prev = this.tail, this.tail = tt[Kt[30]]) : (this.tail = tt[Kt[30]], this.head = tt[Kt[30]]), this.map[tt[Kt[2]]] = tt[Kt[30]])
            }, console.log(pt))
          }
          gt(Kt[52]) + "I" in ot && Nt(), nt *= Tt
        }
        Ft > nt && (Ft = nt), lt(Rt()[gt(204)](kt, kt, Ft), tt[Kt[39]][gt(Kt[34]) + gt(206)](kt))
      }
      tt[Kt[39]][pt(207) + Kt[95]] = tt[Kt[13]][pt(208) + pt(Kt[56]) + Kt[95]] * (et ? Lt : bt)
    }
  },
  41846: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      f: () => Ut
    });
    var Lt = ht(41855),
      Rt = ht(2345);
    const At = 2,
      bt = 1,
      Ut = {
        He: 1,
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

    function Gt(tt, pt, ht, Ut, Gt, et, kt) {
      if (Gt.speed) return (0, Lt.d)(pt, ht, Ut, Gt, et, kt, tt), void(Gt.ticksToReachMaxIdleFriction = At);
      const mt = Ut.isOnGround(),
        Tt = pt.bloxd.getSyncedClientOptions(pt.bloxd.getPlayerReader(ht)),
        Ot = null === Tt ? pt.bloxd.getClientPredictedOption(ht, "groundFrictionScale") : Tt.groundFrictionScale,
        rt = null === Tt ? pt.bloxd.getClientPredictedOption(ht, "airFrictionScale") : Tt.airFrictionScale,
        ft = mt ? Ot : rt,
        Kt = Math.max(bt, ft),
        it = Gt.ticksToReachMaxIdleFriction / At,
        qt = (0, Rt.q)(Kt, ft, it);
      et.friction = tt.standingFriction * ((null === Tt ? pt.bloxd.getClientPredictedOption(ht, "airMomentumConservation") : Tt.airMomentumConservation) ? qt : ft), Gt.ticksToReachMaxIdleFriction > 0 && Gt.ticksToReachMaxIdleFriction--
    }
  },
  42415: (tt, pt, ht) => {
    ht.d(pt, {
      D: () => rt,
      e: () => ot,
      h: () => Bt,
      i: () => Yt,
      l: () => Ct,
      m: () => jt,
      o: () => Kt,
      r: () => Ot,
      s: () => ft,
      w: () => lt,
      z: () => Xt
    });
    var Lt = ht(8831),
      Rt = ht(41173),
      At = ht(11932),
      bt = ht(41837);
    const Ut = (0, At.h)("Water"),
      Gt = (0, At.h)("Lava"),
      et = (0, At.h)("Air"),
      kt = {
        physicsState: {
          type: Lt.o.CAR,
          tier: Lt.g.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      mt = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Tt(tt, pt, ht) {
      return {
        meshItemName: `INTERNAL_MESH_${tt}`,
        physicsState: {
          type: Lt.o.CAR,
          tier: pt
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
            icon: tt
          },
          ...ht
        }
      }
    }
    const Ot = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: Lt.o.BOAT,
            tier: Lt.e.WOOD
          },
          validBlockIds: [Ut, Gt],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: Lt.o.BOAT,
            tier: Lt.e.OBSIDIAN
          },
          validBlockIds: [Ut, Gt],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: Lt.o.BOAT,
            tier: Lt.e.SPEED
          },
          validBlockIds: [Ut],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: Lt.o.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...kt,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: Lt.o.CAR,
            tier: Lt.g.OFF_ROADER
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
          ...mt,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: Lt.o.CAR,
            tier: Lt.g.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...mt,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: Lt.o.CAR,
            tier: Lt.g.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...mt,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: Lt.o.CAR,
            tier: Lt.g.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...mt,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: Lt.o.CAR,
            tier: Lt.g.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: Lt.o.CAR,
            tier: Lt.g.ARMORED_CAR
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
            type: Lt.o.CAR,
            tier: Lt.g.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": Tt("City Mini", Lt.g.CAR),
        "Muscle Car": Tt("Muscle Car", Lt.g.CAR),
        "Police Car": Tt("Police Car", Lt.g.CAR),
        "F1 Racer": Tt("F1 Racer", Lt.g.KART),
        Truck: Tt("Truck", Lt.g.ARMORED_CAR),
        "Monster Truck": Tt("Monster Truck", Lt.g.OFF_ROADER),
        "Amphibious Buggy": {
          ...Tt("Amphibious Buggy", Lt.g.OFF_ROADER, {
            He: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, bt.m)(Lt.o.CAR, Lt.g.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: Tt("Motorcycle", Lt.g.KART)
      },
      rt = Object.values(Ot).map((tt => tt.meshItemName));

    function ft(tt) {
      for (const pt of Rt.b)
        if (Ot[pt].meshItemName === tt) return pt;
      return null
    }

    function Kt(tt, pt) {
      const ht = tt.validBlockIds;
      if (Array.isArray(ht)) return ht.includes(pt);
      if (pt === et) return !1;
      if ("solidBlocks" === ht) return !0 !== At.g[pt].sO;
      if ("solidBlocksOrFluid" === ht) return !0;
      throw new Error(`Unsupported validBlockIds for ${pt}: ${JSON.stringify(ht)}`)
    }
    const it = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      qt = {
        "Yellow Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.YELLOW
          }
        },
        "White Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.WHITE
          }
        },
        "Red Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.RED
          }
        },
        "Purple Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.PURPLE
          }
        },
        "Pink Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.PINK
          }
        },
        "Orange Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.ORANGE
          }
        },
        "Magenta Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.MAGENTA
          }
        },
        "Lime Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.LIME
          }
        },
        "Light Gray Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.GREEN
          }
        },
        "Gray Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.GRAY
          }
        },
        "Cyan Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.CYAN
          }
        },
        "Brown Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.BROWN
          }
        },
        "Blue Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.BLUE
          }
        },
        "Black Balloon": {
          ...it,
          physicsState: {
            type: Lt.o.BALLOON,
            tier: Lt.b.BLACK
          }
        }
      };

    function ot(tt) {
      var pt;
      return null === tt || void 0 === tt ? null : null !== (pt = qt[tt]) && void 0 !== pt ? pt : null
    }
    const It = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Qt = {
        "Wood Hang Glider": {
          ...It,
          physicsState: {
            type: Lt.o.GLIDER,
            tier: Lt.h.WOOD
          }
        },
        "Iron Hang Glider": {
          ...It,
          physicsState: {
            type: Lt.o.GLIDER,
            tier: Lt.h.IRON
          }
        },
        "Gold Hang Glider": {
          ...It,
          physicsState: {
            type: Lt.o.GLIDER,
            tier: Lt.h.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...It,
          physicsState: {
            type: Lt.o.GLIDER,
            tier: Lt.h.DIAMOND
          }
        }
      };

    function Yt(tt, pt) {
      return null === tt ? `none:${pt}` : `${tt.physicsState.type}:${tt.physicsState.tier}:${pt}`
    }

    function Bt(tt) {
      var pt;
      return null === tt || void 0 === tt ? null : null !== (pt = Qt[tt]) && void 0 !== pt ? pt : null
    }
    const Dt = new Set(Object.values(qt).map((tt => tt.physicsState.type))),
      Mt = new Set(Object.values(Qt).map((tt => tt.physicsState.type)));

    function Ct(tt) {
      return Dt.has(tt)
    }

    function jt(tt) {
      return Mt.has(tt)
    }

    function lt(tt) {
      return tt === Lt.o.DEFAULT || function(tt) {
        return Dt.has(tt) || Mt.has(tt)
      }(tt)
    }

    function Xt(tt) {
      return !lt(tt) && tt !== Lt.o.SLEEPING
    }
  },
  8831: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      e: () => Rt,
      g: () => Gt,
      h: () => At,
      l: () => et,
      o: () => Lt,
      r: () => Ut
    });
    let Lt = function(tt) {
        return tt[tt.DEFAULT = 0] = "DEFAULT", tt[tt.BOAT = 1] = "BOAT", tt[tt.GLIDER = 2] = "GLIDER", tt[tt.BALLOON = 3] = "BALLOON", tt[tt.SLEEPING = 4] = "SLEEPING", tt[tt.RIDING_MOB = 5] = "RIDING_MOB", tt[tt.CAR = 6] = "CAR", tt[tt.HOVERCRAFT = 7] = "HOVERCRAFT", tt
      }({}),
      Rt = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.OBSIDIAN = 1] = "OBSIDIAN", tt[tt.SPEED = 2] = "SPEED", tt
      }({}),
      At = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.IRON = 1] = "IRON", tt[tt.GOLD = 2] = "GOLD", tt[tt.DIAMOND = 3] = "DIAMOND", tt
      }({}),
      bt = function(tt) {
        return tt[tt.YELLOW = 0] = "YELLOW", tt[tt.WHITE = 1] = "WHITE", tt[tt.RED = 2] = "RED", tt[tt.PURPLE = 3] = "PURPLE", tt[tt.PINK = 4] = "PINK", tt[tt.ORANGE = 5] = "ORANGE", tt[tt.MAGENTA = 6] = "MAGENTA", tt[tt.LIME = 7] = "LIME", tt[tt.LIGHT_GRAY = 8] = "LIGHT_GRAY", tt[tt.LIGHT_BLUE = 9] = "LIGHT_BLUE", tt[tt.GREEN = 10] = "GREEN", tt[tt.GRAY = 11] = "GRAY", tt[tt.CYAN = 12] = "CYAN", tt[tt.BROWN = 13] = "BROWN", tt[tt.BLUE = 14] = "BLUE", tt[tt.BLACK = 15] = "BLACK", tt
      }({}),
      Ut = function(tt) {
        return tt[tt.ROTATION_1 = 0] = "ROTATION_1", tt[tt.ROTATION_2 = 1] = "ROTATION_2", tt[tt.ROTATION_3 = 2] = "ROTATION_3", tt[tt.ROTATION_4 = 3] = "ROTATION_4", tt
      }({}),
      Gt = function(tt) {
        return tt[tt.KART = 0] = "KART", tt[tt.OFF_ROADER = 1] = "OFF_ROADER", tt[tt.CAR = 2] = "CAR", tt[tt.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", tt[tt.ARMORED_CAR = 4] = "ARMORED_CAR", tt[tt.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", tt[tt.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", tt[tt.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", tt
      }({});
    Lt.DEFAULT, Lt.BOAT, Rt.SPEED, Lt.GLIDER, At.DIAMOND, Lt.BALLOON, bt.BLACK, Lt.SLEEPING, Ut.ROTATION_4, Lt.RIDING_MOB, Lt.CAR, Gt.MOONSTONE_MINING_DRILL, Lt.HOVERCRAFT;
    let et = function(tt) {
      return tt[tt.NORMAL = 0] = "NORMAL", tt[tt.GLIDING = 1] = "GLIDING", tt[tt.FLOATING = 2] = "FLOATING", tt
    }({})
  },
  42438: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      d: () => bt,
      h: () => Rt,
      i: () => Ut
    });
    var Lt = ht(439);
    const Rt = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ht(716).t.map((tt => `${tt} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Lt.d, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      At = ["Obby RPG"];

    function bt(tt) {
      const pt = tt.indexOf("|");
      return -1 === pt ? {
        item: tt,
        clientPredictedThrower: null
      } : {
        item: tt.slice(0, pt),
        clientPredictedThrower: tt.slice(pt + 1)
      }
    }
    const Ut = [...Rt, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);