export const id = 140;
export const ids = [140];
export const modules = {
  39850: (ss, ds, xs) => {
    function fs(ss, ds, xs, fs) {
      return !(xs && !ss.aimable) && (!ds || ss.gun && "head" !== fs)
    }

    function Bs(ss) {
      return Math.max(.1 * ss, 1)
    }

    function Gs(ss, ds) {
      return !ss && ds
    }
    xs.d(ds, {
      b: () => Gs,
      f: () => Bs,
      i: () => fs
    })
  },
  39857: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      f: () => Ys
    });
    let fs = null;
    const Bs = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Gs = {
        crosshairAccuracy: ss => {
          const ds = Bs.crosshairAccuracy.at(-1);
          ds ? ds.hook(ss) : fs = ss
        },
        turnDamageIndicators: ss => {
          var ds;
          null === (ds = Bs.turnDamageIndicators.at(-1)) || void 0 === ds || ds.hook(ss)
        },
        turnSoundCues: ss => {
          var ds;
          null === (ds = Bs.turnSoundCues.at(-1)) || void 0 === ds || ds.hook(ss)
        }
      };

    function Ys(ss, ds) {
      const xs = {
          hook: ds
        },
        Ys = Bs[ss];
      if (Ys.push(xs), "crosshairAccuracy" === ss && null !== fs) {
        const ss = fs;
        fs = null, Gs.crosshairAccuracy(ss)
      }
      return () => {
        const ss = Ys.indexOf(xs); - 1 !== ss && Ys.splice(ss, 1)
      }
    }

    function Xs() {
      return Gs
    }
  },
  36595: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    var fs = xs(16);

    function Bs(ss, ds) {
      return ss && !ds
    }

    function Gs() {
      return Bs(fs.c.get("isTouchScreen"), fs.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41050: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ns,
      c: () => Ys
    });
    var fs = xs(11372),
      Bs = xs(11351),
      Gs = xs(456);
    const Ys = {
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
      ...Xs("White"),
      ...Xs("Orange"),
      ...Xs("Magenta"),
      ...Xs("Light Blue"),
      ...Xs("Yellow"),
      ...Xs("Lime"),
      ...Xs("Pink"),
      ...Xs("Gray"),
      ...Xs("Light Gray"),
      ...Xs("Cyan"),
      ...Xs("Purple"),
      ...Xs("Blue"),
      ...Xs("Brown"),
      ...Xs("Green"),
      ...Xs("Red"),
      ...Xs("Black"),
      ...Xs("Draugr"),
      ...Xs("Skull"),
      ...Xs("Rainbow"),
      ...rs("Sheep"),
      ...rs("Cow"),
      ...rs("Pig"),
      ...rs("Horse"),
      ...rs("Camel"),
      ...rs("Wolf"),
      ...rs("Deer"),
      ...rs("Wildcat"),
      ...Es("Radar"),
      ...Es("Inactive Radar"),
      ...Es("Active Radar"),
      ...qs("Magenta"),
      ...qs("Light Gray"),
      ...qs("Red"),
      ...qs("White"),
      ...qs("Orange"),
      ...qs("Light Blue"),
      ...qs("Yellow"),
      ...qs("Lime"),
      ...qs("Pink"),
      ...qs("Gray"),
      ...qs("Cyan"),
      ...qs("Purple"),
      ...qs("Blue"),
      ...qs("Brown"),
      ...qs("Green"),
      ...qs("Black"),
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
          ds = {};
        for (let xs = 1; xs <= 4; xs++) {
          const Bs = 1 === xs ? "" : `|meta|rot${xs}`;
          ds[`${fs.b[0].block}${Bs}`] = {
            positions: fs.b.map((ds => {
              let {
                block: fs,
                y: Gs,
                z: Ys
              } = ds;
              return {
                block: `${fs}${Bs}`,
                y: Gs,
                ...ss[xs](Ys)
              }
            }))
          }
        }
        return ds
      }(),
      ... function() {
        const ss = {};
        for (let ds = 1; ds <= fs.o; ds++) {
          const xs = (0, fs.kc)(ds),
            Bs = fs.s[ds - 1],
            Gs = [{
              block: xs,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ss of fs.i)
            for (let ds = 1; ds <= Bs; ds++) {
              if ("southwest" === ss && 1 === ds) continue;
              const {
                x: xs,
                z: Bs
              } = fs.m[ss];
              Gs.push({
                block: (0, fs.hc)(ss, ds),
                x: xs,
                y: ds - 1,
                z: Bs
              })
            }
          ss[xs] = {
            positions: Gs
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

    function Xs(ss) {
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

    function rs(ss) {
      const ds = (0, Gs.Cc)(ss);
      return {
        [ds]: {
          positions: [{
            block: ds,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ds} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ds} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${ds} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${ds}|meta|rot2`]: {
          positions: [{
            block: `${ds}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ds} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ds} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${ds} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${ds}|meta|rot3`]: {
          positions: [{
            block: `${ds}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ds} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ds} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${ds} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${ds}|meta|rot4`]: {
          positions: [{
            block: `${ds}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ds} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ds} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${ds} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function Es(ss) {
      const ds = `_${ss} Back`,
        xs = `_${ss} Dish`;
      return {
        [ss]: {
          positions: [{
            block: ss,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: ds,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: xs,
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
            block: `${ds}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${xs}|meta|rot2`,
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
            block: `${ds}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${xs}|meta|rot3`,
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
            block: `${ds}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${xs}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function qs(ss) {
      const ds = `Small ${ss} Pod`;
      return {
        [ds]: {
          positions: [{
            block: ds,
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
    for (const Ks in Ys) {
      for (const ss of Ys[Ks].positions)
        if (ss.id = Bs.f[ss.block].id, Ks === ss.block && (0 !== ss.x || 0 !== ss.y || 0 !== ss.z)) throw new Error(`Multiblock "${Ks}" has main block "${ss.block}" at non-origin position (${ss.x}, ${ss.y}, ${ss.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Ys[Bs.f[Ks].id] = Ys[Ks]
    }
    const Ns = {};
    for (const Ks in Ys)
      for (const {
          block: ss,
          x: ds,
          y: xs,
          z: fs
        }
        of Ys[Ks].positions) {
        const Gs = {
          mainMultiblock: Ks,
          compX: ds,
          compY: xs,
          compZ: fs
        };
        Ns[ss] = Gs, Ns[Bs.f[ss].id] = Gs
      }
  },
  41469: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      h: () => Xs
    });
    var fs = xs(11351),
      Bs = xs(11396),
      Gs = xs(11401);
    const Ys = Bs.s.map((ss => {
      let {
        dx: ds,
        dz: xs
      } = ss;
      return [ds, 0, xs]
    }));

    function Xs(ss) {
      const ds = fs.f[ss];
      return !!ds && ss !== fs.c && !ds.model && !ds.UN && !1 !== ds.solid && !ds.uL
    }
    class rs {
      constructor(ss) {
        this.model = ss, this.reshapeOffsets = [...Ys, [0, -1, 0]]
      }
      handles(ss) {
        const ds = fs.f[ss];
        return (null === ds || void 0 === ds ? void 0 : ds.model) === this.model && void 0 !== ds.attachedTop
      }
      affects(ss) {
        return this.handles(ss) || Xs(ss) || (0, Gs.G)(fs.f[ss])
      }
      shape(ss, ds, xs, Ys, rs) {
        let Es = this.handles(ss(ds, xs + 1, Ys)) ? Bs.j : 0;
        return Bs.s.forEach(((rs, qs) => {
          let {
            dx: Ns,
            dz: Ks
          } = rs;
          const ws = ss(ds + Ns, xs, Ys + Ks);
          (this.handles(ws) || Xs(ws) || function(ss, ds) {
            const xs = fs.f[ss];
            return (0, Gs.G)(xs) && (0, Gs.z)(xs.meta.rot) === (0 !== Bs.s[ds].dx)
          }(ws, qs)) && (Es |= 1 << qs)
        })), (0, fs.j)((0, Bs.m)(fs.f[rs].meta.rootName, Es))
      }
    }
  },
  41246: (ss, ds, xs) => {
    function fs(ss, ds) {
      var xs;
      ds || (ds = {});
      const fs = null !== (xs = ds.customAttributes) && void 0 !== xs ? xs : {};
      var Bs, Gs, Ys;
      "Gun" === (null === ss || void 0 === ss ? void 0 : ss.type) && (fs.shotsLeft = null !== (Bs = null !== (Gs = fs.shotsLeft) && void 0 !== Gs ? Gs : null === (Ys = fs.gunStats) || void 0 === Ys ? void 0 : Ys.clipSize) && void 0 !== Bs ? Bs : ss.clipSize);
      if (fs.enchantmentTier && (fs.enchantmentTier = fs.enchantmentTier.toString()), fs.enchantments)
        for (const Ns in fs.enchantments) {
          const ss = fs.enchantments[Ns];
          if ("number" !== typeof ss) {
            const ds = parseInt(ss);
            isNaN(ds) || ds < 0 ? fs.enchantments[Ns] = void 0 : fs.enchantments[Ns] = ds > 1e9 ? 1e9 : ds
          }
        }
      if (fs.enchantmentData)
        for (const Ns in fs.enchantmentData) {
          const ss = fs.enchantmentData[Ns];
          if (!ss) continue;
          if ("object" !== typeof ss) {
            fs.enchantmentData[Ns] = void 0;
            continue
          }
          const ds = ss.icon,
            xs = ss.description;
          var Xs, rs, Es, qs;
          if ("string" !== typeof ds) fs.enchantmentData[Ns].icon = null !== (Xs = null === ds || void 0 === ds || null === (rs = ds.toString) || void 0 === rs ? void 0 : rs.call(ds)) && void 0 !== Xs ? Xs : void 0;
          if ("string" !== typeof xs) fs.enchantmentData[Ns].description = null !== (Es = null === xs || void 0 === xs || null === (qs = xs.toString) || void 0 === qs ? void 0 : qs.call(xs)) && void 0 !== Es ? Es : void 0
        }
      return ds.customAttributes = fs, ds
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  41465: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Rs,
      e: () => is,
      i: () => rs,
      j: () => Ns,
      m: () => Ss
    });
    var fs = xs(11351),
      Bs = xs(11383),
      Gs = xs(41469);
    const Ys = (0, fs.j)("Noticeboard"),
      Xs = (0, fs.j)("Standing Noticeboard|meta|rot4|lrud");

    function rs(ss) {
      return Ys <= ss && ss <= Xs
    }
    const Es = new Uint8Array(Xs - Ys + 1);
    for (let bs = Ys; bs <= Xs; bs++) Es[bs - Ys] = (0, Bs.t)(fs.f[bs].meta.metaStr);
    const qs = 64,
      Ns = qs * qs,
      [Ks, ws, Ls, Vs] = [0, 1, 2, 3];

    function Fs(ss) {
      var ds, xs;
      return "string" === typeof(null === ss || void 0 === ss || null === (ds = ss.persisted) || void 0 === ds || null === (xs = ds.shared) || void 0 === xs ? void 0 : xs.text)
    }

    function is(ss) {
      return Fs(ss) && "" !== ss.persisted.shared.text.trim()
    }

    function Os(ss, ds) {
      let [xs, , fs] = ds;
      const [Gs, , Ys] = Bs.A[ss][ws];
      return xs * Gs + fs * Ys
    }

    function ps(ss, ds, xs) {
      return xs[1] - ds[1] || Os(ss, ds) - Os(ss, xs)
    }

    function us(ss, ds, xs, Gs, Xs) {
      var rs;
      let qs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss(ds[0], ds[1], ds[2]);
      if (!(Es[qs - Ys] & 1 << xs)) return null;
      const [Ns, Ks, ws] = Bs.A[Xs][xs], Ls = [ds[0] + Ns, ds[1] + Ks, ds[2] + ws], Vs = ss(Ls[0], Ls[1], Ls[2]), Fs = null === (rs = fs.f[Vs]) || void 0 === rs ? void 0 : rs.meta;
      return (null === Fs || void 0 === Fs ? void 0 : Fs.rootId) === Gs && Fs.rot === Xs && Es[Vs - Ys] & 1 << (1 ^ xs) ? Ls : null
    }

    function gs(ss, ds, xs, Gs) {
      const Ys = ss(ds, xs, Gs);
      if (!rs(Ys)) return null;
      const {
        rootId: Xs,
        rot: Es
      } = fs.f[Ys].meta, Ns = (ds, xs) => {
        let fs = ds,
          Bs = 1;
        for (let Gs = us(ss, fs, xs, Xs, Es); Gs && Bs < qs; Gs = us(ss, fs, xs, Xs, Es)) fs = Gs, Bs++;
        return {
          end: fs,
          cells: Bs
        }
      }, Fs = Ns(Ns([ds, xs, Gs], Ks).end, Ls).end, is = Ns(Fs, ws).cells, [Os, , ps] = Bs.A[Es][ws];
      let gs = 1;
      ss: for (; gs < qs; gs++)
        for (let ds = 0; ds < is; ds++)
          if (!us(ss, [Fs[0] + Os * ds, Fs[1] - gs + 1, Fs[2] + ps * ds], Vs, Xs, Es)) break ss;
      return {
        anchor: Fs,
        rootId: Xs,
        rot: Es,
        width: is,
        height: gs
      }
    }

    function es(ss, ds) {
      for (const xs of function(ss) {
          let {
            anchor: ds,
            rot: xs,
            width: fs,
            height: Gs
          } = ss;
          const [Ys, , Xs] = Bs.A[xs][ws], rs = [];
          for (let Bs = 0; Bs < Gs; Bs++)
            for (let ss = 0; ss < fs; ss++) rs.push([ds[0] + Ys * ss, ds[1] - Bs, ds[2] + Xs * ss]);
          return rs
        }(ss))
        if (Fs(ds(xs[0], xs[1], xs[2]))) return xs;
      return null
    }

    function Rs(ss, ds, xs, Bs, Gs) {
      const Ys = ss(xs, Bs, Gs);
      if (!rs(Ys)) return null;
      const {
        rootId: Xs,
        rot: Es
      } = fs.f[Ys].meta, qs = [
        [xs, Bs, Gs]
      ], Ks = new Set([qs[0].join()]);
      let ws = qs[0],
        Ls = null;
      for (let fs = 0; fs < qs.length; fs++) {
        const xs = qs[fs];
        if (ps(Es, xs, ws) < 0 && (ws = xs), Fs(ds(xs[0], xs[1], xs[2]))) {
          const ds = gs(ss, xs[0], xs[1], xs[2]);
          (!Ls || ps(Es, ds.anchor, Ls.anchor) < 0) && (Ls = ds)
        }
        for (let ds = 0; ds < 4 && qs.length < Ns; ds++) {
          const fs = us(ss, xs, ds, Xs, Es);
          fs && !Ks.has(fs.join()) && (Ks.add(fs.join()), qs.push(fs))
        }
      }
      return Ls ??= gs(ss, ws[0], ws[1], ws[2]), {
        cells: qs,
        topLeft: ws,
        rect: Ls,
        textCell: es(Ls, ds)
      }
    }

    function Ss(ss, ds, xs, Ys, Xs) {
      if (null !== xs && rs(xs)) {
        const {
          rootName: ss,
          rot: ds
        } = fs.f[xs].meta;
        if (Bs.A[ds].some((ss => {
            let [ds, xs, fs] = ss;
            return ds === Ys[0] && xs === Ys[1] && fs === Ys[2]
          }))) return {
          root: ss,
          rot: ds
        }
      }
      const [Es, qs] = Bs.o[Xs], Ns = ss(ds[0] - Es, ds[1], ds[2] - qs);
      return {
        root: (0, Gs.h)(Ns) ? Bs.C : Bs.B,
        rot: Xs
      }
    }
  },
  40864: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => bs,
      e: () => Ss,
      i: () => vs,
      h: () => Hs,
      m: () => Us,
      o: () => Ws,
      r: () => ys,
      s: () => Ts
    });
    var fs = xs(8215),
      Bs = xs(40871),
      Gs = xs(456);
    const Ys = {
        BX: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(Gs.$c.map((ss => [ss, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(Gs.$c.map((ss => [ss, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Xs = {
        [fs.h.WOOD]: {},
        [fs.h.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [fs.h.SPEED]: {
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
      rs = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Es = {
        BX: 2.5,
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
        steering: rs
      },
      qs = {
        ...rs,
        gripStrength: 5,
        turnRate: 2.2
      },
      Ns = {
        BX: 3,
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
        steering: qs,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Ks(ss, ds) {
      return {
        ...Ns,
        speedMultiplier: ds,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ss
        },
        horizontalBounciness: 0,
        steering: {
          ...qs,
          turnRate: 1.65
        }
      }
    }
    const ws = {
      [fs.j.KART]: {},
      [fs.j.OFF_ROADER]: Ns,
      [fs.j.CAR]: {
        BX: 2.75,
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
          ...rs,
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
      [fs.j.GOLD_MINING_DRILL]: Ks("Gold Mining Drill", 5),
      [fs.j.IRON_MINING_DRILL]: Ks("Iron Mining Drill", 4),
      [fs.j.DIAMOND_MINING_DRILL]: Ks("Diamond Mining Drill", 6),
      [fs.j.MOONSTONE_MINING_DRILL]: Ks("Moonstone Mining Drill", 7),
      [fs.j.ARMORED_CAR]: {
        BX: 4.5,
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
          ...rs,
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

    function Ls(ss) {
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
    const Vs = {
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
          activeMovementType: fs.l.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Ls(13)
      },
      Fs = {
        [fs.k.WOOD]: {},
        [fs.k.IRON]: {
          airborneMovement: Ls(17)
        },
        [fs.k.GOLD]: {
          airborneMovement: Ls(21)
        },
        [fs.k.DIAMOND]: {
          airborneMovement: Ls(25)
        }
      },
      is = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...ps("Red"),
        airborneMode: {
          activeMovementType: fs.l.FLOATING,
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
      Os = {
        [fs.d.YELLOW]: ps("Yellow"),
        [fs.d.WHITE]: ps("White"),
        [fs.d.RED]: ps("Red"),
        [fs.d.PURPLE]: ps("Purple"),
        [fs.d.PINK]: ps("Pink"),
        [fs.d.ORANGE]: ps("Orange"),
        [fs.d.MAGENTA]: ps("Magenta"),
        [fs.d.LIME]: ps("Lime"),
        [fs.d.LIGHT_GRAY]: ps("Light Gray"),
        [fs.d.LIGHT_BLUE]: ps("Light Blue"),
        [fs.d.GREEN]: ps("Green"),
        [fs.d.GRAY]: ps("Gray"),
        [fs.d.CYAN]: ps("Cyan"),
        [fs.d.BROWN]: ps("Brown"),
        [fs.d.BLUE]: ps("Blue"),
        [fs.d.BLACK]: ps("Black")
      };

    function ps(ss) {
      return {
        effect: {
          name: "Floating",
          icon: `${ss} Balloon`,
          duration: 16e3
        }
      }
    }
    const us = {
      [fs.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [fs.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [fs.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [fs.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var gs = xs(11351),
      es = function(ss) {
        return ss[ss.Unset = 0] = "Unset", ss[ss.Off = 1] = "Off", ss[ss.On = 2] = "On", ss
      }(es || {});
    class Rs {
      constructor(ss, ds) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Bs.g,
          ...ss
        };
        const xs = {};
        for (const Bs in ds) {
          const ss = Number(Bs);
          xs[ss] = {
            ...this.baseSettings,
            ...ds[ss]
          }
        }
        this.tierSettings = {
          ...xs
        };
        const fs = {},
          Gs = {};
        for (const Bs in this.baseSettings) {
          const ss = this.baseSettings[Bs];
          if ("number" !== typeof ss) continue;
          let ds = ss,
            xs = ss;
          for (const fs in this.tierSettings) {
            const ss = this.tierSettings[fs][Bs];
            "number" === typeof ss && (ss > xs && (xs = ss), ss < ds && (ds = ss))
          }
          fs[Bs] = ds, Gs[Bs] = xs
        }
        this.minSettings = {
          ...fs
        }, this.maxSettings = {
          ...Gs
        };
        const Ys = this.buildTierLookups((ss => ss.speedMultiplierByBlock), Ss),
          Xs = this.buildTierLookups((ss => ss.canAutoStepByBlock), bs);
        this.baseBlockLookups = {
          speedMultiplier: Ys.base,
          canAutoStep: Xs.base
        };
        const rs = {};
        for (const Bs in this.tierSettings) {
          const ss = Number(Bs);
          rs[ss] = {
            speedMultiplier: Ys.tiers[ss],
            canAutoStep: Xs.tiers[ss]
          }
        }
        this.tierBlockLookups = rs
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
      buildTierLookups(ss, ds) {
        const xs = ss(this.baseSettings),
          fs = ds(xs),
          Bs = {};
        for (const Gs in this.tierSettings) {
          const Ys = Number(Gs),
            Xs = ss(this.tierSettings[Ys]);
          Bs[Ys] = Xs === xs ? fs : ds(Xs)
        }
        return {
          base: fs,
          tiers: Bs
        }
      }
    }

    function Ss(ss) {
      return (0, Gs.bd)(ss) ? null : (0, Gs.nb)(gs.k, (ds => {
        var xs;
        return null !== (xs = ss[(0, gs.d)(ds)]) && void 0 !== xs ? xs : 1
      }), Float64Array)
    }

    function bs(ss) {
      return (0, Gs.bd)(ss) ? null : (0, Gs.nb)(gs.k, (ds => {
        const xs = ss[(0, gs.d)(ds)];
        return void 0 === xs ? es.Unset : xs ? es.On : es.Off
      }), Uint8Array)
    }

    function Ws(ss, ds, xs) {
      if (ss) {
        let xs = !1;
        for (let fs = 0; fs < ds.length; fs++) {
          const Bs = ss[ds[fs]];
          if (Bs === es.On) return !0;
          Bs === es.Off && (xs = !0)
        }
        if (xs) return !1
      }
      return xs
    }
    const cs = {
      [fs.p.DEFAULT]: new Rs(Bs.g, {}),
      [fs.p.BOAT]: new Rs(Ys, Xs),
      [fs.p.GLIDER]: new Rs(Vs, Fs),
      [fs.p.BALLOON]: new Rs(is, Os),
      [fs.p.SLEEPING]: new Rs({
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
      }, us),
      [fs.p.RIDING_MOB]: new Rs({
        BX: 1,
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
      [fs.p.CAR]: new Rs(Es, ws),
      [fs.p.HOVERCRAFT]: new Rs({
        BX: .5,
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

    function Hs(ss) {
      return cs[ss]
    }

    function vs(ss, ds) {
      return cs[ss].getAllSettingsForTier(ds)
    }

    function* Us() {
      for (const ss in cs) {
        const ds = Number(ss);
        yield ds
      }
    }

    function Ts(ss, ds, xs) {
      const fs = ds ? ss.fluidSpeedMultiplier : xs ? ss.landSpeedMultiplier : ss.airSpeedMultiplier;
      return ss.speedMultiplier * fs
    }

    function ys(ss, ds, xs) {
      return null !== ss.fixedHeading ? ss.fixedHeading : ss.steering ? ds : xs
    }
  },
  40875: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(467),
      Bs = xs.n(fs),
      Gs = xs(2304);
    let Ys;
    var Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs;
    const Fs = [221, 0, 1, 8, 3, 195, "i", 7, 5, 70, 4, 255, "length", "b", 2, 232, "a", "e", "undefined", void 0, "c", 153, 63, 6, "fromCodePoint", 12, "push", 196, 170, 95, 91, 8191, 88, 13, 14, 178, 142, "g", "f", 216, 104, 113, 114, 115, null, 119, 120, 121, 105, 106, 107, 108, 116, 117, 118, 127, 128, 109, 110, 111, 112, 47, "GL", 200, 129, !1, 139, 136, "h", 57, 44, 69, 157, 213, 53, 185, 10, 33554432, 67108864, 149, 29, "d", "on"];

    function is(...ss) {
      return ss[Fs[12]] = Fs[2], typeof Xs[ss[Fs[1]]] === Fs[18] ? Xs[ss[Fs[1]]] = function(...ss) {
        for (Hs(ss[Fs[12]] = Fs[2], ss[Fs[5]] = 'QVNPrCZS[s3.?Y;yMD<]ba/7F%wp8{mlJnj0i(OI:H)qXA^W+_#Boxvu"T=d1ke$&U>L!5}|E,hc@9tRGgKf6*`24~z', ss[-Fs[0]] = "" + (ss[Fs[1]] || ""), ss[Fs[4]] = ss[-Fs[0]].length, ss[Fs[10]] = [], ss[Fs[8]] = Fs[1], ss[Fs[9]] = Fs[1], ss[Fs[7]] = -Fs[2]), ss[Fs[3]] = Fs[1]; ss[Fs[3]] < ss[Fs[4]]; ss[Fs[3]]++)
          if (ss[Fs[6]] = ss[Fs[5]].indexOf(ss[-Fs[0]][ss[Fs[3]]]), ss[Fs[6]] !== -Fs[2])
            if (ss[Fs[7]] < Fs[1]) ss[Fs[7]] = ss[Fs[6]];
            else {
              Hs(ss[Fs[7]] += ss[Fs[6]] * Fs[30], ss[Fs[8]] |= ss[Fs[7]] << ss[Fs[9]], ss[Fs[9]] += (ss[Fs[7]] & Fs[31]) > Fs[32] ? Fs[33] : Fs[34]);
              do {
                Hs(ss[Fs[10]].push(ss[Fs[8]] & Fs[11]), ss[Fs[8]] >>= Fs[3], ss[Fs[9]] -= Fs[3])
              } while (ss[Fs[9]] > Fs[7]);
              ss[Fs[7]] = -Fs[2]
            } return ss[Fs[7]] > -Fs[2] && ss[Fs[10]].push((ss[Fs[8]] | ss[Fs[7]] << ss[Fs[9]]) & Fs[11]), Os(ss[Fs[10]])
      }(rs[ss[Fs[1]]]) : Xs[ss[Fs[1]]]
    }

    function Os(ss) {
      return typeof qs !== Fs[18] && qs ? (new qs).decode(new Ns(ss)) : typeof Ks !== Fs[18] && Ks ? Ks.from(ss).toString("utf-8") : Vs(ss)
    }

    function ps() {}
    Hs(Xs = {}, rs = ["4)svex5H!s!,2N", "3^&BDohh0T9$W=eD:+gZ}gkV1xtyyN5msr|8)k6?{<&_,1~{_Q", "bJaS(d[[R?x,<(>D~,^oMT20r", '`ZHp7|N)?dVp:|sl3r>[`A~D"Y#F+fp)B|JB)_BSk[;7)(pDk|W_Cx``ya', "+ZLx&iJF)d;Rpf<8a|FmSgb^.D1", "0ZNE4Wv<rs`/+pn)WeEsUI)oj]Alh_jDjspJGOX:iYUGp#+w*;t@wOa5$y", 'U7cJRT#<|bPYTr:OVJxlhOfS%D{+"p3', "hdXh`OUcF=0R~+T06,P9Y", "aB$rWK{cdd{Sh_p7P$Uvu^)?$<,V/(j<{!(8{", "&vtS:cJo).UVbp[%P1P", '07PE2tv:^yZjyOem`P<BA"(W4=BlfN', "3heSw*aWFU*#ViF):?gZ7tthVT1", "Q$2_z*O?NvZB!pLl7yv@x9wi1eK}=(]Hz)8{ye(Tk[$}xY~0HB[pJGON", "+BBJ?fG=Z=:,wk20j?%cH,vmXdTrE|jmIv9@SgXF{;>d!pY", "Z<mogo:^]TIeVMP<@Z[Z6dp5YaL,!r*/yJW,~@DxEU`}V", "+jlofd^<>Tg1Nk+:;ri{k6~HA[1rwgPD[^gZK@gT|Y0", "g+tr.5|BLTx%RNziv7alQ1DxTeQtEpem", ':b:_tuHVk<BlV6lD{{hBe1V0nv"}*F)]pjhB;emN,embcw(]', "pUqh&RON2&zh~%p7", "V$%cnkxc1[fJIwfHE!sJNxCY&1[=yO&<Jy<B8:|Y0?/lsinl|Q", '7h.E"1Q`YaQWOkz)hbWo/54?6YI0)_YpyV', "YyE,nt1<TU@V6P!mz;R,pdOGgsPj^Ysl:(lr", 'jsMm:"?ol1L9(Em{h!W@B9@:q[z%#_6/wwPJvx7W%Dt9"P[w', "%:auv}fHA<v@w_X]b<<E4nQ", ")hR,jkxSma>}r6o8oUkr", ')TohjGn]DyT9|yZF^b!x!hf0G$r!4+Qir!~Z&6>m~b.ZPKKj"eus<', '|(ku~d"^Gs)orpzMQ<r3&6R{|=R%Mdz//1HZ2A^:FDk"U1/8}!LxO_K`r', "$(IoeR&ZW[HFJd$7w:[vI!tj}&Zm5E$)[V", "RA$,*n7S.b3Ms1yp$dDmI!:i{>SUWOQ)%vQt4nn$Ad,Jlw<bS_el;", "`;khXGK^>183^_C%(Bhxv^ATHD19HY>l>A:B7OQ[;$O3J|b8LBmo%", "T|6|,5^:9e:o`%Gpr$N", "TU|,M@E^M>4VsMa8", "U+NC|g%HD>g$P#3", "){9ll|;}v&h}q;`:ZsLC/5gHR<}8qNyb,lr{`@IYX;H+2Na0UZtr1BQ", "H!3E#B75k.NtLPjlK;#E2nS]L&TG5r", ".|EvS`p5j?", "F7LxL^$7B?!>FdQ)r!P", "xT3BeIYS@;?!RO9]kv#B55v<IYwDxMYp$s|,uR>`P]@y)Y#j", "M$FsJd?^|=IPGpv8KUJZ)Giihdtg;g9]Jv%p^}*Rb&1Sp;win?gZnvcH#]1JV", "?h)puB)^k[?=8flDXU|,zO5S$[$}Ar", "a|x8GT>Z&<Z=[P(]q:Qv&R}^TDe.<kC%??^ls@D]f]6<5r", "K%{u*@wN3UO>0wCljPF,c+P5^<k9<N2/%|P", "xsDvGisHjv2{gEmi3rRs?", 'yTl@65<^.dPZ(+S<(vurD@{x<]!1lN{0N$t|eI`=$"5a@y+p8V', "<J1{jG}?=D{3Ui[lUe_BI${T#yu", 'WwS@v=GoGyt9or"0Lv*|uBwFG?Vt~5d{$,torjYSpD', 'osYu{WB{EbW_UEMbRB2ZC+=FM<1.AMa:h"/n~AQ', 'Jy,v6@@Zg$iF^(cI5!jB0k":PT"%}gZOZs4Z[eQ', "=dHEN+]S]s{py;B:=sjpO_AYR$kaMfIO|+2sQj1=>T&GP#DI7^3J;hgHm<#", "7bu_JGZ^k<e;*F;:_bG,{WHgxYYkX|k7:bjpPR$V", 'B:AlKgD0nT]5J+L%E"?ue6OmN1naRw)O0{wBwT{H>]', "*l.JRfK?0]B$>%UFZql8jt%0m<E8!yQD6l;@m|(Wr]O", 'uv(r2O:^;aqah%wHaUf#a5^mR"LG!E9IS!?l(k[}[=[sW}H%a|XS;TQ', 'P?d9ZefH;$K}`gc]9.2,tud5:buS>Yw0c!7vFW"^f1S7R;J)@A.EpOp{Z', ":vXuI*2DC", "n?q9|i}?|&gCV", '$PR_s+!^"ULx.;s', '/^UJ"K7HN$xa1PDw1s%p|jAYY<i@uP', "ITz{v6n5Axi+?I,]?<o{5xh:gs73|}4M>s:mYhZo!Tfh)=D:nyu_<g_V", "OZ1h.+?[O]e%t%e)`Q", '!!"s$RHV', ']T&v7tA08DPt8PBHS7c92dD0z.MB+p`:g"W,`5ZoR1vlW=MIys]{8oQ', "W|ZsXvQiR?J@Mp:O2Q", 'r1=xk+}?cdTJz5x0NvIv#ca{|YIS6WQFC1X{A"5T,UDc=K!FY_286#XF0?', "[!FB5RW]n1/YWNY", "O?3pbt>mTD?!gr", "$:78@fF^NsBF!dwiN1)BW_#&^[J@;O&)#Q", "ce6l%|g0M<.U4P", '?_^@BBYgcd7@$K%74[1hS1ho^x:uopPD"U@l1x%SP', "_UvS?`yHX;*y*rKIudN", '.^t@9us%e<}1*+JF<1tSKoiG+??U?f?bRD.EB"d*Nv,"*rpiPh;l6eQ', "/wE,X!hFZ", "O!hCGg6j+a}9s6O<9ems:$<N+sz9ME={L(rC~O1F_1Z!tNEO", "2Ux3jtmh|Y19XrHIA|d3", "!8Js)!+=A;T9KN*jN_(@`@bN", "?!yo;e4`{d)>y;mi<1[n/@A]H;{=N(w8desmdByV*&#,r+4/.Te8eRAV", 'Aj4Z?fGF,b(R|}]p#?19k1K^0T"Js1/8s0`8G#]{7Y', "^Ub9Wc]Wk<6#QpUm}B%p$jb&.DjR;O5FOBP", "}!/oaop{C];U.;`HpUrC;@+Nisko6WfjN>BJ=^|YIb?!KN", "^BHB.uO<_$7YiWQ7FV", ":ZI@V64:B]]cH%J{{!RZKA0]Z&;=)%WwY(GvERtZd.!}My4j;wQsN1*Sh;i", "Tex3N6WWZu`}p;rF0se8O,DW?DHSUEZF", "~UHBQR?o6Tj5Xp~{G};oehS]_?A@6y{DAjEv?@V%q.}VUrk)", 'sJ2s5uJmy1m3V+fHtduseIB$pD*i2}Ll$Uq9gnx0"=@.xMmD', ")!(@V1W]q.c.jk5%4bIsr^4:^>2}2|T0$(m8dxQ", "!Ato[`_0@ej5<k;", "zA#xehze5]|}of{{gZ5h65$Y_<~}n_fj{jd{AKB0CYerVM<8DsvS", ":!1x75RRgy/B.O%0&ZOS.O!=Q>ycdys", "(qUvR|VY$xyRk_[w4+[p}E_W0shJ)k~{n{(lE@f{H=:Gg1%Hj{}r", 'PT&_4f70Wx,"<k[w#UYSicB0W"]BK5^wosB9n*EmXa=G,1uH}Q', "3<_BP`z^pDDP`_*pb?$,Yi:<r]f<P#DbC_`8zTC$Wa", 'U,K[x$"Nj]mj9r8);sL[ikFola7R[|T76bb9yf)mv&5r`_:w/U"sN^Q', 'wb=BNe)<sbj@x%.I]$@x`5!=+$@{x1Nic"7,BBvmt<alZC', "6AjB6e${fT$>]w?]:vms", ",+/lA9,TQ$K{g+kDx?I_yiKGjvK.!f9pOT=xiGRBU1F", ">BOl9gbN", ";>Q.qcib", "xyOh", "NmQhj#1", "x>|X", "@jEs1}Q", "<ya3M@?N", "iyZu7|?N", "kka4", "mrKGD,f", "SkM9Q;o1", ">klmFm@1", "IUM9<cH1", "q{A9@", "SkM9Fm@1", "IUX4N+A1", "o~T_qPS1", "+ITqqco1", ",j#qh9S1", "BjPm9Y@1", "uU9]nMr1", "SkM9FmUbB&", "~CHqu,.&EA", "VF<yYY3^B&", "?~yuV+@1", "q*PmD9$6", "gssqe", "bkX4", "akM]&", "~{?qb", "u=ZjXHC1", "#D3Ge", "?~jqpw71", "qGj_bPf", "?~jqec0bB&", "qDF9zc#&m.", ":[j_k]&Yy", "?~jqecN1", "IUTq<m{6", "uU/q!+=1", "b*PmD9f", "lD/_", "HTWI", "P&rS", ".0WI", "1t(ze/T;", "yW}TJ", ";<*S", "qJ/L", "JkA9cY~1", "6t%4Cg01", "NF,mYYF1", "/G8_", "L~3G", "B{jqLMr1", "#]8_", "N{8q;mA1", "{*3p{+71", "hB@4+Y@1", "Zr,l!+f", "g4kMr!GA", "]?kQ", "WX2wR[_v", "`bFl!#wv", "%r9*q~e", ".8t%LSxA", "lDkM|50A", "Du{w<#yA", "6?dQ3[e", "2r<?gN!X", "Sdjz:", "wjPm9Y@1", "N{8q/9`1"]), Hs(Es = function(...ss) {
      Hs(ss[Fs[12]] = Fs[1], ss[Fs[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[Fs[13]] = Fs[19], ss[Fs[14]] = []);
      try {
        Hs(ss[Fs[13]] = Object, ss[Fs[14]][Fs[26]]("".__proto__.constructor.name))
      } catch (rs) {}
      ss: for (ss[Fs[15]] = Fs[1]; ss[Fs[15]] < ss[Fs[16]][Fs[12]]; ss[Fs[15]]++) try {
        for (ss[Fs[13]] = ss[Fs[16]][ss[Fs[15]]](), ss[Fs[17]] = Fs[1]; ss[Fs[17]] < ss[Fs[14]][Fs[12]]; ss[Fs[17]]++)
          if (typeof ss[Fs[13]][ss[Fs[14]][ss[Fs[17]]]] === Fs[18]) continue ss;
        return ss[Fs[13]]
      } catch (rs) {}
      return ss[Fs[13]] || this
    }() || {}, qs = Es.TextDecoder, Ns = Es.Uint8Array, Ks = Es.qE, ws = Es.String || String, Ls = Es.Array || Array, Vs = function(...ss) {
      return Hs(ss[Fs[12]] = Fs[1], ss[-Fs[27]] = new Ls(Fs[56]), ss[Fs[28]] = ws[Fs[24]] || ws.fromCharCode, ss[Fs[20]] = []),
        function(...ds) {
          for (Hs(ds[Fs[12]] = Fs[2], ds[Fs[16]] = Fs[19], ds[Fs[13]] = Fs[19], ds[Fs[20]] = ds[Fs[1]][Fs[12]], ss[Fs[20]][Fs[12]] = Fs[1]), ds[-Fs[21]] = Fs[1]; ds[-Fs[21]] < ds[Fs[20]];) Hs(ds[Fs[13]] = ds[Fs[1]][ds[-Fs[21]]++], ds[Fs[13]] <= Fs[55] ? ds[Fs[16]] = ds[Fs[13]] : ds[Fs[13]] <= 223 ? ds[Fs[16]] = (31 & ds[Fs[13]]) << Fs[23] | ds[Fs[1]][ds[-Fs[21]]++] & Fs[22] : ds[Fs[13]] <= 239 ? ds[Fs[16]] = (15 & ds[Fs[13]]) << Fs[25] | (ds[Fs[1]][ds[-Fs[21]]++] & Fs[22]) << Fs[23] | ds[Fs[1]][ds[-Fs[21]]++] & Fs[22] : ws[Fs[24]] ? ds[Fs[16]] = (ds[Fs[13]] & Fs[7]) << 18 | (ds[Fs[1]][ds[-Fs[21]]++] & Fs[22]) << Fs[25] | (ds[Fs[1]][ds[-Fs[21]]++] & Fs[22]) << Fs[23] | ds[Fs[1]][ds[-Fs[21]]++] & Fs[22] : (ds[Fs[16]] = Fs[22], ds[-Fs[21]] += Fs[4]), ss[Fs[20]][Fs[26]](ss[-Fs[27]][ds[Fs[16]]] || (ss[-Fs[27]][ds[Fs[16]]] = ss[Fs[28]](ds[Fs[16]]))));
          return ss[Fs[20]].join("")
        }
    }());
    const us = Bs()[is(Fs[29])](),
      gs = Bs()[is(Fs[29])](),
      es = Bs()[is(Fs[29])](),
      Rs = Bs()[is(Fs[29])](),
      Ss = Bs()[is(Fs[29])](),
      bs = Bs()[is(Fs[29])](),
      Ws = Bs()[is(Fs[29])](),
      cs = (...ss) => {
        function ds(...ss) {
          return ss[Fs[12]] = Fs[2], typeof Xs[ss[Fs[1]]] === Fs[18] ? Xs[ss[Fs[1]]] = function(ss) {
            var ds, xs, fs, Bs, Gs, Ys, Xs;
            for (Hs(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = Fs[1], Gs = Fs[1], Ys = -Fs[2]), Xs = Fs[1]; Xs < xs; Xs++) {
              var rs = '1UbPFRsGhmXr5`)lC,z2*|=+9IBx!ejY.%i$t;{nET:>vA~q(4DQdV]Lg"wK@J<SN8oac?&#MuypHf06[}7O_/3kZW^'.indexOf(ds[Xs]);
              if (rs !== -Fs[2])
                if (Ys < Fs[1]) Ys = rs;
                else {
                  Hs(Ys += rs * Fs[30], Bs |= Ys << Gs, Gs += (Ys & Fs[31]) > Fs[32] ? Fs[33] : Fs[34]);
                  do {
                    Hs(fs.push(Bs & Fs[11]), Bs >>= Fs[3], Gs -= Fs[3])
                  } while (Gs > Fs[7]);
                  Ys = -Fs[2]
                }
            }
            return Ys > -Fs[2] && fs.push((Bs | Ys << Gs) & Fs[11]), Os(fs)
          }(rs[ss[Fs[1]]]) : Xs[ss[Fs[1]]]
        }
        ss[Fs[12]] = Fs[4];
        const xs = bs;
        return Bs()[ds(96) + ds(97)](xs, ss[Fs[14]]), Bs()[ds(98)](ss[Fs[1]], xs, Bs()[ds(99)](xs, ss[Fs[2]]))
      };

    function Hs() {
      Hs = function() {}
    }
    Ys = (...ss) => {
      function ds(...ss) {
        return ss[Fs[12]] = Fs[2], typeof Xs[ss[Fs[1]]] === Fs[18] ? Xs[ss[Fs[1]]] = function(...ss) {
          for (Hs(ss[Fs[12]] = Fs[2], ss[Fs[16]] = 'f61stayW_G4}F:>k7.S&AXzJ`e~#@QblqVr?NBo2U!E{nICL0)Hj5%=uO*i/DRh[3v|TMw,PKp]$m9cd+Yg8(;^"x<Z', ss[Fs[13]] = "" + (ss[Fs[1]] || ""), ss[-Fs[36]] = ss[Fs[13]].length, ss[Fs[39]] = [], ss[Fs[8]] = Fs[1], ss[Fs[38]] = Fs[1], ss[Fs[37]] = -Fs[2]), ss[Fs[35]] = Fs[1]; ss[Fs[35]] < ss[-Fs[36]]; ss[Fs[35]]++)
            if (ss[Fs[6]] = ss[Fs[16]].indexOf(ss[Fs[13]][ss[Fs[35]]]), ss[Fs[6]] !== -Fs[2])
              if (ss[Fs[37]] < Fs[1]) ss[Fs[37]] = ss[Fs[6]];
              else {
                Hs(ss[Fs[37]] += ss[Fs[6]] * Fs[30], ss[Fs[8]] |= ss[Fs[37]] << ss[Fs[38]], ss[Fs[38]] += (ss[Fs[37]] & Fs[31]) > Fs[32] ? Fs[33] : Fs[34]);
                do {
                  Hs(ss[Fs[39]].push(ss[Fs[8]] & Fs[11]), ss[Fs[8]] >>= Fs[3], ss[Fs[38]] -= Fs[3])
                } while (ss[Fs[38]] > Fs[7]);
                ss[Fs[37]] = -Fs[2]
              } return ss[Fs[37]] > -Fs[2] && ss[Fs[39]].push((ss[Fs[8]] | ss[Fs[37]] << ss[Fs[38]]) & Fs[11]), Os(ss[Fs[39]])
        }(rs[ss[Fs[1]]]) : Xs[ss[Fs[1]]]
      }
      ss[Fs[12]] = Fs[3];
      const xs = ss[Fs[1]][is(100)][is(101) + is(102) + ds(103)](ss[Fs[2]]);
      ss[Fs[3]] = ss[Fs[1]][ds(Fs[40])][ds(Fs[48]) + ds(Fs[49]) + ds(Fs[50]) + ds(Fs[51])](xs);
      const fs = ss[Fs[3]] === Fs[44] ? ss[Fs[1]][ds(Fs[40])][ds(Fs[57]) + ds(Fs[58]) + ds(Fs[59]) + ds(Fs[60])](ss[Fs[2]], ds(Fs[41]) + ds(Fs[42]) + ds(Fs[43]) + Fs[17]) : ss[Fs[3]][ds(Fs[41]) + ds(Fs[42]) + ds(Fs[43]) + Fs[17]],
        Ys = ss[Fs[3]] === Fs[44] ? ss[Fs[1]][ds(Fs[40])][ds(Fs[52]) + ds(Fs[53]) + ds(Fs[54])](ss[Fs[2]], ds(Fs[45]) + ds(Fs[46]) + ds(Fs[47])) : ss[Fs[3]][ds(Fs[45]) + ds(Fs[46]) + ds(Fs[47])];
      Hs(Bs()[ds(122)](us, Fs[1], Fs[1], ss[Fs[8]]), Bs().NL(us, us, Bs()[ds(123)], ss[Fs[4]].heading), Bs()[ds(124)](Ws, ss[Fs[10]].RL), Ws[Fs[2]] = Fs[1]);
      const Es = ss[Fs[14]][ds(125) + ds(126)]();
      if (Hs(ss[Fs[3]] = ss[Fs[1]][ds(Fs[40])][ds(Fs[48]) + ds(Fs[49]) + ds(Fs[50]) + ds(Fs[51])](xs), ss[Fs[13]] = ss[Fs[3]] === Fs[44] ? ss[Fs[1]][ds(Fs[40])][ds(Fs[52]) + ds(Fs[53]) + ds(Fs[54])](ss[Fs[2]], ds(Fs[55]) + ds(Fs[56])) : ss[Fs[3]][ds(Fs[55]) + ds(Fs[56])]), !Es && Bs()[Fs[62]](Ws) && (ss[Fs[3]] === Fs[44] ? ss[Fs[1]][ds(Fs[40])][ds(Fs[57]) + ds(Fs[58]) + ds(Fs[59]) + ds(Fs[60])](ss[Fs[2]], ds(Fs[64]) + ds(130) + ds(131)) : ss[Fs[3]][ds(132) + ds(133) + ds(134) + ds(135)])) {
        function Ls(...ss) {
          for (Hs(ss[Fs[12]] = Fs[2], ss[Fs[16]] = '?;,]<)84LIS=JuOTCEU32r_Hkg0P{qn>sDbo^BG5@em&`v7.AF}tp*iz:a+l(M!#Wd9yYc[V1Q$/f%NxwXZ6h~Kj"R|', ss[Fs[14]] = "" + (ss[Fs[1]] || ""), ss[Fs[61]] = ss[Fs[14]].length, ss[Fs[10]] = [], ss[Fs[17]] = Fs[1], ss[Fs[23]] = Fs[1], ss[Fs[37]] = -Fs[2]), ss[Fs[3]] = Fs[1]; ss[Fs[3]] < ss[Fs[61]]; ss[Fs[3]]++)
            if (ss[Fs[6]] = ss[Fs[16]].indexOf(ss[Fs[14]][ss[Fs[3]]]), ss[Fs[6]] !== -Fs[2])
              if (ss[Fs[37]] < Fs[1]) ss[Fs[37]] = ss[Fs[6]];
              else {
                Hs(ss[Fs[37]] += ss[Fs[6]] * Fs[30], ss[Fs[17]] |= ss[Fs[37]] << ss[Fs[23]], ss[Fs[23]] += (ss[Fs[37]] & Fs[31]) > Fs[32] ? Fs[33] : Fs[34]);
                do {
                  Hs(ss[Fs[10]].push(ss[Fs[17]] & Fs[11]), ss[Fs[17]] >>= Fs[3], ss[Fs[23]] -= Fs[3])
                } while (ss[Fs[23]] > Fs[7]);
                ss[Fs[37]] = -Fs[2]
              } return ss[Fs[37]] > -Fs[2] && ss[Fs[10]].push((ss[Fs[17]] | ss[Fs[37]] << ss[Fs[23]]) & Fs[11]), Os(ss[Fs[10]])
        }

        function Vs(...ss) {
          return ss[Fs[12]] = Fs[2], typeof Xs[ss[Fs[1]]] === Fs[18] ? Xs[ss[Fs[1]]] = Ls(rs[ss[Fs[1]]]) : Xs[ss[Fs[1]]]
        }
        Hs(cs(gs, us, Ws), cs(es, Ws, us), Bs()[ds(Fs[67])](Rs, Ws, es));
        const bs = Bs()[Vs(137)](Ws),
          vs = Bs()[Vs(138)](us, Ws) / ss[Fs[8]] / bs,
          Us = Math[Vs(Fs[66])](vs, Fs[1]) + Fs[2];
        if (ss[Fs[8]] * ss[Fs[8]] < Bs()[Fs[62]](es)) {
          function Ts(...ss) {
            for (Hs(ss[Fs[12]] = Fs[2], ss[Fs[2]] = 'd7UG/}z]`XTpofCW(a<:ljgyA?POJ4e&B2!S5=)n|#xwIL1QNk6hMrc+m,Y^iV>q"btF;sZ9D0R_E[K%*8v{$.u@~3H', ss[Fs[13]] = "" + (ss[Fs[1]] || ""), ss[Fs[20]] = ss[Fs[13]].length, ss[Fs[10]] = [], ss[Fs[17]] = Fs[1], ss[-Fs[63]] = Fs[1], ss[Fs[37]] = -Fs[2]), ss[Fs[28]] = Fs[1]; ss[Fs[28]] < ss[Fs[20]]; ss[Fs[28]]++)
              if (ss[Fs[53]] = ss[Fs[2]].indexOf(ss[Fs[13]][ss[Fs[28]]]), ss[Fs[53]] !== -Fs[2])
                if (ss[Fs[37]] < Fs[1]) ss[Fs[37]] = ss[Fs[53]];
                else {
                  Hs(ss[Fs[37]] += ss[Fs[53]] * Fs[30], ss[Fs[17]] |= ss[Fs[37]] << ss[-Fs[63]], ss[-Fs[63]] += (ss[Fs[37]] & Fs[31]) > Fs[32] ? Fs[33] : Fs[34]);
                  do {
                    Hs(ss[Fs[10]].push(ss[Fs[17]] & Fs[11]), ss[Fs[17]] >>= Fs[3], ss[-Fs[63]] -= Fs[3])
                  } while (ss[-Fs[63]] > Fs[7]);
                  ss[Fs[37]] = -Fs[2]
                } return ss[Fs[37]] > -Fs[2] && ss[Fs[10]].push((ss[Fs[17]] | ss[Fs[37]] << ss[-Fs[63]]) & Fs[11]), Os(ss[Fs[10]])
          }

          function ys(...ss) {
            return ss[Fs[12]] = Fs[2], typeof Xs[ss[Fs[1]]] === Fs[18] ? Xs[ss[Fs[1]]] = Ts(rs[ss[Fs[1]]]) : Xs[ss[Fs[1]]]
          }

          function Zs(...ss) {
            Hs(ss[Fs[12]] = Fs[1], ss[Fs[16]] = function(...ds) {
              return Hs(ds[Fs[12]] = Fs[4], ds[-Fs[64]] = {}), ds[Fs[14]].length !== ds[Fs[1]].length + ds[Fs[2]].length ? Fs[65] : ss[Fs[13]](ds[Fs[1]], ds[Fs[2]], ds[Fs[14]], Fs[1], Fs[1], Fs[1], ds[-Fs[64]])
            }, ss[Fs[13]] = function(...ds) {
              return Hs(ds[Fs[12]] = Fs[7], ds[-Fs[52]] = Fs[65]), ds[Fs[8]] >= ds[Fs[14]].length || (ds[Fs[23]]["" + ds[Fs[4]] + ds[Fs[10]] + ds[Fs[8]]] !== Fs[19] ? ds[Fs[23]]["" + ds[Fs[4]] + ds[Fs[10]] + ds[Fs[8]]] : (ds[Fs[14]][ds[Fs[8]]] === ds[Fs[1]][ds[Fs[4]]] && ds[Fs[14]][ds[Fs[8]]] === ds[Fs[2]][ds[Fs[10]]] ? ds[-Fs[52]] = ss[Fs[13]](ds[Fs[1]], ds[Fs[2]], ds[Fs[14]], ds[Fs[4]] + Fs[2], ds[Fs[10]], ds[Fs[8]] + Fs[2], ds[Fs[23]]) || ss[Fs[13]](ds[Fs[1]], ds[Fs[2]], ds[Fs[14]], ds[Fs[4]], ds[Fs[10]] + Fs[2], ds[Fs[8]] + Fs[2], ds[Fs[23]]) : ds[Fs[14]][ds[Fs[8]]] === ds[Fs[1]][ds[Fs[4]]] ? ds[-Fs[52]] = ss[Fs[13]](ds[Fs[1]], ds[Fs[2]], ds[Fs[14]], ds[Fs[4]] + Fs[2], ds[Fs[10]], ds[Fs[8]] + Fs[2], ds[Fs[23]]) : ds[Fs[14]][ds[Fs[8]]] === ds[Fs[2]][ds[Fs[10]]] && (ds[-Fs[52]] = ss[Fs[13]](ds[Fs[1]], ds[Fs[2]], ds[Fs[14]], ds[Fs[4]], ds[Fs[10]] + Fs[2], ds[Fs[8]] + Fs[2], ds[Fs[23]])), ds[Fs[23]]["" + ds[Fs[4]] + ds[Fs[10]] + ds[Fs[8]]] = ds[-Fs[52]], ds[-Fs[52]]))
            }, console.log(ss[Fs[16]]))
          }
          Vs(140) + "C" in ps && Zs(), Bs()[ys(141)](us, us, es, Us)
        }
        Hs(ss[Fs[13]] = (0, Gs.A)(ss[Fs[13]], 1, Math[Vs(Fs[66])](Fs[2], Math[Vs(Fs[36])](Fs[1], -vs, Fs[2] - bs / ss[Fs[8]]))), Bs()[Vs(143)](us, us, Rs))
      }
      const qs = Ss;
      Hs(Bs()[ds(Fs[67])](qs, us, Ws), qs[Fs[2]] = Fs[1], ss[Fs[20]] = Bs()[ds(144)](qs)), Es || (ss[Fs[20]] *= ss[Fs[13]]);
      const Ns = ss[Fs[23]][ds(145) + ds(146) + ds(147)],
        Ks = Ns ? Math[ds(148)](Ns, ss[Fs[20]]) : ss[Fs[20]];
      Bs()[ds(Fs[79]) + ds(150)](qs, qs);
      const ws = ss[Fs[7]] !== Fs[44] && void 0 !== ss[Fs[7]] ? ss[Fs[7]] : ss[Fs[23]][ds(151) + ds(152) + ds(Fs[21]) + ds(154)];
      if (Ks > Fs[1]) {
        function Cs(...ss) {
          for (Hs(ss[Fs[12]] = Fs[2], ss[Fs[16]] = 'eXAfBhw2Q?%)TtY8b=C(0ZjvI:DH+.3zMULcgmx1GF&4~*r7J!Ed#lyP"{|oup$]6`/qs_V[R,@9}5S^<KnkaNWOi>;', ss[Fs[14]] = "" + (ss[Fs[1]] || ""), ss[Fs[20]] = ss[Fs[14]].length, ss[Fs[10]] = [], ss[Fs[17]] = Fs[1], ss[Fs[38]] = Fs[1], ss[Fs[7]] = -Fs[2]), ss[Fs[68]] = Fs[1]; ss[Fs[68]] < ss[Fs[20]]; ss[Fs[68]]++)
            if (ss[-Fs[69]] = ss[Fs[16]].indexOf(ss[Fs[14]][ss[Fs[68]]]), ss[-Fs[69]] !== -Fs[2])
              if (ss[Fs[7]] < Fs[1]) ss[Fs[7]] = ss[-Fs[69]];
              else {
                Hs(ss[Fs[7]] += ss[-Fs[69]] * Fs[30], ss[Fs[17]] |= ss[Fs[7]] << ss[Fs[38]], ss[Fs[38]] += (ss[Fs[7]] & Fs[31]) > Fs[32] ? Fs[33] : Fs[34]);
                do {
                  Hs(ss[Fs[10]].push(ss[Fs[17]] & Fs[11]), ss[Fs[17]] >>= Fs[3], ss[Fs[38]] -= Fs[3])
                } while (ss[Fs[38]] > Fs[7]);
                ss[Fs[7]] = -Fs[2]
              } return ss[Fs[7]] > -Fs[2] && ss[Fs[10]].push((ss[Fs[17]] | ss[Fs[7]] << ss[Fs[38]]) & Fs[11]), Os(ss[Fs[10]])
        }

        function As(ss) {
          return typeof Xs[ss] === Fs[18] ? Xs[ss] = Cs(rs[ss]) : Xs[ss]
        }
        let zs = ss[Fs[14]][As(155) + As(156)] * ws;
        if (!Es) {
          function ls(...ss) {
            for (Hs(ss[Fs[12]] = Fs[2], ss[Fs[71]] = 'e1v7]{/P@$*O_xLCj2Ah:3^Jm!bg95?ZlUB`sr48<S;&I.[tXN}Fz,wERy(HM>%+)TpW|YuQV0Knfi#kq~a6"d=DcGo', ss[Fs[14]] = "" + (ss[Fs[1]] || ""), ss[Fs[20]] = ss[Fs[14]].length, ss[Fs[10]] = [], ss[Fs[17]] = Fs[1], ss[-Fs[73]] = Fs[1], ss[Fs[72]] = -Fs[2]), ss[-Fs[70]] = Fs[1]; ss[-Fs[70]] < ss[Fs[20]]; ss[-Fs[70]]++)
              if (ss[Fs[6]] = ss[Fs[71]].indexOf(ss[Fs[14]][ss[-Fs[70]]]), ss[Fs[6]] !== -Fs[2])
                if (ss[Fs[72]] < Fs[1]) ss[Fs[72]] = ss[Fs[6]];
                else {
                  Hs(ss[Fs[72]] += ss[Fs[6]] * Fs[30], ss[Fs[17]] |= ss[Fs[72]] << ss[-Fs[73]], ss[-Fs[73]] += (ss[Fs[72]] & Fs[31]) > Fs[32] ? Fs[33] : Fs[34]);
                  do {
                    Hs(ss[Fs[10]].push(ss[Fs[17]] & Fs[11]), ss[Fs[17]] >>= Fs[3], ss[-Fs[73]] -= Fs[3])
                  } while (ss[-Fs[73]] > Fs[7]);
                  ss[Fs[72]] = -Fs[2]
                } return ss[Fs[72]] > -Fs[2] && ss[Fs[10]].push((ss[Fs[17]] | ss[Fs[72]] << ss[-Fs[73]]) & Fs[11]), Os(ss[Fs[10]])
          }

          function os(ss) {
            return typeof Xs[ss] === Fs[18] ? Xs[ss] = ls(rs[ss]) : Xs[ss]
          }

          function ms(...ss) {
            function ds() {}
            ss[Fs[12]] = Fs[1], Hs(ss[Fs[13]] = function(...ss) {
              for (Hs(ss[Fs[12]] = Fs[14], ss[Fs[14]] = Fs[1], ss[Fs[4]] = Fs[1], ss[Fs[10]] = new ds(Fs[1]), ss[Fs[75]] = ss[Fs[10]], ss[Fs[17]] = ss[Fs[1]], ss[-Fs[74]] = ss[Fs[2]]); ss[Fs[17]] !== Fs[44] || ss[-Fs[74]] !== Fs[44];) Hs(ss[Fs[4]] = (ss[Fs[17]] ? ss[Fs[17]].val : Fs[1]) + (ss[-Fs[74]] ? ss[-Fs[74]].val : Fs[1]) + ss[Fs[14]], ss[Fs[14]] = Math.floor(ss[Fs[4]] / Fs[76]), ss[Fs[75]].next = new ds(ss[Fs[4]] % Fs[76]), ss[Fs[75]] = ss[Fs[75]].next, ss[Fs[17]] = ss[Fs[17]] ? ss[Fs[17]].next : Fs[44], ss[-Fs[74]] = ss[-Fs[74]] ? ss[-Fs[74]].next : Fs[44]);
              return ss[Fs[14]] && (ss[Fs[75]].next = new ds(ss[Fs[14]])), ss[Fs[10]].next
            }, console.log(ss[Fs[13]]))
          }
          os(Fs[72]) + Fs[20] in ps && ms(), zs *= ss[Fs[14]][os(158) + os(159)]
        }
        let as = ss[Fs[14]][As(160) + As(161) + "ss"] * Ks;
        if (Ks < .3) {
          function Is(...ss) {
            function ds(...ss) {
              return ss[Fs[12]] = Fs[2], ss[Fs[1]][Fs[2]] * Fs[78] + (ss[Fs[1]][Fs[1]] < Fs[1] ? Fs[77] | ss[Fs[1]][Fs[1]] : ss[Fs[1]][Fs[1]])
            }

            function xs(...ss) {
              switch (ss[Fs[12]] = Fs[2], ((ss[Fs[1]] & Fs[77]) !== Fs[1]) * Fs[2] + (ss[Fs[1]] < Fs[1]) * Fs[14]) {
                case Fs[1]:
                  return [ss[Fs[1]] % Fs[77], Math.trunc(ss[Fs[1]] / Fs[78])];
                case Fs[2]:
                  return [ss[Fs[1]] % Fs[77] - Fs[77], Math.trunc(ss[Fs[1]] / Fs[78]) + Fs[2]];
                case Fs[14]:
                  return [((ss[Fs[1]] + Fs[77]) % Fs[77] + Fs[77]) % Fs[77], Math.round(ss[Fs[1]] / Fs[78])];
                case Fs[4]:
                  return [ss[Fs[1]] % Fs[77], Math.trunc(ss[Fs[1]] / Fs[78])]
              }
            }
            ss[Fs[12]] = Fs[1], Hs(ss[Fs[79]] = ds([Fs[14], Fs[10]]), ss[Fs[13]] = ds([Fs[2], Fs[14]]), ss[Fs[80]] = ss[Fs[79]] + ss[Fs[13]], ss[Fs[81]] = ss[Fs[80]] - ss[Fs[13]], ss[Fs[17]] = ss[Fs[81]] * Fs[14], ss[Fs[38]] = ss[Fs[17]] / Fs[14], console.log(xs(ss[Fs[80]])), console.log(xs(ss[Fs[81]])), console.log(xs(ss[Fs[17]])), console.log(xs(ss[Fs[38]])))
          }
          As(162) + "0" in ps && Is(), as *= Ks
        }
        zs > as && (zs = as), Hs(Bs()[As(163)](qs, qs, zs), ss[Fs[10]][As(164) + As(165)](qs))
      }
      ss[Fs[10]][ds(166) + Fs[82]] = ss[Fs[14]][ds(167) + ds(Fs[42]) + Fs[82]] * (Es ? fs : Ys)
    }
  },
  40871: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      g: () => Xs
    });
    var fs = xs(40875),
      Bs = xs(2304);
    const Gs = 2,
      Ys = 1,
      Xs = {
        BX: 1,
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

    function rs(ss, ds, xs, Xs, rs, Es, qs) {
      if (rs.speed) return (0, fs.d)(ds, xs, Xs, rs, Es, qs, ss), void(rs.ticksToReachMaxIdleFriction = Gs);
      const Ns = Xs.isOnGround(),
        Ks = ds.bloxd.getSyncedClientOptions(ds.bloxd.getPlayerReader(xs)),
        ws = null === Ks ? ds.bloxd.getClientPredictedOption(xs, "groundFrictionScale") : Ks.groundFrictionScale,
        Ls = null === Ks ? ds.bloxd.getClientPredictedOption(xs, "airFrictionScale") : Ks.airFrictionScale,
        Vs = Ns ? ws : Ls,
        Fs = Math.max(Ys, Vs),
        is = rs.ticksToReachMaxIdleFriction / Gs,
        Os = (0, Bs.A)(Fs, Vs, is);
      Es.friction = ss.standingFriction * ((null === Ks ? ds.bloxd.getClientPredictedOption(xs, "airMomentumConservation") : Ks.airMomentumConservation) ? Os : Vs), rs.ticksToReachMaxIdleFriction > 0 && rs.ticksToReachMaxIdleFriction--
    }
  },
  41462: (ss, ds, xs) => {
    xs.d(ds, {
      B: () => cs,
      D: () => Hs,
      G: () => Ls,
      e: () => ps,
      i: () => es,
      l: () => bs,
      o: () => Ws,
      q: () => Fs,
      u: () => ws,
      x: () => Vs
    });
    var fs = xs(8215),
      Bs = xs(40206),
      Gs = xs(11351),
      Ys = xs(40864);
    const Xs = (0, Gs.j)("Water"),
      rs = (0, Gs.j)("Lava"),
      Es = (0, Gs.j)("Air"),
      qs = {
        physicsState: {
          type: fs.p.CAR,
          tier: fs.j.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      Ns = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Ks(ss, ds, xs) {
      return {
        meshItemName: `INTERNAL_MESH_${ss}`,
        physicsState: {
          type: fs.p.CAR,
          tier: ds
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
          ...xs
        }
      }
    }
    const ws = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: fs.p.BOAT,
            tier: fs.h.WOOD
          },
          validBlockIds: [Xs, rs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: fs.p.BOAT,
            tier: fs.h.OBSIDIAN
          },
          validBlockIds: [Xs, rs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: fs.p.BOAT,
            tier: fs.h.SPEED
          },
          validBlockIds: [Xs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: fs.p.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...qs,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: fs.p.CAR,
            tier: fs.j.OFF_ROADER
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
          ...Ns,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: fs.p.CAR,
            tier: fs.j.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...Ns,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: fs.p.CAR,
            tier: fs.j.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...Ns,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: fs.p.CAR,
            tier: fs.j.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...Ns,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: fs.p.CAR,
            tier: fs.j.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: fs.p.CAR,
            tier: fs.j.ARMORED_CAR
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
            type: fs.p.CAR,
            tier: fs.j.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": Ks("City Mini", fs.j.CAR),
        "Muscle Car": Ks("Muscle Car", fs.j.CAR),
        "Police Car": Ks("Police Car", fs.j.CAR),
        "F1 Racer": Ks("F1 Racer", fs.j.KART),
        Truck: Ks("Truck", fs.j.ARMORED_CAR),
        "Monster Truck": Ks("Monster Truck", fs.j.OFF_ROADER),
        "Amphibious Buggy": {
          ...Ks("Amphibious Buggy", fs.j.OFF_ROADER, {
            BX: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, Ys.i)(fs.p.CAR, fs.j.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: Ks("Motorcycle", fs.j.KART)
      },
      Ls = Object.values(ws).map((ss => ss.meshItemName));

    function Vs(ss) {
      for (const ds of Bs.d)
        if (ws[ds].meshItemName === ss) return ds;
      return null
    }

    function Fs(ss, ds) {
      const xs = ss.validBlockIds;
      if (Array.isArray(xs)) return xs.includes(ds);
      if (ds === Es) return !1;
      if ("solidBlocks" === xs) return !0 !== Gs.f[ds].UN;
      if ("solidBlocksOrFluid" === xs) return !0;
      throw new Error(`Unsupported validBlockIds for ${ds}: ${JSON.stringify(xs)}`)
    }
    const is = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Os = {
        "Yellow Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.YELLOW
          }
        },
        "White Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.WHITE
          }
        },
        "Red Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.RED
          }
        },
        "Purple Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.PINK
          }
        },
        "Orange Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.GREEN
          }
        },
        "Gray Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.CYAN
          }
        },
        "Brown Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.BROWN
          }
        },
        "Blue Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.BLUE
          }
        },
        "Black Balloon": {
          ...is,
          physicsState: {
            type: fs.p.BALLOON,
            tier: fs.d.BLACK
          }
        }
      };

    function ps(ss) {
      var ds;
      return null === ss || void 0 === ss ? null : null !== (ds = Os[ss]) && void 0 !== ds ? ds : null
    }
    const us = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      gs = {
        "Wood Hang Glider": {
          ...us,
          physicsState: {
            type: fs.p.GLIDER,
            tier: fs.k.WOOD
          }
        },
        "Iron Hang Glider": {
          ...us,
          physicsState: {
            type: fs.p.GLIDER,
            tier: fs.k.IRON
          }
        },
        "Gold Hang Glider": {
          ...us,
          physicsState: {
            type: fs.p.GLIDER,
            tier: fs.k.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...us,
          physicsState: {
            type: fs.p.GLIDER,
            tier: fs.k.DIAMOND
          }
        }
      };

    function es(ss) {
      var ds;
      return null === ss || void 0 === ss ? null : null !== (ds = gs[ss]) && void 0 !== ds ? ds : null
    }
    const Rs = new Set(Object.values(Os).map((ss => ss.physicsState.type))),
      Ss = new Set(Object.values(gs).map((ss => ss.physicsState.type)));

    function bs(ss) {
      return Rs.has(ss)
    }

    function Ws(ss) {
      return Ss.has(ss)
    }

    function cs(ss) {
      return ss === fs.p.DEFAULT || function(ss) {
        return Rs.has(ss) || Ss.has(ss)
      }(ss)
    }

    function Hs(ss) {
      return !cs(ss) && ss !== fs.p.SLEEPING
    }
  },
  8215: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Bs,
      j: () => rs,
      k: () => Gs,
      l: () => Es,
      p: () => fs,
      r: () => Xs
    });
    let fs = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      Bs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Gs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Xs = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      rs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    fs.DEFAULT, fs.BOAT, Bs.SPEED, fs.GLIDER, Gs.DIAMOND, fs.BALLOON, Ys.BLACK, fs.SLEEPING, Xs.ROTATION_4, fs.RIDING_MOB, fs.CAR, rs.MOONSTONE_MINING_DRILL, fs.HOVERCRAFT;
    let Es = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  41472: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => Ys,
      k: () => Bs,
      o: () => Xs
    });
    var fs = xs(462);
    const Bs = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...xs(735).v.map((ss => `${ss} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...fs.l, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      Gs = ["Obby RPG"];

    function Ys(ss) {
      const ds = ss.indexOf("|");
      return -1 === ds ? {
        item: ss,
        clientPredictedThrower: null
      } : {
        item: ss.slice(0, ds),
        clientPredictedThrower: ss.slice(ds + 1)
      }
    }
    const Xs = [...Bs, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);