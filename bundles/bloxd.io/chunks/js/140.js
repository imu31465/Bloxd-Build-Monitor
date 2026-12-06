export const id = 140;
export const ids = [140];
export const modules = {
  39754: (ss, Cs, ts) => {
    function ks(ss, Cs, ts, ks) {
      return !(ts && !ss.aimable) && (!Cs || ss.gun && "head" !== ks)
    }

    function os(ss) {
      return Math.max(.1 * ss, 1)
    }

    function Es(ss, Cs) {
      return !ss && Cs
    }
    ts.d(Cs, {
      c: () => Es,
      g: () => os,
      h: () => ks
    })
  },
  39761: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      g: () => Ps
    });
    let ks = null;
    const os = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Es = {
        crosshairAccuracy: ss => {
          const Cs = os.crosshairAccuracy.at(-1);
          Cs ? Cs.hook(ss) : ks = ss
        },
        turnDamageIndicators: ss => {
          var Cs;
          null === (Cs = os.turnDamageIndicators.at(-1)) || void 0 === Cs || Cs.hook(ss)
        },
        turnSoundCues: ss => {
          var Cs;
          null === (Cs = os.turnSoundCues.at(-1)) || void 0 === Cs || Cs.hook(ss)
        }
      };

    function Ps(ss, Cs) {
      const ts = {
          hook: Cs
        },
        Ps = os[ss];
      if (Ps.push(ts), "crosshairAccuracy" === ss && null !== ks) {
        const ss = ks;
        ks = null, Es.crosshairAccuracy(ss)
      }
      return () => {
        const ss = Ps.indexOf(ts); - 1 !== ss && Ps.splice(ss, 1)
      }
    }

    function Os() {
      return Es
    }
  },
  36448: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => os
    });
    var ks = ts(12);

    function os(ss, Cs) {
      return ss && !Cs
    }

    function Es() {
      return os(ks.c.get("isTouchScreen"), ks.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40887: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      g: () => Ps
    });
    var ks = ts(11573),
      os = ts(11557),
      Es = ts(404);
    const Ps = {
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
      ...Os("White"),
      ...Os("Orange"),
      ...Os("Magenta"),
      ...Os("Light Blue"),
      ...Os("Yellow"),
      ...Os("Lime"),
      ...Os("Pink"),
      ...Os("Gray"),
      ...Os("Light Gray"),
      ...Os("Cyan"),
      ...Os("Purple"),
      ...Os("Blue"),
      ...Os("Brown"),
      ...Os("Green"),
      ...Os("Red"),
      ...Os("Black"),
      ...Os("Draugr"),
      ...Os("Skull"),
      ...Os("Rainbow"),
      ...zs("Sheep"),
      ...zs("Cow"),
      ...zs("Pig"),
      ...zs("Horse"),
      ...zs("Camel"),
      ...zs("Wolf"),
      ...zs("Deer"),
      ...zs("Wildcat"),
      ...hs("Radar"),
      ...hs("Inactive Radar"),
      ...hs("Active Radar"),
      ...ps("Magenta"),
      ...ps("Light Gray"),
      ...ps("Red"),
      ...ps("White"),
      ...ps("Orange"),
      ...ps("Light Blue"),
      ...ps("Yellow"),
      ...ps("Lime"),
      ...ps("Pink"),
      ...ps("Gray"),
      ...ps("Cyan"),
      ...ps("Purple"),
      ...ps("Blue"),
      ...ps("Brown"),
      ...ps("Green"),
      ...ps("Black"),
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
        const ss = "Lunite Auto Miner";
        return {
          [ss]: {
            positions: [{
              block: ss,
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
          [`${ss}|meta|rot2`]: {
            positions: [{
              block: `${ss}|meta|rot2`,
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
          [`${ss}|meta|rot3`]: {
            positions: [{
              block: `${ss}|meta|rot3`,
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
          [`${ss}|meta|rot4`]: {
            positions: [{
              block: `${ss}|meta|rot4`,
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
        const ss = {
            1: ss => ({
              x: 0,
              z: ss
            }),
            2: ss => ({
              x: ss,
              z: 0
            }),
            3: ss => ({
              x: 0,
              z: -ss
            }),
            4: ss => ({
              x: -ss,
              z: 0
            })
          },
          Cs = {};
        for (let ts = 1; ts <= 4; ts++) {
          const os = 1 === ts ? "" : `|meta|rot${ts}`;
          Cs[`${ks.c[0].block}${os}`] = {
            positions: ks.c.map((Cs => {
              let {
                block: ks,
                y: Es,
                z: Ps
              } = Cs;
              return {
                block: `${ks}${os}`,
                y: Es,
                ...ss[ts](Ps)
              }
            }))
          }
        }
        return Cs
      }(),
      ... function() {
        const ss = {};
        for (let Cs = 1; Cs <= ks.n; Cs++) {
          const ts = (0, ks.fc)(Cs),
            os = ks.o[Cs - 1],
            Es = [{
              block: ts,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ss of ks.i)
            for (let Cs = 1; Cs <= os; Cs++) {
              if ("southwest" === ss && 1 === Cs) continue;
              const {
                x: ts,
                z: os
              } = ks.m[ss];
              Es.push({
                block: (0, ks.ec)(ss, Cs),
                x: ts,
                y: Cs - 1,
                z: os
              })
            }
          ss[ts] = {
            positions: Es
          }
        }
        return ss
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

    function Os(ss) {
      return {
        [`${ss} Banner`]: {
          positions: [{
            block: `${ss} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${ss} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${ss} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${ss} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${ss} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${ss} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${ss} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${ss} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${ss} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${ss} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${ss} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ss} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${ss} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ss} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function zs(ss) {
      const Cs = (0, Es.tc)(ss);
      return {
        [Cs]: {
          positions: [{
            block: Cs,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Cs} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Cs} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${Cs} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${Cs}|meta|rot2`]: {
          positions: [{
            block: `${Cs}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Cs} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Cs} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${Cs} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${Cs}|meta|rot3`]: {
          positions: [{
            block: `${Cs}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Cs} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Cs} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${Cs} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${Cs}|meta|rot4`]: {
          positions: [{
            block: `${Cs}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Cs} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Cs} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${Cs} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function hs(ss) {
      const Cs = `_${ss} Back`,
        ts = `_${ss} Dish`;
      return {
        [ss]: {
          positions: [{
            block: ss,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: Cs,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: ts,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${ss}|meta|rot2`]: {
          positions: [{
            block: `${ss}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Cs}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${ts}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${ss}|meta|rot3`]: {
          positions: [{
            block: `${ss}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Cs}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${ts}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${ss}|meta|rot4`]: {
          positions: [{
            block: `${ss}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${Cs}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${ts}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function ps(ss) {
      const Cs = `Small ${ss} Pod`;
      return {
        [Cs]: {
          positions: [{
            block: Cs,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${ss} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${ss} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const Ds in Ps) {
      for (const ss of Ps[Ds].positions)
        if (ss.id = os.g[ss.block].id, Ds === ss.block && (0 !== ss.x || 0 !== ss.y || 0 !== ss.z)) throw new Error(`Multiblock "${Ds}" has main block "${ss.block}" at non-origin position (${ss.x}, ${ss.y}, ${ss.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Ps[os.g[Ds].id] = Ps[Ds]
    }
    const xs = {};
    for (const Ds in Ps)
      for (const {
          block: ss,
          x: Cs,
          y: ts,
          z: ks
        }
        of Ps[Ds].positions) {
        const Es = {
          mainMultiblock: Ds,
          compX: Cs,
          compY: ts,
          compZ: ks
        };
        xs[ss] = Es, xs[os.g[ss].id] = Es
      }
  },
  41314: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      g: () => Os
    });
    var ks = ts(11557),
      os = ts(11605),
      Es = ts(11610);
    const Ps = os.r.map((ss => {
      let {
        dx: Cs,
        dz: ts
      } = ss;
      return [Cs, 0, ts]
    }));

    function Os(ss) {
      const Cs = ks.g[ss];
      return !!Cs && ss !== ks.d && !Cs.model && !Cs.Jq && !1 !== Cs.solid && !Cs.gT
    }
    class zs {
      constructor(ss) {
        this.model = ss, this.reshapeOffsets = [...Ps, [0, -1, 0]]
      }
      handles(ss) {
        const Cs = ks.g[ss];
        return (null === Cs || void 0 === Cs ? void 0 : Cs.model) === this.model && void 0 !== Cs.attachedTop
      }
      affects(ss) {
        return this.handles(ss) || Os(ss) || (0, Es.u)(ks.g[ss])
      }
      shape(ss, Cs, ts, Ps, zs) {
        let hs = this.handles(ss(Cs, ts + 1, Ps)) ? os.h : 0;
        return os.r.forEach(((zs, ps) => {
          let {
            dx: xs,
            dz: Ds
          } = zs;
          const qs = ss(Cs + xs, ts, Ps + Ds);
          (this.handles(qs) || Os(qs) || function(ss, Cs) {
            const ts = ks.g[ss];
            return (0, Es.u)(ts) && (0, Es.r)(ts.meta.rot) === (0 !== os.r[Cs].dx)
          }(qs, ps)) && (hs |= 1 << ps)
        })), (0, ks.k)((0, os.j)(ks.g[zs].meta.rootName, hs))
      }
    }
  },
  41076: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      var ts;
      Cs || (Cs = {});
      const ks = null !== (ts = Cs.customAttributes) && void 0 !== ts ? ts : {};
      var os, Es, Ps;
      "Gun" === (null === ss || void 0 === ss ? void 0 : ss.type) && (ks.shotsLeft = null !== (os = null !== (Es = ks.shotsLeft) && void 0 !== Es ? Es : null === (Ps = ks.gunStats) || void 0 === Ps ? void 0 : Ps.clipSize) && void 0 !== os ? os : ss.clipSize);
      if (ks.enchantmentTier && (ks.enchantmentTier = ks.enchantmentTier.toString()), ks.enchantments)
        for (const xs in ks.enchantments) {
          const ss = ks.enchantments[xs];
          if ("number" !== typeof ss) {
            const Cs = parseInt(ss);
            isNaN(Cs) || Cs < 0 ? ks.enchantments[xs] = void 0 : ks.enchantments[xs] = Cs > 1e9 ? 1e9 : Cs
          }
        }
      if (ks.enchantmentData)
        for (const xs in ks.enchantmentData) {
          const ss = ks.enchantmentData[xs];
          if (!ss) continue;
          if ("object" !== typeof ss) {
            ks.enchantmentData[xs] = void 0;
            continue
          }
          const Cs = ss.icon,
            ts = ss.description;
          var Os, zs, hs, ps;
          if ("string" !== typeof Cs) ks.enchantmentData[xs].icon = null !== (Os = null === Cs || void 0 === Cs || null === (zs = Cs.toString) || void 0 === zs ? void 0 : zs.call(Cs)) && void 0 !== Os ? Os : void 0;
          if ("string" !== typeof ts) ks.enchantmentData[xs].description = null !== (hs = null === ts || void 0 === ts || null === (ps = ts.toString) || void 0 === ps ? void 0 : ps.call(ts)) && void 0 !== hs ? hs : void 0
        }
      return Cs.customAttributes = ks, Cs
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  41305: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ns,
      f: () => Ms,
      j: () => zs,
      l: () => xs,
      o: () => vs
    });
    var ks = ts(11557),
      os = ts(11583),
      Es = ts(41314);
    const Ps = (0, ks.k)("Noticeboard"),
      Os = (0, ks.k)("Standing Noticeboard|meta|rot4|lrud");

    function zs(ss) {
      return Ps <= ss && ss <= Os
    }
    const hs = new Uint8Array(Os - Ps + 1);
    for (let ls = Ps; ls <= Os; ls++) hs[ls - Ps] = (0, os.n)(ks.g[ls].meta.metaStr);
    const ps = 64,
      xs = ps * ps,
      [Ds, qs, fs, Hs] = [0, 1, 2, 3];

    function Ts(ss) {
      var Cs, ts;
      return "string" === typeof(null === ss || void 0 === ss || null === (Cs = ss.persisted) || void 0 === Cs || null === (ts = Cs.shared) || void 0 === ts ? void 0 : ts.text)
    }

    function Ms(ss) {
      return Ts(ss) && "" !== ss.persisted.shared.text.trim()
    }

    function ws(ss, Cs) {
      let [ts, , ks] = Cs;
      const [Es, , Ps] = os.s[ss][qs];
      return ts * Es + ks * Ps
    }

    function Xs(ss, Cs, ts) {
      return ts[1] - Cs[1] || ws(ss, Cs) - ws(ss, ts)
    }

    function As(ss, Cs, ts, Es, Os) {
      var zs;
      let ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss(Cs[0], Cs[1], Cs[2]);
      if (!(hs[ps - Ps] & 1 << ts)) return null;
      const [xs, Ds, qs] = os.s[Os][ts], fs = [Cs[0] + xs, Cs[1] + Ds, Cs[2] + qs], Hs = ss(fs[0], fs[1], fs[2]), Ts = null === (zs = ks.g[Hs]) || void 0 === zs ? void 0 : zs.meta;
      return (null === Ts || void 0 === Ts ? void 0 : Ts.rootId) === Es && Ts.rot === Os && hs[Hs - Ps] & 1 << (1 ^ ts) ? fs : null
    }

    function Ss(ss, Cs, ts, Es) {
      const Ps = ss(Cs, ts, Es);
      if (!zs(Ps)) return null;
      const {
        rootId: Os,
        rot: hs
      } = ks.g[Ps].meta, xs = (Cs, ts) => {
        let ks = Cs,
          os = 1;
        for (let Es = As(ss, ks, ts, Os, hs); Es && os < ps; Es = As(ss, ks, ts, Os, hs)) ks = Es, os++;
        return {
          end: ks,
          cells: os
        }
      }, Ts = xs(xs([Cs, ts, Es], Ds).end, fs).end, Ms = xs(Ts, qs).cells, [ws, , Xs] = os.s[hs][qs];
      let Ss = 1;
      ss: for (; Ss < ps; Ss++)
        for (let Cs = 0; Cs < Ms; Cs++)
          if (!As(ss, [Ts[0] + ws * Cs, Ts[1] - Ss + 1, Ts[2] + Xs * Cs], Hs, Os, hs)) break ss;
      return {
        anchor: Ts,
        rootId: Os,
        rot: hs,
        width: Ms,
        height: Ss
      }
    }

    function us(ss, Cs) {
      for (const ts of function(ss) {
          let {
            anchor: Cs,
            rot: ts,
            width: ks,
            height: Es
          } = ss;
          const [Ps, , Os] = os.s[ts][qs], zs = [];
          for (let os = 0; os < Es; os++)
            for (let ss = 0; ss < ks; ss++) zs.push([Cs[0] + Ps * ss, Cs[1] - os, Cs[2] + Os * ss]);
          return zs
        }(ss))
        if (Ts(Cs(ts[0], ts[1], ts[2]))) return ts;
      return null
    }

    function ns(ss, Cs, ts, os, Es) {
      const Ps = ss(ts, os, Es);
      if (!zs(Ps)) return null;
      const {
        rootId: Os,
        rot: hs
      } = ks.g[Ps].meta, ps = [
        [ts, os, Es]
      ], Ds = new Set([ps[0].join()]);
      let qs = ps[0],
        fs = null;
      for (let ks = 0; ks < ps.length; ks++) {
        const ts = ps[ks];
        if (Xs(hs, ts, qs) < 0 && (qs = ts), Ts(Cs(ts[0], ts[1], ts[2]))) {
          const Cs = Ss(ss, ts[0], ts[1], ts[2]);
          (!fs || Xs(hs, Cs.anchor, fs.anchor) < 0) && (fs = Cs)
        }
        for (let Cs = 0; Cs < 4 && ps.length < xs; Cs++) {
          const ks = As(ss, ts, Cs, Os, hs);
          ks && !Ds.has(ks.join()) && (Ds.add(ks.join()), ps.push(ks))
        }
      }
      return fs ??= Ss(ss, qs[0], qs[1], qs[2]), {
        cells: ps,
        topLeft: qs,
        rect: fs,
        textCell: us(fs, Cs)
      }
    }

    function vs(ss, Cs, ts, Ps, Os) {
      if (null !== ts && zs(ts)) {
        const {
          rootName: ss,
          rot: Cs
        } = ks.g[ts].meta;
        if (os.s[Cs].some((ss => {
            let [Cs, ts, ks] = ss;
            return Cs === Ps[0] && ts === Ps[1] && ks === Ps[2]
          }))) return {
          root: ss,
          rot: Cs
        }
      }
      const [hs, ps] = os.k[Os], xs = ss(Cs[0] - hs, Cs[1], Cs[2] - ps);
      return {
        root: (0, Es.g)(xs) ? os.A : os.w,
        rot: Os
      }
    }
  },
  40718: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ls,
      h: () => vs,
      l: () => Fs,
      k: () => as,
      m: () => Bs,
      q: () => Vs,
      r: () => cs,
      u: () => bs
    });
    var ks = ts(8381),
      os = ts(40721),
      Es = ts(404);
    const Ps = {
        YP: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(Es.Uc.map((ss => [ss, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(Es.Uc.map((ss => [ss, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Os = {
        [ks.e.WOOD]: {},
        [ks.e.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [ks.e.SPEED]: {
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
      zs = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      hs = {
        YP: 2.5,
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
        steering: zs
      },
      ps = {
        ...zs,
        gripStrength: 5,
        turnRate: 2.2
      },
      xs = {
        YP: 3,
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
        steering: ps,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Ds(ss, Cs) {
      return {
        ...xs,
        speedMultiplier: Cs,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ss
        },
        horizontalBounciness: 0,
        steering: {
          ...ps,
          turnRate: 1.65
        }
      }
    }
    const qs = {
      [ks.h.KART]: {},
      [ks.h.OFF_ROADER]: xs,
      [ks.h.CAR]: {
        YP: 2.75,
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
          ...zs,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((ss => [ss, .6])))
      },
      [ks.h.GOLD_MINING_DRILL]: Ds("Gold Mining Drill", 5),
      [ks.h.IRON_MINING_DRILL]: Ds("Iron Mining Drill", 4),
      [ks.h.DIAMOND_MINING_DRILL]: Ds("Diamond Mining Drill", 6),
      [ks.h.MOONSTONE_MINING_DRILL]: Ds("Moonstone Mining Drill", 7),
      [ks.h.ARMORED_CAR]: {
        YP: 4.5,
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
          ...zs,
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

    function fs(ss) {
      return {
        model: "cameraDirection",
        maxSpeed: ss,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Hs = {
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
          activeMovementType: ks.n.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: fs(13)
      },
      Ts = {
        [ks.l.WOOD]: {},
        [ks.l.IRON]: {
          airborneMovement: fs(17)
        },
        [ks.l.GOLD]: {
          airborneMovement: fs(21)
        },
        [ks.l.DIAMOND]: {
          airborneMovement: fs(25)
        }
      },
      Ms = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Xs("Red"),
        airborneMode: {
          activeMovementType: ks.n.FLOATING,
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
      ws = {
        [ks.b.YELLOW]: Xs("Yellow"),
        [ks.b.WHITE]: Xs("White"),
        [ks.b.RED]: Xs("Red"),
        [ks.b.PURPLE]: Xs("Purple"),
        [ks.b.PINK]: Xs("Pink"),
        [ks.b.ORANGE]: Xs("Orange"),
        [ks.b.MAGENTA]: Xs("Magenta"),
        [ks.b.LIME]: Xs("Lime"),
        [ks.b.LIGHT_GRAY]: Xs("Light Gray"),
        [ks.b.LIGHT_BLUE]: Xs("Light Blue"),
        [ks.b.GREEN]: Xs("Green"),
        [ks.b.GRAY]: Xs("Gray"),
        [ks.b.CYAN]: Xs("Cyan"),
        [ks.b.BROWN]: Xs("Brown"),
        [ks.b.BLUE]: Xs("Blue"),
        [ks.b.BLACK]: Xs("Black")
      };

    function Xs(ss) {
      return {
        effect: {
          name: "Floating",
          icon: `${ss} Balloon`,
          duration: 16e3
        }
      }
    }
    const As = {
      [ks.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [ks.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [ks.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [ks.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Ss = ts(11557),
      us = function(ss) {
        return ss[ss.Unset = 0] = "Unset", ss[ss.Off = 1] = "Off", ss[ss.On = 2] = "On", ss
      }(us || {});
    class ns {
      constructor(ss, Cs) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...os.d,
          ...ss
        };
        const ts = {};
        for (const os in Cs) {
          const ss = Number(os);
          ts[ss] = {
            ...this.baseSettings,
            ...Cs[ss]
          }
        }
        this.tierSettings = {
          ...ts
        };
        const ks = {},
          Es = {};
        for (const os in this.baseSettings) {
          const ss = this.baseSettings[os];
          if ("number" !== typeof ss) continue;
          let Cs = ss,
            ts = ss;
          for (const ks in this.tierSettings) {
            const ss = this.tierSettings[ks][os];
            "number" === typeof ss && (ss > ts && (ts = ss), ss < Cs && (Cs = ss))
          }
          ks[os] = Cs, Es[os] = ts
        }
        this.minSettings = {
          ...ks
        }, this.maxSettings = {
          ...Es
        };
        const Ps = this.buildTierLookups((ss => ss.speedMultiplierByBlock), vs),
          Os = this.buildTierLookups((ss => ss.canAutoStepByBlock), ls);
        this.baseBlockLookups = {
          speedMultiplier: Ps.base,
          canAutoStep: Os.base
        };
        const zs = {};
        for (const os in this.tierSettings) {
          const ss = Number(os);
          zs[ss] = {
            speedMultiplier: Ps.tiers[ss],
            canAutoStep: Os.tiers[ss]
          }
        }
        this.tierBlockLookups = zs
      }
      getAllSettingsForTier(ss) {
        return null === ss ? this.baseSettings : this.tierSettings[ss]
      }
      getBlockLookupsForTier(ss) {
        return null === ss ? this.baseBlockLookups : this.tierBlockLookups[ss]
      }
      getMinSetting(ss) {
        return this.minSettings[ss]
      }
      getMaxSetting(ss) {
        return this.maxSettings[ss]
      }
      buildTierLookups(ss, Cs) {
        const ts = ss(this.baseSettings),
          ks = Cs(ts),
          os = {};
        for (const Es in this.tierSettings) {
          const Ps = Number(Es),
            Os = ss(this.tierSettings[Ps]);
          os[Ps] = Os === ts ? ks : Cs(Os)
        }
        return {
          base: ks,
          tiers: os
        }
      }
    }

    function vs(ss) {
      return (0, Es.Wc)(ss) ? null : (0, Es.ib)(Ss.l, (Cs => {
        var ts;
        return null !== (ts = ss[(0, Ss.e)(Cs)]) && void 0 !== ts ? ts : 1
      }), Float64Array)
    }

    function ls(ss) {
      return (0, Es.Wc)(ss) ? null : (0, Es.ib)(Ss.l, (Cs => {
        const ts = ss[(0, Ss.e)(Cs)];
        return void 0 === ts ? us.Unset : ts ? us.On : us.Off
      }), Uint8Array)
    }

    function Vs(ss, Cs, ts) {
      if (ss) {
        let ts = !1;
        for (let ks = 0; ks < Cs.length; ks++) {
          const os = ss[Cs[ks]];
          if (os === us.On) return !0;
          os === us.Off && (ts = !0)
        }
        if (ts) return !1
      }
      return ts
    }
    const Gs = {
      [ks.q.DEFAULT]: new ns(os.d, {}),
      [ks.q.BOAT]: new ns(Ps, Os),
      [ks.q.GLIDER]: new ns(Hs, Ts),
      [ks.q.BALLOON]: new ns(Ms, ws),
      [ks.q.SLEEPING]: new ns({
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
      }, As),
      [ks.q.RIDING_MOB]: new ns({
        YP: 1,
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
      [ks.q.CAR]: new ns(hs, qs),
      [ks.q.HOVERCRAFT]: new ns({
        YP: .5,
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

    function as(ss) {
      return Gs[ss]
    }

    function Fs(ss, Cs) {
      return Gs[ss].getAllSettingsForTier(Cs)
    }

    function* Bs() {
      for (const ss in Gs) {
        const Cs = Number(ss);
        yield Cs
      }
    }

    function bs(ss, Cs, ts) {
      const ks = Cs ? ss.fluidSpeedMultiplier : ts ? ss.landSpeedMultiplier : ss.airSpeedMultiplier;
      return ss.speedMultiplier * ks
    }

    function cs(ss, Cs, ts) {
      return null !== ss.fixedHeading ? ss.fixedHeading : ss.steering ? Cs : ts
    }
  },
  40730: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(416),
      os = ts.n(ks),
      Es = ts(2291);
    let Ps;
    var Os, zs, hs, ps, xs, Ds, qs, fs, Hs;
    const Ts = [1, "b", 0, "h", 173, 9, "g", 67, 204, 40, 8, 255, "length", 13, 168, 3, 26, "undefined", void 0, 182, "d", "c", 150, 63, 6, "fromCodePoint", 7, 12, "push", 171, 246, 46, 89, 177, 91, 5, 8191, 88, 14, 4, 2, 28, 19, "f", 92, 22, 161, 242, "a", 16, 138, 512, 224, 189, "i", 112, 95, 62, 15, 93, 126, 52, 136, 38, 71, 94, 213, 1023, 127, 31, 128, 18, 184, 170, 143, 32, 24, 10, 64, 65535, 17, 107, 223, 231, 77, 54, "e", 113, 124, 125, null, 120, 121, 122, 123, 129, 139, 140, 116, 199, 243, "nf", 23, 20, 190, 151, 148, 84, 146, 111, 119, 66, 158, 56, "on"];

    function Ms(...ss) {
      return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = function(...ss) {
        for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[0]] = 'tOo4u(7vw/P<{Un$HZC|XRp:&L@B~dT2gr^15,?hmj%+]Fqzi}cy=6_MfVYsk;WIl)*Q>NE"JbAe!S.DaG#K89[x`30', ss[Ts[1]] = "" + (ss[Ts[2]] || ""), ss[-Ts[4]] = ss[Ts[1]].length, ss[Ts[9]] = [], ss[Ts[7]] = Ts[2], ss[Ts[8]] = Ts[2], ss[Ts[6]] = -Ts[0]), ss[Ts[3]] = Ts[2]; ss[Ts[3]] < ss[-Ts[4]]; ss[Ts[3]]++)
          if (ss[Ts[5]] = ss[Ts[0]].indexOf(ss[Ts[1]][ss[Ts[3]]]), ss[Ts[5]] !== -Ts[0])
            if (ss[Ts[6]] < Ts[2]) ss[Ts[6]] = ss[Ts[5]];
            else {
              Fs(ss[Ts[6]] += ss[Ts[5]] * Ts[34], ss[Ts[7]] |= ss[Ts[6]] << ss[Ts[8]], ss[Ts[8]] += (ss[Ts[6]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
              do {
                Fs(ss[Ts[9]].push(ss[Ts[7]] & Ts[11]), ss[Ts[7]] >>= Ts[10], ss[Ts[8]] -= Ts[10])
              } while (ss[Ts[8]] > Ts[26]);
              ss[Ts[6]] = -Ts[0]
            } return ss[Ts[6]] > -Ts[0] && ss[Ts[9]].push((ss[Ts[7]] | ss[Ts[6]] << ss[Ts[8]]) & Ts[11]), ws(ss[Ts[9]])
      }(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
    }

    function ws(...ss) {
      return ss[Ts[12]] = Ts[0], typeof ps !== Ts[17] && ps ? (new ps).decode(new xs(ss[Ts[2]])) : typeof Ds !== Ts[17] && Ds ? Ds.from(ss[Ts[2]]).toString("utf-8") : Hs(ss[Ts[2]])
    }

    function Xs(...ss) {
      if (ss[Ts[12]] = Ts[15], ss[Ts[2]] === function(...ss) {
          return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = function(...ss) {
            for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[0]] = '<iOEXc7fC]+tvWJxbQT|nM!~zd)1SNaRA#?{=8m:"gF^@K35*qPpY6,I$9y[UkresGV;wj/o4}h>LlHDZB2(%_u.0`&', ss[Ts[31]] = "" + (ss[Ts[2]] || ""), ss[Ts[21]] = ss[Ts[31]].length, ss[Ts[39]] = [], ss[Ts[35]] = Ts[2], ss[Ts[24]] = Ts[2], ss[-Ts[33]] = -Ts[0]), ss[Ts[32]] = Ts[2]; ss[Ts[32]] < ss[Ts[21]]; ss[Ts[32]]++)
              if (ss[Ts[5]] = ss[Ts[0]].indexOf(ss[Ts[31]][ss[Ts[32]]]), ss[Ts[5]] !== -Ts[0])
                if (ss[-Ts[33]] < Ts[2]) ss[-Ts[33]] = ss[Ts[5]];
                else {
                  Fs(ss[-Ts[33]] += ss[Ts[5]] * Ts[34], ss[Ts[35]] |= ss[-Ts[33]] << ss[Ts[24]], ss[Ts[24]] += (ss[-Ts[33]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                  do {
                    Fs(ss[Ts[39]].push(ss[Ts[35]] & Ts[11]), ss[Ts[35]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
                  } while (ss[Ts[24]] > Ts[26]);
                  ss[-Ts[33]] = -Ts[0]
                } return ss[-Ts[33]] > -Ts[0] && ss[Ts[39]].push((ss[Ts[35]] | ss[-Ts[33]] << ss[Ts[24]]) & Ts[11]), ws(ss[Ts[39]])
          }(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
        }(87)) return ss[Ts[0]] + ss[Ts[40]]
    }

    function As() {}
    Fs(Os = {}, zs = ["nVL7zS2zeWpDO", 'y,]A8c6vy_LNJJN|R"x_nW*7F6<)I?l%h@gTS!B|WCEa@G`H1/a7', "XAD!j_twjWBYSu", "Hm:~I8?T%sIOk4RBuCo", 'My#wYJ:6WwD$?L.@Q_:}r9L1[|dZa$p~.bx~uWPC`Z]u#NT&},N"<M>>1|', ">ia_)5ydO/9LU5;Zk)7=8c/jt/gn^LbLJF#g*JT=7P", ":mh=rsZO", '1y9!$"]mVWM!.?am', "?VMu&!.&VXf<1c7?q+j7ihClo{<M35@~At", '6/H7KN9:.<yR"@W5:_4', "F>v_CW|6An*1+?QZc)}y4[)yJ):BoLO+~^Tu", 'w>q/t8xO=/_uH"zhGE:rQqQVVYA67(OC?):Tx?|O', ".f!dyh}|GkIfFH]?PqJ}H!vLd*SdLJe?~,`7", "d)d~8c:vbW+", 'b>wyTb?Y~Z;OaBt:WnS"S!9ZH*i~;i[m', "s4e($c$UR|Aq$ov", "e>ogbi<LVn3w6kr2Lk<g0!}U}_]", "|yRu{?gTk)c", "QWZ_#rNdiIaQ`u9pj70g3?;:JUU#ju>,,@o", ",+9AQMNOhl#cT(%2,>XvWkSD,UXDV}t:rVd~B", '5,4gvDG1+s@Z=BHBQ7Ncsq9V!ZTvPGg5a)gy8"t', "_:g7=qG1iknMBn~TV_E!yet&X_dMT}m|#2=AsyQ1!f`L,u<", "]:/_rz3V{n", "I^#ybimCd*8S?}%L|7@y3Vio", "ZV,=niy13noeHz%?>:cJgsw&TIx{W}ITU{f}%fc[4/2J$@0~", 'FZ_=bGbNtkjsism@%Weg]e"dAXy*O', '2>*dT_5{D6$X=KZh{"1AGNqqc|#}*Nd1H/abHGO1l{ue/id1Rq7!X', ";ieA3.1zo$pDx4", 'nI#y)i9ZD6"b810d7d.~g1jv(', "(CQSceed/nCJ.oaBaf2bxV?{iC}ap;u2Q,x=>q!mH/&W&sFh:k#w~", ";ns6>q|j>|_Cji2dMi^Sm}yO.I:XPG:1", "&+Z_kEX=n*>IYGm2(kfyL.`&[luY(HcB9iJ}T=(O", "~$cBzhwl|/{>t8WZ1y$T[NOIe)3qpG3:iV!dUNRz2*9(o(#Bvg$/eNt", "I)(2a=wqO{d&:?A?:m8d+bd|/Y1DsYPLg+hu", "e%m7a=zUm)t/54A2(VBJSikAvU*qG5m|&Ax~}I=YpU", "?yh~iYAT&Yb13&k1c)nr{", "y,{SF>9:O_2ZNie|#Xg7", 'l/&rxs"j^$1', 'ay7rJARUtC_~UH<hE_M!rscoH/"SEUoC=yMbMDLdD$_*J$,,[sx_*J@&HI(/O', "mVUv*5,|r{2n6JHBc^K6p", "d,&T;k|dVXU>3}k5rm(P", '?dZe)k6OvXCU<cYdE/D}D"<GK|"}|c7?n@t_2s`q;C^)WUChg>"u,zd|]RY', '!:.vN^=q0)QgKEj|[yoS"AX=(YT=7,m|]+yJb!wwq$', '|mW2p"DdS<yN8k;5aEO', '17eS`=Hw*/*giB1C),MbKWDI||NSPn+?S<"!K?HYv', "/}Og1b?aEl7TWLH@*,sSiy&=ns;}8sH^Cy,u[!=l2$M*c;qmL_1d~", '9%N2?aMUbXGG}u.hUIQc2z"VcV~iUka^W~;Pw^Dv7', 'fFkPNJU|bWJuWL3HJ%MujeI1%nTJ"E{?!WS"sD@aR|%N1Ye|2>c6PNyUl$', "Z@}y,;fo", "9y6~%E$LK|TM6HAhn7K(sq<LGklIo,R1.f2!m>$Ly{{Hzo,CPO", "bfkSgs>YzC`ER5!@uCS@$?t", '!,t_NM*7k)Ci_Lg%DyBAJ!defX9E"$@jSF^SpV9Z}Ir!bJc~.Z(2!it', 'DZ$/7^)y8U5MEUkj{,(cH"[=i/>SZ5(+)4TM*W0[)IJ}2#P', "*:~d=yc=]68I[}7", "c^H.|.zj!nLPduW&/gs6,9veK/lw_U3H[FT/]#.^xXoBl4", "&gCeGN+9t{>LIY,&H+QgB_;dK/r!AEQZbt", "=_%eN61Ie)Va8z7,Q>=dmbA=;<Kpp(", 'C/NPq}|1C_Z^g4pm:mq=K"HY9lv4$c*&u}LBj>y:*_|yQ?U|0t', 'R73y@bCA*{[EHJ1Lc7rBd"0aH*1R)Jr2_^uP<W:6Z{', "o{R2#?Sy!<;f<@8~okR2j,yU~)sI|cO&zX`bT;l7xYs", 'EiL.mf%Co|{#y?_^pV2}yIAmi{csisuC4kg/"W6:||Afiz0~#b!czeVO', "A78Agmt", "34_=UV?5v", 'k2%e|KoldsxGrH]@Kh7vj>qYo$Q*+E1T,+[~3..&D{~ZEGX~"F4(', "b4p2|VgofZzsB@G@`Zy6OGHq7", "`<kSYEp=#Vr4QY@%}^V_}Ihe6|", "N4N2*A%CcV~Xw$jh`WUPuJt", "G)2uGMq{bW|DNLo5f4~SL=/eu", ">>>Syq7wW<~DK$,|S)r_/V,vaICY=4*&YsN!},pqk<*<GiBd8yO7", "Y/egp9nwZIAa`uCXmizb+ydI{nXiO57L3^M/<G|v?Y;LDocm64M~4[*Yu", "17NAg>IO0Z(DX4", "Ni%exK%qVZ~2WU)5", '#7x}5ms1u/"ET#TZXO', "+:2uVy&A>leOkB]LDWU!T.Vd#/OeaBLjo_QwjfBv]6_*O", "d)8dW^CY}C<#)uc~z{mTb!6U^{%vSJHB=28(EAXaN|pD%;i@SsT/", "Hk&b7WE&[Y:!_Yt+8i<JYJyz?lIL&B(,Ogb7KF[=&X", "e<_u&KVUG/`$^UIdb%o", "I^LTtMvj4_z~VHnX3iuvOi/j1lO7+o@:Vt", "RAU2^>VIfY>R*,;dgiUPN6@wi{P;?U%@=_}g.WB|l6o;p;{", "+,>PJ!n5Q/}*(i0dv}2b}ea&mY12ksrZM)62B.f[`Y~", "14J}+bBje<RJJ5CXU@}_>^tC(P&)zo`pxt", "_>E~+IK9GVQR{s61m78cS5VjSCVg]zuTg7a_!575,U1", "o$FMCcCEjZ1!q,(25>./hb8{AZ_v,H>CpgSAw5xN`Yh", "{A}_dKsU+nSCBo3^y,jyL?$U{W<)t425eWr7MS&lZV:yR512Bdk6WJ~oWs8$O", "368(HWa^i{[{Nk):V:t7", '>_FA#?kq9U{D(GTT]{@J;iNdo{<XqLECh"DbX=aAZ/JQ|@^T>^I~X', "_VRPlAn=Q_rsrJg%8yq~FIt", "ww)lUU6i", "wA>Afqwo", "2I(^", "VlpW{:LD3_dX:J%:Q&;^", "f>^Zkf;vcO.R$iPQQ;[W", '^*9S<okIW!/c.%"sfSP^', "m6@WpS3fE^Vt<CZQflh^", "==nP{{~y", "?%Q^.>Gm", "0*`0a+dm", "_MhE1", "0*`0s~{p", "qtQgV", '7SjB#?.i#"Q', "D76xSz@UGp[", 'O"34s144b9?', "Ld07UmYL?vF", 'k2"hN}TTI#"', "c9.,#..o?F%", "&hTGgsJ3SzE", "*y?2SGXo", "l=yCG/pP", "f!jT", "bsyT:wE", "f=8M", "qP6Iwl_B", ",:(iP@2", "#w%d.,zB", "_wc&K+zB", "wwtd", "#w=<6$qEc", "gz/tShNrc", "``4iwhEUc", "#w=<z,AB", "R;%d_r0B", "]5GM8+#B", "rRG88|]B", '@~q8"<#B', "y~+,<UAB", "&;<hD=:B", "m5c&grAB", "83+,P<Lk", "?ff8j", "Fw%d", "tw=hE", "5`m8F", "&1N~%loB", "qPaij", "#w=<6$]B", "Ww},z,AB", "R;=<[|lB", "8`0<A", "m5~8nu.B", "8i~MF+2", "m5~8j|>FyE", "8Pz<!|qE,Y", "ST~MwhEUc", "m5~8j|_B", "R;G8[,`k", "&;O8sr1B", "F3+,P<2", "}POM", "Kwai", "gw|1", "(7/C", "$%&2aXTd", "*(VA_", "4[#1", "s6ej", "Kw0<|U5B", "Q0;1vnxk", "kICdo?>B", "_z@,UUzB", "OiJM", "p5ai", "y`~8p=:B", "qhJM", "_`J8$,0B", "`3an`r.B", '"yAdrUAB', "N:@}sr2", "~AYbyxFC", "OLYT", "0.3b^8,C", "0$X>UHD", '"c)GX8iC', "J.Yb|+dC", "=L3TUe/", "WyKL~axQ", "834!^", "u~+,<UAB", "_`J8O<eB"]), Fs(hs = function(...ss) {
      Fs(ss[Ts[12]] = Ts[2], ss[Ts[13]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[Ts[1]] = Ts[18], ss[Ts[14]] = []);
      try {
        Fs(ss[Ts[1]] = Object, ss[Ts[14]][Ts[28]]("".__proto__.constructor.name))
      } catch (zs) {}
      ss: for (ss[Ts[15]] = Ts[2]; ss[Ts[15]] < ss[Ts[13]][Ts[12]]; ss[Ts[15]]++) try {
        for (ss[Ts[1]] = ss[Ts[13]][ss[Ts[15]]](), ss[-Ts[16]] = Ts[2]; ss[-Ts[16]] < ss[Ts[14]][Ts[12]]; ss[-Ts[16]]++)
          if (typeof ss[Ts[1]][ss[Ts[14]][ss[-Ts[16]]]] === Ts[17]) continue ss;
        return ss[Ts[1]]
      } catch (zs) {}
      return ss[Ts[1]] || this
    }() || {}, ps = hs.TextDecoder, xs = hs.Uint8Array, Ds = hs.lx, qs = hs.String || String, fs = hs.Array || Array, Hs = function(...ss) {
      return Fs(ss[Ts[12]] = Ts[2], ss[Ts[29]] = new fs(Ts[70]), ss[Ts[30]] = qs[Ts[25]] || qs.fromCharCode, ss[Ts[19]] = []),
        function(...Cs) {
          for (Fs(Cs[Ts[12]] = Ts[0], Cs[-Ts[22]] = Ts[18], Cs[Ts[1]] = Ts[18], Cs[Ts[21]] = Cs[Ts[2]][Ts[12]], ss[Ts[19]][Ts[12]] = Ts[2]), Cs[Ts[20]] = Ts[2]; Cs[Ts[20]] < Cs[Ts[21]];) Fs(Cs[Ts[1]] = Cs[Ts[2]][Cs[Ts[20]]++], Cs[Ts[1]] <= Ts[68] ? Cs[-Ts[22]] = Cs[Ts[1]] : Cs[Ts[1]] <= Ts[82] ? Cs[-Ts[22]] = (Cs[Ts[1]] & Ts[69]) << Ts[24] | Cs[Ts[2]][Cs[Ts[20]]++] & Ts[23] : Cs[Ts[1]] <= 239 ? Cs[-Ts[22]] = (Cs[Ts[1]] & Ts[58]) << Ts[27] | (Cs[Ts[2]][Cs[Ts[20]]++] & Ts[23]) << Ts[24] | Cs[Ts[2]][Cs[Ts[20]]++] & Ts[23] : qs[Ts[25]] ? Cs[-Ts[22]] = (Cs[Ts[1]] & Ts[26]) << Ts[71] | (Cs[Ts[2]][Cs[Ts[20]]++] & Ts[23]) << Ts[27] | (Cs[Ts[2]][Cs[Ts[20]]++] & Ts[23]) << Ts[24] | Cs[Ts[2]][Cs[Ts[20]]++] & Ts[23] : (Cs[-Ts[22]] = Ts[23], Cs[Ts[20]] += Ts[15]), ss[Ts[19]][Ts[28]](ss[Ts[29]][Cs[-Ts[22]]] || (ss[Ts[29]][Cs[-Ts[22]]] = ss[Ts[30]](Cs[-Ts[22]]))));
          return ss[Ts[19]].join("")
        }
    }()), Ms(Ts[37]) + "D" in As && function(...ss) {
      Fs(ss[Ts[12]] = Ts[2], ss[Ts[48]] = function(...ss) {
        function Cs(...ss) {
          return ss[Ts[12]] = Ts[0], hs(Es(Ds(ss[Ts[2]])))
        }

        function ts(...ss) {
          return ss[Ts[12]] = Ts[40], hs(Ps(Ds(ss[Ts[2]]), Ds(ss[Ts[0]])))
        }

        function ks(...ss) {
          return ss[Ts[12]] = Ts[40], ps(Ps(Ds(ss[Ts[2]]), Ds(ss[Ts[0]])))
        }

        function os(...ss) {
          return ss[Ts[12]] = Ts[15], xs(Ps(Ds(ss[Ts[2]]), Ds(ss[Ts[0]])), ss[Ts[40]])
        }

        function Es(...ss) {
          return ss[Ts[12]] = Ts[0], fs(Vs(qs(ss[Ts[2]]), ss[Ts[2]].length * Ts[10]))
        }

        function Ps(...ss) {
          function Cs(...ss) {
            for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[0]] = '+y^;."9x(2!wv*}1,?0$/|SHBDnGbYkmRIs`cK5XaUJMf&8jW@<qe~ulVF%z{Cd)o#6A=3r7:>h[gPTtOQpL]ENi4Z_', ss[-Ts[44]] = "" + (ss[Ts[2]] || ""), ss[Ts[46]] = ss[-Ts[44]].length, ss[Ts[20]] = [], ss[-Ts[47]] = Ts[2], ss[Ts[43]] = Ts[2], ss[Ts[6]] = -Ts[0]), ss[Ts[45]] = Ts[2]; ss[Ts[45]] < ss[Ts[46]]; ss[Ts[45]]++)
              if (ss[Ts[5]] = ss[Ts[0]].indexOf(ss[-Ts[44]][ss[Ts[45]]]), ss[Ts[5]] !== -Ts[0])
                if (ss[Ts[6]] < Ts[2]) ss[Ts[6]] = ss[Ts[5]];
                else {
                  Fs(ss[Ts[6]] += ss[Ts[5]] * Ts[34], ss[-Ts[47]] |= ss[Ts[6]] << ss[Ts[43]], ss[Ts[43]] += (ss[Ts[6]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                  do {
                    Fs(ss[Ts[20]].push(ss[-Ts[47]] & Ts[11]), ss[-Ts[47]] >>= Ts[10], ss[Ts[43]] -= Ts[10])
                  } while (ss[Ts[43]] > Ts[26]);
                  ss[Ts[6]] = -Ts[0]
                } return ss[Ts[6]] > -Ts[0] && ss[Ts[20]].push((ss[-Ts[47]] | ss[Ts[6]] << ss[Ts[43]]) & Ts[11]), ws(ss[Ts[20]])
          }

          function ts(...ss) {
            return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = Cs(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
          }
          ss[Ts[12]] = Ts[40], ss[Ts[48]] = qs(ss[Ts[2]]), ss[Ts[48]].length > Ts[49] && (ss[Ts[48]] = Vs(ss[Ts[48]], ss[Ts[2]].length * Ts[10]));
          var ks = Array(Ts[49]),
            os = Array(Ts[49]);
          for (ss[Ts[15]] = Ts[2]; ss[Ts[15]] < Ts[49]; ss[Ts[15]]++) Fs(ks[ss[Ts[15]]] = 909522486 ^ ss[Ts[48]][ss[Ts[15]]], os[ss[Ts[15]]] = 1549556828 ^ ss[Ts[48]][ss[Ts[15]]]);
          return ss[-Ts[50]] = Vs(ks.concat(qs(ss[Ts[0]])), Ts[51] + ss[Ts[0]].length * Ts[10]), fs(Vs(os.concat(ss[-Ts[50]]), Xs(ts(Ts[65]), Ts[51], 256)))
        }

        function hs(...Cs) {
          function ts(...ss) {
            for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[0]] = 'vmpeYJojChPMt@{G31X8(u/k6Vn0w7xq?zs5>I<]`dcZR+D"%f#ENg29AUyrL,:H.*bB~4=^S)|!}&la[WKOQF$i;T_', ss[Ts[52]] = "" + (ss[Ts[2]] || ""), ss[-Ts[53]] = ss[Ts[52]].length, ss[Ts[39]] = [], ss[Ts[35]] = Ts[2], ss[Ts[55]] = Ts[2], ss[Ts[6]] = -Ts[0]), ss[Ts[10]] = Ts[2]; ss[Ts[10]] < ss[-Ts[53]]; ss[Ts[10]]++)
              if (ss[Ts[54]] = ss[Ts[0]].indexOf(ss[Ts[52]][ss[Ts[10]]]), ss[Ts[54]] !== -Ts[0])
                if (ss[Ts[6]] < Ts[2]) ss[Ts[6]] = ss[Ts[54]];
                else {
                  Fs(ss[Ts[6]] += ss[Ts[54]] * Ts[34], ss[Ts[35]] |= ss[Ts[6]] << ss[Ts[55]], ss[Ts[55]] += (ss[Ts[6]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                  do {
                    Fs(ss[Ts[39]].push(ss[Ts[35]] & Ts[11]), ss[Ts[35]] >>= Ts[10], ss[Ts[55]] -= Ts[10])
                  } while (ss[Ts[55]] > Ts[26]);
                  ss[Ts[6]] = -Ts[0]
                } return ss[Ts[6]] > -Ts[0] && ss[Ts[39]].push((ss[Ts[35]] | ss[Ts[6]] << ss[Ts[55]]) & Ts[11]), ws(ss[Ts[39]])
          }

          function ks(...ss) {
            return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = ts(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
          }
          Cs[Ts[12]] = Ts[0];
          try {
            ss[Ts[34]]
          } catch (os) {
            ss[Ts[34]] = Ts[2]
          }
          for (Fs(Cs[Ts[57]] = ss[Ts[34]] ? ks(Ts[56]) + ks(96) + ks(97) : ks(Ts[56]) + ks(98) + ks(99), Cs[Ts[40]] = "", Cs[Ts[15]] = Ts[18]), Cs[Ts[20]] = Ts[2]; Cs[Ts[20]] < Cs[Ts[2]].length; Cs[Ts[20]]++) Fs(Cs[Ts[15]] = Cs[Ts[2]].charCodeAt(Cs[Ts[20]]), Cs[Ts[40]] += Cs[Ts[57]].charAt(Cs[Ts[15]] >>> Ts[39] & Ts[58]) + Cs[Ts[57]].charAt(Cs[Ts[15]] & Ts[58]));
          return Cs[Ts[40]]
        }

        function ps(...Cs) {
          function ts(...ss) {
            for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[48]] = '&UnAHBSfTdPgIrpuO]v6JE$e%Y{Gwx07cN2*Q|s!i[/yq83L?K(C4Fhz:"o=91^<X#+@ZDR;m~W)M,}Vablj.k>t5_`', ss[Ts[40]] = "" + (ss[Ts[2]] || ""), ss[-Ts[59]] = ss[Ts[40]].length, ss[-Ts[62]] = [], ss[Ts[61]] = Ts[2], ss[-Ts[33]] = Ts[2], ss[-Ts[60]] = -Ts[0]), ss[Ts[3]] = Ts[2]; ss[Ts[3]] < ss[-Ts[59]]; ss[Ts[3]]++)
              if (ss[Ts[54]] = ss[Ts[48]].indexOf(ss[Ts[40]][ss[Ts[3]]]), ss[Ts[54]] !== -Ts[0])
                if (ss[-Ts[60]] < Ts[2]) ss[-Ts[60]] = ss[Ts[54]];
                else {
                  Fs(ss[-Ts[60]] += ss[Ts[54]] * Ts[34], ss[Ts[61]] |= ss[-Ts[60]] << ss[-Ts[33]], ss[-Ts[33]] += (ss[-Ts[60]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                  do {
                    Fs(ss[-Ts[62]].push(ss[Ts[61]] & Ts[11]), ss[Ts[61]] >>= Ts[10], ss[-Ts[33]] -= Ts[10])
                  } while (ss[-Ts[33]] > Ts[26]);
                  ss[-Ts[60]] = -Ts[0]
                } return ss[-Ts[60]] > -Ts[0] && ss[-Ts[62]].push((ss[Ts[61]] | ss[-Ts[60]] << ss[-Ts[33]]) & Ts[11]), ws(ss[-Ts[62]])
          }

          function ks(...ss) {
            return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = ts(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
          }
          Cs[Ts[12]] = Ts[0];
          try {
            ss[Ts[0]]
          } catch (os) {
            ss[Ts[0]] = ""
          }
          for (Fs(Cs[Ts[48]] = ks(100) + ks(101) + ks(102) + ks(103) + ks(104) + ks(105) + ks(106) + "/", Cs[-Ts[63]] = "", Cs[Ts[21]] = Cs[Ts[2]].length), Cs[Ts[20]] = Ts[2]; Cs[Ts[20]] < Cs[Ts[21]]; Cs[Ts[20]] += Ts[15])
            for (Cs[Ts[64]] = Cs[Ts[2]].charCodeAt(Cs[Ts[20]]) << Ts[49] | (Cs[Ts[20]] + Ts[0] < Cs[Ts[21]] ? Cs[Ts[2]].charCodeAt(Cs[Ts[20]] + Ts[0]) << Ts[10] : Ts[2]) | (Cs[Ts[20]] + Ts[40] < Cs[Ts[21]] ? Cs[Ts[2]].charCodeAt(Cs[Ts[20]] + Ts[40]) : Ts[2]), Cs[Ts[24]] = Ts[2]; Cs[Ts[24]] < Ts[39]; Cs[Ts[24]]++) Cs[Ts[20]] * Ts[10] + Cs[Ts[24]] * Ts[24] > Cs[Ts[2]].length * Ts[10] ? Cs[-Ts[63]] += ss[Ts[0]] : Cs[-Ts[63]] += Cs[Ts[48]].charAt(Cs[Ts[64]] >>> Ts[24] * (Ts[15] - Cs[Ts[24]]) & Ts[23]);
          return Cs[-Ts[63]]
        }

        function xs(...ss) {
          var Cs, ts, ks, os;
          for (Fs(ss[Ts[12]] = Ts[40], ss[-Ts[65]] = ss[Ts[0]].length, ss[Ts[42]] = Array()), ss[Ts[22]] = Array(Math.ceil(ss[Ts[2]].length / Ts[40])), Cs = Ts[2]; Cs < ss[Ts[22]].length; Cs++) ss[Ts[22]][Cs] = ss[Ts[2]].charCodeAt(Cs * Ts[40]) << Ts[10] | ss[Ts[2]].charCodeAt(Cs * Ts[40] + Ts[0]);
          for (; ss[Ts[22]].length > Ts[2];) {
            for (Fs(os = Array(), ks = Ts[2]), Cs = Ts[2]; Cs < ss[Ts[22]].length; Cs++) Fs(ks = (ks << Ts[49]) + ss[Ts[22]][Cs], ts = Math.floor(ks / ss[-Ts[65]]), ks -= ts * ss[-Ts[65]]), (os.length > Ts[2] || ts > Ts[2]) && (os[os.length] = ts);
            Fs(ss[Ts[42]][ss[Ts[42]].length] = ks, ss[Ts[22]] = os)
          }
          for (ss[Ts[20]] = "", Cs = ss[Ts[42]].length - Ts[0]; Cs >= Ts[2]; Cs--) ss[Ts[20]] += ss[Ts[0]].charAt(ss[Ts[42]][Cs]);
          for (ss[Ts[47]] = Math.ceil(ss[Ts[2]].length * Ts[10] / (Math.log(ss[Ts[0]].length) / Math.log(Ts[40]))), Cs = ss[Ts[20]].length; Cs < ss[Ts[47]]; Cs++) ss[Ts[20]] = ss[Ts[0]][Ts[2]] + ss[Ts[20]];
          return ss[Ts[20]]
        }

        function Ds(...ss) {
          var Cs, ts;
          for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[48]] = "", ss[-Ts[66]] = -Ts[0]); ++ss[-Ts[66]] < ss[Ts[2]].length;) Fs(Cs = ss[Ts[2]].charCodeAt(ss[-Ts[66]]), ts = ss[-Ts[66]] + Ts[0] < ss[Ts[2]].length ? ss[Ts[2]].charCodeAt(ss[-Ts[66]] + Ts[0]) : Ts[2]), 55296 <= Cs && Cs <= 56319 && 56320 <= ts && ts <= 57343 && Fs(Cs = 65536 + ((Cs & Ts[67]) << Ts[77]) + (ts & Ts[67]), ss[-Ts[66]]++), Cs <= Ts[68] ? ss[Ts[48]] += String.fromCharCode(Cs) : Cs <= 2047 ? ss[Ts[48]] += String.fromCharCode(192 | Cs >>> Ts[24] & Ts[69], Ts[70] | Cs & Ts[23]) : Cs <= Ts[79] ? ss[Ts[48]] += String.fromCharCode(Ts[52] | Cs >>> Ts[27] & Ts[58], Ts[70] | Cs >>> Ts[24] & Ts[23], Ts[70] | Cs & Ts[23]) : Cs <= 2097151 && (ss[Ts[48]] += String.fromCharCode(240 | Cs >>> Ts[71] & Ts[26], Ts[70] | Cs >>> Ts[27] & Ts[23], Ts[70] | Cs >>> Ts[24] & Ts[23], Ts[70] | Cs & Ts[23]));
          return ss[Ts[48]]
        }

        function qs(...ss) {
          for (Fs(ss[Ts[12]] = Ts[0], ss[-Ts[74]] = Array(ss[Ts[2]].length >> Ts[40])), ss[Ts[1]] = Ts[2]; ss[Ts[1]] < ss[-Ts[74]].length; ss[Ts[1]]++) ss[-Ts[74]][ss[Ts[1]]] = Ts[2];
          for (ss[Ts[1]] = Ts[2]; ss[Ts[1]] < ss[Ts[2]].length * Ts[10]; ss[Ts[1]] += Ts[10]) ss[-Ts[74]][ss[Ts[1]] >> Ts[35]] |= (ss[Ts[2]].charCodeAt(ss[Ts[1]] / Ts[10]) & Ts[11]) << Ts[76] - ss[Ts[1]] % Ts[75];
          return ss[-Ts[74]]
        }

        function fs(...ss) {
          for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[24]] = ""), ss[Ts[40]] = Ts[2]; ss[Ts[40]] < ss[Ts[2]].length * Ts[75]; ss[Ts[40]] += Ts[10]) ss[Ts[24]] += String.fromCharCode(ss[Ts[2]][ss[Ts[40]] >> Ts[35]] >>> Ts[76] - ss[Ts[40]] % Ts[75] & Ts[11]);
          return ss[Ts[24]]
        }

        function Hs(...ss) {
          return ss[Ts[12]] = Ts[40], ss[Ts[2]] >>> ss[Ts[0]] | ss[Ts[2]] << Ts[75] - ss[Ts[0]]
        }

        function Ms(...ss) {
          return ss[Ts[12]] = Ts[40], ss[Ts[2]] >>> ss[Ts[0]]
        }

        function As(...ss) {
          return ss[Ts[12]] = Ts[15], ss[Ts[2]] & ss[Ts[0]] ^ ~ss[Ts[2]] & ss[Ts[40]]
        }

        function Ss(...ss) {
          return ss[Ts[12]] = Ts[15], ss[Ts[2]] & ss[Ts[0]] ^ ss[Ts[2]] & ss[Ts[40]] ^ ss[Ts[0]] & ss[Ts[40]]
        }

        function us(...ss) {
          return ss[Ts[12]] = Ts[0], Hs(ss[Ts[2]], Ts[40]) ^ Hs(ss[Ts[2]], Ts[13]) ^ Hs(ss[Ts[2]], Ts[45])
        }

        function ns(...ss) {
          return ss[Ts[12]] = Ts[0], Hs(ss[Ts[2]], Ts[24]) ^ Hs(ss[Ts[2]], 11) ^ Hs(ss[Ts[2]], 25)
        }

        function vs(...ss) {
          return ss[Ts[12]] = Ts[0], Hs(ss[Ts[2]], Ts[26]) ^ Hs(ss[Ts[2]], Ts[71]) ^ Ms(ss[Ts[2]], Ts[15])
        }

        function ls(...ss) {
          return ss[Ts[12]] = Ts[0], Hs(ss[Ts[2]], Ts[80]) ^ Hs(ss[Ts[2]], Ts[42]) ^ Ms(ss[Ts[2]], Ts[77])
        }

        function Vs(...Cs) {
          var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs;
          for (Fs(Cs[Ts[12]] = Ts[40], Cs[Ts[48]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Cs[Ts[1]] = new Array(Ts[78])), Fs(Cs[Ts[2]][Cs[Ts[0]] >> Ts[35]] |= Ts[70] << Ts[76] - Cs[Ts[0]] % Ts[75], Cs[Ts[2]][(Cs[Ts[0]] + Ts[78] >> Ts[5] << Ts[39]) + Ts[58]] = Cs[Ts[0]]), ps = Ts[2]; ps < Cs[Ts[2]].length; ps += Ts[49]) {
            for (Fs(ts = Cs[Ts[48]][Ts[2]], ks = Cs[Ts[48]][Ts[0]], os = Cs[Ts[48]][Ts[40]], Es = Cs[Ts[48]][Ts[15]], Ps = Cs[Ts[48]][Ts[39]], Os = Cs[Ts[48]][Ts[35]], zs = Cs[Ts[48]][Ts[24]], hs = Cs[Ts[48]][Ts[26]]), xs = Ts[2]; xs < Ts[78]; xs++) Fs(Cs[Ts[1]][xs] = xs < Ts[49] ? Cs[Ts[2]][xs + ps] : Gs(Gs(Gs(ls(Cs[Ts[1]][xs - Ts[40]]), Cs[Ts[1]][xs - Ts[26]]), vs(Cs[Ts[1]][xs - Ts[58]])), Cs[Ts[1]][xs - Ts[49]]), Ds = Gs(Gs(Gs(Gs(hs, ns(Ps)), As(Ps, Os, zs)), ss[Ts[20]][xs]), Cs[Ts[1]][xs]), qs = Gs(us(ts), Ss(ts, ks, os)), hs = zs, zs = Os, Os = Ps, Ps = Gs(Es, Ds), Es = os, os = ks, ks = ts, ts = Gs(Ds, qs));
            Fs(Cs[Ts[48]][Ts[2]] = Gs(ts, Cs[Ts[48]][Ts[2]]), Cs[Ts[48]][Ts[0]] = Gs(ks, Cs[Ts[48]][Ts[0]]), Cs[Ts[48]][Ts[40]] = Gs(os, Cs[Ts[48]][Ts[40]]), Cs[Ts[48]][Ts[15]] = Gs(Es, Cs[Ts[48]][Ts[15]]), Cs[Ts[48]][Ts[39]] = Gs(Ps, Cs[Ts[48]][Ts[39]]), Cs[Ts[48]][Ts[35]] = Gs(Os, Cs[Ts[48]][Ts[35]]), Cs[Ts[48]][Ts[24]] = Gs(zs, Cs[Ts[48]][Ts[24]]), Cs[Ts[48]][Ts[26]] = Gs(hs, Cs[Ts[48]][Ts[26]]))
          }
          return Cs[Ts[48]]
        }

        function Gs(...ss) {
          return Fs(ss[Ts[12]] = Ts[40], ss[Ts[48]] = (ss[Ts[2]] & Ts[79]) + (ss[Ts[0]] & Ts[79]), ss[Ts[80]] = (ss[Ts[2]] >> Ts[49]) + (ss[Ts[0]] >> Ts[49]) + (ss[Ts[48]] >> Ts[49])), ss[Ts[80]] << Ts[49] | ss[Ts[48]] & Ts[79]
        }
        return Fs(ss[Ts[12]] = Ts[2], ss[Ts[34]] = Ts[2], ss[Ts[0]] = ""), ss[Ts[20]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
          hex: Cs,
          b64: ks,
          any: os,
          hex_hmac: ts,
          b64_hmac: ks,
          any_hmac: os
        }
      }(), console.log(ss[Ts[48]]))
    }();
    const Ss = os()[Ms(Ts[81])](),
      us = os()[Ms(Ts[81])](),
      ns = os()[Ms(Ts[81])](),
      vs = os()[Ms(Ts[81])](),
      ls = os()[Ms(Ts[81])](),
      Vs = os()[Ms(Ts[81])](),
      Gs = os()[Ms(Ts[81])](),
      as = (...ss) => {
        function Cs(...ss) {
          return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = function(...ss) {
            for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[0]] = 'E1PRA0[{TsM&]+nHJ#BW(85Y.%~f^$:XC*piSlc9rgL=DuFGk}Ny>z6vm`";Iq?@b_oZ/Vaw3h!d2|Ox<,)jU47KQte', ss[Ts[1]] = "" + (ss[Ts[2]] || ""), ss[Ts[15]] = ss[Ts[1]].length, ss[Ts[39]] = [], ss[Ts[35]] = Ts[2], ss[Ts[43]] = Ts[2], ss[Ts[26]] = -Ts[0]), ss[Ts[10]] = Ts[2]; ss[Ts[10]] < ss[Ts[15]]; ss[Ts[10]]++)
              if (ss[Ts[5]] = ss[Ts[0]].indexOf(ss[Ts[1]][ss[Ts[10]]]), ss[Ts[5]] !== -Ts[0])
                if (ss[Ts[26]] < Ts[2]) ss[Ts[26]] = ss[Ts[5]];
                else {
                  Fs(ss[Ts[26]] += ss[Ts[5]] * Ts[34], ss[Ts[35]] |= ss[Ts[26]] << ss[Ts[43]], ss[Ts[43]] += (ss[Ts[26]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                  do {
                    Fs(ss[Ts[39]].push(ss[Ts[35]] & Ts[11]), ss[Ts[35]] >>= Ts[10], ss[Ts[43]] -= Ts[10])
                  } while (ss[Ts[43]] > Ts[26]);
                  ss[Ts[26]] = -Ts[0]
                } return ss[Ts[26]] > -Ts[0] && ss[Ts[39]].push((ss[Ts[35]] | ss[Ts[26]] << ss[Ts[43]]) & Ts[11]), ws(ss[Ts[39]])
          }(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
        }
        ss[Ts[12]] = Ts[15];
        const ts = Vs;
        return os()[Cs(108) + Cs(109)](ts, ss[Ts[40]]), os()[Cs(110)](ss[Ts[2]], ts, os()[Cs(Ts[109])](ts, ss[Ts[0]]))
      };

    function Fs() {
      Fs = function() {}
    }
    Ps = (...ss) => {
      function Cs(...ss) {
        return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = function(...ss) {
          for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[84]] = '2kBfItcXMidxzSWw.Y#E0%!Kej5qA6F}8g:m_y]H;sv`DRop>Ql~VC1&937OP^"Tab*G=u@+(nhL,<|4rU?J/$Z{)[N', ss[Ts[82]] = "" + (ss[Ts[2]] || ""), ss[Ts[15]] = ss[Ts[82]].length, ss[Ts[20]] = [], ss[Ts[35]] = Ts[2], ss[Ts[24]] = Ts[2], ss[Ts[81]] = -Ts[0]), ss[Ts[83]] = Ts[2]; ss[Ts[83]] < ss[Ts[15]]; ss[Ts[83]]++)
            if (ss[Ts[85]] = ss[Ts[84]].indexOf(ss[Ts[82]][ss[Ts[83]]]), ss[Ts[85]] !== -Ts[0])
              if (ss[Ts[81]] < Ts[2]) ss[Ts[81]] = ss[Ts[85]];
              else {
                Fs(ss[Ts[81]] += ss[Ts[85]] * Ts[34], ss[Ts[35]] |= ss[Ts[81]] << ss[Ts[24]], ss[Ts[24]] += (ss[Ts[81]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                do {
                  Fs(ss[Ts[20]].push(ss[Ts[35]] & Ts[11]), ss[Ts[35]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
                } while (ss[Ts[24]] > Ts[26]);
                ss[Ts[81]] = -Ts[0]
              } return ss[Ts[81]] > -Ts[0] && ss[Ts[20]].push((ss[Ts[35]] | ss[Ts[81]] << ss[Ts[24]]) & Ts[11]), ws(ss[Ts[20]])
        }(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
      }
      ss[Ts[12]] = Ts[10], Cs(Ts[55]) in As && function(...ss) {
        Fs(ss[Ts[12]] = Ts[2], ss[Ts[48]] = function(...ss) {
          for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[0]] = ss[Ts[2]].length, ss[Ts[40]] = [], ss[Ts[15]] = Ts[2], ss[Ts[20]] = Ts[2], ss[Ts[2]].sort(((ss, Cs) => ss - Cs))), ss[Ts[86]] = Ts[2]; ss[Ts[86]] < ss[Ts[0]]; ss[Ts[86]]++)
            if (!(ss[Ts[86]] > Ts[2] && ss[Ts[2]][ss[Ts[86]]] === ss[Ts[2]][ss[Ts[86]] - Ts[0]]))
              for (Fs(ss[Ts[15]] = ss[Ts[86]] + Ts[0], ss[Ts[20]] = ss[Ts[0]] - Ts[0]); ss[Ts[15]] < ss[Ts[20]];)
                if (ss[Ts[2]][ss[Ts[86]]] + ss[Ts[2]][ss[Ts[15]]] + ss[Ts[2]][ss[Ts[20]]] < Ts[2]) ss[Ts[15]]++;
                else if (ss[Ts[2]][ss[Ts[86]]] + ss[Ts[2]][ss[Ts[15]]] + ss[Ts[2]][ss[Ts[20]]] > Ts[2]) ss[Ts[20]]--;
          else {
            for (ss[Ts[40]].push([ss[Ts[2]][ss[Ts[86]]], ss[Ts[2]][ss[Ts[15]]], ss[Ts[2]][ss[Ts[20]]]]); ss[Ts[15]] < ss[Ts[20]] && ss[Ts[2]][ss[Ts[15]]] === ss[Ts[2]][ss[Ts[15]] + Ts[0]];) ss[Ts[15]]++;
            for (; ss[Ts[15]] < ss[Ts[20]] && ss[Ts[2]][ss[Ts[20]]] === ss[Ts[2]][ss[Ts[20]] - Ts[0]];) ss[Ts[20]]--;
            Fs(ss[Ts[15]]++, ss[Ts[20]]--)
          }
          return ss[Ts[40]]
        }, console.log(ss[Ts[48]]))
      }();
      const ts = ss[Ts[2]][Cs(Ts[87])][Cs(114) + Cs(115) + Cs(Ts[98])](ss[Ts[0]]);
      ss[Ts[48]] = ss[Ts[2]][Cs(Ts[87])][Cs(117) + Cs(118) + Cs(Ts[110]) + "s"](ts);
      const ks = ss[Ts[48]] === Ts[90] ? ss[Ts[2]][Cs(Ts[87])][Cs(Ts[91]) + Cs(Ts[92]) + Cs(Ts[93]) + Cs(Ts[94])](ss[Ts[0]], Cs(Ts[88]) + Cs(Ts[89]) + Cs(Ts[60]) + Ts[86]) : ss[Ts[48]][Cs(Ts[88]) + Cs(Ts[89]) + Cs(Ts[60]) + Ts[86]],
        Ps = ss[Ts[48]] === Ts[90] ? ss[Ts[2]][Cs(Ts[87])][Cs(Ts[91]) + Cs(Ts[92]) + Cs(Ts[93]) + Cs(Ts[94])](ss[Ts[0]], Cs(Ts[68]) + Cs(Ts[70]) + Cs(Ts[95])) : ss[Ts[48]][Cs(Ts[68]) + Cs(Ts[70]) + Cs(Ts[95])];
      Fs(os()[Cs(130)](Ss, Ts[2], Ts[2], ss[Ts[35]]), os().GT(Ss, Ss, os()[Cs(131)], ss[Ts[15]].heading), os()[Cs(132)](Gs, ss[Ts[39]].WT), Gs[Ts[0]] = Ts[2]);
      const hs = ss[Ts[40]][Cs(133) + Cs(134)]();
      if (Fs(ss[Ts[48]] = ss[Ts[2]][Cs(Ts[87])][Cs(135) + Cs(Ts[62]) + Cs(137) + Cs(Ts[50])](ts), ss[Ts[5]] = ss[Ts[48]] === Ts[90] ? ss[Ts[2]][Cs(Ts[87])][Cs(Ts[91]) + Cs(Ts[92]) + Cs(Ts[93]) + Cs(Ts[94])](ss[Ts[0]], Cs(Ts[96]) + Cs(Ts[97])) : ss[Ts[48]][Cs(Ts[96]) + Cs(Ts[97])]), !hs && os()[Ts[101]](Gs) && (ss[Ts[48]] === Ts[90] ? ss[Ts[2]][Cs(Ts[87])][Cs(Ts[91]) + Cs(Ts[92]) + Cs(Ts[93]) + Cs(Ts[94])](ss[Ts[0]], Cs(141) + Cs(142) + Cs(Ts[74])) : ss[Ts[48]][Cs(144) + Cs(145) + Cs(Ts[108]) + Cs(147)])) {
        function fs(...ss) {
          for (Fs(ss[Ts[12]] = Ts[0], ss[-Ts[66]] = 'B4;.[M"UjC1c6>upyz9a]|r,PW7g:sv3Fd%SV_o<)5Qw@{Z(t0ElY#T!GXf}RLqA/`m$8kI+^ibeHJ=KnNh*D?&O~x2', ss[Ts[1]] = "" + (ss[Ts[2]] || ""), ss[Ts[21]] = ss[Ts[1]].length, ss[Ts[100]] = [], ss[Ts[86]] = Ts[2], ss[Ts[24]] = Ts[2], ss[Ts[26]] = -Ts[0]), ss[Ts[98]] = Ts[2]; ss[Ts[98]] < ss[Ts[21]]; ss[Ts[98]]++)
            if (ss[-Ts[99]] = ss[-Ts[66]].indexOf(ss[Ts[1]][ss[Ts[98]]]), ss[-Ts[99]] !== -Ts[0])
              if (ss[Ts[26]] < Ts[2]) ss[Ts[26]] = ss[-Ts[99]];
              else {
                Fs(ss[Ts[26]] += ss[-Ts[99]] * Ts[34], ss[Ts[86]] |= ss[Ts[26]] << ss[Ts[24]], ss[Ts[24]] += (ss[Ts[26]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                do {
                  Fs(ss[Ts[100]].push(ss[Ts[86]] & Ts[11]), ss[Ts[86]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
                } while (ss[Ts[24]] > Ts[26]);
                ss[Ts[26]] = -Ts[0]
              } return ss[Ts[26]] > -Ts[0] && ss[Ts[100]].push((ss[Ts[86]] | ss[Ts[26]] << ss[Ts[24]]) & Ts[11]), ws(ss[Ts[100]])
        }

        function Hs(...ss) {
          return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = fs(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
        }
        Fs(as(us, Ss, Gs), as(ns, Gs, Ss), os()[Cs(Ts[106])](vs, Gs, ns));
        const Ms = os()[Cs(149)](Gs),
          Xs = os()[Hs(Ts[22])](Ss, Gs) / ss[Ts[35]] / Ms,
          Vs = Math[Hs(Ts[105])](Xs, Ts[2]) + Ts[0];
        if (ss[Ts[35]] * ss[Ts[35]] < os()[Ts[101]](ns)) {
          function Bs(...ss) {
            for (Fs(ss[Ts[12]] = Ts[0], ss[-Ts[103]] = ':delGVsqQ<A57Jp(B#>)"ja*[!8F_ENn1M%f&u.L`3ZK$HvTP,4;}zoxSXg/Uyt~RhwCO{?DWI|ir2@k+Y^cbm0]6=9', ss[-Ts[10]] = "" + (ss[Ts[2]] || ""), ss[-Ts[102]] = ss[-Ts[10]].length, ss[Ts[65]] = [], ss[Ts[86]] = Ts[2], ss[Ts[24]] = Ts[2], ss[Ts[26]] = -Ts[0]), ss[-Ts[82]] = Ts[2]; ss[-Ts[82]] < ss[-Ts[102]]; ss[-Ts[82]]++)
              if (ss[-Ts[30]] = ss[-Ts[103]].indexOf(ss[-Ts[10]][ss[-Ts[82]]]), ss[-Ts[30]] !== -Ts[0])
                if (ss[Ts[26]] < Ts[2]) ss[Ts[26]] = ss[-Ts[30]];
                else {
                  Fs(ss[Ts[26]] += ss[-Ts[30]] * Ts[34], ss[Ts[86]] |= ss[Ts[26]] << ss[Ts[24]], ss[Ts[24]] += (ss[Ts[26]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                  do {
                    Fs(ss[Ts[65]].push(ss[Ts[86]] & Ts[11]), ss[Ts[86]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
                  } while (ss[Ts[24]] > Ts[26]);
                  ss[Ts[26]] = -Ts[0]
                } return ss[Ts[26]] > -Ts[0] && ss[Ts[65]].push((ss[Ts[86]] | ss[Ts[26]] << ss[Ts[24]]) & Ts[11]), ws(ss[Ts[65]])
          }

          function bs(...ss) {
            return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = Bs(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
          }

          function cs(...ss) {
            var Cs;
            Fs(ss[Ts[12]] = Ts[2], Cs = function(...ss) {
              Fs(ss[Ts[12]] = Ts[0], this.capacity = ss[Ts[2]], this.length = Ts[2], this.map = {}, this.head = Ts[90], this.tail = Ts[90])
            }, Cs.prototype.get = function(...ss) {
              var Cs;
              return Fs(ss[Ts[12]] = Ts[0], Cs = this.map[ss[Ts[2]]]), Cs ? (this.remove(Cs), this.insert(Cs.key, Cs.val), Cs.val) : -Ts[0]
            }, Cs.prototype.put = function(...ss) {
              Fs(ss[Ts[12]] = Ts[40], this.map[ss[Ts[2]]] ? (this.remove(this.map[ss[Ts[2]]]), this.insert(ss[Ts[2]], ss[Ts[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss[Ts[2]], ss[Ts[0]])) : (this.insert(ss[Ts[2]], ss[Ts[0]]), this.length++))
            }, Cs.prototype.remove = function(...ss) {
              Fs(ss[Ts[12]] = Ts[0], ss[-Ts[104]] = ss[Ts[2]].prev, ss[Ts[40]] = ss[Ts[2]].next), ss[Ts[40]] && (ss[Ts[40]].prev = ss[-Ts[104]]), ss[-Ts[104]] && (ss[-Ts[104]].next = ss[Ts[40]]), this.head === ss[Ts[2]] && (this.head = ss[Ts[40]]), this.tail === ss[Ts[2]] && (this.tail = ss[-Ts[104]]), delete this.map[ss[Ts[2]].key]
            }, Cs.prototype.insert = function(...ss) {
              Fs(ss[Ts[12]] = Ts[40], ss[Ts[48]] = new List(ss[Ts[2]], ss[Ts[0]]), this.tail ? (this.tail.next = ss[Ts[48]], ss[Ts[48]].prev = this.tail, this.tail = ss[Ts[48]]) : (this.tail = ss[Ts[48]], this.head = ss[Ts[48]]), this.map[ss[Ts[2]]] = ss[Ts[48]])
            }, console.log(Cs))
          }
          bs(152) + "M" in As && cs(), os()[bs(153)](Ss, Ss, ns, Vs)
        }
        Fs(ss[Ts[5]] = (0, Es.w)(ss[Ts[5]], 1, Math[Hs(Ts[105])](Ts[0], Math[Hs(154)](Ts[2], -Xs, Ts[0] - Ms / ss[Ts[35]]))), os()[Hs(155)](Ss, Ss, vs))
      }
      const ps = ls;
      if (Fs(os()[Cs(Ts[106])](ps, Ss, Gs), ps[Ts[0]] = Ts[2], ss[Ts[21]] = os()[Cs(156)](ps)), !hs) {
        function Ks(...ss) {
          function Cs() {}
          ss[Ts[12]] = Ts[2], Fs(ss[Ts[48]] = function(...ss) {
            for (Fs(ss[Ts[12]] = Ts[40], ss[-Ts[92]] = Ts[2], ss[Ts[1]] = Ts[2], ss[-Ts[107]] = new Cs(Ts[2]), ss[Ts[20]] = ss[-Ts[107]], ss[-Ts[77]] = ss[Ts[2]], ss[-Ts[108]] = ss[Ts[0]]); ss[-Ts[77]] !== Ts[90] || ss[-Ts[108]] !== Ts[90];) Fs(ss[Ts[1]] = (ss[-Ts[77]] ? ss[-Ts[77]].val : Ts[2]) + (ss[-Ts[108]] ? ss[-Ts[108]].val : Ts[2]) + ss[-Ts[92]], ss[-Ts[92]] = Math.floor(ss[Ts[1]] / Ts[77]), ss[Ts[20]].next = new Cs(ss[Ts[1]] % Ts[77]), ss[Ts[20]] = ss[Ts[20]].next, ss[-Ts[77]] = ss[-Ts[77]] ? ss[-Ts[77]].next : Ts[90], ss[-Ts[108]] = ss[-Ts[108]] ? ss[-Ts[108]].next : Ts[90]);
            return ss[-Ts[92]] && (ss[Ts[20]].next = new Cs(ss[-Ts[92]])), ss[-Ts[107]].next
          }, console.log(ss[Ts[48]]))
        }
        Cs(157) in As && Ks(), ss[Ts[21]] *= ss[Ts[5]]
      }
      const xs = ss[Ts[24]][Cs(Ts[112]) + Cs(159) + Cs(160)],
        Ds = xs ? Math[Cs(Ts[46])](xs, ss[Ts[21]]) : ss[Ts[21]];
      os()[Cs(162) + Cs(163)](ps, ps);
      const qs = ss[Ts[26]] !== Ts[90] && void 0 !== ss[Ts[26]] ? ss[Ts[26]] : ss[Ts[24]][Cs(164) + Cs(165) + Cs(166) + Cs(167)];
      if (Ds > Ts[2]) {
        function Rs(...ss) {
          for (Fs(ss[Ts[12]] = Ts[0], ss[-Ts[109]] = '/QCDostWTLGgV)`cHZq<d&4*$^.>I"U!b[X0~zi]FSPA@6y(hxN3EJ,%_:|M{pwO=rn}1f?evj#lk+8RK2BYua597m;', ss[Ts[1]] = "" + (ss[Ts[2]] || ""), ss[Ts[111]] = ss[Ts[1]].length, ss[Ts[39]] = [], ss[Ts[86]] = Ts[2], ss[Ts[24]] = Ts[2], ss[Ts[26]] = -Ts[0]), ss[Ts[110]] = Ts[2]; ss[Ts[110]] < ss[Ts[111]]; ss[Ts[110]]++)
            if (ss[Ts[5]] = ss[-Ts[109]].indexOf(ss[Ts[1]][ss[Ts[110]]]), ss[Ts[5]] !== -Ts[0])
              if (ss[Ts[26]] < Ts[2]) ss[Ts[26]] = ss[Ts[5]];
              else {
                Fs(ss[Ts[26]] += ss[Ts[5]] * Ts[34], ss[Ts[86]] |= ss[Ts[26]] << ss[Ts[24]], ss[Ts[24]] += (ss[Ts[26]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                do {
                  Fs(ss[Ts[39]].push(ss[Ts[86]] & Ts[11]), ss[Ts[86]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
                } while (ss[Ts[24]] > Ts[26]);
                ss[Ts[26]] = -Ts[0]
              } return ss[Ts[26]] > -Ts[0] && ss[Ts[39]].push((ss[Ts[86]] | ss[Ts[26]] << ss[Ts[24]]) & Ts[11]), ws(ss[Ts[39]])
        }

        function Ls(...ss) {
          return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = Rs(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
        }
        let gs = ss[Ts[40]][Ls(Ts[14]) + Ls(169)] * qs;
        if (!hs) {
          function ys(...ss) {
            for (Fs(ss[Ts[12]] = Ts[0], ss[Ts[112]] = 'DqJ!Rncabu>*i%)`LSCBVlToWj?1X^d~<h(ks$v284}6zN5gIMYE=G;p9wrxfA0|"K]F{me:3#_,OPt7UHyZ&[/.+@Q', ss[Ts[40]] = "" + (ss[Ts[2]] || ""), ss[Ts[15]] = ss[Ts[40]].length, ss[Ts[39]] = [], ss[Ts[86]] = Ts[2], ss[Ts[24]] = Ts[2], ss[Ts[6]] = -Ts[0]), ss[Ts[113]] = Ts[2]; ss[Ts[113]] < ss[Ts[15]]; ss[Ts[113]]++)
              if (ss[Ts[5]] = ss[Ts[112]].indexOf(ss[Ts[40]][ss[Ts[113]]]), ss[Ts[5]] !== -Ts[0])
                if (ss[Ts[6]] < Ts[2]) ss[Ts[6]] = ss[Ts[5]];
                else {
                  Fs(ss[Ts[6]] += ss[Ts[5]] * Ts[34], ss[Ts[86]] |= ss[Ts[6]] << ss[Ts[24]], ss[Ts[24]] += (ss[Ts[6]] & Ts[36]) > Ts[37] ? Ts[13] : Ts[38]);
                  do {
                    Fs(ss[Ts[39]].push(ss[Ts[86]] & Ts[11]), ss[Ts[86]] >>= Ts[10], ss[Ts[24]] -= Ts[10])
                  } while (ss[Ts[24]] > Ts[26]);
                  ss[Ts[6]] = -Ts[0]
                } return ss[Ts[6]] > -Ts[0] && ss[Ts[39]].push((ss[Ts[86]] | ss[Ts[6]] << ss[Ts[24]]) & Ts[11]), ws(ss[Ts[39]])
          }

          function Ws(...ss) {
            return ss[Ts[12]] = Ts[0], typeof Os[ss[Ts[2]]] === Ts[17] ? Os[ss[Ts[2]]] = ys(zs[ss[Ts[2]]]) : Os[ss[Ts[2]]]
          }
          gs *= ss[Ts[40]][Ls(Ts[73]) + Ws(Ts[29])]
        }
        let Us = ss[Ts[40]][Ls(172) + Ls(Ts[4]) + "ss"] * Ds;
        Ds < .3 && (Us *= Ds), gs > Us && (gs = Us), Fs(os()[Ls(174)](ps, ps, gs), ss[Ts[39]][Ls(175) + Ls(176)](ps))
      }
      ss[Ts[39]][Cs(Ts[33]) + Ts[114]] = ss[Ts[40]][Cs(178) + Cs(Ts[89]) + Ts[114]] * (hs ? ks : Ps)
    }
  },
  40721: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      d: () => Os
    });
    var ks = ts(40730),
      os = ts(2291);
    const Es = 2,
      Ps = 1,
      Os = {
        YP: 1,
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

    function zs(ss, Cs, ts, Os, zs, hs, ps) {
      if (zs.speed) return (0, ks.c)(Cs, ts, Os, zs, hs, ps, ss), void(zs.ticksToReachMaxIdleFriction = Es);
      const xs = Os.isOnGround(),
        Ds = Cs.bloxd.getSyncedClientOptions(Cs.bloxd.getPlayerReader(ts)),
        qs = null === Ds ? Cs.bloxd.getClientPredictedOption(ts, "groundFrictionScale") : Ds.groundFrictionScale,
        fs = null === Ds ? Cs.bloxd.getClientPredictedOption(ts, "airFrictionScale") : Ds.airFrictionScale,
        Hs = xs ? qs : fs,
        Ts = Math.max(Ps, Hs),
        Ms = zs.ticksToReachMaxIdleFriction / Es,
        ws = (0, os.w)(Ts, Hs, Ms);
      hs.friction = ss.standingFriction * ((null === Ds ? Cs.bloxd.getClientPredictedOption(ts, "airMomentumConservation") : Ds.airMomentumConservation) ? ws : Hs), zs.ticksToReachMaxIdleFriction > 0 && zs.ticksToReachMaxIdleFriction--
    }
  },
  41302: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => fs,
      e: () => Xs,
      h: () => us,
      j: () => ls,
      k: () => Vs,
      m: () => Ts,
      q: () => qs,
      r: () => Hs,
      v: () => Gs,
      z: () => as
    });
    var ks = ts(8381),
      os = ts(40132),
      Es = ts(11557),
      Ps = ts(40718);
    const Os = (0, Es.k)("Water"),
      zs = (0, Es.k)("Lava"),
      hs = (0, Es.k)("Air"),
      ps = {
        physicsState: {
          type: ks.q.CAR,
          tier: ks.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      xs = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Ds(ss, Cs, ts) {
      return {
        meshItemName: `INTERNAL_MESH_${ss}`,
        physicsState: {
          type: ks.q.CAR,
          tier: Cs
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
            icon: ss
          },
          ...ts
        }
      }
    }
    const qs = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: ks.q.BOAT,
            tier: ks.e.WOOD
          },
          validBlockIds: [Os, zs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: ks.q.BOAT,
            tier: ks.e.OBSIDIAN
          },
          validBlockIds: [Os, zs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: ks.q.BOAT,
            tier: ks.e.SPEED
          },
          validBlockIds: [Os],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: ks.q.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...ps,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: ks.q.CAR,
            tier: ks.h.OFF_ROADER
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
          ...xs,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: ks.q.CAR,
            tier: ks.h.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...xs,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: ks.q.CAR,
            tier: ks.h.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...xs,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: ks.q.CAR,
            tier: ks.h.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...xs,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: ks.q.CAR,
            tier: ks.h.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: ks.q.CAR,
            tier: ks.h.ARMORED_CAR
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
            type: ks.q.CAR,
            tier: ks.h.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": Ds("City Mini", ks.h.CAR),
        "Muscle Car": Ds("Muscle Car", ks.h.CAR),
        "Police Car": Ds("Police Car", ks.h.CAR),
        "F1 Racer": Ds("F1 Racer", ks.h.KART),
        Truck: Ds("Truck", ks.h.ARMORED_CAR),
        "Monster Truck": Ds("Monster Truck", ks.h.OFF_ROADER),
        "Amphibious Buggy": {
          ...Ds("Amphibious Buggy", ks.h.OFF_ROADER, {
            YP: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, Ps.l)(ks.q.CAR, ks.h.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: Ds("Motorcycle", ks.h.KART)
      },
      fs = Object.values(qs).map((ss => ss.meshItemName));

    function Hs(ss) {
      for (const Cs of os.c)
        if (qs[Cs].meshItemName === ss) return Cs;
      return null
    }

    function Ts(ss, Cs) {
      const ts = ss.validBlockIds;
      if (Array.isArray(ts)) return ts.includes(Cs);
      if (Cs === hs) return !1;
      if ("solidBlocks" === ts) return !0 !== Es.g[Cs].Jq;
      if ("solidBlocksOrFluid" === ts) return !0;
      throw new Error(`Unsupported validBlockIds for ${Cs}: ${JSON.stringify(ts)}`)
    }
    const Ms = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      ws = {
        "Yellow Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.YELLOW
          }
        },
        "White Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.WHITE
          }
        },
        "Red Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.RED
          }
        },
        "Purple Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.PURPLE
          }
        },
        "Pink Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.PINK
          }
        },
        "Orange Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.LIME
          }
        },
        "Light Gray Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.GREEN
          }
        },
        "Gray Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.GRAY
          }
        },
        "Cyan Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.CYAN
          }
        },
        "Brown Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.BROWN
          }
        },
        "Blue Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.BLUE
          }
        },
        "Black Balloon": {
          ...Ms,
          physicsState: {
            type: ks.q.BALLOON,
            tier: ks.b.BLACK
          }
        }
      };

    function Xs(ss) {
      var Cs;
      return null === ss || void 0 === ss ? null : null !== (Cs = ws[ss]) && void 0 !== Cs ? Cs : null
    }
    const As = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Ss = {
        "Wood Hang Glider": {
          ...As,
          physicsState: {
            type: ks.q.GLIDER,
            tier: ks.l.WOOD
          }
        },
        "Iron Hang Glider": {
          ...As,
          physicsState: {
            type: ks.q.GLIDER,
            tier: ks.l.IRON
          }
        },
        "Gold Hang Glider": {
          ...As,
          physicsState: {
            type: ks.q.GLIDER,
            tier: ks.l.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...As,
          physicsState: {
            type: ks.q.GLIDER,
            tier: ks.l.DIAMOND
          }
        }
      };

    function us(ss) {
      var Cs;
      return null === ss || void 0 === ss ? null : null !== (Cs = Ss[ss]) && void 0 !== Cs ? Cs : null
    }
    const ns = new Set(Object.values(ws).map((ss => ss.physicsState.type))),
      vs = new Set(Object.values(Ss).map((ss => ss.physicsState.type)));

    function ls(ss) {
      return ns.has(ss)
    }

    function Vs(ss) {
      return vs.has(ss)
    }

    function Gs(ss) {
      return ss === ks.q.DEFAULT || function(ss) {
        return ns.has(ss) || vs.has(ss)
      }(ss)
    }

    function as(ss) {
      return !Gs(ss) && ss !== ks.q.SLEEPING
    }
  },
  8381: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => os,
      h: () => zs,
      l: () => Es,
      n: () => hs,
      q: () => ks,
      t: () => Os
    });
    let ks = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      os = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Es = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ps = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Os = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      zs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    ks.DEFAULT, ks.BOAT, os.SPEED, ks.GLIDER, Es.DIAMOND, ks.BALLOON, Ps.BLACK, ks.SLEEPING, Os.ROTATION_4, ks.RIDING_MOB, ks.CAR, zs.MOONSTONE_MINING_DRILL, ks.HOVERCRAFT;
    let hs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  41318: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      c: () => Ps,
      g: () => os,
      i: () => Os
    });
    var ks = ts(408);
    const os = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ts(702).A.map((ss => `${ss} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...ks.h, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      Es = ["Obby RPG"];

    function Ps(ss) {
      const Cs = ss.indexOf("|");
      return -1 === Cs ? {
        item: ss,
        clientPredictedThrower: null
      } : {
        item: ss.slice(0, Cs),
        clientPredictedThrower: ss.slice(Cs + 1)
      }
    }
    const Os = [...os, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);