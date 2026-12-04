export const id = 140;
export const ids = [140];
export const modules = {
  39636: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs, Ps) {
      return !(qs && !ss.aimable) && (!Ms || ss.gun && "head" !== Ps)
    }

    function as(ss) {
      return Math.max(.1 * ss, 1)
    }

    function Ys(ss, Ms) {
      return !ss && Ms
    }
    qs.d(Ms, {
      c: () => Ys,
      f: () => as,
      h: () => Ps
    })
  },
  39645: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => bs
    });
    let Ps = null;
    const as = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Ys = {
        crosshairAccuracy: ss => {
          const Ms = as.crosshairAccuracy.at(-1);
          Ms ? Ms.hook(ss) : Ps = ss
        },
        turnDamageIndicators: ss => {
          var Ms;
          null === (Ms = as.turnDamageIndicators.at(-1)) || void 0 === Ms || Ms.hook(ss)
        },
        turnSoundCues: ss => {
          var Ms;
          null === (Ms = as.turnSoundCues.at(-1)) || void 0 === Ms || Ms.hook(ss)
        }
      };

    function bs(ss, Ms) {
      const qs = {
          hook: Ms
        },
        bs = as[ss];
      if (bs.push(qs), "crosshairAccuracy" === ss && null !== Ps) {
        const ss = Ps;
        Ps = null, Ys.crosshairAccuracy(ss)
      }
      return () => {
        const ss = bs.indexOf(qs); - 1 !== ss && bs.splice(ss, 1)
      }
    }

    function gs() {
      return Ys
    }
  },
  36368: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      e: () => as
    });
    var Ps = qs(25);

    function as(ss, Ms) {
      return ss && !Ms
    }

    function Ys() {
      return as(Ps.d.get("isTouchScreen"), Ps.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40851: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs,
      g: () => bs
    });
    var Ps = qs(11308),
      as = qs(11282),
      Ys = qs(450);
    const bs = {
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
      ...gs("White"),
      ...gs("Orange"),
      ...gs("Magenta"),
      ...gs("Light Blue"),
      ...gs("Yellow"),
      ...gs("Lime"),
      ...gs("Pink"),
      ...gs("Gray"),
      ...gs("Light Gray"),
      ...gs("Cyan"),
      ...gs("Purple"),
      ...gs("Blue"),
      ...gs("Brown"),
      ...gs("Green"),
      ...gs("Red"),
      ...gs("Black"),
      ...gs("Draugr"),
      ...gs("Skull"),
      ...gs("Rainbow"),
      ...vs("Sheep"),
      ...vs("Cow"),
      ...vs("Pig"),
      ...vs("Horse"),
      ...vs("Camel"),
      ...vs("Wolf"),
      ...vs("Deer"),
      ...vs("Wildcat"),
      ...Fs("Radar"),
      ...Fs("Inactive Radar"),
      ...Fs("Active Radar"),
      ...zs("Magenta"),
      ...zs("Light Gray"),
      ...zs("Red"),
      ...zs("White"),
      ...zs("Orange"),
      ...zs("Light Blue"),
      ...zs("Yellow"),
      ...zs("Lime"),
      ...zs("Pink"),
      ...zs("Gray"),
      ...zs("Cyan"),
      ...zs("Purple"),
      ...zs("Blue"),
      ...zs("Brown"),
      ...zs("Green"),
      ...zs("Black"),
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
          Ms = {};
        for (let qs = 1; qs <= 4; qs++) {
          const as = 1 === qs ? "" : `|meta|rot${qs}`;
          Ms[`${Ps.d[0].block}${as}`] = {
            positions: Ps.d.map((Ms => {
              let {
                block: Ps,
                y: Ys,
                z: bs
              } = Ms;
              return {
                block: `${Ps}${as}`,
                y: Ys,
                ...ss[qs](bs)
              }
            }))
          }
        }
        return Ms
      }(),
      ... function() {
        const ss = {};
        for (let Ms = 1; Ms <= Ps.n; Ms++) {
          const qs = (0, Ps._b)(Ms),
            as = Ps.q[Ms - 1],
            Ys = [{
              block: qs,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ss of Ps.j)
            for (let Ms = 1; Ms <= as; Ms++) {
              if ("southwest" === ss && 1 === Ms) continue;
              const {
                x: qs,
                z: as
              } = Ps.k[ss];
              Ys.push({
                block: (0, Ps.Xb)(ss, Ms),
                x: qs,
                y: Ms - 1,
                z: as
              })
            }
          ss[qs] = {
            positions: Ys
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

    function gs(ss) {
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

    function vs(ss) {
      const Ms = (0, Ys.tc)(ss);
      return {
        [Ms]: {
          positions: [{
            block: Ms,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Ms} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Ms} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${Ms} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${Ms}|meta|rot2`]: {
          positions: [{
            block: `${Ms}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Ms} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Ms} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${Ms} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${Ms}|meta|rot3`]: {
          positions: [{
            block: `${Ms}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Ms} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Ms} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${Ms} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${Ms}|meta|rot4`]: {
          positions: [{
            block: `${Ms}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Ms} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Ms} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${Ms} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function Fs(ss) {
      const Ms = `_${ss} Back`,
        qs = `_${ss} Dish`;
      return {
        [ss]: {
          positions: [{
            block: ss,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: Ms,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: qs,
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
            block: `${Ms}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${qs}|meta|rot2`,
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
            block: `${Ms}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${qs}|meta|rot3`,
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
            block: `${Ms}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${qs}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function zs(ss) {
      const Ms = `Small ${ss} Pod`;
      return {
        [Ms]: {
          positions: [{
            block: Ms,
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
    for (const ds in bs) {
      for (const ss of bs[ds].positions)
        if (ss.id = as.i[ss.block].id, ds === ss.block && (0 !== ss.x || 0 !== ss.y || 0 !== ss.z)) throw new Error(`Multiblock "${ds}" has main block "${ss.block}" at non-origin position (${ss.x}, ${ss.y}, ${ss.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      bs[as.i[ds].id] = bs[ds]
    }
    const Xs = {};
    for (const ds in bs)
      for (const {
          block: ss,
          x: Ms,
          y: qs,
          z: Ps
        }
        of bs[ds].positions) {
        const Ys = {
          mainMultiblock: ds,
          compX: Ms,
          compY: qs,
          compZ: Ps
        };
        Xs[ss] = Ys, Xs[as.i[ss].id] = Ys
      }
  },
  41275: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      e: () => gs
    });
    var Ps = qs(11282),
      as = qs(11333),
      Ys = qs(11341);
    const bs = as.n.map((ss => {
      let {
        dx: Ms,
        dz: qs
      } = ss;
      return [Ms, 0, qs]
    }));

    function gs(ss) {
      const Ms = Ps.i[ss];
      return !!Ms && ss !== Ps.d && !Ms.model && !Ms.Eo && !1 !== Ms.solid && !Ms.ZJ
    }
    class vs {
      constructor(ss) {
        this.model = ss, this.reshapeOffsets = [...bs, [0, -1, 0]]
      }
      handles(ss) {
        const Ms = Ps.i[ss];
        return (null === Ms || void 0 === Ms ? void 0 : Ms.model) === this.model && void 0 !== Ms.attachedTop
      }
      affects(ss) {
        return this.handles(ss) || gs(ss) || (0, Ys.p)(Ps.i[ss])
      }
      shape(ss, Ms, qs, bs, vs) {
        let Fs = this.handles(ss(Ms, qs + 1, bs)) ? as.h : 0;
        return as.n.forEach(((vs, zs) => {
          let {
            dx: Xs,
            dz: ds
          } = vs;
          const os = ss(Ms + Xs, qs, bs + ds);
          (this.handles(os) || gs(os) || function(ss, Ms) {
            const qs = Ps.i[ss];
            return (0, Ys.p)(qs) && (0, Ys.l)(qs.meta.rot) === (0 !== as.n[Ms].dx)
          }(os, zs)) && (Fs |= 1 << zs)
        })), (0, Ps.m)((0, as.j)(Ps.i[vs].meta.rootName, Fs))
      }
    }
  },
  41030: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      var qs;
      Ms || (Ms = {});
      const Ps = null !== (qs = Ms.customAttributes) && void 0 !== qs ? qs : {};
      var as, Ys, bs;
      "Gun" === (null === ss || void 0 === ss ? void 0 : ss.type) && (Ps.shotsLeft = null !== (as = null !== (Ys = Ps.shotsLeft) && void 0 !== Ys ? Ys : null === (bs = Ps.gunStats) || void 0 === bs ? void 0 : bs.clipSize) && void 0 !== as ? as : ss.clipSize);
      if (Ps.enchantmentTier && (Ps.enchantmentTier = Ps.enchantmentTier.toString()), Ps.enchantments)
        for (const Xs in Ps.enchantments) {
          const ss = Ps.enchantments[Xs];
          if ("number" !== typeof ss) {
            const Ms = parseInt(ss);
            isNaN(Ms) || Ms < 0 ? Ps.enchantments[Xs] = void 0 : Ps.enchantments[Xs] = Ms > 1e9 ? 1e9 : Ms
          }
        }
      if (Ps.enchantmentData)
        for (const Xs in Ps.enchantmentData) {
          const ss = Ps.enchantmentData[Xs];
          if (!ss) continue;
          if ("object" !== typeof ss) {
            Ps.enchantmentData[Xs] = void 0;
            continue
          }
          const Ms = ss.icon,
            qs = ss.description;
          var gs, vs, Fs, zs;
          if ("string" !== typeof Ms) Ps.enchantmentData[Xs].icon = null !== (gs = null === Ms || void 0 === Ms || null === (vs = Ms.toString) || void 0 === vs ? void 0 : vs.call(Ms)) && void 0 !== gs ? gs : void 0;
          if ("string" !== typeof qs) Ps.enchantmentData[Xs].description = null !== (Fs = null === qs || void 0 === qs || null === (zs = qs.toString) || void 0 === zs ? void 0 : zs.call(qs)) && void 0 !== Fs ? Fs : void 0
        }
      return Ms.customAttributes = Ps, Ms
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  41267: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ws,
      d: () => Ds,
      g: () => vs,
      h: () => Xs,
      k: () => Es
    });
    var Ps = qs(11282),
      as = qs(11318),
      Ys = qs(41275);
    const bs = (0, Ps.m)("Noticeboard"),
      gs = (0, Ps.m)("Standing Noticeboard|meta|rot4|lrud");

    function vs(ss) {
      return bs <= ss && ss <= gs
    }
    const Fs = new Uint8Array(gs - bs + 1);
    for (let cs = bs; cs <= gs; cs++) Fs[cs - bs] = (0, as.p)(Ps.i[cs].meta.metaStr);
    const zs = 64,
      Xs = zs * zs,
      [ds, os, Bs, Os] = [0, 1, 2, 3];

    function is(ss) {
      var Ms, qs;
      return "string" === typeof(null === ss || void 0 === ss || null === (Ms = ss.persisted) || void 0 === Ms || null === (qs = Ms.shared) || void 0 === qs ? void 0 : qs.text)
    }

    function Ds(ss) {
      return is(ss) && "" !== ss.persisted.shared.text.trim()
    }

    function ts(ss, Ms) {
      let [qs, , Ps] = Ms;
      const [Ys, , bs] = as.s[ss][os];
      return qs * Ys + Ps * bs
    }

    function Gs(ss, Ms, qs) {
      return qs[1] - Ms[1] || ts(ss, Ms) - ts(ss, qs)
    }

    function Zs(ss, Ms, qs, Ys, gs) {
      var vs;
      let zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss(Ms[0], Ms[1], Ms[2]);
      if (!(Fs[zs - bs] & 1 << qs)) return null;
      const [Xs, ds, os] = as.s[gs][qs], Bs = [Ms[0] + Xs, Ms[1] + ds, Ms[2] + os], Os = ss(Bs[0], Bs[1], Bs[2]), is = null === (vs = Ps.i[Os]) || void 0 === vs ? void 0 : vs.meta;
      return (null === is || void 0 === is ? void 0 : is.rootId) === Ys && is.rot === gs && Fs[Os - bs] & 1 << (1 ^ qs) ? Bs : null
    }

    function Us(ss, Ms, qs, Ys) {
      const bs = ss(Ms, qs, Ys);
      if (!vs(bs)) return null;
      const {
        rootId: gs,
        rot: Fs
      } = Ps.i[bs].meta, Xs = (Ms, qs) => {
        let Ps = Ms,
          as = 1;
        for (let Ys = Zs(ss, Ps, qs, gs, Fs); Ys && as < zs; Ys = Zs(ss, Ps, qs, gs, Fs)) Ps = Ys, as++;
        return {
          end: Ps,
          cells: as
        }
      }, is = Xs(Xs([Ms, qs, Ys], ds).end, Bs).end, Ds = Xs(is, os).cells, [ts, , Gs] = as.s[Fs][os];
      let Us = 1;
      ss: for (; Us < zs; Us++)
        for (let Ms = 0; Ms < Ds; Ms++)
          if (!Zs(ss, [is[0] + ts * Ms, is[1] - Us + 1, is[2] + Gs * Ms], Os, gs, Fs)) break ss;
      return {
        anchor: is,
        rootId: gs,
        rot: Fs,
        width: Ds,
        height: Us
      }
    }

    function Qs(ss, Ms) {
      for (const qs of function(ss) {
          let {
            anchor: Ms,
            rot: qs,
            width: Ps,
            height: Ys
          } = ss;
          const [bs, , gs] = as.s[qs][os], vs = [];
          for (let as = 0; as < Ys; as++)
            for (let ss = 0; ss < Ps; ss++) vs.push([Ms[0] + bs * ss, Ms[1] - as, Ms[2] + gs * ss]);
          return vs
        }(ss))
        if (is(Ms(qs[0], qs[1], qs[2]))) return qs;
      return null
    }

    function Ws(ss, Ms, qs, as, Ys) {
      const bs = ss(qs, as, Ys);
      if (!vs(bs)) return null;
      const {
        rootId: gs,
        rot: Fs
      } = Ps.i[bs].meta, zs = [
        [qs, as, Ys]
      ], ds = new Set([zs[0].join()]);
      let os = zs[0],
        Bs = null;
      for (let Ps = 0; Ps < zs.length; Ps++) {
        const qs = zs[Ps];
        if (Gs(Fs, qs, os) < 0 && (os = qs), is(Ms(qs[0], qs[1], qs[2]))) {
          const Ms = Us(ss, qs[0], qs[1], qs[2]);
          (!Bs || Gs(Fs, Ms.anchor, Bs.anchor) < 0) && (Bs = Ms)
        }
        for (let Ms = 0; Ms < 4 && zs.length < Xs; Ms++) {
          const Ps = Zs(ss, qs, Ms, gs, Fs);
          Ps && !ds.has(Ps.join()) && (ds.add(Ps.join()), zs.push(Ps))
        }
      }
      return Bs ??= Us(ss, os[0], os[1], os[2]), {
        cells: zs,
        topLeft: os,
        rect: Bs,
        textCell: Qs(Bs, Ms)
      }
    }

    function Es(ss, Ms, qs, bs, gs) {
      if (null !== qs && vs(qs)) {
        const {
          rootName: ss,
          rot: Ms
        } = Ps.i[qs].meta;
        if (as.s[Ms].some((ss => {
            let [Ms, qs, Ps] = ss;
            return Ms === bs[0] && qs === bs[1] && Ps === bs[2]
          }))) return {
          root: ss,
          rot: Ms
        }
      }
      const [Fs, zs] = as.l[gs], Xs = ss(Ms[0] - Fs, Ms[1], Ms[2] - zs);
      return {
        root: (0, Ys.e)(Xs) ? as.z : as.w,
        rot: gs
      }
    }
  },
  40683: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => cs,
      f: () => Es,
      k: () => Ks,
      h: () => Hs,
      m: () => ns,
      o: () => Ss,
      r: () => ks,
      t: () => Is
    });
    var Ps = qs(8162),
      as = qs(40692),
      Ys = qs(450);
    const bs = {
        Wb: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(Ys.Rc.map((ss => [ss, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(Ys.Rc.map((ss => [ss, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      gs = {
        [Ps.g.WOOD]: {},
        [Ps.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Ps.g.SPEED]: {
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
      vs = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Fs = {
        Wb: 2.5,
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
        steering: vs
      },
      zs = {
        ...vs,
        gripStrength: 5,
        turnRate: 2.2
      },
      Xs = {
        Wb: 3,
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
        steering: zs,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function ds(ss, Ms) {
      return {
        ...Xs,
        speedMultiplier: Ms,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ss
        },
        horizontalBounciness: 0,
        steering: {
          ...zs,
          turnRate: 1.65
        }
      }
    }
    const os = {
      [Ps.i.KART]: {},
      [Ps.i.OFF_ROADER]: Xs,
      [Ps.i.CAR]: {
        Wb: 2.75,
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
          ...vs,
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
      [Ps.i.GOLD_MINING_DRILL]: ds("Gold Mining Drill", 5),
      [Ps.i.IRON_MINING_DRILL]: ds("Iron Mining Drill", 4),
      [Ps.i.DIAMOND_MINING_DRILL]: ds("Diamond Mining Drill", 6),
      [Ps.i.MOONSTONE_MINING_DRILL]: ds("Moonstone Mining Drill", 7),
      [Ps.i.ARMORED_CAR]: {
        Wb: 4.5,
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
          ...vs,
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

    function Bs(ss) {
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
    const Os = {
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
          activeMovementType: Ps.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Bs(13)
      },
      is = {
        [Ps.l.WOOD]: {},
        [Ps.l.IRON]: {
          airborneMovement: Bs(17)
        },
        [Ps.l.GOLD]: {
          airborneMovement: Bs(21)
        },
        [Ps.l.DIAMOND]: {
          airborneMovement: Bs(25)
        }
      },
      Ds = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Gs("Red"),
        airborneMode: {
          activeMovementType: Ps.m.FLOATING,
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
      ts = {
        [Ps.e.YELLOW]: Gs("Yellow"),
        [Ps.e.WHITE]: Gs("White"),
        [Ps.e.RED]: Gs("Red"),
        [Ps.e.PURPLE]: Gs("Purple"),
        [Ps.e.PINK]: Gs("Pink"),
        [Ps.e.ORANGE]: Gs("Orange"),
        [Ps.e.MAGENTA]: Gs("Magenta"),
        [Ps.e.LIME]: Gs("Lime"),
        [Ps.e.LIGHT_GRAY]: Gs("Light Gray"),
        [Ps.e.LIGHT_BLUE]: Gs("Light Blue"),
        [Ps.e.GREEN]: Gs("Green"),
        [Ps.e.GRAY]: Gs("Gray"),
        [Ps.e.CYAN]: Gs("Cyan"),
        [Ps.e.BROWN]: Gs("Brown"),
        [Ps.e.BLUE]: Gs("Blue"),
        [Ps.e.BLACK]: Gs("Black")
      };

    function Gs(ss) {
      return {
        effect: {
          name: "Floating",
          icon: `${ss} Balloon`,
          duration: 16e3
        }
      }
    }
    const Zs = {
      [Ps.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [Ps.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Ps.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Ps.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Us = qs(11282),
      Qs = function(ss) {
        return ss[ss.Unset = 0] = "Unset", ss[ss.Off = 1] = "Off", ss[ss.On = 2] = "On", ss
      }(Qs || {});
    class Ws {
      constructor(ss, Ms) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...as.f,
          ...ss
        };
        const qs = {};
        for (const as in Ms) {
          const ss = Number(as);
          qs[ss] = {
            ...this.baseSettings,
            ...Ms[ss]
          }
        }
        this.tierSettings = {
          ...qs
        };
        const Ps = {},
          Ys = {};
        for (const as in this.baseSettings) {
          const ss = this.baseSettings[as];
          if ("number" !== typeof ss) continue;
          let Ms = ss,
            qs = ss;
          for (const Ps in this.tierSettings) {
            const ss = this.tierSettings[Ps][as];
            "number" === typeof ss && (ss > qs && (qs = ss), ss < Ms && (Ms = ss))
          }
          Ps[as] = Ms, Ys[as] = qs
        }
        this.minSettings = {
          ...Ps
        }, this.maxSettings = {
          ...Ys
        };
        const bs = this.buildTierLookups((ss => ss.speedMultiplierByBlock), Es),
          gs = this.buildTierLookups((ss => ss.canAutoStepByBlock), cs);
        this.baseBlockLookups = {
          speedMultiplier: bs.base,
          canAutoStep: gs.base
        };
        const vs = {};
        for (const as in this.tierSettings) {
          const ss = Number(as);
          vs[ss] = {
            speedMultiplier: bs.tiers[ss],
            canAutoStep: gs.tiers[ss]
          }
        }
        this.tierBlockLookups = vs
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
      buildTierLookups(ss, Ms) {
        const qs = ss(this.baseSettings),
          Ps = Ms(qs),
          as = {};
        for (const Ys in this.tierSettings) {
          const bs = Number(Ys),
            gs = ss(this.tierSettings[bs]);
          as[bs] = gs === qs ? Ps : Ms(gs)
        }
        return {
          base: Ps,
          tiers: as
        }
      }
    }

    function Es(ss) {
      return (0, Ys.Vc)(ss) ? null : (0, Ys.eb)(Us.q, (Ms => {
        var qs;
        return null !== (qs = ss[(0, Us.g)(Ms)]) && void 0 !== qs ? qs : 1
      }), Float64Array)
    }

    function cs(ss) {
      return (0, Ys.Vc)(ss) ? null : (0, Ys.eb)(Us.q, (Ms => {
        const qs = ss[(0, Us.g)(Ms)];
        return void 0 === qs ? Qs.Unset : qs ? Qs.On : Qs.Off
      }), Uint8Array)
    }

    function Ss(ss, Ms, qs) {
      if (ss) {
        let qs = !1;
        for (let Ps = 0; Ps < Ms.length; Ps++) {
          const as = ss[Ms[Ps]];
          if (as === Qs.On) return !0;
          as === Qs.Off && (qs = !0)
        }
        if (qs) return !1
      }
      return qs
    }
    const ps = {
      [Ps.q.DEFAULT]: new Ws(as.f, {}),
      [Ps.q.BOAT]: new Ws(bs, gs),
      [Ps.q.GLIDER]: new Ws(Os, is),
      [Ps.q.BALLOON]: new Ws(Ds, ts),
      [Ps.q.SLEEPING]: new Ws({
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
      }, Zs),
      [Ps.q.RIDING_MOB]: new Ws({
        Wb: 1,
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
      [Ps.q.CAR]: new Ws(Fs, os),
      [Ps.q.HOVERCRAFT]: new Ws({
        Wb: .5,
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
      return ps[ss]
    }

    function Ks(ss, Ms) {
      return ps[ss].getAllSettingsForTier(Ms)
    }

    function* ns() {
      for (const ss in ps) {
        const Ms = Number(ss);
        yield Ms
      }
    }

    function Is(ss, Ms, qs) {
      const Ps = Ms ? ss.fluidSpeedMultiplier : qs ? ss.landSpeedMultiplier : ss.airSpeedMultiplier;
      return ss.speedMultiplier * Ps
    }

    function ks(ss, Ms, qs) {
      return null !== ss.fixedHeading ? ss.fixedHeading : ss.steering ? Ms : qs
    }
  },
  40698: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(462),
      as = qs.n(Ps),
      Ys = qs(2326);
    let bs;
    var gs, vs, Fs, zs, Xs, ds, os, Bs, Os;
    const is = [186, 0, 1, 169, 53, "a", 9, 37, 5, 237, 143, 8, 255, "length", "c", 68, 180, 4, "undefined", void 0, 2, 3, 31, 63, 6, "fromCodePoint", 7, 12, "push", 75, "d", "h", 131, 91, 228, 8191, 88, 13, 14, 99, "g", "e", "b", 107, 218, 136, !1, 61, 21, "f", 89, 178, "i", 202, 159, 55, 94, 120, 106, 108, null, 102, 103, 104, 105, 109, 110, 111, 98, 100, 101, 117, 118, 119, 121, 122, 128, 114, 134, !0, 127, "AO", 130, 10, 45, 234, 140, 189, 236, 172, 85, 27, 239, 39, "on"];

    function Ds(...ss) {
      return ss[is[13]] = is[2], typeof gs[ss[is[1]]] === is[18] ? gs[ss[is[1]]] = function(...ss) {
        for (Hs(ss[is[13]] = is[2], ss[is[5]] = 'RCZu/vikYcV23)GdfHwxeD~y^`lhq*KJ}r9]&4B+{7s5;E6TL(>[mzS0"=X#?Q1o$MU,_@.APO8WIj:tp%FgN|an<!b', ss[-is[0]] = "" + (ss[is[1]] || ""), ss[is[4]] = ss[-is[0]].length, ss[-is[10]] = [], ss[is[8]] = is[1], ss[-is[9]] = is[1], ss[is[7]] = -is[2]), ss[-is[3]] = is[1]; ss[-is[3]] < ss[is[4]]; ss[-is[3]]++)
          if (ss[is[6]] = ss[is[5]].indexOf(ss[-is[0]][ss[-is[3]]]), ss[is[6]] !== -is[2])
            if (ss[is[7]] < is[1]) ss[is[7]] = ss[is[6]];
            else {
              Hs(ss[is[7]] += ss[is[6]] * is[33], ss[is[8]] |= ss[is[7]] << ss[-is[9]], ss[-is[9]] += (ss[is[7]] & is[35]) > is[36] ? is[37] : is[38]);
              do {
                Hs(ss[-is[10]].push(ss[is[8]] & is[12]), ss[is[8]] >>= is[11], ss[-is[9]] -= is[11])
              } while (ss[-is[9]] > is[26]);
              ss[is[7]] = -is[2]
            } return ss[is[7]] > -is[2] && ss[-is[10]].push((ss[is[8]] | ss[is[7]] << ss[-is[9]]) & is[12]), ts(ss[-is[10]])
      }(vs[ss[is[1]]]) : gs[ss[is[1]]]
    }

    function ts(...ss) {
      return ss[is[13]] = is[2], typeof zs !== is[18] && zs ? (new zs).decode(new Xs(ss[is[1]])) : typeof ds !== is[18] && ds ? ds.from(ss[is[1]]).toString("utf-8") : Os(ss[is[1]])
    }

    function Gs() {}
    Hs(gs = {}, vs = [";=C[<T6K=1[@z`8BcwRK!IXK+X,]5Zj+s5IzU%Np`Hoq2ldh1us[spYw{e_pC", '.OT/pAvWRww^5.I+#y!i&"o=_S;G^A)+.[Z', "2oK0/8h*;2Lk*f:x1S1OjEq^J?:.2dCHi=D/||o=AX0", 'rcoIe@TkO1Z9GQos"1nI5F;{8GM.Ad44Gwoqi9.w>xoD*fj+xSq*^gH%?"o2C', "[Sw}u%Ao2#,`YAf{OH_jDmQ)k", "j1yiEQ?6.x5^C", "y_40M?Km&xmDmuZyyC", "$Lqj`gtk;Y`eE/BJA[)V,L}abe0pL?bsE59h+(]xjz+IoX_^:[fWzjr7Hc", ":.W8sWWk8M0", "=ey(a@1w{H$o/dEx/S4V^:EkUxX}Kvf9~C", "3A./*{iYh#S/]XoKR=,l|r4xk", "0cRKp1a3m=4D(fQ]:eq*J#smCc>@F`hsQG:m>6XZ", "d[kmqBVm2Hv)#.n~7_BORL!721>", "c(P(9]N^?Yj&Yg1K3{I>3>xkwSl[Nu", "xoti@&~Yoda3Alw+58.mvLR", '@uX}5Sny$wS(nGBJBl_lY8[yq1@/Z4Yx|uZh@Lto52Ij5hzh"_ac', "ld[YmjC),3/XC", "bL$SUNPXhe@qC", 'Y_"(p>/KEGUohFp+F[8Y', "e[gleA>Kr=J@`Ldh<eHi#..i`ea&oXzhWeTq:E?8>3s#yBGex=C", "d3dcd&8XPXO,Yd0q", "9S0/*T3&/xYe}T+J.i^KRa93_)vil%9K#eKm4Ty@(o+mN#MHz_4/)gB&u=#", "t.F}N>sm0X#G<AMy%R", "<1VWw=t*{e+0hBv4a.zJc06wWM{pw4n9L4N>BS)7#GzIZ%I+lC", "sym*C0%*sGWjuh,JjH.0hBYw:#Oj/fn*|u|>bOx%SX?", ":[6c9#!kDScMv?Z4D{%[~", 'DSkis"H*3D5DpdU^19Hh]S[])1lHb(=7fiwh("Sw{eg`,GCH1#aJi9AC', "=LTI[jAW)D$wGQU4bM~m|mR", 'PE./e@"m5G_j^hPl"c2}yT<{O1d_VvWBqAnI6o|kQG)h}uEx)C', ">S.kO=0k21fH64JKq5DJBOqmQw$GJZ", "EeZ}P&t[u", "1q$i+4&&(=]^t.]Jxi&*M0^Z", "}c.qym`*_)Pq2G9K#1Uz=?r]kXL@V4y*9ujAeg?K!eJhiv#sVC", "P1bjGI[x#eHPsX5+}*@0A93w%dmoO^_KlysPFER", "0A%S!#XK<)VfJlVxPS.k@Ld`+)_.qhm9,yEJW%.3,3s", 'w}RK_zl8|xQq9vf9S[QV"N*=125m+Z', "@ytqp0?Kg$>Gtl!9*8cK=oqaLU~iHPPBUuU}dgF6Zdc_dll]*C", "fw#YQP|)Gw2ykBN9&SSkh#R", '0u8[3aEk7X9hvNe9O"~I6(E=,cfF"g[7eC', "}=:O~A9&#Ynwb@=*Cd0q:&>Z", "H{whTo<3;YrPP?&^jJcS7SA)VecyOPrJ[4rKi@p6NchP5GjBzuOiU?R", '44D8x@**,?_OTXJKFL{W?Pz)s1WwdltlML^Wm"z)BXEI~Q,J<GikOt63i', 'x[kr/Pc`o?$#|&ryEAwPl:g)(d9#)?|hN`iJ$tO)sM="Hfw9`cu', 'O"kro?{py)FdF`WlvSw}.zHC', "A_:JYaZYEzv)2Z~h$J^cD@la[c+1dZOx1cA(LWKmI2i9quLhjMS/)@}3se", "/AYKtE;{`eQ2:%4JZ]:m@?nCnX*eylhHq91I3", "]iw}2>W=e=w4rLf{&AF[tgnHZ?%2j^D]m3p(M6X^cMCZC", '@E1IQ?"XI1cPgGBw!M{OPtHC:d', "uc&V18hTfcbCqTThkwEVd1yz9xOCpuqyJ?VheBR", ':1;Jzo=*gSIp[gCH#LB(A9;3"X%Clvyq$LxV{TH@%dLqDLHelApSk&emk', "W2wWp1;mYV%~;#cJV_yK](Q*KoF,f#y*0lX}0z}m52{HlQ9HcAcP7W~YiV9hC", "jEgzA?Hk!MG_;#Y", "Asgzn#t*i)!69)a7qc`KL(BZvS^P#GCwIHz0*O8{82[woG1*Q9B/", '=1&8:%X{sM_p+gzq<1`:"PFX>o5khG]Jq*+q0[uo>SIzeu', 'X1RW(W>X")Y_rfhqwc*k`{0C', "~A[jpAia,=^eG4BwTJiJ*{AW$?}tePwqd{x}`|;^p?l@,.flS3Z", ',qvJbE|=ceRS@?]4Y30/ZPw6hG"kj/Ex;iamP9eZ', "Bce8r#:^JUdtqAn9f=1k[(c%Hd", "Ji6J^:ooxc{m]l|7SA?zLFWC#Y)Q1`k4[uaA&{5Cu$F2`LG", 'i5"(c%qa#2fW{fXs/(,vL.^Z0e8}X(Bw=e<OU9p3>os', "&5jJa|R", 'OJ.AjEEkL=ZP|/1*C}|A|Esmo"%~S)e7][vm1XR&,c#phGV', "/]Ri+Oy*/c{OkB0*I[Uj,P?aR?.jhGr^YlDkw&R", "+*S/0ta1Z?AqTX;+%OZ", "FL&k_066Qw.j=PAx^}MSqg`TfwYWz4N{n9^c^#Rw=M;H>)9yb#,>?6R", ':"$St@$6PMVhrf#yRUjmmNm_7M~ezP7J', "E1Uv$8SX62:&[X#HnGAI#P&^fwG)z/", "OL7PN>)zSx]1pdCH!MScf=sK@)]^M^@w6{@l$6LK(o9DB4=qY/8Y", "/(oiA>iK;GUjyu)", "j_JS9S.KqHktFGEl`?ik%r7|uxrepgb7QL:JV=!|2#;mMLdh~y5}z+z*^H", "i}v0Ct!ys1eIBlI+`6l[V&~$B$p(0BG", "_[rKZ6b3i", "OuJq*md%5MYeS`h*o1K0bgQCx$6q_#3", "Q1rWsQN{3H", "NG0q~Asw}wViD&G", "aL1kk>;Z", "uUTO:@l^mxb~&#VB+*TcYa5W/", "j[y/DA;^IH^)Id%+nqw}*mg|l1CF(/ph;_0(F%~&`XFzJZ", "fwfrj&ck52U]^h#]549[}Ow6>3uFVQhH`yYiQL9^W2>]cNTh,4ik", 'IE]*VL!]"evfC', "AEEI8>nC", '_iU[#Xqw9dHiulM^X1/VD|:{Sx<=+X>{:".0;"8K/', "ul,Y;[smQwj6B4)", "pK=k=VDr", "S]8<BouD]3!&EIAAZ5Nh88w1uX~0:He", "p_fHr]q550I", "=&WJ{Rjk", "6`SYrYZ)", "eb)Yc4.)", "U[BJj%eZ", ">UgTif#v", "KI{G", "8_gG)31", "KUQJ", "xROK:[0", "IkzbJx3`", "ukDCeM3`", "kk$b", "IkG=f/n`", "Xk]x3x1`", "qHG=*~T`", "pNs=1", "IkG=3x1`", "qHzbums`", "naP@pMI`", "mqPpp~n`", "[5>pg=I`", "#5Mx=i1`", "CH=2hGR`", "4aDCom1`", "p!Mx:=d+", "(EEp9", "lkzb", "$kG2L", "aN4pl", "CrW5zTA`", ">:{K9", "4a5p&;J`", "pK5@lM0", "4a5p9~u`", "qHPp*xN+", "CH<p8mr`", "l!Mx:=0", ";z>7`t|a", "d_Y~t6na", "9yd^d*~3", "%1|`jA=(", "+Ip[", "dJUR", "Xl%{", "&^UR", "dJf{B", "aj:{", "*92[", "]:<@", "eks=~ia`", "+BybA(v`", "u3[xii3`", "<KV@", "|a{K", "#N5p|GR`", ">2V@", "uNVp/xs`", "N!{&NmJ`", "g#1bmi1`", "WR[]8m0", "uNVpAwH`", "FVZ_", ")3wJ(T>A", '"i/P8Rj', "B/@c%G;H", "}QZWM7{H", "5R/KC#%E", "rVb_&.y", "=NDVh[PU", "GbkE8", ";5Mx=i1`", "uNVp<=Y`"]), Hs(Fs = function(...ss) {
      Hs(ss[is[13]] = is[1], ss[is[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[is[2]] = is[19], ss[is[14]] = []);
      try {
        Hs(ss[is[2]] = Object, ss[is[14]][is[28]]("".__proto__.constructor.name))
      } catch (vs) {}
      ss: for (ss[-is[15]] = is[1]; ss[-is[15]] < ss[is[16]][is[13]]; ss[-is[15]]++) try {
        for (ss[is[2]] = ss[is[16]][ss[-is[15]]](), ss[is[17]] = is[1]; ss[is[17]] < ss[is[14]][is[13]]; ss[is[17]]++)
          if (typeof ss[is[2]][ss[is[14]][ss[is[17]]]] === is[18]) continue ss;
        return ss[is[2]]
      } catch (vs) {}
      return ss[is[2]] || this
    }() || {}, zs = Fs.TextDecoder, Xs = Fs.Uint8Array, ds = Fs.hz, os = Fs.String || String, Bs = Fs.Array || Array, Os = function(...ss) {
      return Hs(ss[is[13]] = is[1], ss[-is[29]] = new Bs(is[76]), ss[is[30]] = os[is[25]] || os.fromCharCode, ss[is[20]] = []),
        function(...Ms) {
          for (Hs(Ms[is[13]] = is[2], Ms[is[22]] = is[19], Ms[is[20]] = is[19], Ms[is[21]] = Ms[is[1]][is[13]], ss[is[20]][is[13]] = is[1]), Ms[is[17]] = is[1]; Ms[is[17]] < Ms[is[21]];) Hs(Ms[is[20]] = Ms[is[1]][Ms[is[17]]++], Ms[is[20]] <= is[80] ? Ms[is[22]] = Ms[is[20]] : Ms[is[20]] <= 223 ? Ms[is[22]] = (Ms[is[20]] & is[22]) << is[24] | Ms[is[1]][Ms[is[17]]++] & is[23] : Ms[is[20]] <= is[92] ? Ms[is[22]] = (15 & Ms[is[20]]) << is[27] | (Ms[is[1]][Ms[is[17]]++] & is[23]) << is[24] | Ms[is[1]][Ms[is[17]]++] & is[23] : os[is[25]] ? Ms[is[22]] = (Ms[is[20]] & is[26]) << 18 | (Ms[is[1]][Ms[is[17]]++] & is[23]) << is[27] | (Ms[is[1]][Ms[is[17]]++] & is[23]) << is[24] | Ms[is[1]][Ms[is[17]]++] & is[23] : (Ms[is[22]] = is[23], Ms[is[17]] += is[21]), ss[is[20]][is[28]](ss[-is[29]][Ms[is[22]]] || (ss[-is[29]][Ms[is[22]]] = ss[is[30]](Ms[is[22]]))));
          return ss[is[20]].join("")
        }
    }());
    const Zs = as()[Ds(is[50])](),
      Us = as()[Ds(is[50])](),
      Qs = as()[Ds(is[50])](),
      Ws = as()[Ds(is[50])](),
      Es = as()[Ds(is[50])](),
      cs = as()[Ds(is[50])](),
      Ss = as()[Ds(is[50])](),
      ps = (...ss) => {
        function Ms(...ss) {
          return ss[is[13]] = is[2], typeof gs[ss[is[1]]] === is[18] ? gs[ss[is[1]]] = function(...ss) {
            for (Hs(ss[is[13]] = is[2], ss[is[2]] = '1Lv?t*DnG_J"q:|r=V/exQo$`R^Kwb)PT0#j@>hmY,BU]duiEpHg[(9X.72+}SlA8NcCf<53OyI4;aZk&6W{M!%sFz~', ss[is[20]] = "" + (ss[is[1]] || ""), ss[is[21]] = ss[is[20]].length, ss[is[17]] = [], ss[is[41]] = is[1], ss[is[53]] = is[1], ss[is[40]] = -is[2]), ss[-is[51]] = is[1]; ss[-is[51]] < ss[is[21]]; ss[-is[51]]++)
              if (ss[is[52]] = ss[is[2]].indexOf(ss[is[20]][ss[-is[51]]]), ss[is[52]] !== -is[2])
                if (ss[is[40]] < is[1]) ss[is[40]] = ss[is[52]];
                else {
                  Hs(ss[is[40]] += ss[is[52]] * is[33], ss[is[41]] |= ss[is[40]] << ss[is[53]], ss[is[53]] += (ss[is[40]] & is[35]) > is[36] ? is[37] : is[38]);
                  do {
                    Hs(ss[is[17]].push(ss[is[41]] & is[12]), ss[is[41]] >>= is[11], ss[is[53]] -= is[11])
                  } while (ss[is[53]] > is[26]);
                  ss[is[40]] = -is[2]
                } return ss[is[40]] > -is[2] && ss[is[17]].push((ss[is[41]] | ss[is[40]] << ss[is[53]]) & is[12]), ts(ss[is[17]])
          }(vs[ss[is[1]]]) : gs[ss[is[1]]]
        }
        ss[is[13]] = is[21];
        const qs = cs;
        return as()[Ms(90) + Ms(is[33])](qs, ss[is[20]]), as()[Ms(92)](ss[is[1]], qs, as()[Ms(93)](qs, ss[is[2]]))
      };

    function Hs() {
      Hs = function() {}
    }
    bs = (...ss) => {
      function Ms(...ss) {
        return ss[is[13]] = is[2], typeof gs[ss[is[1]]] === is[18] ? gs[ss[is[1]]] = function(...ss) {
          for (Hs(ss[is[13]] = is[2], ss[is[5]] = '0+`EB$DS@Kb.3cXkJ}ILsz?eY9a>1fl]poR4u#ntH87NhqA|vwT56yrC)!Q<:%gF{Z^PG;[MO&2dx=~"mi(V,/jU_*W', ss[is[20]] = "" + (ss[is[1]] || ""), ss[-is[54]] = ss[is[20]].length, ss[-is[48]] = [], ss[-is[55]] = is[1], ss[-is[24]] = is[1], ss[is[26]] = -is[2]), ss[is[31]] = is[1]; ss[is[31]] < ss[-is[54]]; ss[is[31]]++)
            if (ss[is[52]] = ss[is[5]].indexOf(ss[is[20]][ss[is[31]]]), ss[is[52]] !== -is[2])
              if (ss[is[26]] < is[1]) ss[is[26]] = ss[is[52]];
              else {
                Hs(ss[is[26]] += ss[is[52]] * is[33], ss[-is[55]] |= ss[is[26]] << ss[-is[24]], ss[-is[24]] += (ss[is[26]] & is[35]) > is[36] ? is[37] : is[38]);
                do {
                  Hs(ss[-is[48]].push(ss[-is[55]] & is[12]), ss[-is[55]] >>= is[11], ss[-is[24]] -= is[11])
                } while (ss[-is[24]] > is[26]);
                ss[is[26]] = -is[2]
              } return ss[is[26]] > -is[2] && ss[-is[48]].push((ss[-is[55]] | ss[is[26]] << ss[-is[24]]) & is[12]), ts(ss[-is[48]])
        }(vs[ss[is[1]]]) : gs[ss[is[1]]]
      }
      ss[is[13]] = is[11];
      const qs = ss[is[1]][Ms(is[56])][Ms(95) + Ms(96) + Ms(97)](ss[is[2]]);
      ss[-is[57]] = ss[is[1]][Ms(is[56])][Ms(is[68]) + Ms(is[39]) + Ms(is[69]) + Ms(is[70])](qs);
      const Ps = ss[-is[57]] === is[60] ? ss[is[1]][Ms(is[56])][Ms(is[61]) + Ms(is[62]) + Ms(is[63]) + Ms(is[64])](ss[is[2]], Ms(is[58]) + Ms(is[43]) + Ms(is[59]) + is[41]) : ss[-is[57]][Ms(is[58]) + Ms(is[43]) + Ms(is[59]) + is[41]],
        bs = ss[-is[57]] === is[60] ? ss[is[1]][Ms(is[56])][Ms(is[61]) + Ms(is[62]) + Ms(is[63]) + Ms(is[64])](ss[is[2]], Ms(is[65]) + Ms(is[66]) + Ms(is[67])) : ss[-is[57]][Ms(is[65]) + Ms(is[66]) + Ms(is[67])];
      Hs(as()[Ms(112)](Zs, is[1], is[1], ss[is[8]]), as().dJ(Zs, Zs, as()[Ms(113)], ss[is[21]].heading), as()[Ms(is[77])](Ss, ss[is[17]].WJ), Ss[is[2]] = is[1]);
      const Fs = ss[is[20]][Ms(115) + Ms(116)]();
      if (Hs(ss[-is[57]] = ss[is[1]][Ms(is[56])][Ms(is[68]) + Ms(is[39]) + Ms(is[69]) + Ms(is[70])](qs), ss[is[42]] = ss[-is[57]] === is[60] ? ss[is[1]][Ms(is[56])][Ms(is[61]) + Ms(is[62]) + Ms(is[63]) + Ms(is[64])](ss[is[2]], Ms(is[71]) + Ms(is[72])) : ss[-is[57]][Ms(is[71]) + Ms(is[72])]), !Fs && as()[is[81]](Ss) && (ss[-is[57]] === is[60] ? ss[is[1]][Ms(is[56])][Ms(is[61]) + Ms(is[62]) + Ms(is[63]) + Ms(is[64])](ss[is[2]], Ms(is[73]) + Ms(is[57]) + Ms(is[74]) + Ms(is[75])) : ss[-is[57]][Ms(is[73]) + Ms(is[57]) + Ms(is[74]) + Ms(is[75])])) {
        function Bs(...ss) {
          for (Hs(ss[is[13]] = is[2], ss[is[5]] = 'QasGjf~h[R{;9coJ3|4gS%wdYV^XB*/+qHZy8m!.zn,lOb<&#ALNx:`6WK?pIrM>U}@]0Ptke7$2T"uFE(1i=vD)_5C', ss[is[42]] = "" + (ss[is[1]] || ""), ss[is[21]] = ss[is[42]].length, ss[is[30]] = [], ss[is[76]] = is[1], ss[is[49]] = is[1], ss[is[40]] = -is[2]), ss[is[11]] = is[1]; ss[is[11]] < ss[is[21]]; ss[is[11]]++)
            if (ss[is[52]] = ss[is[5]].indexOf(ss[is[42]][ss[is[11]]]), ss[is[52]] !== -is[2])
              if (ss[is[40]] < is[1]) ss[is[40]] = ss[is[52]];
              else {
                Hs(ss[is[40]] += ss[is[52]] * is[33], ss[is[76]] |= ss[is[40]] << ss[is[49]], ss[is[49]] += (ss[is[40]] & is[35]) > is[36] ? is[37] : is[38]);
                do {
                  Hs(ss[is[30]].push(ss[is[76]] & is[12]), ss[is[76]] >>= is[11], ss[is[49]] -= is[11])
                } while (ss[is[49]] > is[26]);
                ss[is[40]] = -is[2]
              } return ss[is[40]] > -is[2] && ss[is[30]].push((ss[is[76]] | ss[is[40]] << ss[is[49]]) & is[12]), ts(ss[is[30]])
        }

        function Os(...ss) {
          return ss[is[13]] = is[2], typeof gs[ss[is[1]]] === is[18] ? gs[ss[is[1]]] = Bs(vs[ss[is[1]]]) : gs[ss[is[1]]]
        }

        function Ds(...ss) {
          function Ms(ss) {
            return typeof gs[ss] === is[18] ? gs[ss] = function(...ss) {
              for (Hs(ss[is[13]] = is[2], ss[-is[78]] = '&3(w:0+[=|74cEBoNh<2MHtqbJ"gO5rlv;y6zx/m.V]9a1#~>!*`TnjiekApDXZQIPGULfCYF8}^@%,_Sd)$WK{uR?s', ss[is[20]] = "" + (ss[is[1]] || ""), ss[is[14]] = ss[is[20]].length, ss[is[17]] = [], ss[is[77]] = is[1], ss[is[24]] = is[1], ss[is[26]] = -is[2]), ss[is[11]] = is[1]; ss[is[11]] < ss[is[14]]; ss[is[11]]++)
                if (ss[is[52]] = ss[-is[78]].indexOf(ss[is[20]][ss[is[11]]]), ss[is[52]] !== -is[2])
                  if (ss[is[26]] < is[1]) ss[is[26]] = ss[is[52]];
                  else {
                    Hs(ss[is[26]] += ss[is[52]] * is[33], ss[is[77]] |= ss[is[26]] << ss[is[24]], ss[is[24]] += (ss[is[26]] & is[35]) > is[36] ? is[37] : is[38]);
                    do {
                      Hs(ss[is[17]].push(ss[is[77]] & is[12]), ss[is[77]] >>= is[11], ss[is[24]] -= is[11])
                    } while (ss[is[24]] > is[26]);
                    ss[is[26]] = -is[2]
                  } return ss[is[26]] > -is[2] && ss[is[17]].push((ss[is[77]] | ss[is[26]] << ss[is[24]]) & is[12]), ts(ss[is[17]])
            }(vs[ss]) : gs[ss]
          }

          function qs(...ss) {
            if (ss[is[13]] = is[2], !ss[is[1]]) return -is[2];
            const Ms = qs(ss[is[1]].left),
              Ps = qs(ss[is[1]].right),
              as = Math.abs(Ms - Ps);
            if (Ms === 1 / 0 || Ps === 1 / 0 || as > is[2]) return 1 / 0;
            return Math.max(Ms, Ps) + is[2]
          }
          ss[is[13]] = is[1], window[Os(124) + Ms(125) + Ms(126) + "_"] = {
            buildCharacterMap: function(ss) {
              const Ms = {};
              for (let qs of ss.replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + is[2] || is[2];
              return Ms
            },
            isAnagrams: function(...ss) {
              ss[is[13]] = is[20];
              const Ms = buildCharMap(ss[is[1]]),
                qs = buildCharMap(ss[is[2]]);
              for (let Ps in Ms)
                if (Ms[Ps] !== qs[Ps]) return is[46];
              return Object.keys(Ms).length !== Object.keys(qs).length ? is[46] : is[79]
            },
            isBalanced: function(...ss) {
              return ss[is[13]] = is[2], qs(ss[is[1]]) !== 1 / 0
            },
            getHeightBalanced: qs
          }
        }
        Os(123) in Gs && Ds(), Hs(ps(Us, Zs, Ss), ps(Qs, Ss, Zs), as()[Os(is[80])](Ws, Ss, Qs));
        const cs = as()[Os(is[76])](Ss),
          Ks = as()[Os(129)](Zs, Ss) / ss[is[8]] / cs,
          ns = Math[Os(is[82])](Ks, is[1]) + is[2];
        ss[is[8]] * ss[is[8]] < as()[is[81]](Qs) && as()[Os(is[32])](Zs, Zs, Qs, ns), Hs(ss[is[42]] = (0, Ys.t)(ss[is[42]], 1, Math[Os(is[82])](is[2], Math[Os(132)](is[1], -Ks, is[2] - cs / ss[is[8]]))), as()[Os(133)](Zs, Zs, Ws))
      }
      const zs = Es;
      Hs(as()[Ms(is[78])](zs, Zs, Ss), zs[is[2]] = is[1], ss[is[83]] = as()[Ms(135)](zs)), Fs || (ss[is[83]] *= ss[is[42]]);
      const Xs = ss[is[24]][Ms(is[45]) + Ms(137) + Ms(138)],
        ds = Xs ? Math[Ms(139)](Xs, ss[is[83]]) : ss[is[83]];
      as()[Ms(is[86]) + Ms(141)](zs, zs);
      const os = ss[is[26]] !== is[60] && void 0 !== ss[is[26]] ? ss[is[26]] : ss[is[24]][Ms(142) + Ms(is[10]) + Ms(144) + Ms(145)];
      if (ds > is[1]) {
        function Is(...ss) {
          for (Hs(ss[is[13]] = is[2], ss[is[5]] = 'yUHOYnl=_VcAg@u/,e5z{6kp)8Qv$B&EW3%>h];a"(T1m:N^#PJbC}0Xf2MjqsdFrSx4LIo.KRtw*7G<D`|Zi[~+9!?', ss[is[42]] = "" + (ss[is[1]] || ""), ss[is[21]] = ss[is[42]].length, ss[is[17]] = [], ss[is[41]] = is[1], ss[is[49]] = is[1], ss[is[85]] = -is[2]), ss[is[31]] = is[1]; ss[is[31]] < ss[is[21]]; ss[is[31]]++)
            if (ss[is[84]] = ss[is[5]].indexOf(ss[is[42]][ss[is[31]]]), ss[is[84]] !== -is[2])
              if (ss[is[85]] < is[1]) ss[is[85]] = ss[is[84]];
              else {
                Hs(ss[is[85]] += ss[is[84]] * is[33], ss[is[41]] |= ss[is[85]] << ss[is[49]], ss[is[49]] += (ss[is[85]] & is[35]) > is[36] ? is[37] : is[38]);
                do {
                  Hs(ss[is[17]].push(ss[is[41]] & is[12]), ss[is[41]] >>= is[11], ss[is[49]] -= is[11])
                } while (ss[is[49]] > is[26]);
                ss[is[85]] = -is[2]
              } return ss[is[85]] > -is[2] && ss[is[17]].push((ss[is[41]] | ss[is[85]] << ss[is[49]]) & is[12]), ts(ss[is[17]])
        }

        function ks(...ss) {
          return ss[is[13]] = is[2], typeof gs[ss[is[1]]] === is[18] ? gs[ss[is[1]]] = Is(vs[ss[is[1]]]) : gs[ss[is[1]]]
        }
        let xs = ss[is[20]][Ms(146) + ks(147)] * os;
        if (!Fs) {
          function Ts(...ss) {
            for (Hs(ss[is[13]] = is[2], ss[is[5]] = 'j4AEHFoSDVPBUfdgaCtNxLsIM(3./hbcJ[`)%i&]0Z^X|p69lOrwW5>*{z~Q$k"e_,+mv!quY=?#1GTn8RK<;2y7}:@', ss[is[42]] = "" + (ss[is[1]] || ""), ss[is[21]] = ss[is[42]].length, ss[is[17]] = [], ss[is[41]] = is[1], ss[-is[88]] = is[1], ss[-is[86]] = -is[2]), ss[is[31]] = is[1]; ss[is[31]] < ss[is[21]]; ss[is[31]]++)
              if (ss[-is[87]] = ss[is[5]].indexOf(ss[is[42]][ss[is[31]]]), ss[-is[87]] !== -is[2])
                if (ss[-is[86]] < is[1]) ss[-is[86]] = ss[-is[87]];
                else {
                  Hs(ss[-is[86]] += ss[-is[87]] * is[33], ss[is[41]] |= ss[-is[86]] << ss[-is[88]], ss[-is[88]] += (ss[-is[86]] & is[35]) > is[36] ? is[37] : is[38]);
                  do {
                    Hs(ss[is[17]].push(ss[is[41]] & is[12]), ss[is[41]] >>= is[11], ss[-is[88]] -= is[11])
                  } while (ss[-is[88]] > is[26]);
                  ss[-is[86]] = -is[2]
                } return ss[-is[86]] > -is[2] && ss[is[17]].push((ss[is[41]] | ss[-is[86]] << ss[-is[88]]) & is[12]), ts(ss[is[17]])
          }

          function ls(...ss) {
            return ss[is[13]] = is[2], typeof gs[ss[is[1]]] === is[18] ? gs[ss[is[1]]] = Ts(vs[ss[is[1]]]) : gs[ss[is[1]]]
          }
          xs *= ss[is[20]][ls(148) + ls(149)]
        }
        let Ls = ss[is[20]][ks(150) + ks(151) + "ss"] * ds;
        if (ds < .3 && (Ls *= ds), xs > Ls) {
          function As(...ss) {
            for (Hs(ss[is[13]] = is[2], ss[is[5]] = '6`Ec.P$Val]7f1J+I^:uX*s@gZn![ptN_Tb=jeHQd}Bv%Lo|93"YWO,;wC~A#M54xRyDzkh(SK)8q?G>&<U02i/{Frm', ss[is[42]] = "" + (ss[is[1]] || ""), ss[is[14]] = ss[is[42]].length, ss[is[17]] = [], ss[-is[89]] = is[1], ss[-is[78]] = is[1], ss[is[77]] = -is[2]), ss[is[11]] = is[1]; ss[is[11]] < ss[is[14]]; ss[is[11]]++)
              if (ss[is[6]] = ss[is[5]].indexOf(ss[is[42]][ss[is[11]]]), ss[is[6]] !== -is[2])
                if (ss[is[77]] < is[1]) ss[is[77]] = ss[is[6]];
                else {
                  Hs(ss[is[77]] += ss[is[6]] * is[33], ss[-is[89]] |= ss[is[77]] << ss[-is[78]], ss[-is[78]] += (ss[is[77]] & is[35]) > is[36] ? is[37] : is[38]);
                  do {
                    Hs(ss[is[17]].push(ss[-is[89]] & is[12]), ss[-is[89]] >>= is[11], ss[-is[78]] -= is[11])
                  } while (ss[-is[78]] > is[26]);
                  ss[is[77]] = -is[2]
                } return ss[is[77]] > -is[2] && ss[is[17]].push((ss[-is[89]] | ss[is[77]] << ss[-is[78]]) & is[12]), ts(ss[is[17]])
          }

          function fs(...ss) {
            return ss[is[13]] = is[2], typeof gs[ss[is[1]]] === is[18] ? gs[ss[is[1]]] = As(vs[ss[is[1]]]) : gs[ss[is[1]]]
          }

          function Rs(...ss) {
            Hs(ss[is[13]] = is[1], ss[is[5]] = function(...Ms) {
              return Hs(Ms[is[13]] = is[20], Ms[is[91]] = [], Ms[-is[90]] = Ms[is[1]].length, Ms[is[1]].sort(((ss, Ms) => ss - Ms)), ss[is[2]](Ms[is[91]], [], is[1], Ms[-is[90]], Ms[is[1]], Ms[is[2]])), Ms[is[91]]
            }, ss[is[2]] = function(...Ms) {
              if (Hs(Ms[is[13]] = is[24], Ms[-is[93]] = is[60]), !(Ms[is[8]] < is[1])) {
                if (Ms[is[8]] === is[1]) return Ms[is[1]].push(Ms[is[2]]);
                for (Ms[-is[92]] = Ms[is[20]]; Ms[-is[92]] < Ms[is[21]] && !(Ms[is[17]][Ms[-is[92]]] > Ms[is[8]]); Ms[-is[92]]++) Ms[-is[92]] > Ms[is[20]] && Ms[is[17]][Ms[-is[92]]] === Ms[is[17]][Ms[-is[92]] - is[2]] || Hs(Ms[-is[93]] = Array.from(Ms[is[2]]), Ms[-is[93]].push(Ms[is[17]][Ms[-is[92]]]), ss[is[2]](Ms[is[1]], Ms[-is[93]], Ms[-is[92]] + is[2], Ms[is[21]], Ms[is[17]], Ms[is[8]] - Ms[is[17]][Ms[-is[92]]]))
              }
            }, console.log(ss[is[5]]))
          }
          fs(152) in Gs && Rs(), xs = Ls
        }
        Hs(as()[ks(153)](zs, zs, xs), ss[is[17]][ks(154) + ks(155)](zs))
      }
      ss[is[17]][Ms(156) + is[94]] = ss[is[20]][Ms(157) + Ms(is[43]) + is[94]] * (Fs ? Ps : bs)
    }
  },
  40692: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => gs
    });
    var Ps = qs(40698),
      as = qs(2326);
    const Ys = 2,
      bs = 1,
      gs = {
        Wb: 1,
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

    function vs(ss, Ms, qs, gs, vs, Fs, zs) {
      if (vs.speed) return (0, Ps.c)(Ms, qs, gs, vs, Fs, zs, ss), void(vs.ticksToReachMaxIdleFriction = Ys);
      const Xs = gs.isOnGround(),
        ds = Ms.bloxd.getSyncedClientOptions(Ms.bloxd.getPlayerReader(qs)),
        os = null === ds ? Ms.bloxd.getClientPredictedOption(qs, "groundFrictionScale") : ds.groundFrictionScale,
        Bs = null === ds ? Ms.bloxd.getClientPredictedOption(qs, "airFrictionScale") : ds.airFrictionScale,
        Os = Xs ? os : Bs,
        is = Math.max(bs, Os),
        Ds = vs.ticksToReachMaxIdleFriction / Ys,
        ts = (0, as.t)(is, Os, Ds);
      Fs.friction = ss.standingFriction * ((null === ds ? Ms.bloxd.getClientPredictedOption(qs, "airMomentumConservation") : ds.airMomentumConservation) ? ts : Os), vs.ticksToReachMaxIdleFriction > 0 && vs.ticksToReachMaxIdleFriction--
    }
  },
  41262: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => Bs,
      e: () => Gs,
      f: () => Qs,
      i: () => cs,
      k: () => Ss,
      n: () => is,
      r: () => os,
      t: () => Os,
      x: () => ps,
      y: () => Hs
    });
    var Ps = qs(8162),
      as = qs(40024),
      Ys = qs(11282),
      bs = qs(40683);
    const gs = (0, Ys.m)("Water"),
      vs = (0, Ys.m)("Lava"),
      Fs = (0, Ys.m)("Air"),
      zs = {
        physicsState: {
          type: Ps.q.CAR,
          tier: Ps.i.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      Xs = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function ds(ss, Ms, qs) {
      return {
        meshItemName: `INTERNAL_MESH_${ss}`,
        physicsState: {
          type: Ps.q.CAR,
          tier: Ms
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
          ...qs
        }
      }
    }
    const os = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: Ps.q.BOAT,
            tier: Ps.g.WOOD
          },
          validBlockIds: [gs, vs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: Ps.q.BOAT,
            tier: Ps.g.OBSIDIAN
          },
          validBlockIds: [gs, vs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: Ps.q.BOAT,
            tier: Ps.g.SPEED
          },
          validBlockIds: [gs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: Ps.q.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...zs,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: Ps.q.CAR,
            tier: Ps.i.OFF_ROADER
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
          ...Xs,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: Ps.q.CAR,
            tier: Ps.i.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...Xs,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: Ps.q.CAR,
            tier: Ps.i.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...Xs,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: Ps.q.CAR,
            tier: Ps.i.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...Xs,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: Ps.q.CAR,
            tier: Ps.i.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: Ps.q.CAR,
            tier: Ps.i.ARMORED_CAR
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
            type: Ps.q.CAR,
            tier: Ps.i.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": ds("City Mini", Ps.i.CAR),
        "Muscle Car": ds("Muscle Car", Ps.i.CAR),
        "Police Car": ds("Police Car", Ps.i.CAR),
        "F1 Racer": ds("F1 Racer", Ps.i.KART),
        Truck: ds("Truck", Ps.i.ARMORED_CAR),
        "Monster Truck": ds("Monster Truck", Ps.i.OFF_ROADER),
        "Amphibious Buggy": {
          ...ds("Amphibious Buggy", Ps.i.OFF_ROADER, {
            Wb: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, bs.k)(Ps.q.CAR, Ps.i.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: ds("Motorcycle", Ps.i.KART)
      },
      Bs = Object.values(os).map((ss => ss.meshItemName));

    function Os(ss) {
      for (const Ms of as.c)
        if (os[Ms].meshItemName === ss) return Ms;
      return null
    }

    function is(ss, Ms) {
      const qs = ss.validBlockIds;
      if (Array.isArray(qs)) return qs.includes(Ms);
      if (Ms === Fs) return !1;
      if ("solidBlocks" === qs) return !0 !== Ys.i[Ms].Eo;
      if ("solidBlocksOrFluid" === qs) return !0;
      throw new Error(`Unsupported validBlockIds for ${Ms}: ${JSON.stringify(qs)}`)
    }
    const Ds = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      ts = {
        "Yellow Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.YELLOW
          }
        },
        "White Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.WHITE
          }
        },
        "Red Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.RED
          }
        },
        "Purple Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.PINK
          }
        },
        "Orange Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.GREEN
          }
        },
        "Gray Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.CYAN
          }
        },
        "Brown Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.BROWN
          }
        },
        "Blue Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.BLUE
          }
        },
        "Black Balloon": {
          ...Ds,
          physicsState: {
            type: Ps.q.BALLOON,
            tier: Ps.e.BLACK
          }
        }
      };

    function Gs(ss) {
      var Ms;
      return null === ss || void 0 === ss ? null : null !== (Ms = ts[ss]) && void 0 !== Ms ? Ms : null
    }
    const Zs = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Us = {
        "Wood Hang Glider": {
          ...Zs,
          physicsState: {
            type: Ps.q.GLIDER,
            tier: Ps.l.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Zs,
          physicsState: {
            type: Ps.q.GLIDER,
            tier: Ps.l.IRON
          }
        },
        "Gold Hang Glider": {
          ...Zs,
          physicsState: {
            type: Ps.q.GLIDER,
            tier: Ps.l.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Zs,
          physicsState: {
            type: Ps.q.GLIDER,
            tier: Ps.l.DIAMOND
          }
        }
      };

    function Qs(ss) {
      var Ms;
      return null === ss || void 0 === ss ? null : null !== (Ms = Us[ss]) && void 0 !== Ms ? Ms : null
    }
    const Ws = new Set(Object.values(ts).map((ss => ss.physicsState.type))),
      Es = new Set(Object.values(Us).map((ss => ss.physicsState.type)));

    function cs(ss) {
      return Ws.has(ss)
    }

    function Ss(ss) {
      return Es.has(ss)
    }

    function ps(ss) {
      return ss === Ps.q.DEFAULT || function(ss) {
        return Ws.has(ss) || Es.has(ss)
      }(ss)
    }

    function Hs(ss) {
      return !ps(ss) && ss !== Ps.q.SLEEPING
    }
  },
  8162: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => as,
      i: () => vs,
      l: () => Ys,
      m: () => Fs,
      q: () => Ps,
      t: () => gs
    });
    let Ps = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      as = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      bs = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      gs = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      vs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    Ps.DEFAULT, Ps.BOAT, as.SPEED, Ps.GLIDER, Ys.DIAMOND, Ps.BALLOON, bs.BLACK, Ps.SLEEPING, gs.ROTATION_4, Ps.RIDING_MOB, Ps.CAR, vs.MOONSTONE_MINING_DRILL, Ps.HOVERCRAFT;
    let Fs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  41278: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      f: () => bs,
      i: () => as,
      m: () => gs
    });
    var Ps = qs(454);
    const as = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...qs(763).y.map((ss => `${ss} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Ps.d, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      Ys = ["Obby RPG"];

    function bs(ss) {
      const Ms = ss.indexOf("|");
      return -1 === Ms ? {
        item: ss,
        clientPredictedThrower: null
      } : {
        item: ss.slice(0, Ms),
        clientPredictedThrower: ss.slice(Ms + 1)
      }
    }
    const gs = [...as, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);