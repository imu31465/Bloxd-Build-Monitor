export const id = 146;
export const ids = [146];
export const modules = {
  40666: (ss, ws, Gs) => {
    function us(ss, ws, Gs, us) {
      return !(Gs && !ss.aimable) && (!ws || ss.gun && "head" !== us)
    }

    function ns(ss) {
      return Math.max(.1 * ss, 1)
    }

    function cs(ss, ws) {
      return !ss && ws
    }
    Gs.d(ws, {
      b: () => cs,
      f: () => ns,
      h: () => us
    })
  },
  40673: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      h: () => Es
    });
    let us = null;
    const ns = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      cs = {
        crosshairAccuracy: ss => {
          const ws = ns.crosshairAccuracy.at(-1);
          ws ? ws.hook(ss) : us = ss
        },
        turnDamageIndicators: ss => {
          var ws;
          null === (ws = ns.turnDamageIndicators.at(-1)) || void 0 === ws || ws.hook(ss)
        },
        turnSoundCues: ss => {
          var ws;
          null === (ws = ns.turnSoundCues.at(-1)) || void 0 === ws || ws.hook(ss)
        }
      };

    function Es(ss, ws) {
      const Gs = {
          hook: ws
        },
        Es = ns[ss];
      if (Es.push(Gs), "crosshairAccuracy" === ss && null !== us) {
        const ss = us;
        us = null, cs.crosshairAccuracy(ss)
      }
      return () => {
        const ss = Es.indexOf(Gs); - 1 !== ss && Es.splice(ss, 1)
      }
    }

    function Ks() {
      return cs
    }
  },
  37240: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => ns
    });
    var us = Gs(22);

    function ns(ss, ws) {
      return ss && !ws
    }

    function cs() {
      return ns(us.e.get("isTouchScreen"), us.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41802: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us,
      h: () => Es
    });
    var us = Gs(11881),
      ns = Gs(11861),
      cs = Gs(418);
    const Es = {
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
      ...Ks("White"),
      ...Ks("Orange"),
      ...Ks("Magenta"),
      ...Ks("Light Blue"),
      ...Ks("Yellow"),
      ...Ks("Lime"),
      ...Ks("Pink"),
      ...Ks("Gray"),
      ...Ks("Light Gray"),
      ...Ks("Cyan"),
      ...Ks("Purple"),
      ...Ks("Blue"),
      ...Ks("Brown"),
      ...Ks("Green"),
      ...Ks("Red"),
      ...Ks("Black"),
      ...Ks("Draugr"),
      ...Ks("Skull"),
      ...Ks("Rainbow"),
      ...bs("Sheep"),
      ...bs("Cow"),
      ...bs("Pig"),
      ...bs("Horse"),
      ...bs("Camel"),
      ...bs("Wolf"),
      ...bs("Deer"),
      ...bs("Wildcat"),
      ...os("Radar"),
      ...os("Inactive Radar"),
      ...os("Active Radar"),
      ...Zs("Magenta"),
      ...Zs("Light Gray"),
      ...Zs("Red"),
      ...Zs("White"),
      ...Zs("Orange"),
      ...Zs("Light Blue"),
      ...Zs("Yellow"),
      ...Zs("Lime"),
      ...Zs("Pink"),
      ...Zs("Gray"),
      ...Zs("Cyan"),
      ...Zs("Purple"),
      ...Zs("Blue"),
      ...Zs("Brown"),
      ...Zs("Green"),
      ...Zs("Black"),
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
          ws = {};
        for (let Gs = 1; Gs <= 4; Gs++) {
          const ns = 1 === Gs ? "" : `|meta|rot${Gs}`;
          ws[`${us.b[0].block}${ns}`] = {
            positions: us.b.map((ws => {
              let {
                block: us,
                y: cs,
                z: Es
              } = ws;
              return {
                block: `${us}${ns}`,
                y: cs,
                ...ss[Gs](Es)
              }
            }))
          }
        }
        return ws
      }(),
      ... function() {
        const ss = {};
        for (let ws = 1; ws <= us.n; ws++) {
          const Gs = (0, us.Zb)(ws),
            ns = us.q[ws - 1],
            cs = [{
              block: Gs,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ss of us.f)
            for (let ws = 1; ws <= ns; ws++) {
              if ("southwest" === ss && 1 === ws) continue;
              const {
                x: Gs,
                z: ns
              } = us.j[ss];
              cs.push({
                block: (0, us.Yb)(ss, ws),
                x: Gs,
                y: ws - 1,
                z: ns
              })
            }
          ss[Gs] = {
            positions: cs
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

    function Ks(ss) {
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

    function bs(ss) {
      const ws = (0, cs.hc)(ss);
      return {
        [ws]: {
          positions: [{
            block: ws,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ws} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ws} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${ws} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${ws}|meta|rot2`]: {
          positions: [{
            block: `${ws}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ws} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ws} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${ws} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${ws}|meta|rot3`]: {
          positions: [{
            block: `${ws}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ws} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ws} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${ws} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${ws}|meta|rot4`]: {
          positions: [{
            block: `${ws}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ws} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ws} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${ws} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function os(ss) {
      const ws = `_${ss} Back`,
        Gs = `_${ss} Dish`;
      return {
        [ss]: {
          positions: [{
            block: ss,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: ws,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Gs,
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
            block: `${ws}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Gs}|meta|rot2`,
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
            block: `${ws}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Gs}|meta|rot3`,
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
            block: `${ws}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Gs}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function Zs(ss) {
      const ws = `Small ${ss} Pod`;
      return {
        [ws]: {
          positions: [{
            block: ws,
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
    for (const Ps in Es) {
      for (const ss of Es[Ps].positions)
        if (ss.id = ns.i[ss.block].id, Ps === ss.block && (0 !== ss.x || 0 !== ss.y || 0 !== ss.z)) throw new Error(`Multiblock "${Ps}" has main block "${ss.block}" at non-origin position (${ss.x}, ${ss.y}, ${ss.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Es[ns.i[Ps].id] = Es[Ps]
    }
    const Us = {};
    for (const Ps in Es)
      for (const {
          block: ss,
          x: ws,
          y: Gs,
          z: us
        }
        of Es[Ps].positions) {
        const cs = {
          mainMultiblock: Ps,
          compX: ws,
          compY: Gs,
          compZ: us
        };
        Us[ss] = cs, Us[ns.i[ss].id] = cs
      }
  },
  42193: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      e: () => Ks
    });
    var us = Gs(11861),
      ns = Gs(11914),
      cs = Gs(11919);
    const Es = ns.s.map((ss => {
      let {
        dx: ws,
        dz: Gs
      } = ss;
      return [ws, 0, Gs]
    }));

    function Ks(ss) {
      const ws = us.i[ss];
      return !!ws && ss !== us.b && !ws.model && !ws.tU && !1 !== ws.solid && !ws.tq
    }
    class bs {
      constructor(ss) {
        this.model = ss, this.reshapeOffsets = [...Es, [0, -1, 0]]
      }
      handles(ss) {
        const ws = us.i[ss];
        return (null === ws || void 0 === ws ? void 0 : ws.model) === this.model && void 0 !== ws.attachedTop
      }
      affects(ss) {
        return this.handles(ss) || Ks(ss) || (0, cs.y)(us.i[ss])
      }
      shape(ss, ws, Gs, Es, bs) {
        let os = this.handles(ss(ws, Gs + 1, Es)) ? ns.j : 0;
        return ns.s.forEach(((bs, Zs) => {
          let {
            dx: Us,
            dz: Ps
          } = bs;
          const xs = ss(ws + Us, Gs, Es + Ps);
          (this.handles(xs) || Ks(xs) || function(ss, ws) {
            const Gs = us.i[ss];
            return (0, cs.y)(Gs) && (0, cs.v)(Gs.meta.rot) === (0 !== ns.s[ws].dx)
          }(xs, Zs)) && (os |= 1 << Zs)
        })), (0, us.j)((0, ns.l)(us.i[bs].meta.rootName, os))
      }
    }
  },
  41983: (ss, ws, Gs) => {
    function us(ss, ws) {
      var Gs;
      ws || (ws = {});
      const us = null !== (Gs = ws.customAttributes) && void 0 !== Gs ? Gs : {};
      var ns, cs, Es;
      "Gun" === (null === ss || void 0 === ss ? void 0 : ss.type) && (us.shotsLeft = null !== (ns = null !== (cs = us.shotsLeft) && void 0 !== cs ? cs : null === (Es = us.gunStats) || void 0 === Es ? void 0 : Es.clipSize) && void 0 !== ns ? ns : ss.clipSize);
      if (us.enchantmentTier && (us.enchantmentTier = us.enchantmentTier.toString()), us.enchantments)
        for (const Us in us.enchantments) {
          const ss = us.enchantments[Us];
          if ("number" !== typeof ss) {
            const ws = parseInt(ss);
            isNaN(ws) || ws < 0 ? us.enchantments[Us] = void 0 : us.enchantments[Us] = ws > 1e9 ? 1e9 : ws
          }
        }
      if (us.enchantmentData)
        for (const Us in us.enchantmentData) {
          const ss = us.enchantmentData[Us];
          if (!ss) continue;
          if ("object" !== typeof ss) {
            us.enchantmentData[Us] = void 0;
            continue
          }
          const ws = ss.icon,
            Gs = ss.description;
          var Ks, bs, os, Zs;
          if ("string" !== typeof ws) us.enchantmentData[Us].icon = null !== (Ks = null === ws || void 0 === ws || null === (bs = ws.toString) || void 0 === bs ? void 0 : bs.call(ws)) && void 0 !== Ks ? Ks : void 0;
          if ("string" !== typeof Gs) us.enchantmentData[Us].description = null !== (os = null === Gs || void 0 === Gs || null === (Zs = Gs.toString) || void 0 === Zs ? void 0 : Zs.call(Gs)) && void 0 !== os ? os : void 0
        }
      return ws.customAttributes = us, ws
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  42188: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ds,
      g: () => Ms,
      h: () => bs,
      i: () => Us,
      k: () => ys
    });
    var us = Gs(11861),
      ns = Gs(11897),
      cs = Gs(42193);
    const Es = (0, us.j)("Noticeboard"),
      Ks = (0, us.j)("Standing Noticeboard|meta|rot4|lrud");

    function bs(ss) {
      return Es <= ss && ss <= Ks
    }
    const os = new Uint8Array(Ks - Es + 1);
    for (let Fs = Es; Fs <= Ks; Fs++) os[Fs - Es] = (0, ns.o)(us.i[Fs].meta.metaStr);
    const Zs = 64,
      Us = Zs * Zs,
      [Ps, xs, qs, ks] = [0, 1, 2, 3];

    function Qs(ss) {
      var ws, Gs;
      return "string" === typeof(null === ss || void 0 === ss || null === (ws = ss.persisted) || void 0 === ws || null === (Gs = ws.shared) || void 0 === Gs ? void 0 : Gs.text)
    }

    function Ms(ss) {
      return Qs(ss) && "" !== ss.persisted.shared.text.trim()
    }

    function ls(ss, ws) {
      let [Gs, , us] = ws;
      const [cs, , Es] = ns.t[ss][xs];
      return Gs * cs + us * Es
    }

    function Cs(ss, ws, Gs) {
      return Gs[1] - ws[1] || ls(ss, ws) - ls(ss, Gs)
    }

    function ms(ss, ws, Gs, cs, Ks) {
      var bs;
      let Zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss(ws[0], ws[1], ws[2]);
      if (!(os[Zs - Es] & 1 << Gs)) return null;
      const [Us, Ps, xs] = ns.t[Ks][Gs], qs = [ws[0] + Us, ws[1] + Ps, ws[2] + xs], ks = ss(qs[0], qs[1], qs[2]), Qs = null === (bs = us.i[ks]) || void 0 === bs ? void 0 : bs.meta;
      return (null === Qs || void 0 === Qs ? void 0 : Qs.rootId) === cs && Qs.rot === Ks && os[ks - Es] & 1 << (1 ^ Gs) ? qs : null
    }

    function gs(ss, ws, Gs, cs) {
      const Es = ss(ws, Gs, cs);
      if (!bs(Es)) return null;
      const {
        rootId: Ks,
        rot: os
      } = us.i[Es].meta, Us = (ws, Gs) => {
        let us = ws,
          ns = 1;
        for (let cs = ms(ss, us, Gs, Ks, os); cs && ns < Zs; cs = ms(ss, us, Gs, Ks, os)) us = cs, ns++;
        return {
          end: us,
          cells: ns
        }
      }, Qs = Us(Us([ws, Gs, cs], Ps).end, qs).end, Ms = Us(Qs, xs).cells, [ls, , Cs] = ns.t[os][xs];
      let gs = 1;
      ss: for (; gs < Zs; gs++)
        for (let ws = 0; ws < Ms; ws++)
          if (!ms(ss, [Qs[0] + ls * ws, Qs[1] - gs + 1, Qs[2] + Cs * ws], ks, Ks, os)) break ss;
      return {
        anchor: Qs,
        rootId: Ks,
        rot: os,
        width: Ms,
        height: gs
      }
    }

    function rs(ss, ws) {
      for (const Gs of function(ss) {
          let {
            anchor: ws,
            rot: Gs,
            width: us,
            height: cs
          } = ss;
          const [Es, , Ks] = ns.t[Gs][xs], bs = [];
          for (let ns = 0; ns < cs; ns++)
            for (let ss = 0; ss < us; ss++) bs.push([ws[0] + Es * ss, ws[1] - ns, ws[2] + Ks * ss]);
          return bs
        }(ss))
        if (Qs(ws(Gs[0], Gs[1], Gs[2]))) return Gs;
      return null
    }

    function Ds(ss, ws, Gs, ns, cs) {
      const Es = ss(Gs, ns, cs);
      if (!bs(Es)) return null;
      const {
        rootId: Ks,
        rot: os
      } = us.i[Es].meta, Zs = [
        [Gs, ns, cs]
      ], Ps = new Set([Zs[0].join()]);
      let xs = Zs[0],
        qs = null;
      for (let us = 0; us < Zs.length; us++) {
        const Gs = Zs[us];
        if (Cs(os, Gs, xs) < 0 && (xs = Gs), Qs(ws(Gs[0], Gs[1], Gs[2]))) {
          const ws = gs(ss, Gs[0], Gs[1], Gs[2]);
          (!qs || Cs(os, ws.anchor, qs.anchor) < 0) && (qs = ws)
        }
        for (let ws = 0; ws < 4 && Zs.length < Us; ws++) {
          const us = ms(ss, Gs, ws, Ks, os);
          us && !Ps.has(us.join()) && (Ps.add(us.join()), Zs.push(us))
        }
      }
      return qs ??= gs(ss, xs[0], xs[1], xs[2]), {
        cells: Zs,
        topLeft: xs,
        rect: qs,
        textCell: rs(qs, ws)
      }
    }

    function ys(ss, ws, Gs, Es, Ks) {
      if (null !== Gs && bs(Gs)) {
        const {
          rootName: ss,
          rot: ws
        } = us.i[Gs].meta;
        if (ns.t[ws].some((ss => {
            let [ws, Gs, us] = ss;
            return ws === Es[0] && Gs === Es[1] && us === Es[2]
          }))) return {
          root: ss,
          rot: ws
        }
      }
      const [os, Zs] = ns.j[Ks], Us = ss(ws[0] - os, ws[1], ws[2] - Zs);
      return {
        root: (0, cs.e)(Us) ? ns.y : ns.v,
        rot: Ks
      }
    }
  },
  41621: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Fs,
      e: () => ys,
      k: () => es,
      g: () => Is,
      l: () => Bs,
      n: () => zs,
      r: () => Ts,
      s: () => Hs
    });
    var us = Gs(8698),
      ns = Gs(41624),
      cs = Gs(418);
    const Es = {
        aj: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(cs.Ec.map((ss => [ss, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(cs.Ec.map((ss => [ss, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Ks = {
        [us.i.WOOD]: {},
        [us.i.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [us.i.SPEED]: {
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
      bs = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      os = {
        aj: 2.5,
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
        steering: bs
      },
      Zs = {
        ...bs,
        gripStrength: 5,
        turnRate: 2.2
      },
      Us = {
        aj: 3,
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
        steering: Zs,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Ps(ss, ws) {
      return {
        ...Us,
        speedMultiplier: ws,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ss
        },
        horizontalBounciness: 0,
        steering: {
          ...Zs,
          turnRate: 1.65
        }
      }
    }
    const xs = {
      [us.m.KART]: {},
      [us.m.OFF_ROADER]: Us,
      [us.m.CAR]: {
        aj: 2.75,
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
          ...bs,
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
      [us.m.GOLD_MINING_DRILL]: Ps("Gold Mining Drill", 5),
      [us.m.IRON_MINING_DRILL]: Ps("Iron Mining Drill", 4),
      [us.m.DIAMOND_MINING_DRILL]: Ps("Diamond Mining Drill", 6),
      [us.m.MOONSTONE_MINING_DRILL]: Ps("Moonstone Mining Drill", 7),
      [us.m.ARMORED_CAR]: {
        aj: 4.5,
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
          ...bs,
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

    function qs(ss) {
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
    const ks = {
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
          activeMovementType: us.o.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: qs(13)
      },
      Qs = {
        [us.n.WOOD]: {},
        [us.n.IRON]: {
          airborneMovement: qs(17)
        },
        [us.n.GOLD]: {
          airborneMovement: qs(21)
        },
        [us.n.DIAMOND]: {
          airborneMovement: qs(25)
        }
      },
      Ms = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Cs("Red"),
        airborneMode: {
          activeMovementType: us.o.FLOATING,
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
      ls = {
        [us.e.YELLOW]: Cs("Yellow"),
        [us.e.WHITE]: Cs("White"),
        [us.e.RED]: Cs("Red"),
        [us.e.PURPLE]: Cs("Purple"),
        [us.e.PINK]: Cs("Pink"),
        [us.e.ORANGE]: Cs("Orange"),
        [us.e.MAGENTA]: Cs("Magenta"),
        [us.e.LIME]: Cs("Lime"),
        [us.e.LIGHT_GRAY]: Cs("Light Gray"),
        [us.e.LIGHT_BLUE]: Cs("Light Blue"),
        [us.e.GREEN]: Cs("Green"),
        [us.e.GRAY]: Cs("Gray"),
        [us.e.CYAN]: Cs("Cyan"),
        [us.e.BROWN]: Cs("Brown"),
        [us.e.BLUE]: Cs("Blue"),
        [us.e.BLACK]: Cs("Black")
      };

    function Cs(ss) {
      return {
        effect: {
          name: "Floating",
          icon: `${ss} Balloon`,
          duration: 16e3
        }
      }
    }
    const ms = {
      [us.s.ROTATION_1]: {
        fixedHeading: 0
      },
      [us.s.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [us.s.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [us.s.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var gs = Gs(11861),
      rs = function(ss) {
        return ss[ss.Unset = 0] = "Unset", ss[ss.Off = 1] = "Off", ss[ss.On = 2] = "On", ss
      }(rs || {});
    class Ds {
      constructor(ss, ws) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...ns.f,
          ...ss
        };
        const Gs = {};
        for (const ns in ws) {
          const ss = Number(ns);
          Gs[ss] = {
            ...this.baseSettings,
            ...ws[ss]
          }
        }
        this.tierSettings = {
          ...Gs
        };
        const us = {},
          cs = {};
        for (const ns in this.baseSettings) {
          const ss = this.baseSettings[ns];
          if ("number" !== typeof ss) continue;
          let ws = ss,
            Gs = ss;
          for (const us in this.tierSettings) {
            const ss = this.tierSettings[us][ns];
            "number" === typeof ss && (ss > Gs && (Gs = ss), ss < ws && (ws = ss))
          }
          us[ns] = ws, cs[ns] = Gs
        }
        this.minSettings = {
          ...us
        }, this.maxSettings = {
          ...cs
        };
        const Es = this.buildTierLookups((ss => ss.speedMultiplierByBlock), ys),
          Ks = this.buildTierLookups((ss => ss.canAutoStepByBlock), Fs);
        this.baseBlockLookups = {
          speedMultiplier: Es.base,
          canAutoStep: Ks.base
        };
        const bs = {};
        for (const ns in this.tierSettings) {
          const ss = Number(ns);
          bs[ss] = {
            speedMultiplier: Es.tiers[ss],
            canAutoStep: Ks.tiers[ss]
          }
        }
        this.tierBlockLookups = bs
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
      buildTierLookups(ss, ws) {
        const Gs = ss(this.baseSettings),
          us = ws(Gs),
          ns = {};
        for (const cs in this.tierSettings) {
          const Es = Number(cs),
            Ks = ss(this.tierSettings[Es]);
          ns[Es] = Ks === Gs ? us : ws(Ks)
        }
        return {
          base: us,
          tiers: ns
        }
      }
    }

    function ys(ss) {
      return (0, cs.Mc)(ss) ? null : (0, cs.db)(gs.n, (ws => {
        var Gs;
        return null !== (Gs = ss[(0, gs.e)(ws)]) && void 0 !== Gs ? Gs : 1
      }), Float64Array)
    }

    function Fs(ss) {
      return (0, cs.Mc)(ss) ? null : (0, cs.db)(gs.n, (ws => {
        const Gs = ss[(0, gs.e)(ws)];
        return void 0 === Gs ? rs.Unset : Gs ? rs.On : rs.Off
      }), Uint8Array)
    }

    function zs(ss, ws, Gs) {
      if (ss) {
        let Gs = !1;
        for (let us = 0; us < ws.length; us++) {
          const ns = ss[ws[us]];
          if (ns === rs.On) return !0;
          ns === rs.Off && (Gs = !0)
        }
        if (Gs) return !1
      }
      return Gs
    }
    const Os = {
      [us.r.DEFAULT]: new Ds(ns.f, {}),
      [us.r.BOAT]: new Ds(Es, Ks),
      [us.r.GLIDER]: new Ds(ks, Qs),
      [us.r.BALLOON]: new Ds(Ms, ls),
      [us.r.SLEEPING]: new Ds({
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
      }, ms),
      [us.r.RIDING_MOB]: new Ds({
        aj: 1,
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
      [us.r.CAR]: new Ds(os, xs),
      [us.r.HOVERCRAFT]: new Ds({
        aj: .5,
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

    function Is(ss) {
      return Os[ss]
    }

    function es(ss, ws) {
      return Os[ss].getAllSettingsForTier(ws)
    }

    function* Bs() {
      for (const ss in Os) {
        const ws = Number(ss);
        yield ws
      }
    }

    function Hs(ss, ws, Gs) {
      const us = ws ? ss.fluidSpeedMultiplier : Gs ? ss.landSpeedMultiplier : ss.airSpeedMultiplier;
      return ss.speedMultiplier * us
    }

    function Ts(ss, ws, Gs) {
      return null !== ss.fixedHeading ? ss.fixedHeading : ss.steering ? ws : Gs
    }
  },
  41631: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(431),
      ns = Gs.n(us),
      cs = Gs(2269);
    let Es;
    var Ks, bs, os, Zs, Us, Ps, xs, qs, ks;
    const Qs = [1, 2, 0, 151, 47, 242, "g", 5, 165, 4, 8, 255, "length", "b", "c", 160, 83, "e", "undefined", void 0, "d", 3, 63, 6, "fromCodePoint", 7, 12, "push", "a", 240, null, 107, 19, 171, 91, 129, 198, 8191, 88, 13, 14, 140, 49, 181, 90, 150, 113, 186, 127, 125, 126, 121, 122, 123, 124, 128, 130, 117, 118, 119, 120, 136, 137, 138, 139, 141, 28, 238, 45, 77, 135, 36, 214, 153, !1, "rq", 40, "h", 243, 84, 25, 82, 9, "f", 229, 56, 21, 1023, 99, 65536, 10, 55296, 56320, 194, 250, 31, 15, 18, 179, 60, 32, 166, 192, "i", 30, 177, 98, 69, 38, 224, 158, 172, 149, 167, 154, 71, 175, 55, 23, !0, 219, 109, 96, 155, 239, 220, "on"];

    function Ms(ss) {
      return typeof Ks[ss] === Qs[18] ? Ks[ss] = function(...ss) {
        for (Is(ss[Qs[12]] = Qs[0], ss[Qs[0]] = 'tTAY=378[lF"1r6BVh}<*e0nj#%$P^wN;~@s]JDC_u)dS2M?EciGz,m9:yI{|>`5kvQg!x/(bU4HaW+Xf&.qoKZLROp', ss[Qs[1]] = "" + (ss[Qs[2]] || ""), ss[Qs[4]] = ss[Qs[1]].length, ss[Qs[9]] = [], ss[Qs[7]] = Qs[2], ss[-Qs[8]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[-Qs[3]] = Qs[2]; ss[-Qs[3]] < ss[Qs[4]]; ss[-Qs[3]]++)
          if (ss[-Qs[5]] = ss[Qs[0]].indexOf(ss[Qs[1]][ss[-Qs[3]]]), ss[-Qs[5]] !== -Qs[0])
            if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[-Qs[5]];
            else {
              Is(ss[Qs[6]] += ss[-Qs[5]] * Qs[34], ss[Qs[7]] |= ss[Qs[6]] << ss[-Qs[8]], ss[-Qs[8]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
              do {
                Is(ss[Qs[9]].push(ss[Qs[7]] & Qs[11]), ss[Qs[7]] >>= Qs[10], ss[-Qs[8]] -= Qs[10])
              } while (ss[-Qs[8]] > Qs[25]);
              ss[Qs[6]] = -Qs[0]
            } return ss[Qs[6]] > -Qs[0] && ss[Qs[9]].push((ss[Qs[7]] | ss[Qs[6]] << ss[-Qs[8]]) & Qs[11]), ls(ss[Qs[9]])
      }(bs[ss]) : Ks[ss]
    }

    function ls(...ss) {
      return ss[Qs[12]] = Qs[0], typeof Zs !== Qs[18] && Zs ? (new Zs).decode(new Us(ss[Qs[2]])) : typeof Ps !== Qs[18] && Ps ? Ps.from(ss[Qs[2]]).toString("utf-8") : ks(ss[Qs[2]])
    }

    function Cs() {}
    Is(Ks = {}, bs = ["TmiW#Dl8M}", "u`!,@_s<9rH^x|sw$@1Fxb@kql", "M*~Hjy8,cyQsg/8#HG^F{,{nUh`MgD[Dpt", "tslH;zusTm$hx=@nIE:7*qt", '[;_lB(gne<QWaBaCS(0Pu?"8ilAVv]`^.P`8e', "u4JFYM@]pv6JG.~jP408GWB#<<MU$DYd<^xi0", "t}NPE!:_~yw8T", "_(2P6Dt", "]ma(`4@j{v5P3V1CxGo4A`#,?Q}@}JIPgt", "J^tw1xY<fy#h5D[%pE9z:M?<{:}JWEz@E%79q{nuU6q[Pq=}JGLm*xvG,<", 'Q!x(P_;}`{7GC/A}"%K%zHqTlFtvs/(}LG5cZi:I8', "Inn=baj[$60EB.DjQm_H?GiZgly{9.`)<GvGb&yK*kU[/#FD4t", 'nMx(=,[z5}R]$Axw!J.;[i<^V|bPF32$O*X=GIofd"c"y=,_(7Y', ']J9ao{~s:h0h,EJjL`|N0y]}l9"Fa$a#eT', "B5E7haS}I6C@6&s}8;Z(s>/!2{t7T", 'K7nlM!tw^}IzQJC<zGYiJKYu{{./BYju("kcqiNya6]xbbbDc_JF', 'RYS^pU@z]r+&=qZu+G?c>XSMf,lEM>Lu("ncVz<T^6R/S$PwH)tw%K^u8', "j4zFmot", 'b2Z89X,5#hyaniz$TdRc"9kfRIOT]?%^M!9m,WHr.<v}m#Qh"yM=:XnT!<+|T', ")7X=u!p1cyHWG.rC8M6z^{*AKmEfUbAh@yI[|@+zRvz", "^1i[fa{^lF", "i2/(2!gnY", 'iGPWSGfM|"Rgl39_iln=D>LKjIkz*B{uJET', "5no%=bD1@5S9+c^nkJEck|&^O`W|;$:)+6K%)JKyUhx5FJb<^^o,q&t", ">`KzGJ!MVQf=0>~NfGa^hDYrz<,fBq}*:lWN2JN<W6i", 'Mha^a9yn&5g}>bwhNmp,<`pMA|hETbF%?@<bU&$^;|K,"A3<Ts$^E/m_nr_', "o6fU8@G8]r5edAquq#1WGJqr&5y", "u*D8t9dTgm0N&=", "eMkcQE<?S,JU|YE@|JD=}&;]{:$Y[YcCCyh$p{(^5|~a66|)K{#;m:pz:r2", "{(:U*_lrxke*Dc#sft", "<_+P/`+zavkfCAD<(vLl&DUrb*<b#V>s/Eg;0(SI<1;bSq)#?NV7%zt", "JGr8?I,5Y<sY0&:):hlHQb&8ol+Wr|yn+Ni[ha@AN}AwC6uCct", "qU:lL+zk~lnG4&{nF5o^G.|I7", "Wn9cny9^5:Mh_$IuqP=WLahuX:q,F30s2vBmR?uy%6c{mc1", "zNib.yW55,`Qm>Q}Q2]4YEo_7FnYfs5h{6%$cc[I0r4;%3lCuy$;zH~Ht}", "R)/=OUC?X[TwWECD0(2FgM`jgy)hM#r", 'B5#wf(T#Be/f=V^n3m=4rEXGTy|">]k]+/"W]>,sSh^E&fvJ|!Y', "~@i$$qd5I6)h>j[JE19ULiS1UI1bLqZ@un>NM/*]f5)8`J6%V(R7N?H86}", "(`{4,:Sjx<d9lby^V(SFFa.@}lW|vjl<tcI,C.fji|U,vj!D4t", "+6q;Ss`wahHfyJDj;Y|F64w}=", '|`!4Fx"&vy<9VBeutBdbfz>sBe69MrB%Y%G[>oRjerI;;$6<Yl+aoza@=', "p@F$bXfj%v&&&ENJhBA$958rF{e9E$jui_o3|COT", "JmjHGWSze<.0N%9_OU_U5I.@X[Gx>#h$o{?c6`mflh~N&jW<4hz,&z)}8", "/G^=}xD1E1R#Qr;]", "(2]FX&d8o<Dxy>f$;_BaJU0AtB/PMJp]KPY", "JY~GNzwf3<9UCYkn~y+Nw_Sz)h%", "~7UGOa|wMBNazB;]M(^NI,h^pv?P}&H%qG(=h", '01|,0D5^}1$8P$ws5vkcdf$8{"./$?s}97H[0aLxI`?x8.[', 'K*8zf&MMH{Nz4c"<8(ZU%mRz@1cQ6>Q]?Np;M!z4=', "U73iY`T<qmcx3Er", "y(380ikjC**Go?JJDyG,XDqs3r*FKj@w2_B~baxTSvlET", "y2/l?.5Gc1*rvbH<9m`a&&;1P6Nad/rC=QT7MI3uq1uh6&*_", "fvx8|MC5I6~{:q$^./Y", "ovl7=@fjoy<XbE?CQ`,8", "=n!%f]}[.5y/f$G_+{RGm:D]H*i6Jb>^(l@bp2X5[*JQRB:)VJ}Ghzt", "*y>NK2x8W}z8i#[NZ)Cl]f98!mFbvr%uVG,9yo:MFh![0>uC57h7", "z2[7v9kwv|J", ">vTmC!,8$*8mxEQ}uvvG&2ofyv#", "}1nz@z<,Y", "Tm/(MJ=wf}]", "2G57k]if*kR;F&7je7`zZ2+@&y3>kBOnYlhGi:xrg|bg(%#Po{a3", "W*H;+`mA", "Alz4pK_1Y1&[<Dwj0m*4d._]*y]En.~n2vTm7b!7Ee", 'kYNadfr#p`*a(Id%QG.;N(:}2"f/ucB%Dv[$II/zCIF*1$XC^(D=m:}MY', "A|eF?C`wS6T?@3=w", "BJ%bnq*zp68lo(ZuE_[wA]`jHvvT`rg#v71^j{.44*}Y+c6", "lMfUg,<TcQhGP{vh~_[~+Evn)*tApxp)XPJ4vbtjJm*X,Vp^[dnl", 'LCw82:X8H:y"/cxjr=XaeKUr8', "{`;$Kz0fl9lY.&.@7}@;l9Wu9IlJ^VYJ3=_7", 'kEaWaE[ZK<#FcboPJ!Jz%m)j{"hb3b>h!2%WIIt', "m(8ljqFZTy<Js/{n_vF;(`MA", ']B#+TE`jZkn*7&y^EJ&7r92s51SNmcN^Dy3z>X",&19zT', "iv4,9J??W:caTbsh!U4;+4SAKILW<D~n]!nwc!,n|{ie`&7", "5E9mc/8uQ<?FPY)N=5g;kE_}Y", "CyT7EI]ks<#", "Ohu$yb9?d*^av]*Pw|.^7X?uk5k;cENn", "oPBz.aY<>,k}G.>noG@GlaXu?,LT,EJJslflb&I_7", 'uyMz#zV]p"Fv<.V$f6g3J!9nkl,fsi5J', "e*hw,I,?X[6Jb{8Dq/sWNsz})6b0]Y%^aJXaZK=)}1,x[q[}ryT", "F5a,BxJye<}X=]C<&J8lBywz{hr!L(n^D|Jaf&<T,m%vuE~nV|.3", "%M=Fl&)}@<[>Rqz$y_p[:5E_f}z", 'y{A3X9fMS:sF".PwKEmliHcTX|(";(,P;BOm?J;jzy;', 'Y%CU:X"&|`Fmv]kw', '15"bG52<|"o4t', 'F()$aECr$vccfBLV[dm=,,",t1', 'm134$mn8#hw*ebQJC*q^]!l5H"U"px<$', "Cy[mIWVAB|sxtCo0", "qUUmvMhsGy>{qA&$y{?c7im}3", "l^5cp+t", "8co^#+zM(*w**Y/j,@*^D!?H=m]am6v}+hY", "VG%b*qiI@5sbJ>twUE8wj?o@Ovk/w>S%Jllw?.dx+:FH=|Jj_hA", "Z/Y;G57/bI~$:{ysE(Zz<q)1166h4#r", "%4fU2WxHuvC{s%%^yva3w", '?NRm2ch#[hW|Q#&%lc=^Fx.@|"bs1CAw0luH"9HT', "2(`U+DT,3<X,1{RPTQA$YXe8=", "uh(llXu8sm!|Rqk}VT", ",2~wWqNy|h?QVYn@it", "q#iGna{T", "b7r9~>9s$**X/6!}U!0l", "EN^9?5MzCr", 'm(09=X"T+"ach|@}D^{[:5&^:r', "jnr9vE{njrJbPYgj(`G[(]IA3", "n_RUx9I_P{?{)#RV)*x8^{{^yv4MKEh*$B~$!4R@ZI!ev]^smGymKxB?N5,", "%Bp;Dm41$`{ec=", 'C*{,3bHxF*`"5D<@9(oif(?y.l/e)JAJ0B6a69iI3', "NmpW8i`ZT5=J,|_}xnBa_cN8%`q4<(^]I{wcv]i}f5=.BilNvt", "%dr9|E;A", "QGDNW&*A", '(N+N}`"T', "r8UV/[Cf", "o?!b", "{qUb&2Z", "o8j4", "8tHJMD&", "5QG{]8jc", "PQ[CR/jc", "QQ@{", '5Q.Is"4c', "YQB8j8^c", "X9.I6,yc", "FvgI^", "5Q.Ij8^c", "X9G{P`gc", "4S?xF/5c", "`X?FF,4c", "D*}FhI5c", "V*/8Ii^c", "C9IN|.tc", "qS[C+`^c", "F:/8MI;L", "1AAFZ", "KQG{", "@Q.N0", "SvqFK", "Co$*Gybc", "}M2JZ", "qS*F)%]c", "FJ*xK/&", "qS*FZ,Pc", "X9?F68vL", "C9lFU`oc", "K:/8MI&", "Fulu,rVz", "QBlrz)8p", "[}w%wM$p", "5Ib`#SOG", "%yn7", "4:cu", "Bf|j", "AUcu", "PpyQzf+9", "sNVE}R_g", 'q3]`4"Hg', "erElNU,", "vlJk%`(Ij", "rsp0M/:/Q", "<3u2wy@Uj", "Z4[R&`s.@A/P(uaE%4Thuj)", "JM~kC#}g,s?)*yPNU]wXE}e0zA85B.a", "t7W%xOIw#Ch<f{c}^7o/{?0", "E~0Ynyv4fa,*wR&@H]#xkvO2g`B)DT|", ".?}o)<0z%;T$oDy+]h}joX,z<.;", ">Wl|0Fe", "#Z;oAN4S", "F1n?", "lEAIL", "z[dj", "9iZ7", "BMlx", "RQgI,iSc", "LOm{b17c", "PjD8iijc", "lJpx", "dS2J", "Vv*Fd.tc", "}Npx", 'PvpF"8$`=g', "_=!I}/;s[0", "oS`JnNvnu", ">e~Z^`6H", 'Dt?i7["OtF@KeL~~UWXZ??1:"]dGB/M', "v8@]^}aVVKU", "94tyh:fH", "3i5(e(LH", "94H(*A!H", "at5z%/6H", "nZ5J", ":cqj}#]L", "gG^B$.h", "vhIE9?oH", "g*5zS{CH", ";t5U2!80", ",fwIgHLw", "lZGJU[u", "O%|Za4/m", "?Gs7)", "%*/8Ii^c", "PvpFlIWc"]), Is(os = function(...ss) {
      Is(ss[Qs[12]] = Qs[2], ss[-Qs[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[Qs[13]] = Qs[19], ss[Qs[14]] = []);
      try {
        Is(ss[Qs[13]] = Object, ss[Qs[14]][Qs[27]]("".__proto__.constructor.name))
      } catch (bs) {}
      ss: for (ss[-Qs[15]] = Qs[2]; ss[-Qs[15]] < ss[-Qs[16]][Qs[12]]; ss[-Qs[15]]++) try {
        for (ss[Qs[13]] = ss[-Qs[16]][ss[-Qs[15]]](), ss[Qs[17]] = Qs[2]; ss[Qs[17]] < ss[Qs[14]][Qs[12]]; ss[Qs[17]]++)
          if (typeof ss[Qs[13]][ss[Qs[14]][ss[Qs[17]]]] === Qs[18]) continue ss;
        return ss[Qs[13]]
      } catch (bs) {}
      return ss[Qs[13]] || this
    }() || {}, Zs = os.TextDecoder, Us = os.Uint8Array, Ps = os.oo, xs = os.String || String, qs = os.Array || Array, ks = function(...ss) {
      return Is(ss[Qs[12]] = Qs[2], ss[Qs[28]] = new qs(Qs[55]), ss[Qs[29]] = xs[Qs[24]] || xs.fromCharCode, ss[Qs[1]] = []),
        function(...ws) {
          for (Is(ws[Qs[12]] = Qs[0], ws[Qs[0]] = Qs[19], ws[Qs[13]] = Qs[19], ws[Qs[21]] = ws[Qs[2]][Qs[12]], ss[Qs[1]][Qs[12]] = Qs[2]), ws[Qs[20]] = Qs[2]; ws[Qs[20]] < ws[Qs[21]];) Is(ws[Qs[13]] = ws[Qs[2]][ws[Qs[20]]++], ws[Qs[13]] <= Qs[48] ? ws[Qs[0]] = ws[Qs[13]] : ws[Qs[13]] <= 223 ? ws[Qs[0]] = (ws[Qs[13]] & Qs[95]) << Qs[23] | ws[Qs[2]][ws[Qs[20]]++] & Qs[22] : ws[Qs[13]] <= Qs[124] ? ws[Qs[0]] = (ws[Qs[13]] & Qs[96]) << Qs[26] | (ws[Qs[2]][ws[Qs[20]]++] & Qs[22]) << Qs[23] | ws[Qs[2]][ws[Qs[20]]++] & Qs[22] : xs[Qs[24]] ? ws[Qs[0]] = (ws[Qs[13]] & Qs[25]) << Qs[97] | (ws[Qs[2]][ws[Qs[20]]++] & Qs[22]) << Qs[26] | (ws[Qs[2]][ws[Qs[20]]++] & Qs[22]) << Qs[23] | ws[Qs[2]][ws[Qs[20]]++] & Qs[22] : (ws[Qs[0]] = Qs[22], ws[Qs[20]] += Qs[21]), ss[Qs[1]][Qs[27]](ss[Qs[28]][ws[Qs[0]]] || (ss[Qs[28]][ws[Qs[0]]] = ss[Qs[29]](ws[Qs[0]]))));
          return ss[Qs[1]].join("")
        }
    }()), Ms(106);
    const ms = ns()[Ms(Qs[31])](),
      gs = ns()[Ms(Qs[31])](),
      rs = ns()[Ms(Qs[31])](),
      Ds = ns()[Ms(Qs[31])](),
      ys = ns()[Ms(Qs[31])](),
      Fs = ns()[Ms(Qs[31])](),
      zs = ns()[Ms(Qs[31])](),
      Os = (...ss) => {
        function ws(...ss) {
          return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = function(...ss) {
            for (Is(ss[Qs[12]] = Qs[0], ss[Qs[0]] = 'ZKfgeaTNbq4JGXlpQPA1Ljdkt`so*B&=VFCWSrDhO#;8@),/yM|UE^ncHzR+%Y~I{mw0[952(v?"7}.>6]u!x$:3<i_', ss[Qs[1]] = "" + (ss[Qs[2]] || ""), ss[Qs[21]] = ss[Qs[1]].length, ss[Qs[9]] = [], ss[Qs[35]] = Qs[2], ss[-Qs[36]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[-Qs[32]] = Qs[2]; ss[-Qs[32]] < ss[Qs[21]]; ss[-Qs[32]]++)
              if (ss[-Qs[33]] = ss[Qs[0]].indexOf(ss[Qs[1]][ss[-Qs[32]]]), ss[-Qs[33]] !== -Qs[0])
                if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[-Qs[33]];
                else {
                  Is(ss[Qs[6]] += ss[-Qs[33]] * Qs[34], ss[Qs[35]] |= ss[Qs[6]] << ss[-Qs[36]], ss[-Qs[36]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                  do {
                    Is(ss[Qs[9]].push(ss[Qs[35]] & Qs[11]), ss[Qs[35]] >>= Qs[10], ss[-Qs[36]] -= Qs[10])
                  } while (ss[-Qs[36]] > Qs[25]);
                  ss[Qs[6]] = -Qs[0]
                } return ss[Qs[6]] > -Qs[0] && ss[Qs[9]].push((ss[Qs[35]] | ss[Qs[6]] << ss[-Qs[36]]) & Qs[11]), ls(ss[Qs[9]])
          }(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
        }
        ss[Qs[12]] = Qs[21], Ms(108) + "M" in Cs && function() {
          var ss = function(...ss) {
            for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = Qs[2], ss[Qs[42]] = {}, ss[Qs[14]] = Qs[2], ss[-Qs[43]] = Qs[2], ss[-Qs[45]] = Qs[2], ss[Qs[41]] = ss[Qs[2]].length), ss[Qs[25]] = Qs[2]; ss[Qs[25]] < ss[Qs[41]]; ss[Qs[25]]++) {
              for (Is(ss[Qs[42]] = {}, ss[Qs[14]] = Qs[2], ss[-Qs[43]] = Qs[0]), ss[Qs[44]] = ss[Qs[25]] + Qs[0]; ss[Qs[44]] < ss[Qs[41]]; ss[Qs[44]]++) ss[Qs[2]][ss[Qs[25]]].x !== ss[Qs[2]][ss[Qs[44]]].x || ss[Qs[2]][ss[Qs[25]]].y !== ss[Qs[2]][ss[Qs[44]]].y ? (ss[Qs[2]][ss[Qs[25]]].y === ss[Qs[2]][ss[Qs[44]]].y ? ss[-Qs[45]] = Number.MAX_SAFE_INTEGER : ss[-Qs[45]] = (ss[Qs[2]][ss[Qs[25]]].x - ss[Qs[2]][ss[Qs[44]]].x) / (ss[Qs[2]][ss[Qs[25]]].y - ss[Qs[2]][ss[Qs[44]]].y), ss[Qs[42]][ss[-Qs[45]]] || (ss[Qs[42]][ss[-Qs[45]]] = Qs[2]), Is(ss[Qs[42]][ss[-Qs[45]]]++, ss[Qs[14]] = Math.max(ss[Qs[14]], ss[Qs[42]][ss[-Qs[45]]]))) : ss[-Qs[43]]++;
              Is(ss[Qs[14]] += ss[-Qs[43]], ss[Qs[28]] = Math.max(ss[Qs[28]], ss[Qs[14]]))
            }
            return ss[Qs[28]]
          };
          console.log(ss)
        }();
        const Gs = Fs;
        return ns()[ws(Qs[121]) + ws(110)](Gs, ss[Qs[1]]), ns()[ws(111)](ss[Qs[2]], Gs, ns()[ws(112)](Gs, ss[Qs[0]]))
      };

    function Is() {
      Is = function() {}
    }
    Es = (...ss) => {
      function ws(...ss) {
        return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = function(ss) {
          var ws, Gs, us, ns, cs, Es, Ks;
          for (Is(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = Qs[2], cs = Qs[2], Es = -Qs[0]), Ks = Qs[2]; Ks < Gs; Ks++) {
            var bs = '&LcAO@[uxJ{TjnYQ]k50gG3RWZS}^sKBF+tqPV4>9U=v|Xbd7fy*!moCw:<lMzha2~#?.%D/H)N;8I,r`i1pE"(e_6$'.indexOf(ws[Ks]);
            if (bs !== -Qs[0])
              if (Es < Qs[2]) Es = bs;
              else {
                Is(Es += bs * Qs[34], ns |= Es << cs, cs += (Es & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                do {
                  Is(us.push(ns & Qs[11]), ns >>= Qs[10], cs -= Qs[10])
                } while (cs > Qs[25]);
                Es = -Qs[0]
              }
          }
          return Es > -Qs[0] && us.push((ns | Es << cs) & Qs[11]), ls(us)
        }(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
      }
      ss[Qs[12]] = Qs[10];
      const Gs = ss[Qs[2]][ws(Qs[46])][ws(114) + ws(115) + ws(116)](ss[Qs[0]]);
      ss[-Qs[47]] = ss[Qs[2]][ws(Qs[46])][ws(Qs[57]) + ws(Qs[58]) + ws(Qs[59]) + ws(Qs[60])](Gs);
      const us = ss[-Qs[47]] === Qs[30] ? ss[Qs[2]][ws(Qs[46])][ws(Qs[51]) + ws(Qs[52]) + ws(Qs[53]) + ws(Qs[54])](ss[Qs[0]], ws(Qs[49]) + ws(Qs[50]) + ws(Qs[48]) + Qs[17]) : ss[-Qs[47]][ws(Qs[49]) + ws(Qs[50]) + ws(Qs[48]) + Qs[17]],
        Es = ss[-Qs[47]] === Qs[30] ? ss[Qs[2]][ws(Qs[46])][ws(Qs[51]) + ws(Qs[52]) + ws(Qs[53]) + ws(Qs[54])](ss[Qs[0]], ws(Qs[55]) + ws(Qs[35]) + ws(Qs[56])) : ss[-Qs[47]][ws(Qs[55]) + ws(Qs[35]) + ws(Qs[56])];
      Is(ns()[ws(131)](ms, Qs[2], Qs[2], ss[Qs[7]]), ns().Fq(ms, ms, ns()[ws(132)], ss[Qs[21]].heading), ns()[ws(133)](zs, ss[Qs[9]].Vq), zs[Qs[0]] = Qs[2]);
      const os = ss[Qs[1]][ws(134) + ws(Qs[70])]();
      if (Is(ss[-Qs[47]] = ss[Qs[2]][ws(Qs[46])][ws(Qs[57]) + ws(Qs[58]) + ws(Qs[59]) + ws(Qs[60])](Gs), ss[Qs[82]] = ss[-Qs[47]] === Qs[30] ? ss[Qs[2]][ws(Qs[46])][ws(Qs[51]) + ws(Qs[52]) + ws(Qs[53]) + ws(Qs[54])](ss[Qs[0]], ws(Qs[61]) + ws(Qs[62])) : ss[-Qs[47]][ws(Qs[61]) + ws(Qs[62])]), !os && ns()[Qs[75]](zs) && (ss[-Qs[47]] === Qs[30] ? ss[Qs[2]][ws(Qs[46])][ws(Qs[51]) + ws(Qs[52]) + ws(Qs[53]) + ws(Qs[54])](ss[Qs[0]], ws(Qs[63]) + ws(Qs[64]) + ws(Qs[41]) + ws(Qs[65])) : ss[-Qs[47]][ws(Qs[63]) + ws(Qs[64]) + ws(Qs[41]) + ws(Qs[65])])) {
        function qs(...ss) {
          for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = 'GzD>[V;C7uj<iXI:6Eo!p|/4l`UBs9F%WNtRx5v?wP.fhJ2AM&="Kd81HL~nyS3,cTm(q#Q}*@rZe]gkbOY0^$+{)_a', ss[Qs[13]] = "" + (ss[Qs[2]] || ""), ss[Qs[66]] = ss[Qs[13]].length, ss[Qs[20]] = [], ss[-Qs[68]] = Qs[2], ss[Qs[69]] = Qs[2], ss[-Qs[5]] = -Qs[0]), ss[Qs[10]] = Qs[2]; ss[Qs[10]] < ss[Qs[66]]; ss[Qs[10]]++)
            if (ss[Qs[67]] = ss[Qs[28]].indexOf(ss[Qs[13]][ss[Qs[10]]]), ss[Qs[67]] !== -Qs[0])
              if (ss[-Qs[5]] < Qs[2]) ss[-Qs[5]] = ss[Qs[67]];
              else {
                Is(ss[-Qs[5]] += ss[Qs[67]] * Qs[34], ss[-Qs[68]] |= ss[-Qs[5]] << ss[Qs[69]], ss[Qs[69]] += (ss[-Qs[5]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                do {
                  Is(ss[Qs[20]].push(ss[-Qs[68]] & Qs[11]), ss[-Qs[68]] >>= Qs[10], ss[Qs[69]] -= Qs[10])
                } while (ss[Qs[69]] > Qs[25]);
                ss[-Qs[5]] = -Qs[0]
              } return ss[-Qs[5]] > -Qs[0] && ss[Qs[20]].push((ss[-Qs[68]] | ss[-Qs[5]] << ss[Qs[69]]) & Qs[11]), ls(ss[Qs[20]])
        }

        function ks(...ss) {
          return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = qs(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
        }

        function Ms(...ss) {
          function ws(ss) {
            return typeof Ks[ss] === Qs[18] ? Ks[ss] = function(...ss) {
              for (Is(ss[Qs[12]] = Qs[0], ss[-Qs[71]] = '7pGCFVrsObiejPRDfoAvLHTQl19/"_dm*&}^@+3<t8,[~I.$cKM`6Z#)=hS4|;]xNYX?ugzJ{2q%:5(n!wa>y0UWBEk', ss[Qs[1]] = "" + (ss[Qs[2]] || ""), ss[Qs[14]] = ss[Qs[1]].length, ss[Qs[20]] = [], ss[Qs[7]] = Qs[2], ss[Qs[73]] = Qs[2], ss[Qs[25]] = -Qs[0]), ss[-Qs[70]] = Qs[2]; ss[-Qs[70]] < ss[Qs[14]]; ss[-Qs[70]]++)
                if (ss[-Qs[72]] = ss[-Qs[71]].indexOf(ss[Qs[1]][ss[-Qs[70]]]), ss[-Qs[72]] !== -Qs[0])
                  if (ss[Qs[25]] < Qs[2]) ss[Qs[25]] = ss[-Qs[72]];
                  else {
                    Is(ss[Qs[25]] += ss[-Qs[72]] * Qs[34], ss[Qs[7]] |= ss[Qs[25]] << ss[Qs[73]], ss[Qs[73]] += (ss[Qs[25]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                    do {
                      Is(ss[Qs[20]].push(ss[Qs[7]] & Qs[11]), ss[Qs[7]] >>= Qs[10], ss[Qs[73]] -= Qs[10])
                    } while (ss[Qs[73]] > Qs[25]);
                    ss[Qs[25]] = -Qs[0]
                  } return ss[Qs[25]] > -Qs[0] && ss[Qs[20]].push((ss[Qs[7]] | ss[Qs[25]] << ss[Qs[73]]) & Qs[11]), ls(ss[Qs[20]])
            }(bs[ss]) : Ks[ss]
          }

          function Gs(...ss) {
            if (ss[Qs[12]] = Qs[0], !ss[Qs[2]]) return -Qs[0];
            const ws = Gs(ss[Qs[2]].left),
              us = Gs(ss[Qs[2]].right),
              ns = Math.abs(ws - us);
            if (ws === 1 / 0 || us === 1 / 0 || ns > Qs[0]) return 1 / 0;
            return Math.max(ws, us) + Qs[0]
          }
          ss[Qs[12]] = Qs[2], window[ws(143) + ws(144) + ws(145) + "_"] = {
            buildCharacterMap: function(...ss) {
              ss[Qs[12]] = Qs[0];
              const ws = {};
              for (let Gs of ss[Qs[2]].replace(/[^w]/g, "").toLowerCase()) ws[Gs] = ws[Gs] + Qs[0] || Qs[0];
              return ws
            },
            isAnagrams: function(...ss) {
              ss[Qs[12]] = Qs[1];
              const ws = buildCharMap(ss[Qs[2]]),
                Gs = buildCharMap(ss[Qs[0]]);
              for (let us in ws)
                if (ws[us] !== Gs[us]) return Qs[74];
              return Object.keys(ws).length !== Object.keys(Gs).length ? Qs[74] : Qs[119]
            },
            isBalanced: function(ss) {
              return Gs(ss) !== 1 / 0
            },
            getHeightBalanced: Gs
          }
        }
        ks(142) + "z" in Cs && Ms(), Is(Os(gs, ms, zs), Os(rs, zs, ms), ns()[ks(146)](Ds, zs, rs));
        const Fs = ns()[ks(147)](zs),
          es = ns()[ks(148)](ms, zs) / ss[Qs[7]] / Fs,
          Bs = Math[ks(Qs[112])](es, Qs[2]) + Qs[0];
        if (ss[Qs[7]] * ss[Qs[7]] < ns()[Qs[75]](rs)) {
          function Hs(...ss) {
            for (Is(ss[Qs[12]] = Qs[0], ss[Qs[0]] = 'n9VidAoPXqIZaWtESJGeCmblgjUQLDHckrBhRNKfMTY;=Fp4Oyswu%x<:&$?].@z,8)>^32[6{}/#"*+50(~17`v!|_', ss[Qs[76]] = "" + (ss[Qs[2]] || ""), ss[Qs[78]] = ss[Qs[76]].length, ss[Qs[80]] = [], ss[Qs[7]] = Qs[2], ss[-Qs[79]] = Qs[2], ss[Qs[25]] = -Qs[0]), ss[Qs[77]] = Qs[2]; ss[Qs[77]] < ss[Qs[78]]; ss[Qs[77]]++)
              if (ss[-Qs[23]] = ss[Qs[0]].indexOf(ss[Qs[76]][ss[Qs[77]]]), ss[-Qs[23]] !== -Qs[0])
                if (ss[Qs[25]] < Qs[2]) ss[Qs[25]] = ss[-Qs[23]];
                else {
                  Is(ss[Qs[25]] += ss[-Qs[23]] * Qs[34], ss[Qs[7]] |= ss[Qs[25]] << ss[-Qs[79]], ss[-Qs[79]] += (ss[Qs[25]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                  do {
                    Is(ss[Qs[80]].push(ss[Qs[7]] & Qs[11]), ss[Qs[7]] >>= Qs[10], ss[-Qs[79]] -= Qs[10])
                  } while (ss[-Qs[79]] > Qs[25]);
                  ss[Qs[25]] = -Qs[0]
                } return ss[Qs[25]] > -Qs[0] && ss[Qs[80]].push((ss[Qs[7]] | ss[Qs[25]] << ss[-Qs[79]]) & Qs[11]), ls(ss[Qs[80]])
          }

          function Ts(...ss) {
            return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = Hs(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
          }

          function hs(...ss) {
            function ws(...ss) {
              return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = function(...ss) {
                for (Is(ss[Qs[12]] = Qs[0], ss[Qs[0]] = 'LASMiCu&?rkG@[|1)D8]~w+%EFQg4z;oad"WXj{>ZB7J*^3=.<lm!y5KH(xf2#:}b0PT9Is`N/qnORpVhcUeYt6v,_$', ss[Qs[13]] = "" + (ss[Qs[2]] || ""), ss[Qs[14]] = ss[Qs[13]].length, ss[Qs[20]] = [], ss[Qs[17]] = Qs[2], ss[Qs[83]] = Qs[2], ss[Qs[25]] = -Qs[0]), ss[Qs[81]] = Qs[2]; ss[Qs[81]] < ss[Qs[14]]; ss[Qs[81]]++)
                  if (ss[Qs[82]] = ss[Qs[0]].indexOf(ss[Qs[13]][ss[Qs[81]]]), ss[Qs[82]] !== -Qs[0])
                    if (ss[Qs[25]] < Qs[2]) ss[Qs[25]] = ss[Qs[82]];
                    else {
                      Is(ss[Qs[25]] += ss[Qs[82]] * Qs[34], ss[Qs[17]] |= ss[Qs[25]] << ss[Qs[83]], ss[Qs[83]] += (ss[Qs[25]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                      do {
                        Is(ss[Qs[20]].push(ss[Qs[17]] & Qs[11]), ss[Qs[17]] >>= Qs[10], ss[Qs[83]] -= Qs[10])
                      } while (ss[Qs[83]] > Qs[25]);
                      ss[Qs[25]] = -Qs[0]
                    } return ss[Qs[25]] > -Qs[0] && ss[Qs[20]].push((ss[Qs[17]] | ss[Qs[25]] << ss[Qs[83]]) & Qs[11]), ls(ss[Qs[20]])
              }(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
            }
            ss[Qs[12]] = Qs[2],
              function(...ss) {
                function ws(...ss) {
                  for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = [], ss[Qs[13]] = Qs[2], ss[-Qs[58]] = ss[Qs[2]].length, ss[Qs[9]] = Qs[19], ss[Qs[7]] = Qs[19]); ss[Qs[13]] < ss[-Qs[58]];) Is(ss[Qs[9]] = ss[Qs[2]].charCodeAt(ss[Qs[13]]++), ss[Qs[9]] >= Qs[91] && ss[Qs[9]] <= 56319 && ss[Qs[13]] < ss[-Qs[58]] ? (ss[Qs[7]] = ss[Qs[2]].charCodeAt(ss[Qs[13]]++), (64512 & ss[Qs[7]]) == Qs[92] ? ss[Qs[28]].push(((ss[Qs[9]] & Qs[87]) << Qs[90]) + (ss[Qs[7]] & Qs[87]) + Qs[89]) : (ss[Qs[28]].push(ss[Qs[9]]), ss[Qs[13]]--)) : ss[Qs[28]].push(ss[Qs[9]]));
                  return ss[Qs[28]]
                }

                function Gs(...ss) {
                  if (ss[Qs[12]] = Qs[0], ss[Qs[2]] >= Qs[91] && ss[Qs[2]] <= 57343) {
                    function ws(...ss) {
                      for (Is(ss[Qs[12]] = Qs[0], ss[Qs[0]] = ',AgsBWQjbokSHJCrZOKVFDRGIlTncYUeEpL*^xdhX%aN9|@2_w13]=&!5.#:?v6~<7)4y/0}"$fP{`u>;[8iqM(+zmt', ss[Qs[1]] = "" + (ss[Qs[2]] || ""), ss[-Qs[35]] = ss[Qs[1]].length, ss[Qs[20]] = [], ss[Qs[93]] = Qs[2], ss[-Qs[94]] = Qs[2], ss[Qs[25]] = -Qs[0]), ss[Qs[10]] = Qs[2]; ss[Qs[10]] < ss[-Qs[35]]; ss[Qs[10]]++)
                        if (ss[Qs[82]] = ss[Qs[0]].indexOf(ss[Qs[1]][ss[Qs[10]]]), ss[Qs[82]] !== -Qs[0])
                          if (ss[Qs[25]] < Qs[2]) ss[Qs[25]] = ss[Qs[82]];
                          else {
                            Is(ss[Qs[25]] += ss[Qs[82]] * Qs[34], ss[Qs[93]] |= ss[Qs[25]] << ss[-Qs[94]], ss[-Qs[94]] += (ss[Qs[25]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                            do {
                              Is(ss[Qs[20]].push(ss[Qs[93]] & Qs[11]), ss[Qs[93]] >>= Qs[10], ss[-Qs[94]] -= Qs[10])
                            } while (ss[-Qs[94]] > Qs[25]);
                            ss[Qs[25]] = -Qs[0]
                          } return ss[Qs[25]] > -Qs[0] && ss[Qs[20]].push((ss[Qs[93]] | ss[Qs[25]] << ss[-Qs[94]]) & Qs[11]), ls(ss[Qs[20]])
                    }

                    function Gs(...ss) {
                      return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = ws(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
                    }
                    throw Error(Gs(Qs[3]) + Gs(152) + Gs(Qs[73]) + ss[Qs[2]].toString(16).toUpperCase() + (Gs(Qs[114]) + Gs(Qs[123]) + Gs(156) + Qs[17]))
                  }
                }

                function us(ws, Gs) {
                  return ss[Qs[0]](ws >> Gs & Qs[22] | Qs[55])
                }

                function ns(...ws) {
                  return ws[Qs[12]] = Qs[0], (4294967168 & ws[Qs[2]]) == Qs[2] ? ss[Qs[0]](ws[Qs[2]]) : (ws[Qs[28]] = "", (4294965248 & ws[Qs[2]]) == Qs[2] ? ws[Qs[28]] = ss[Qs[0]](ws[Qs[2]] >> Qs[23] & Qs[95] | Qs[102]) : (4294901760 & ws[Qs[2]]) == Qs[2] ? Is(Gs(ws[Qs[2]]), ws[Qs[28]] = ss[Qs[0]](ws[Qs[2]] >> Qs[26] & Qs[96] | Qs[109]), ws[Qs[28]] += us(ws[Qs[2]], Qs[23])) : (4292870144 & ws[Qs[2]]) == Qs[2] && Is(ws[Qs[28]] = ss[Qs[0]](ws[Qs[2]] >> Qs[97] & Qs[25] | Qs[29]), ws[Qs[28]] += us(ws[Qs[2]], Qs[26]), ws[Qs[28]] += us(ws[Qs[2]], Qs[23])), ws[Qs[28]] += ss[Qs[0]](ws[Qs[2]] & Qs[22] | Qs[55]), ws[Qs[28]])
                }

                function cs(...ws) {
                  if (ws[Qs[12]] = Qs[2], ss[Qs[13]] >= ss[Qs[14]]) {
                    function Gs(...ss) {
                      for (Is(ss[Qs[12]] = Qs[0], ss[-Qs[100]] = ')kBKiAHfpDOE7S>XrZ#^&0b+.ly,:IThRd(a=6x*43JUt|o~w%?_"C2g!$<vFuq@N/c5M9Q;G}sY`]8WPLV[jmnze1{', ss[Qs[73]] = "" + (ss[Qs[2]] || ""), ss[Qs[14]] = ss[Qs[73]].length, ss[Qs[9]] = [], ss[Qs[7]] = Qs[2], ss[Qs[23]] = Qs[2], ss[Qs[25]] = -Qs[0]), ss[Qs[10]] = Qs[2]; ss[Qs[10]] < ss[Qs[14]]; ss[Qs[10]]++)
                        if (ss[Qs[47]] = ss[-Qs[100]].indexOf(ss[Qs[73]][ss[Qs[10]]]), ss[Qs[47]] !== -Qs[0])
                          if (ss[Qs[25]] < Qs[2]) ss[Qs[25]] = ss[Qs[47]];
                          else {
                            Is(ss[Qs[25]] += ss[Qs[47]] * Qs[34], ss[Qs[7]] |= ss[Qs[25]] << ss[Qs[23]], ss[Qs[23]] += (ss[Qs[25]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                            do {
                              Is(ss[Qs[9]].push(ss[Qs[7]] & Qs[11]), ss[Qs[7]] >>= Qs[10], ss[Qs[23]] -= Qs[10])
                            } while (ss[Qs[23]] > Qs[25]);
                            ss[Qs[25]] = -Qs[0]
                          } return ss[Qs[25]] > -Qs[0] && ss[Qs[9]].push((ss[Qs[7]] | ss[Qs[25]] << ss[Qs[23]]) & Qs[11]), ls(ss[Qs[9]])
                    }

                    function us(...ss) {
                      return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = Gs(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
                    }
                    throw Error(us(157))
                  }
                  if (Is(ws[-Qs[101]] = ss[Qs[9]][ss[Qs[13]]] & Qs[11], ss[Qs[13]]++), (ws[-Qs[101]] & Qs[102]) == Qs[55]) return ws[-Qs[101]] & Qs[22];
                  throw Error(Ts(Qs[110]))
                }

                function Es(...ws) {
                  if (ws[Qs[12]] = Qs[2], Is(ws[-Qs[108]] = Qs[19], ws[Qs[104]] = Qs[19], ws[Qs[14]] = Qs[19], ws[Qs[111]] = Qs[19], ws[Qs[96]] = Qs[19]), ss[Qs[13]] > ss[Qs[14]]) {
                    function us(...ss) {
                      for (Is(ss[Qs[12]] = Qs[0], ss[Qs[106]] = '0y@,FC=aV+j}EJlG8tYix$LHwz5_!Do/%`fc&];A7*pvrdTM.^23ZQ>(6"n~g{K#Uh9X1|eR4uIbOPkS<B[W?)mqNs:', ss[Qs[1]] = "" + (ss[Qs[2]] || ""), ss[-Qs[105]] = ss[Qs[1]].length, ss[-Qs[107]] = [], ss[Qs[7]] = Qs[2], ss[Qs[83]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[Qs[10]] = Qs[2]; ss[Qs[10]] < ss[-Qs[105]]; ss[Qs[10]]++)
                        if (ss[Qs[82]] = ss[Qs[106]].indexOf(ss[Qs[1]][ss[Qs[10]]]), ss[Qs[82]] !== -Qs[0])
                          if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[Qs[82]];
                          else {
                            Is(ss[Qs[6]] += ss[Qs[82]] * Qs[34], ss[Qs[7]] |= ss[Qs[6]] << ss[Qs[83]], ss[Qs[83]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                            do {
                              Is(ss[-Qs[107]].push(ss[Qs[7]] & Qs[11]), ss[Qs[7]] >>= Qs[10], ss[Qs[83]] -= Qs[10])
                            } while (ss[Qs[83]] > Qs[25]);
                            ss[Qs[6]] = -Qs[0]
                          } return ss[Qs[6]] > -Qs[0] && ss[-Qs[107]].push((ss[Qs[7]] | ss[Qs[6]] << ss[Qs[83]]) & Qs[11]), ls(ss[-Qs[107]])
                    }

                    function ns(...ss) {
                      return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = us(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
                    }
                    throw Error(ns(159))
                  }
                  if (ss[Qs[13]] == ss[Qs[14]]) return Qs[74];
                  if (Is(ws[-Qs[108]] = ss[Qs[9]][ss[Qs[13]]] & Qs[11], ss[Qs[13]]++), (ws[-Qs[108]] & Qs[55]) == Qs[2]) return ws[-Qs[108]];
                  if ((ws[-Qs[108]] & Qs[109]) == Qs[102]) {
                    if (Is(ws[Qs[104]] = cs(), ws[Qs[96]] = (ws[-Qs[108]] & Qs[95]) << Qs[23] | ws[Qs[104]]), ws[Qs[96]] >= Qs[55]) return ws[Qs[96]];
                    throw Error(Ts(Qs[110]))
                  }
                  if ((ws[-Qs[108]] & Qs[29]) == Qs[109]) {
                    if (Is(ws[Qs[104]] = cs(), ws[Qs[14]] = cs(), ws[Qs[96]] = (ws[-Qs[108]] & Qs[96]) << Qs[26] | ws[Qs[104]] << Qs[23] | ws[Qs[14]]), ws[Qs[96]] >= 2048) return Gs(ws[Qs[96]]), ws[Qs[96]];
                    {
                      function Es(ss) {
                        var ws, Gs, us, ns, cs, Es, Ks;
                        for (Is(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = Qs[2], cs = Qs[2], Es = -Qs[0]), Ks = Qs[2]; Ks < Gs; Ks++) {
                          var bs = '<"86?`{&x9>K|WbkoE5OnN/F4[HXm.Q1YeDJ:@ip~_}U(M7G$Ra#csz%jrZ,]TCgfB*S=Pdu+lvAyVwt)2^0q!3Ih;L'.indexOf(ws[Ks]);
                          if (bs !== -Qs[0])
                            if (Es < Qs[2]) Es = bs;
                            else {
                              Is(Es += bs * Qs[34], ns |= Es << cs, cs += (Es & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                              do {
                                Is(us.push(ns & Qs[11]), ns >>= Qs[10], cs -= Qs[10])
                              } while (cs > Qs[25]);
                              Es = -Qs[0]
                            }
                        }
                        return Es > -Qs[0] && us.push((ns | Es << cs) & Qs[11]), ls(us)
                      }

                      function os(...ss) {
                        return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = Es(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
                      }
                      throw Error(os(Qs[15]))
                    }
                  }
                  if ((248 & ws[-Qs[108]]) == Qs[29] && (Is(ws[Qs[104]] = cs(), ws[Qs[14]] = cs(), ws[Qs[111]] = cs(), ws[Qs[96]] = (ws[-Qs[108]] & Qs[25]) << Qs[97] | ws[Qs[104]] << Qs[26] | ws[Qs[14]] << Qs[23] | ws[Qs[111]]), ws[Qs[96]] >= Qs[89] && ws[Qs[96]] <= 1114111)) return ws[Qs[96]];
                  throw Error(function(...ss) {
                    return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = function(...ss) {
                      for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = '_GP5VALcjmnha/&3^.#+)@1`z8u2$(~WordlMKx{?UI*B6tp9E;CYkT]ZOfD[S,7%vwQy=4Xi!0"<bJ>Rg:}sNHF|eq', ss[Qs[1]] = "" + (ss[Qs[2]] || ""), ss[Qs[14]] = ss[Qs[1]].length, ss[Qs[20]] = [], ss[Qs[17]] = Qs[2], ss[Qs[83]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[Qs[77]] = Qs[2]; ss[Qs[77]] < ss[Qs[14]]; ss[Qs[77]]++)
                        if (ss[Qs[103]] = ss[Qs[28]].indexOf(ss[Qs[1]][ss[Qs[77]]]), ss[Qs[103]] !== -Qs[0])
                          if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[Qs[103]];
                          else {
                            Is(ss[Qs[6]] += ss[Qs[103]] * Qs[34], ss[Qs[17]] |= ss[Qs[6]] << ss[Qs[83]], ss[Qs[83]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                            do {
                              Is(ss[Qs[20]].push(ss[Qs[17]] & Qs[11]), ss[Qs[17]] >>= Qs[10], ss[Qs[83]] -= Qs[10])
                            } while (ss[Qs[83]] > Qs[25]);
                            ss[Qs[6]] = -Qs[0]
                          } return ss[Qs[6]] > -Qs[0] && ss[Qs[20]].push((ss[Qs[17]] | ss[Qs[6]] << ss[Qs[83]]) & Qs[11]), ls(ss[Qs[20]])
                    }(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
                  }(161))
                }
                ss[Qs[12]] = Qs[0], ss[Qs[0]] = String.fromCharCode, Is(ss[Qs[9]] = Qs[19], ss[Qs[14]] = Qs[19], ss[Qs[13]] = Qs[19]), Is(ss[Qs[2]].version = function(...ss) {
                  return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = function(...ss) {
                    for (Is(ss[Qs[12]] = Qs[0], ss[Qs[0]] = 'e5gHKJRUGoiPchkBaTDNjplsfbdVItXrnFLYCm9W{QS/yqZMO|"z*3AE.^]x(_1:;~?6$=!2#4`v%w@}0,7[8+>&<)u', ss[-Qs[84]] = "" + (ss[Qs[2]] || ""), ss[Qs[21]] = ss[-Qs[84]].length, ss[Qs[20]] = [], ss[Qs[7]] = Qs[2], ss[Qs[86]] = Qs[2], ss[Qs[25]] = -Qs[0]), ss[-Qs[85]] = Qs[2]; ss[-Qs[85]] < ss[Qs[21]]; ss[-Qs[85]]++)
                      if (ss[Qs[82]] = ss[Qs[0]].indexOf(ss[-Qs[84]][ss[-Qs[85]]]), ss[Qs[82]] !== -Qs[0])
                        if (ss[Qs[25]] < Qs[2]) ss[Qs[25]] = ss[Qs[82]];
                        else {
                          Is(ss[Qs[25]] += ss[Qs[82]] * Qs[34], ss[Qs[7]] |= ss[Qs[25]] << ss[Qs[86]], ss[Qs[86]] += (ss[Qs[25]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                          do {
                            Is(ss[Qs[20]].push(ss[Qs[7]] & Qs[11]), ss[Qs[7]] >>= Qs[10], ss[Qs[86]] -= Qs[10])
                          } while (ss[Qs[86]] > Qs[25]);
                          ss[Qs[25]] = -Qs[0]
                        } return ss[Qs[25]] > -Qs[0] && ss[Qs[20]].push((ss[Qs[7]] | ss[Qs[25]] << ss[Qs[86]]) & Qs[11]), ls(ss[Qs[20]])
                  }(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
                }(162), ss[Qs[2]].encode = function(...ss) {
                  for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = ws(ss[Qs[2]]), ss[-Qs[34]] = ss[Qs[28]].length, ss[Qs[98]] = -Qs[0], ss[-Qs[71]] = Qs[19], ss[-Qs[99]] = ""); ++ss[Qs[98]] < ss[-Qs[34]];) Is(ss[-Qs[71]] = ss[Qs[28]][ss[Qs[98]]], ss[-Qs[99]] += ns(ss[-Qs[71]]));
                  return ss[-Qs[99]]
                }, ss[Qs[2]].decode = function(...Gs) {
                  for (Is(Gs[Qs[12]] = Qs[0], ss[Qs[9]] = ws(Gs[Qs[2]]), ss[Qs[14]] = ss[Qs[9]].length, ss[Qs[13]] = Qs[2], Gs[Qs[28]] = [], Gs[-Qs[45]] = Qs[19]);
                    (Gs[-Qs[45]] = Es()) !== Qs[74];) Gs[Qs[28]].push(Gs[-Qs[45]]);
                  return function(...ws) {
                    for (Is(ws[Qs[12]] = Qs[0], ws[Qs[88]] = ws[Qs[2]].length, ws[Qs[1]] = -Qs[0], ws[Qs[35]] = Qs[19], ws[Qs[9]] = ""); ++ws[Qs[1]] < ws[Qs[88]];) ws[Qs[35]] = ws[Qs[2]][ws[Qs[1]]], ws[Qs[35]] > 65535 && Is(ws[Qs[35]] -= Qs[89], ws[Qs[9]] += ss[Qs[0]](ws[Qs[35]] >>> Qs[90] & Qs[87] | Qs[91]), ws[Qs[35]] = Qs[92] | ws[Qs[35]] & Qs[87]), ws[Qs[9]] += ss[Qs[0]](ws[Qs[35]]);
                    return ws[Qs[9]]
                  }(Gs[Qs[28]])
                })
              }(typeof exports === ws(163) + ws(164) ? this.utf8 = {} : exports)
          }
          Ts(Qs[45]) + "3" in Cs && hs(), ns()[Ts(Qs[8])](ms, ms, rs, Bs)
        }
        Is(ss[Qs[82]] = (0, cs.v)(ss[Qs[82]], 1, Math[ks(Qs[112])](Qs[0], Math[ks(Qs[101])](Qs[2], -es, Qs[0] - Fs / ss[Qs[7]]))), ns()[ks(Qs[113])](ms, ms, Ds))
      }
      const Zs = ys;
      Is(ns()[ws(168)](Zs, ms, zs), Zs[Qs[0]] = Qs[2], ss[Qs[14]] = ns()[ws(169)](Zs)), os || (ss[Qs[14]] *= ss[Qs[82]]);
      const Us = ss[Qs[23]][ws(170) + ws(Qs[33]) + ws(Qs[111])],
        Ps = Us ? Math[ws(173)](Us, ss[Qs[14]]) : ss[Qs[14]];
      ns()[ws(174) + ws(Qs[116])](Zs, Zs);
      const xs = ss[Qs[25]] !== Qs[30] && void 0 !== ss[Qs[25]] ? ss[Qs[25]] : ss[Qs[23]][ws(176) + ws(Qs[105]) + ws(178)];
      if (Ps > Qs[2]) {
        function Ss(...ss) {
          for (Is(ss[Qs[12]] = Qs[0], ss[Qs[8]] = 'umHpLDcOJZERMIbhXFrdCYsTq)*}_vU7z,9faeo~6PBt0j%iA/VGKgN&QWS#$k@nl]<2.3>[^w!"`{?(|x15+4:8=y;', ss[Qs[13]] = "" + (ss[Qs[2]] || ""), ss[Qs[21]] = ss[Qs[13]].length, ss[Qs[9]] = [], ss[Qs[115]] = Qs[2], ss[Qs[114]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[Qs[10]] = Qs[2]; ss[Qs[10]] < ss[Qs[21]]; ss[Qs[10]]++)
            if (ss[Qs[82]] = ss[Qs[8]].indexOf(ss[Qs[13]][ss[Qs[10]]]), ss[Qs[82]] !== -Qs[0])
              if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[Qs[82]];
              else {
                Is(ss[Qs[6]] += ss[Qs[82]] * Qs[34], ss[Qs[115]] |= ss[Qs[6]] << ss[Qs[114]], ss[Qs[114]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                do {
                  Is(ss[Qs[9]].push(ss[Qs[115]] & Qs[11]), ss[Qs[115]] >>= Qs[10], ss[Qs[114]] -= Qs[10])
                } while (ss[Qs[114]] > Qs[25]);
                ss[Qs[6]] = -Qs[0]
              } return ss[Qs[6]] > -Qs[0] && ss[Qs[9]].push((ss[Qs[115]] | ss[Qs[6]] << ss[Qs[114]]) & Qs[11]), ls(ss[Qs[9]])
        }

        function ts(...ss) {
          return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = Ss(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
        }

        function Rs() {
          module.exports = async (ss = () => {
            throw new Error(ts(180))
          }) => {
            function ws(...ss) {
              return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = function(...ss) {
                for (Is(ss[Qs[12]] = Qs[0], ss[-Qs[70]] = 'M6Hi5uvl7Ryt!_SaGnPKLF4$E"Ysb#D?]p|Ww8fTd^JCrqjgchx`ZV>U&BQ[e;NzoI~m:AkO{./21(9<}@,3*0=+)%X', ss[Qs[116]] = "" + (ss[Qs[2]] || ""), ss[Qs[14]] = ss[Qs[116]].length, ss[Qs[118]] = [], ss[Qs[17]] = Qs[2], ss[Qs[83]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[Qs[77]] = Qs[2]; ss[Qs[77]] < ss[Qs[14]]; ss[Qs[77]]++)
                  if (ss[-Qs[117]] = ss[-Qs[70]].indexOf(ss[Qs[116]][ss[Qs[77]]]), ss[-Qs[117]] !== -Qs[0])
                    if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[-Qs[117]];
                    else {
                      Is(ss[Qs[6]] += ss[-Qs[117]] * Qs[34], ss[Qs[17]] |= ss[Qs[6]] << ss[Qs[83]], ss[Qs[83]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                      do {
                        Is(ss[Qs[118]].push(ss[Qs[17]] & Qs[11]), ss[Qs[17]] >>= Qs[10], ss[Qs[83]] -= Qs[10])
                      } while (ss[Qs[83]] > Qs[25]);
                      ss[Qs[6]] = -Qs[0]
                    } return ss[Qs[6]] > -Qs[0] && ss[Qs[118]].push((ss[Qs[17]] | ss[Qs[6]] << ss[Qs[83]]) & Qs[11]), ls(ss[Qs[118]])
              }(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
            }
            const Gs = new Set(process.argv.slice(Qs[1]));
            if (!Gs.has(ws(Qs[43]))) {
              if (Gs.size !== Qs[0]) return Qs[74];
              if (!Gs.has("-v")) return Qs[74]
            }
            return await (async () => void 0 === await ss() ? ws(184) + "l)" : "")(), Qs[119]
          }
        }
        ts(Qs[98]) + "D" in Cs && Rs();
        let Ws = ss[Qs[1]][ts(185) + ts(Qs[47])] * xs;
        if (!os) {
          function Ls(...ss) {
            for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = 'huLA/{W|*;Brp0S4@odJkR!%1}cv^T)=jIn:QG[yZ(`swi_xUV<q9F]HDNePblgfY2Mm?7aC6tEOK~#+$.>"3&,5z8X', ss[Qs[1]] = "" + (ss[Qs[2]] || ""), ss[Qs[21]] = ss[Qs[1]].length, ss[Qs[20]] = [], ss[Qs[7]] = Qs[2], ss[Qs[43]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[Qs[77]] = Qs[2]; ss[Qs[77]] < ss[Qs[21]]; ss[Qs[77]]++)
              if (ss[Qs[82]] = ss[Qs[28]].indexOf(ss[Qs[1]][ss[Qs[77]]]), ss[Qs[82]] !== -Qs[0])
                if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[Qs[82]];
                else {
                  Is(ss[Qs[6]] += ss[Qs[82]] * Qs[34], ss[Qs[7]] |= ss[Qs[6]] << ss[Qs[43]], ss[Qs[43]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                  do {
                    Is(ss[Qs[20]].push(ss[Qs[7]] & Qs[11]), ss[Qs[7]] >>= Qs[10], ss[Qs[43]] -= Qs[10])
                  } while (ss[Qs[43]] > Qs[25]);
                  ss[Qs[6]] = -Qs[0]
                } return ss[Qs[6]] > -Qs[0] && ss[Qs[20]].push((ss[Qs[7]] | ss[Qs[6]] << ss[Qs[43]]) & Qs[11]), ls(ss[Qs[20]])
          }

          function ps(ss) {
            return typeof Ks[ss] === Qs[18] ? Ks[ss] = Ls(bs[ss]) : Ks[ss]
          }
          Ws *= ss[Qs[1]][ps(187) + ps(188)]
        }
        let Vs = ss[Qs[1]][ts(189) + ts(190) + "ss"] * Ps;
        if (Ps < .3) {
          function vs(...ss) {
            for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = 'C$0%uO9h|P7vnpNB>X8{6#kW}x15"+Ky[`?/]wH2T^i4=EQVtlad,YA_j*I;GbLg<mSr@)s(J:U!3&~.zDoeqZRfFMc', ss[Qs[120]] = "" + (ss[Qs[2]] || ""), ss[Qs[122]] = ss[Qs[120]].length, ss[Qs[9]] = [], ss[Qs[46]] = Qs[2], ss[Qs[83]] = Qs[2], ss[Qs[121]] = -Qs[0]), ss[Qs[77]] = Qs[2]; ss[Qs[77]] < ss[Qs[122]]; ss[Qs[77]]++)
              if (ss[Qs[103]] = ss[Qs[28]].indexOf(ss[Qs[120]][ss[Qs[77]]]), ss[Qs[103]] !== -Qs[0])
                if (ss[Qs[121]] < Qs[2]) ss[Qs[121]] = ss[Qs[103]];
                else {
                  Is(ss[Qs[121]] += ss[Qs[103]] * Qs[34], ss[Qs[46]] |= ss[Qs[121]] << ss[Qs[83]], ss[Qs[83]] += (ss[Qs[121]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                  do {
                    Is(ss[Qs[9]].push(ss[Qs[46]] & Qs[11]), ss[Qs[46]] >>= Qs[10], ss[Qs[83]] -= Qs[10])
                  } while (ss[Qs[83]] > Qs[25]);
                  ss[Qs[121]] = -Qs[0]
                } return ss[Qs[121]] > -Qs[0] && ss[Qs[9]].push((ss[Qs[46]] | ss[Qs[121]] << ss[Qs[83]]) & Qs[11]), ls(ss[Qs[9]])
          }

          function Ys(...ss) {
            return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = vs(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
          }

          function as() {
            var ss, ws, Gs;
            Is(ss = function(...us) {
              for (us[Qs[12]] = Qs[9], us[Qs[9]] = us[Qs[21]]; us[Qs[9]] < us[Qs[1]]; us[Qs[9]]++) {
                if (us[Qs[0]].length !== us[Qs[9]]) return;
                for (us[Qs[7]] = Qs[2]; us[Qs[7]] < us[Qs[1]]; us[Qs[7]]++) Gs(us[Qs[0]], [us[Qs[9]], us[Qs[7]]]) && (Is(us[Qs[0]].push([us[Qs[9]], us[Qs[7]]]), ss(us[Qs[2]], us[Qs[0]], us[Qs[1]], us[Qs[9]] + Qs[0])), us[Qs[0]].length === us[Qs[1]] && us[Qs[2]].push(ws(us[Qs[0]])), us[Qs[0]].pop())
              }
            }, ws = function(...ss) {
              for (Is(ss[Qs[12]] = Qs[0], ss[-Qs[114]] = [], ss[Qs[1]] = ss[Qs[2]].length), ss[Qs[21]] = Qs[2]; ss[Qs[21]] < ss[Qs[1]]; ss[Qs[21]]++)
                for (ss[-Qs[114]][ss[Qs[21]]] = "", ss[Qs[20]] = Qs[2]; ss[Qs[20]] < ss[Qs[1]]; ss[Qs[20]]++) ss[-Qs[114]][ss[Qs[21]]] += ss[Qs[2]][ss[Qs[21]]][Qs[0]] === ss[Qs[20]] ? "Q" : ".";
              return ss[-Qs[114]]
            }, Gs = function(...ss) {
              for (Is(ss[Qs[12]] = Qs[1], ss[Qs[123]] = ss[Qs[2]].length), ss[Qs[25]] = Qs[2]; ss[Qs[25]] < ss[Qs[123]]; ss[Qs[25]]++) {
                if (ss[Qs[2]][ss[Qs[25]]][Qs[2]] === ss[Qs[0]][Qs[2]] || ss[Qs[2]][ss[Qs[25]]][Qs[0]] === ss[Qs[0]][Qs[0]]) return Qs[74];
                if (Math.abs((ss[Qs[2]][ss[Qs[25]]][Qs[2]] - ss[Qs[0]][Qs[2]]) / (ss[Qs[2]][ss[Qs[25]]][Qs[0]] - ss[Qs[0]][Qs[0]])) === Qs[0]) return Qs[74]
              }
              return Qs[119]
            }, console.log((function(...ws) {
              return Is(ws[Qs[12]] = Qs[0], ws[Qs[28]] = []), (ws[Qs[2]] === Qs[0] || ws[Qs[2]] >= Qs[9]) && ss(ws[Qs[28]], [], ws[Qs[2]], Qs[2]), ws[Qs[28]]
            })))
          }
          Ys(191) + "Y" in Cs && as(), Vs *= Ps
        }
        if (Ws > Vs) {
          function fs(...ss) {
            for (Is(ss[Qs[12]] = Qs[0], ss[Qs[28]] = 'Ayw.)v3@/`+|,0"kMKDsqczZ#C=QoeJTLn7>&pN<jgu_;[{xB$iFVWH2hl]R?X^~rUb}%m8fEO9I(SaG1t5P*!Y6:d4', ss[Qs[13]] = "" + (ss[Qs[2]] || ""), ss[Qs[14]] = ss[Qs[13]].length, ss[Qs[20]] = [], ss[Qs[17]] = Qs[2], ss[Qs[83]] = Qs[2], ss[Qs[6]] = -Qs[0]), ss[Qs[10]] = Qs[2]; ss[Qs[10]] < ss[Qs[14]]; ss[Qs[10]]++)
              if (ss[-Qs[124]] = ss[Qs[28]].indexOf(ss[Qs[13]][ss[Qs[10]]]), ss[-Qs[124]] !== -Qs[0])
                if (ss[Qs[6]] < Qs[2]) ss[Qs[6]] = ss[-Qs[124]];
                else {
                  Is(ss[Qs[6]] += ss[-Qs[124]] * Qs[34], ss[Qs[17]] |= ss[Qs[6]] << ss[Qs[83]], ss[Qs[83]] += (ss[Qs[6]] & Qs[37]) > Qs[38] ? Qs[39] : Qs[40]);
                  do {
                    Is(ss[Qs[20]].push(ss[Qs[17]] & Qs[11]), ss[Qs[17]] >>= Qs[10], ss[Qs[83]] -= Qs[10])
                  } while (ss[Qs[83]] > Qs[25]);
                  ss[Qs[6]] = -Qs[0]
                } return ss[Qs[6]] > -Qs[0] && ss[Qs[20]].push((ss[Qs[17]] | ss[Qs[6]] << ss[Qs[83]]) & Qs[11]), ls(ss[Qs[20]])
          }

          function Ns(...ss) {
            return ss[Qs[12]] = Qs[0], typeof Ks[ss[Qs[2]]] === Qs[18] ? Ks[ss[Qs[2]]] = fs(bs[ss[Qs[2]]]) : Ks[ss[Qs[2]]]
          }

          function Xs(...ss) {
            ss[Qs[12]] = Qs[2]
          }
          Ns(Qs[102]) + "N" in Cs && Xs(), Ws = Vs
        }
        Is(ns()[ts(193)](Zs, Zs, Ws), ss[Qs[9]][ts(Qs[93]) + ts(195)](Zs))
      }
      ss[Qs[9]][ws(196) + Qs[126]] = ss[Qs[1]][ws(197) + ws(Qs[50]) + Qs[126]] * (os ? us : Es)
    }
  },
  41624: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      f: () => Ks
    });
    var us = Gs(41631),
      ns = Gs(2269);
    const cs = 2,
      Es = 1,
      Ks = {
        aj: 1,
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

    function bs(ss, ws, Gs, Ks, bs, os, Zs) {
      if (bs.speed) return (0, us.b)(ws, Gs, Ks, bs, os, Zs, ss), void(bs.ticksToReachMaxIdleFriction = cs);
      const Us = Ks.isOnGround(),
        Ps = ws.bloxd.getSyncedClientOptions(ws.bloxd.getPlayerReader(Gs)),
        xs = null === Ps ? ws.bloxd.getClientPredictedOption(Gs, "groundFrictionScale") : Ps.groundFrictionScale,
        qs = null === Ps ? ws.bloxd.getClientPredictedOption(Gs, "airFrictionScale") : Ps.airFrictionScale,
        ks = Us ? xs : qs,
        Qs = Math.max(Es, ks),
        Ms = bs.ticksToReachMaxIdleFriction / cs,
        ls = (0, ns.v)(Qs, ks, Ms);
      os.friction = ss.standingFriction * ((null === Ps ? ws.bloxd.getClientPredictedOption(Gs, "airMomentumConservation") : Ps.airMomentumConservation) ? ls : ks), bs.ticksToReachMaxIdleFriction > 0 && bs.ticksToReachMaxIdleFriction--
    }
  },
  42181: (ss, ws, Gs) => {
    Gs.d(ws, {
      C: () => Is,
      D: () => es,
      G: () => qs,
      c: () => Cs,
      g: () => Ds,
      k: () => rs,
      n: () => zs,
      r: () => Os,
      u: () => Qs,
      w: () => xs,
      z: () => ks
    });
    var us = Gs(8698),
      ns = Gs(41044),
      cs = Gs(11861),
      Es = Gs(41621);
    const Ks = (0, cs.j)("Water"),
      bs = (0, cs.j)("Lava"),
      os = (0, cs.j)("Air"),
      Zs = {
        physicsState: {
          type: us.r.CAR,
          tier: us.m.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      Us = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Ps(ss, ws, Gs) {
      return {
        meshItemName: `INTERNAL_MESH_${ss}`,
        physicsState: {
          type: us.r.CAR,
          tier: ws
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
          ...Gs
        }
      }
    }
    const xs = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: us.r.BOAT,
            tier: us.i.WOOD
          },
          validBlockIds: [Ks, bs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: us.r.BOAT,
            tier: us.i.OBSIDIAN
          },
          validBlockIds: [Ks, bs],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: us.r.BOAT,
            tier: us.i.SPEED
          },
          validBlockIds: [Ks],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: us.r.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...Zs,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: us.r.CAR,
            tier: us.m.OFF_ROADER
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
          ...Us,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: us.r.CAR,
            tier: us.m.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...Us,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: us.r.CAR,
            tier: us.m.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...Us,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: us.r.CAR,
            tier: us.m.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...Us,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: us.r.CAR,
            tier: us.m.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: us.r.CAR,
            tier: us.m.ARMORED_CAR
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
            type: us.r.CAR,
            tier: us.m.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": Ps("City Mini", us.m.CAR),
        "Muscle Car": Ps("Muscle Car", us.m.CAR),
        "Police Car": Ps("Police Car", us.m.CAR),
        "F1 Racer": Ps("F1 Racer", us.m.KART),
        Truck: Ps("Truck", us.m.ARMORED_CAR),
        "Monster Truck": Ps("Monster Truck", us.m.OFF_ROADER),
        "Amphibious Buggy": {
          ...Ps("Amphibious Buggy", us.m.OFF_ROADER, {
            aj: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, Es.k)(us.r.CAR, us.m.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: Ps("Motorcycle", us.m.KART)
      },
      qs = Object.values(xs).map((ss => ss.meshItemName));

    function ks(ss) {
      for (const ws of ns.e)
        if (xs[ws].meshItemName === ss) return ws;
      return null
    }

    function Qs(ss, ws) {
      const Gs = ss.validBlockIds;
      if (Array.isArray(Gs)) return Gs.includes(ws);
      if (ws === os) return !1;
      if ("solidBlocks" === Gs) return !0 !== cs.i[ws].tU;
      if ("solidBlocksOrFluid" === Gs) return !0;
      throw new Error(`Unsupported validBlockIds for ${ws}: ${JSON.stringify(Gs)}`)
    }
    const Ms = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      ls = {
        "Yellow Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.YELLOW
          }
        },
        "White Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.WHITE
          }
        },
        "Red Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.RED
          }
        },
        "Purple Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.PINK
          }
        },
        "Orange Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.GREEN
          }
        },
        "Gray Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.CYAN
          }
        },
        "Brown Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.BROWN
          }
        },
        "Blue Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.BLUE
          }
        },
        "Black Balloon": {
          ...Ms,
          physicsState: {
            type: us.r.BALLOON,
            tier: us.e.BLACK
          }
        }
      };

    function Cs(ss) {
      var ws;
      return null === ss || void 0 === ss ? null : null !== (ws = ls[ss]) && void 0 !== ws ? ws : null
    }
    const ms = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      gs = {
        "Wood Hang Glider": {
          ...ms,
          physicsState: {
            type: us.r.GLIDER,
            tier: us.n.WOOD
          }
        },
        "Iron Hang Glider": {
          ...ms,
          physicsState: {
            type: us.r.GLIDER,
            tier: us.n.IRON
          }
        },
        "Gold Hang Glider": {
          ...ms,
          physicsState: {
            type: us.r.GLIDER,
            tier: us.n.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...ms,
          physicsState: {
            type: us.r.GLIDER,
            tier: us.n.DIAMOND
          }
        }
      };

    function rs(ss, ws) {
      return null === ss ? `none:${ws}` : `${ss.physicsState.type}:${ss.physicsState.tier}:${ws}`
    }

    function Ds(ss) {
      var ws;
      return null === ss || void 0 === ss ? null : null !== (ws = gs[ss]) && void 0 !== ws ? ws : null
    }
    const ys = new Set(Object.values(ls).map((ss => ss.physicsState.type))),
      Fs = new Set(Object.values(gs).map((ss => ss.physicsState.type)));

    function zs(ss) {
      return ys.has(ss)
    }

    function Os(ss) {
      return Fs.has(ss)
    }

    function Is(ss) {
      return ss === us.r.DEFAULT || function(ss) {
        return ys.has(ss) || Fs.has(ss)
      }(ss)
    }

    function es(ss) {
      return !Is(ss) && ss !== us.r.SLEEPING
    }
  },
  8698: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      i: () => ns,
      m: () => bs,
      n: () => cs,
      o: () => os,
      r: () => us,
      s: () => Ks
    });
    let us = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      ns = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      cs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Es = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Ks = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      bs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    us.DEFAULT, us.BOAT, ns.SPEED, us.GLIDER, cs.DIAMOND, us.BALLOON, Es.BLACK, us.SLEEPING, Ks.ROTATION_4, us.RIDING_MOB, us.CAR, bs.MOONSTONE_MINING_DRILL, us.HOVERCRAFT;
    let os = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  },
  42198: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      d: () => Es,
      h: () => ns,
      l: () => Ks
    });
    var us = Gs(427);
    const ns = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Gs(692).o.map((ss => `${ss} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...us.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      cs = ["Obby RPG"];

    function Es(ss) {
      const ws = ss.indexOf("|");
      return -1 === ws ? {
        item: ss,
        clientPredictedThrower: null
      } : {
        item: ss.slice(0, ws),
        clientPredictedThrower: ss.slice(ws + 1)
      }
    }
    const Ks = [...ns, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);