export const id = 145;
export const ids = [145];
export const modules = {
  40229: (xx, px, gx) => {
    function Zx(xx, px, gx, Zx) {
      return !(gx && !xx.aimable) && (!px || xx.gun && "head" !== Zx)
    }

    function Px(xx) {
      return Math.max(.1 * xx, 1)
    }

    function Ux(xx, px) {
      return !xx && px
    }
    gx.d(px, {
      d: () => Ux,
      e: () => Px,
      h: () => Zx
    })
  },
  40234: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      f: () => bx
    });
    let Zx = null;
    const Px = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Ux = {
        crosshairAccuracy: xx => {
          const px = Px.crosshairAccuracy.at(-1);
          px ? px.hook(xx) : Zx = xx
        },
        turnDamageIndicators: xx => {
          var px;
          null === (px = Px.turnDamageIndicators.at(-1)) || void 0 === px || px.hook(xx)
        },
        turnSoundCues: xx => {
          var px;
          null === (px = Px.turnSoundCues.at(-1)) || void 0 === px || px.hook(xx)
        }
      };

    function bx(xx, px) {
      const gx = {
          hook: px
        },
        bx = Px[xx];
      if (bx.push(gx), "crosshairAccuracy" === xx && null !== Zx) {
        const xx = Zx;
        Zx = null, Ux.crosshairAccuracy(xx)
      }
      return () => {
        const xx = bx.indexOf(gx); - 1 !== xx && bx.splice(xx, 1)
      }
    }

    function Fx() {
      return Ux
    }
  },
  36876: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => Px
    });
    var Zx = gx(24);

    function Px(xx, px) {
      return xx && !px
    }

    function Ux() {
      return Px(Zx.e.get("isTouchScreen"), Zx.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41422: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx,
      i: () => bx
    });
    var Zx = gx(11684),
      Px = gx(11659),
      Ux = gx(488);
    const bx = {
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
      ...Fx("White"),
      ...Fx("Orange"),
      ...Fx("Magenta"),
      ...Fx("Light Blue"),
      ...Fx("Yellow"),
      ...Fx("Lime"),
      ...Fx("Pink"),
      ...Fx("Gray"),
      ...Fx("Light Gray"),
      ...Fx("Cyan"),
      ...Fx("Purple"),
      ...Fx("Blue"),
      ...Fx("Brown"),
      ...Fx("Green"),
      ...Fx("Red"),
      ...Fx("Black"),
      ...Fx("Draugr"),
      ...Fx("Skull"),
      ...Fx("Rainbow"),
      ...fx("Sheep"),
      ...fx("Cow"),
      ...fx("Pig"),
      ...fx("Horse"),
      ...fx("Camel"),
      ...fx("Wolf"),
      ...fx("Deer"),
      ...fx("Wildcat"),
      ...zx("Radar"),
      ...zx("Inactive Radar"),
      ...zx("Active Radar"),
      ...kx("Magenta"),
      ...kx("Light Gray"),
      ...kx("Red"),
      ...kx("White"),
      ...kx("Orange"),
      ...kx("Light Blue"),
      ...kx("Yellow"),
      ...kx("Lime"),
      ...kx("Pink"),
      ...kx("Gray"),
      ...kx("Cyan"),
      ...kx("Purple"),
      ...kx("Blue"),
      ...kx("Brown"),
      ...kx("Green"),
      ...kx("Black"),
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
        const xx = "Lunite Auto Miner";
        return {
          [xx]: {
            positions: [{
              block: xx,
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
          [`${xx}|meta|rot2`]: {
            positions: [{
              block: `${xx}|meta|rot2`,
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
          [`${xx}|meta|rot3`]: {
            positions: [{
              block: `${xx}|meta|rot3`,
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
          [`${xx}|meta|rot4`]: {
            positions: [{
              block: `${xx}|meta|rot4`,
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
        const xx = {
            1: xx => ({
              x: 0,
              z: xx
            }),
            2: xx => ({
              x: xx,
              z: 0
            }),
            3: xx => ({
              x: 0,
              z: -xx
            }),
            4: xx => ({
              x: -xx,
              z: 0
            })
          },
          px = {};
        for (let gx = 1; gx <= 4; gx++) {
          const Px = 1 === gx ? "" : `|meta|rot${gx}`;
          px[`${Zx.d[0].block}${Px}`] = {
            positions: Zx.d.map((px => {
              let {
                block: Zx,
                y: Ux,
                z: bx
              } = px;
              return {
                block: `${Zx}${Px}`,
                y: Ux,
                ...xx[gx](bx)
              }
            }))
          }
        }
        return px
      }(),
      ... function() {
        const xx = {};
        for (let px = 1; px <= Zx.l; px++) {
          const gx = (0, Zx.Vb)(px),
            Px = Zx.n[px - 1],
            Ux = [{
              block: gx,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const xx of Zx.i)
            for (let px = 1; px <= Px; px++) {
              if ("southwest" === xx && 1 === px) continue;
              const {
                x: gx,
                z: Px
              } = Zx.k[xx];
              Ux.push({
                block: (0, Zx.Rb)(xx, px),
                x: gx,
                y: px - 1,
                z: Px
              })
            }
          xx[gx] = {
            positions: Ux
          }
        }
        return xx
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

    function Fx(xx) {
      return {
        [`${xx} Banner`]: {
          positions: [{
            block: `${xx} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${xx} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${xx} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${xx} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${xx} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${xx} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${xx} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${xx} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${xx} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${xx} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${xx} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${xx} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${xx} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${xx} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function fx(xx) {
      const px = (0, Ux.ic)(xx);
      return {
        [px]: {
          positions: [{
            block: px,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${px} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${px} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${px} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${px}|meta|rot2`]: {
          positions: [{
            block: `${px}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${px} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${px} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${px} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${px}|meta|rot3`]: {
          positions: [{
            block: `${px}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${px} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${px} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${px} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${px}|meta|rot4`]: {
          positions: [{
            block: `${px}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${px} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${px} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${px} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function zx(xx) {
      const px = `_${xx} Back`,
        gx = `_${xx} Dish`;
      return {
        [xx]: {
          positions: [{
            block: xx,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: px,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: gx,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${xx}|meta|rot2`]: {
          positions: [{
            block: `${xx}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${px}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${gx}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${xx}|meta|rot3`]: {
          positions: [{
            block: `${xx}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${px}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${gx}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${xx}|meta|rot4`]: {
          positions: [{
            block: `${xx}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${px}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${gx}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function kx(xx) {
      const px = `Small ${xx} Pod`;
      return {
        [px]: {
          positions: [{
            block: px,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${xx} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${xx} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const ax in bx) {
      for (const xx of bx[ax].positions)
        if (xx.id = Px.i[xx.block].id, ax === xx.block && (0 !== xx.x || 0 !== xx.y || 0 !== xx.z)) throw new Error(`Multiblock "${ax}" has main block "${xx.block}" at non-origin position (${xx.x}, ${xx.y}, ${xx.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      bx[Px.i[ax].id] = bx[ax]
    }
    const sx = {};
    for (const ax in bx)
      for (const {
          block: xx,
          x: px,
          y: gx,
          z: Zx
        }
        of bx[ax].positions) {
        const Ux = {
          mainMultiblock: ax,
          compX: px,
          compY: gx,
          compZ: Zx
        };
        sx[xx] = Ux, sx[Px.i[xx].id] = Ux
      }
  },
  41857: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      h: () => Fx
    });
    var Zx = gx(11659),
      Px = gx(11714),
      Ux = gx(11717);
    const bx = Px.v.map((xx => {
      let {
        dx: px,
        dz: gx
      } = xx;
      return [px, 0, gx]
    }));

    function Fx(xx) {
      const px = Zx.i[xx];
      return !!px && xx !== Zx.d && !px.model && !px.Jw && !1 !== px.solid && !px.nI
    }
    class fx {
      constructor(xx) {
        this.model = xx, this.reshapeOffsets = [...bx, [0, -1, 0]]
      }
      handles(xx) {
        const px = Zx.i[xx];
        return (null === px || void 0 === px ? void 0 : px.model) === this.model && void 0 !== px.attachedTop
      }
      affects(xx) {
        return this.handles(xx) || Fx(xx) || (0, Ux.w)(Zx.i[xx])
      }
      shape(xx, px, gx, bx, fx) {
        let zx = this.handles(xx(px, gx + 1, bx)) ? Px.i : 0;
        return Px.v.forEach(((fx, kx) => {
          let {
            dx: sx,
            dz: ax
          } = fx;
          const wx = xx(px + sx, gx, bx + ax);
          (this.handles(wx) || Fx(wx) || function(xx, px) {
            const gx = Zx.i[xx];
            return (0, Ux.w)(gx) && (0, Ux.r)(gx.meta.rot) === (0 !== Px.v[px].dx)
          }(wx, kx)) && (zx |= 1 << kx)
        })), (0, Zx.j)((0, Px.m)(Zx.i[fx].meta.rootName, zx))
      }
    }
  },
  41626: (xx, px, gx) => {
    function Zx(xx, px) {
      var gx;
      px || (px = {});
      const Zx = null !== (gx = px.customAttributes) && void 0 !== gx ? gx : {};
      var Px, Ux, bx;
      "Gun" === (null === xx || void 0 === xx ? void 0 : xx.type) && (Zx.shotsLeft = null !== (Px = null !== (Ux = Zx.shotsLeft) && void 0 !== Ux ? Ux : null === (bx = Zx.gunStats) || void 0 === bx ? void 0 : bx.clipSize) && void 0 !== Px ? Px : xx.clipSize);
      if (Zx.enchantmentTier && (Zx.enchantmentTier = Zx.enchantmentTier.toString()), Zx.enchantments)
        for (const sx in Zx.enchantments) {
          const xx = Zx.enchantments[sx];
          if ("number" !== typeof xx) {
            const px = parseInt(xx);
            isNaN(px) || px < 0 ? Zx.enchantments[sx] = void 0 : Zx.enchantments[sx] = px > 1e9 ? 1e9 : px
          }
        }
      if (Zx.enchantmentData)
        for (const sx in Zx.enchantmentData) {
          const xx = Zx.enchantmentData[sx];
          if (!xx) continue;
          if ("object" !== typeof xx) {
            Zx.enchantmentData[sx] = void 0;
            continue
          }
          const px = xx.icon,
            gx = xx.description;
          var Fx, fx, zx, kx;
          if ("string" !== typeof px) Zx.enchantmentData[sx].icon = null !== (Fx = null === px || void 0 === px || null === (fx = px.toString) || void 0 === fx ? void 0 : fx.call(px)) && void 0 !== Fx ? Fx : void 0;
          if ("string" !== typeof gx) Zx.enchantmentData[sx].description = null !== (zx = null === gx || void 0 === gx || null === (kx = gx.toString) || void 0 === kx ? void 0 : kx.call(gx)) && void 0 !== zx ? zx : void 0
        }
      return px.customAttributes = Zx, px
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  41850: (xx, px, gx) => {
    gx.d(px, {
      b: () => nx,
      c: () => cx,
      d: () => fx,
      e: () => sx,
      i: () => ox
    });
    var Zx = gx(11659),
      Px = gx(11695),
      Ux = gx(41857);
    const bx = (0, Zx.j)("Noticeboard"),
      Fx = (0, Zx.j)("Standing Noticeboard|meta|rot4|lrud");

    function fx(xx) {
      return bx <= xx && xx <= Fx
    }
    const zx = new Uint8Array(Fx - bx + 1);
    for (let Lx = bx; Lx <= Fx; Lx++) zx[Lx - bx] = (0, Px.u)(Zx.i[Lx].meta.metaStr);
    const kx = 64,
      sx = kx * kx,
      [ax, wx, Nx, lx] = [0, 1, 2, 3];

    function Ix(xx) {
      var px, gx;
      return "string" === typeof(null === xx || void 0 === xx || null === (px = xx.persisted) || void 0 === px || null === (gx = px.shared) || void 0 === gx ? void 0 : gx.text)
    }

    function cx(xx) {
      return Ix(xx) && "" !== xx.persisted.shared.text.trim()
    }

    function vx(xx, px) {
      let [gx, , Zx] = px;
      const [Ux, , bx] = Px.y[xx][wx];
      return gx * Ux + Zx * bx
    }

    function dx(xx, px, gx) {
      return gx[1] - px[1] || vx(xx, px) - vx(xx, gx)
    }

    function Yx(xx, px, gx, Ux, Fx) {
      var fx;
      let kx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx(px[0], px[1], px[2]);
      if (!(zx[kx - bx] & 1 << gx)) return null;
      const [sx, ax, wx] = Px.y[Fx][gx], Nx = [px[0] + sx, px[1] + ax, px[2] + wx], lx = xx(Nx[0], Nx[1], Nx[2]), Ix = null === (fx = Zx.i[lx]) || void 0 === fx ? void 0 : fx.meta;
      return (null === Ix || void 0 === Ix ? void 0 : Ix.rootId) === Ux && Ix.rot === Fx && zx[lx - bx] & 1 << (1 ^ gx) ? Nx : null
    }

    function qx(xx, px, gx, Ux) {
      const bx = xx(px, gx, Ux);
      if (!fx(bx)) return null;
      const {
        rootId: Fx,
        rot: zx
      } = Zx.i[bx].meta, sx = (px, gx) => {
        let Zx = px,
          Px = 1;
        for (let Ux = Yx(xx, Zx, gx, Fx, zx); Ux && Px < kx; Ux = Yx(xx, Zx, gx, Fx, zx)) Zx = Ux, Px++;
        return {
          end: Zx,
          cells: Px
        }
      }, Ix = sx(sx([px, gx, Ux], ax).end, Nx).end, cx = sx(Ix, wx).cells, [vx, , dx] = Px.y[zx][wx];
      let qx = 1;
      xx: for (; qx < kx; qx++)
        for (let px = 0; px < cx; px++)
          if (!Yx(xx, [Ix[0] + vx * px, Ix[1] - qx + 1, Ix[2] + dx * px], lx, Fx, zx)) break xx;
      return {
        anchor: Ix,
        rootId: Fx,
        rot: zx,
        width: cx,
        height: qx
      }
    }

    function hx(xx, px) {
      for (const gx of function(xx) {
          let {
            anchor: px,
            rot: gx,
            width: Zx,
            height: Ux
          } = xx;
          const [bx, , Fx] = Px.y[gx][wx], fx = [];
          for (let Px = 0; Px < Ux; Px++)
            for (let xx = 0; xx < Zx; xx++) fx.push([px[0] + bx * xx, px[1] - Px, px[2] + Fx * xx]);
          return fx
        }(xx))
        if (Ix(px(gx[0], gx[1], gx[2]))) return gx;
      return null
    }

    function nx(xx, px, gx, Px, Ux) {
      const bx = xx(gx, Px, Ux);
      if (!fx(bx)) return null;
      const {
        rootId: Fx,
        rot: zx
      } = Zx.i[bx].meta, kx = [
        [gx, Px, Ux]
      ], ax = new Set([kx[0].join()]);
      let wx = kx[0],
        Nx = null;
      for (let Zx = 0; Zx < kx.length; Zx++) {
        const gx = kx[Zx];
        if (dx(zx, gx, wx) < 0 && (wx = gx), Ix(px(gx[0], gx[1], gx[2]))) {
          const px = qx(xx, gx[0], gx[1], gx[2]);
          (!Nx || dx(zx, px.anchor, Nx.anchor) < 0) && (Nx = px)
        }
        for (let px = 0; px < 4 && kx.length < sx; px++) {
          const Zx = Yx(xx, gx, px, Fx, zx);
          Zx && !ax.has(Zx.join()) && (ax.add(Zx.join()), kx.push(Zx))
        }
      }
      return Nx ??= qx(xx, wx[0], wx[1], wx[2]), {
        cells: kx,
        topLeft: wx,
        rect: Nx,
        textCell: hx(Nx, px)
      }
    }

    function ox(xx, px, gx, bx, Fx) {
      if (null !== gx && fx(gx)) {
        const {
          rootName: xx,
          rot: px
        } = Zx.i[gx].meta;
        if (Px.y[px].some((xx => {
            let [px, gx, Zx] = xx;
            return px === bx[0] && gx === bx[1] && Zx === bx[2]
          }))) return {
          root: xx,
          rot: px
        }
      }
      const [zx, kx] = Px.o[Fx], sx = xx(px[0] - zx, px[1], px[2] - kx);
      return {
        root: (0, Ux.h)(sx) ? Px.D : Px.C,
        rot: Fx
      }
    }
  },
  41259: (xx, px, gx) => {
    gx.d(px, {
      c: () => Lx,
      f: () => ox,
      m: () => Bx,
      i: () => Hx,
      o: () => ex,
      q: () => Tx,
      s: () => yx,
      v: () => Xx
    });
    var Zx = gx(8539),
      Px = gx(41266),
      Ux = gx(488);
    const bx = {
        Qb: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(Ux.Hc.map((xx => [xx, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(Ux.Hc.map((xx => [xx, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Fx = {
        [Zx.g.WOOD]: {},
        [Zx.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Zx.g.SPEED]: {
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
      fx = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      zx = {
        Qb: 2.5,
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
        steering: fx
      },
      kx = {
        ...fx,
        gripStrength: 5,
        turnRate: 2.2
      },
      sx = {
        Qb: 3,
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
        steering: kx,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function ax(xx, px) {
      return {
        ...sx,
        speedMultiplier: px,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: xx
        },
        horizontalBounciness: 0,
        steering: {
          ...kx,
          turnRate: 1.65
        }
      }
    }
    const wx = {
      [Zx.j.KART]: {},
      [Zx.j.OFF_ROADER]: sx,
      [Zx.j.CAR]: {
        Qb: 2.75,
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
          ...fx,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((xx => [xx, .6])))
      },
      [Zx.j.GOLD_MINING_DRILL]: ax("Gold Mining Drill", 5),
      [Zx.j.IRON_MINING_DRILL]: ax("Iron Mining Drill", 4),
      [Zx.j.DIAMOND_MINING_DRILL]: ax("Diamond Mining Drill", 6),
      [Zx.j.MOONSTONE_MINING_DRILL]: ax("Moonstone Mining Drill", 7),
      [Zx.j.ARMORED_CAR]: {
        Qb: 4.5,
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
          ...fx,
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

    function Nx(xx) {
      return {
        model: "cameraDirection",
        maxSpeed: xx,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const lx = {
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
          activeMovementType: Zx.q.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Nx(13)
      },
      Ix = {
        [Zx.n.WOOD]: {},
        [Zx.n.IRON]: {
          airborneMovement: Nx(17)
        },
        [Zx.n.GOLD]: {
          airborneMovement: Nx(21)
        },
        [Zx.n.DIAMOND]: {
          airborneMovement: Nx(25)
        }
      },
      cx = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...dx("Red"),
        airborneMode: {
          activeMovementType: Zx.q.FLOATING,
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
      vx = {
        [Zx.e.YELLOW]: dx("Yellow"),
        [Zx.e.WHITE]: dx("White"),
        [Zx.e.RED]: dx("Red"),
        [Zx.e.PURPLE]: dx("Purple"),
        [Zx.e.PINK]: dx("Pink"),
        [Zx.e.ORANGE]: dx("Orange"),
        [Zx.e.MAGENTA]: dx("Magenta"),
        [Zx.e.LIME]: dx("Lime"),
        [Zx.e.LIGHT_GRAY]: dx("Light Gray"),
        [Zx.e.LIGHT_BLUE]: dx("Light Blue"),
        [Zx.e.GREEN]: dx("Green"),
        [Zx.e.GRAY]: dx("Gray"),
        [Zx.e.CYAN]: dx("Cyan"),
        [Zx.e.BROWN]: dx("Brown"),
        [Zx.e.BLUE]: dx("Blue"),
        [Zx.e.BLACK]: dx("Black")
      };

    function dx(xx) {
      return {
        effect: {
          name: "Floating",
          icon: `${xx} Balloon`,
          duration: 16e3
        }
      }
    }
    const Yx = {
      [Zx.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [Zx.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Zx.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Zx.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var qx = gx(11659),
      hx = function(xx) {
        return xx[xx.Unset = 0] = "Unset", xx[xx.Off = 1] = "Off", xx[xx.On = 2] = "On", xx
      }(hx || {});
    class nx {
      constructor(xx, px) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Px.f,
          ...xx
        };
        const gx = {};
        for (const Px in px) {
          const xx = Number(Px);
          gx[xx] = {
            ...this.baseSettings,
            ...px[xx]
          }
        }
        this.tierSettings = {
          ...gx
        };
        const Zx = {},
          Ux = {};
        for (const Px in this.baseSettings) {
          const xx = this.baseSettings[Px];
          if ("number" !== typeof xx) continue;
          let px = xx,
            gx = xx;
          for (const Zx in this.tierSettings) {
            const xx = this.tierSettings[Zx][Px];
            "number" === typeof xx && (xx > gx && (gx = xx), xx < px && (px = xx))
          }
          Zx[Px] = px, Ux[Px] = gx
        }
        this.minSettings = {
          ...Zx
        }, this.maxSettings = {
          ...Ux
        };
        const bx = this.buildTierLookups((xx => xx.speedMultiplierByBlock), ox),
          Fx = this.buildTierLookups((xx => xx.canAutoStepByBlock), Lx);
        this.baseBlockLookups = {
          speedMultiplier: bx.base,
          canAutoStep: Fx.base
        };
        const fx = {};
        for (const Px in this.tierSettings) {
          const xx = Number(Px);
          fx[xx] = {
            speedMultiplier: bx.tiers[xx],
            canAutoStep: Fx.tiers[xx]
          }
        }
        this.tierBlockLookups = fx
      }
      getAllSettingsForTier(xx) {
        return null === xx ? this.baseSettings : this.tierSettings[xx]
      }
      getBlockLookupsForTier(xx) {
        return null === xx ? this.baseBlockLookups : this.tierBlockLookups[xx]
      }
      getMinSetting(xx) {
        return this.minSettings[xx]
      }
      getMaxSetting(xx) {
        return this.maxSettings[xx]
      }
      buildTierLookups(xx, px) {
        const gx = xx(this.baseSettings),
          Zx = px(gx),
          Px = {};
        for (const Ux in this.tierSettings) {
          const bx = Number(Ux),
            Fx = xx(this.tierSettings[bx]);
          Px[bx] = Fx === gx ? Zx : px(Fx)
        }
        return {
          base: Zx,
          tiers: Px
        }
      }
    }

    function ox(xx) {
      return (0, Ux.Pc)(xx) ? null : (0, Ux.Z)(qx.k, (px => {
        var gx;
        return null !== (gx = xx[(0, qx.h)(px)]) && void 0 !== gx ? gx : 1
      }), Float64Array)
    }

    function Lx(xx) {
      return (0, Ux.Pc)(xx) ? null : (0, Ux.Z)(qx.k, (px => {
        const gx = xx[(0, qx.h)(px)];
        return void 0 === gx ? hx.Unset : gx ? hx.On : hx.Off
      }), Uint8Array)
    }

    function Tx(xx, px, gx) {
      if (xx) {
        let gx = !1;
        for (let Zx = 0; Zx < px.length; Zx++) {
          const Px = xx[px[Zx]];
          if (Px === hx.On) return !0;
          Px === hx.Off && (gx = !0)
        }
        if (gx) return !1
      }
      return gx
    }
    const Cx = {
      [Zx.s.DEFAULT]: new nx(Px.f, {}),
      [Zx.s.BOAT]: new nx(bx, Fx),
      [Zx.s.GLIDER]: new nx(lx, Ix),
      [Zx.s.BALLOON]: new nx(cx, vx),
      [Zx.s.SLEEPING]: new nx({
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
      }, Yx),
      [Zx.s.RIDING_MOB]: new nx({
        Qb: 1,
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
      [Zx.s.CAR]: new nx(zx, wx),
      [Zx.s.HOVERCRAFT]: new nx({
        Qb: .5,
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

    function Hx(xx) {
      return Cx[xx]
    }

    function Bx(xx, px) {
      return Cx[xx].getAllSettingsForTier(px)
    }

    function* ex() {
      for (const xx in Cx) {
        const px = Number(xx);
        yield px
      }
    }

    function Xx(xx, px, gx) {
      const Zx = px ? xx.fluidSpeedMultiplier : gx ? xx.landSpeedMultiplier : xx.airSpeedMultiplier;
      return xx.speedMultiplier * Zx
    }

    function yx(xx, px, gx) {
      return null !== xx.fixedHeading ? xx.fixedHeading : xx.steering ? px : gx
    }
  },
  41272: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(505),
      Px = gx.n(Zx),
      Ux = gx(2355);
    let bx;
    var Fx, fx, zx, kx, sx, ax, wx, Nx, lx;
    const Ix = [2, 0, 1, 8, 31, "a", "i", "g", 148, 118, 4, 255, "length", "undefined", void 0, "c", "b", 63, 6, "fromCodePoint", 7, 12, "push", 3, 91, 8191, 88, 13, 14, 73, 60, 163, 172, 222, "f", "d", 9, 152, 77, 175, 5, 218, 1023, 101, 235, 65536, 10, 55296, 56320, 128, 15, 18, 214, 82, "h", 194, 114, "e", 43, 192, 240, 127, 112, "j", 178, 28, 224, 157, 169, 87, 195, 39, 98, 66, !1, 125, 124, 132, 130, 40, 244, 144, 145, 146, null, 150, 151, 140, 141, 142, 143, 161, 162, 164, 165, 166, "ta", 136, 69, 216, 89, 170, 65, 228, 248, 185, 41, 33, !0, 155, 105, "on"];

    function cx(...xx) {
      return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = function(...xx) {
        for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[5]] = '|iPqp%A9BkK}L&HezIM;WF*5X`^.$>@ZQh0d_xbuE/v1Y!:lC?=g4m8Jcnwy]rt3[<DG+URoOSV6"T,f){j~(N2#a7s', xx[Ix[0]] = "" + (xx[Ix[1]] || ""), xx[Ix[4]] = xx[Ix[0]].length, xx[Ix[10]] = [], xx[Ix[8]] = Ix[1], xx[Ix[9]] = Ix[1], xx[Ix[7]] = -Ix[2]), xx[Ix[3]] = Ix[1]; xx[Ix[3]] < xx[Ix[4]]; xx[Ix[3]]++)
          if (xx[Ix[6]] = xx[Ix[5]].indexOf(xx[Ix[0]][xx[Ix[3]]]), xx[Ix[6]] !== -Ix[2])
            if (xx[Ix[7]] < Ix[1]) xx[Ix[7]] = xx[Ix[6]];
            else {
              Hx(xx[Ix[7]] += xx[Ix[6]] * Ix[24], xx[Ix[8]] |= xx[Ix[7]] << xx[Ix[9]], xx[Ix[9]] += (xx[Ix[7]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
              do {
                Hx(xx[Ix[10]].push(xx[Ix[8]] & Ix[11]), xx[Ix[8]] >>= Ix[3], xx[Ix[9]] -= Ix[3])
              } while (xx[Ix[9]] > Ix[20]);
              xx[Ix[7]] = -Ix[2]
            } return xx[Ix[7]] > -Ix[2] && xx[Ix[10]].push((xx[Ix[8]] | xx[Ix[7]] << xx[Ix[9]]) & Ix[11]), vx(xx[Ix[10]])
      }(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
    }

    function vx(...xx) {
      return xx[Ix[12]] = Ix[2], typeof kx !== Ix[13] && kx ? (new kx).decode(new sx(xx[Ix[1]])) : typeof ax !== Ix[13] && ax ? ax.from(xx[Ix[1]]).toString("utf-8") : lx(xx[Ix[1]])
    }

    function dx() {}
    Hx(Fx = {}, fx = ['r+|g)"&9Aw#T=xl.SAq', '&3y>Lt5UM8*"B(kZhg0._N3>XILw=`Lu{|', "P?tJE3&l5&+FBuEMnC1VDC|", 'uI[8[f&l*["TWeyvm8j>*UE_KWp8;^J/NZh8D(4P', "X>3$46PR<3jeR{T;dL+^=?YE9&(GR{]@zQPOL", "0L^.8u;dF8Lx{CubNS#Sc];U^W?F8xl.=o+>,t~i?8.OzejEV<q", "%]$>83h/Ty+QLeGMFAP6u8P@b;oRZ=$dyx|8UO[A%", "UklpPt5Uq;[y9j@INCP", '[Ab$`".mCL,TE.w/x8iO{t/9,B*A[ya$:<p>7,wPWn/SaCY^8niA', "_>.Oo]|@YIef4~5>dgEA", "in0O4T9&/WMf~d?u", 'O8R"gx$4V<I.;^Xv]k)S8jM4Y<%5|eyv@5!Klw|', 'XQK.TVP@x8TV|e&b#$,Zrfy&6cXJQqr5"c`8=6}i', "Le3k8OvLZ]_q`_`>{W%KoUjLBI;qv?H", 'i?1Kn35laIqxmCD_+t*9WEUU0L~*].C^^+8Jz"RwG;R3I]hZHM_>_EaLyB', ".5tJJw$@0;JRa]@Xfg4J#~@X?k,3M{fu", "|DSBcu_wM8hf|znv{yqV13`6)MZHQyLuRAH44gpM,y5gizGx;i", 'HEu?8c"AzMHWfH&WMi', ")SI@Gm@@9J}.u^L", "H]89AVa:DeQOnpZITH=.}VRX7HVp)yqxtq=glru92w>9p~3vrI:p", "7!sQo_s:Q3&.C.^_:EG>E+1;Vt@0p~y/G!6V(4udwyp8NCt_>Vq", '{<I.N"m/)3anBo>>A>pKJ:LPkt`gW~|@u<i@`', '|koSyT3iTM~:".3x', '20:"O"P2le_', "nySQ<f=:g[*g5H;.Z+S8u3[XU8wTx?*/i]LTJg~&^W$<gbjEe]okS{R@CL<Si", 'M3|hV"()SIEZJR~0/^*$8TWwG;50uR9xAoP', "GC[koJsEcIo?D?]_{REA", "q?;KAUAM(8XW{Oz.QqUZ/81n6I>0Ll$d", "i>okjnJiWkAlUX*.sC49x)5lZ]~}Oq", '{!"ZiJ;U_[&fS_IW58RJ@8?;EW|kZ^;WY+P', "%30TB]L4!tJSN{|XrIMgE3*PN[RTlw20Qxk6u6G&!yIX{p", "rSNZs4>mYm?UF{Z@?1k@k2#dbwQ.`zxbA8i", "<+~Q9Jf9|k(cV`.Izgm9Gta+M]*I^x)uxx`8f{`/)n<TW_bXs$p=c:6i9", ".epV^8@Mq", "lt#4ygWXW[^", 'y8,4A2=wCFk83RX0rWb":wz:yyNi&zg$z8Y>_,QMMksRA{40K+l"8TcP', "]$G>a,_@WkwpSX)^TA(^!?5>0n2T/?OMbt|hj_fi;8Z4s?./ftQgT!|", "0L#$4j/3$H$Jb`SueE4>!xJ9iLTQXy^/O<u8tf|", 'L^8"StNInw/J3w$5x+lSR0EX}y^I>OZv2R0>Iori', "vLIAbcn>zDmU~^D@", "ft:?T=^@+n1JZPj.P>IgWoLB?L/9&z50fR!Z!+B2]tfGi", "6Z>Zf{v@SWoTv`w$/x/.^S.d$FZyaeixDZ{g[(}i", '2<$TiOll8;6cD`#/s$&ZQ+_XP]!?H%UMuVXS0r1nwW2eK{};!tdK&"{/z3|<i', "F+;O)nv4EIuHYq", "YLGTT=)E>Dp0_qLbroF4ljG&henT+_s*Etr4bjH_2[~QWl+XuVP", "WEz@gj*4I39Ai", "CAL>mTP26<)p1P", 'BVYT8RO49&F"Hb0_$+oSzJ@[PL', 'ckoS8wJNgn!Z4.M.4Ang#h<nb[,e"./Z5i', "8nhAo0vMU8k&1^m$", 'ln9"??>>*[GSs`y>;kVQsSd96t6B8rs$tx~>ng[25&', "LoqTo0f9~k8RP^%@T$>KWEG/0eCt#RH^We,Za,JdvI#V<]hXC1=Qv8lnVHh", "E5tpfn1U=L:S|", "Etc?:+Gd]yA<9bcdw<Cg^nf3{eM6PRd`smLZi_Z/st>fGeH", "P3`ANN4::cK+k_#/J^U9vc0M^y)]_.80(|", "n!lpROb4LHAxi", "J<kA;y?;|F_C7X./y51T4u#i", "n+l?Q,z:&y#:}j:^Jq)8#~ri", "RCbJ#n44,er", "B5upc]y>TBQU.^m/X8i", '%+!"Gf~&f3ut$q?.sy$>/30M:}KzSXK`ex5"Knj0CFR*np', 'vL">$,,0)n@Z+.@d[tt4F4Jl6yFgWel^,t38uSk{+[#GBoAM', "kQq%jh,4,3/Xd=*$E8Z?U_v)HDwp)oOZ`8<Q$lC4N8g3A%JEsyJ4C?|", 'uL]>/lU&d[xJ"o%Xb55$EltP', "IMZ492?&([>9i", 'mCxK"J`;yc4M?Oz^!5~>Jg:M"cNL{X}^e1tZ#"i6;klU*^_XLxq', "{``.mOAvUwV}U]1`lg@4{_[2,cu48`@I4nq", '_5A4{hld/w"MGH,urImJ.dXPV<3R6HF/|8"T@8bXA;?)))F$Wg}>{o%9]y8', "^<F4_rJd3M}&H{?EcE?g^4!drH9zC._I,}rZ6~)A`tCSuqw>`WToz", "]tl4{!LB%", 'A1u4jUb4i]bHGj9ZJ<p=,"}Up', 'cHA9pOg6tM8"(q#00g#kCuLXx&', "bki,Otrdpnz0*{hxUZkg#yG/fB0f<UQvcCeh929mh]@Hxp&", "4nUo+0}9=kLfhCr_F:nA0rAMryYUcpI.~v_>WU35([x4%z/uF:~^>", "]q*9+tBRN&pkfPnvMLYKi:HBY}9W+e7$6g6>O_{i", '!xfpA{zRD8N>mOtXRAU9*=N9BJ"M9=tv/IKgw00P', '"5QkmT0_#wxJD?t>u+B,VCei:e(V:H@57c)A[0T&M]gMrO6^M:a8HtOAcW8', "iDQk.bim(;)M+~n>K^Z?`", 'j!B82!^4TcR*o^.Ij$[A`"|', "p>?8[:NIzM", "aSI8eV.m=8HW8`=$2!_KH=fUf3_Zdb$@Mi", "|]DgS{9m48=y:`A`USu?(=w)ie1KD`pIfxMOk]gN;;xK;HA", 'K+8S?cg/SHN`0`g.}>ukPOWXY}&&(ee^H:m"=wS&N[cd}PCuJC+9', "goBggw75ZeuKM%(.K+bJ`bg>TyHW|og/P]T^.n!&)Lg", "<50.imn>uwAk<]6uW8s%Am1;1<zg_.Z5KL;Oh?OV6yMw!p}", "20!97~AXA&wR+]4.%?ZA4T$4&MzXfRqZw8EA", 'b8l4fU$X.<Bkt`QXSqA"pOZlYIZICekZ(!FJA=R@Swpf[pju9+EAL', "R8dOygr3dk6RL]i_?<5Slj(wPen}`zRbP>i@lrq/5wsR~H`v(|", "@nMgsn|", "{cLKd,24kw>tFCQ5GqtJ?+e&NwN>SCEb", "^]0T#oSgq", 'GtB@X4fg4[z@wUB;>>0Q]gIlc<J3xp5$!0o"3fF&9', "0E<8Rf;95[S>.H:.F]h6FEZ;rMeI;bpZ:<5$AC*P", "Q:%4:Rm/h3+]SCL;7B2Z]m0P?8MKqRUX]HX8|]ki", "1I]Kh?Ww9", 'Ckl"|]3lD]M@c~:EIkZ"xxtM<k3D}P', "A?i@{hR@tBOii(|M=<R9ifwM>HXwlPh_8k4VJ(7d8w`J]qPx%5DQ`", 'k><8+]S3p[.&9^n50]QAcwn/%[gZ9j]v}1:4"U$BYF', 'J<8$lrYwwW;UYp|@&3#p^,2)y<Cy@?&WHLd>xS;;;ki@hOL;oZG%"b|', "11E@cgtM7thO+Cy5JtK>|VFm|Lfetx0MW^A9F", "#!Y9oVvwrt?FkCI.|]3?e=L4!BV)mON..<4Tj!K:XWMOi", "JnG>5,gi3]Re}j%`Tct?m({gB<VpLo#00x*$F4Z6y<}wLq", 'V!gK[wXXYc}6"]iIdqX,&ni`cIm"k%', "eebJxxC4f]$", 'B1tpHnLX[nZ<T_azYgJ"WUyU{kLfRHq@/LGB.S>l_n)QGwm.Mi', ">:DB|V<i", ":F8#.qP%", "sJ{y.v<$", "/!ivc|lS", "XD$s0c`S", "72tZQJeS", "dEs.D[4", "%.ITyZnS", ".PVL+91S", 'lFt"zcfS', "lFls.", "2!u_5~[C@V%+E6ZNB!mv6=f", "n;^/5#eS+KUZd|u%*6sT<e8[&I_.{$4", "+{cmri65t|8EP;R0H{%J;ZA", "?%UfP+.#5KImV>`{hLr1W.obE~T@/7c", "e=6ZBjVU<&PfA!S(v1GM*VTk0q;R^IJ", "2!u_5~[C#Irp_x(LaNul_48C~2I", "zq&B+kf", "|./!XFbT", "ak@c", "DgbZT{WP", "jZ7Acg8P", "x1gQl+0P", "ek.~", "0vK~y>T", "eHZw", '"xDB$bbP', "svKwrkM", "B`j3}sT&", "h`y09IT&", "``m3", "B`Z6C)W&", "D`4sTsG&", "FLZ6l@:&", "_/(6G", "B`Z6TsG&", "FLj3h,(&", "W7]=_IB&", ",F]__@W&", "k+A_p6B&", "!+Is6*G&", "0L61;Zv&", 'B`Z6TsL"!E', "7U:_0kfEn(", "OTly**><!E", "Y7y0O,G&", "_#Isr6zd", "cQQ_?", '"`j3', "m`Z1E", '7/Y_"', "0[~+j:U&", "Ar>w?", "B`Z6C)AEy", "OT$m21~,y", "//.w`1E*y", "Y7+_x{}&", '_w+="IM', "Y7+_?@h&", "FL]_ls/d", "0L5_b,[&", '"#Isr6M', "m](N", "?aU^", "Jv/2", "5BU^", "Ht[LfJ/8", "<Oa7q", ",}l2", '"Z;N', "4r5=", "9`(6@*7&", "]!.wjiB&", "dgV3UcJ&", "hTks**T&", "5wN=", "e7>w", "!/+_eZv&", "A1N=", "h/N_)s~,n(", "Hni6AIzCyE", "[7,w21/28", "[cyU2NeW", "(PyM", "#5fI>y9Q", "$fBVM<PW", "%l8a;@CC", "Op.BVm2u", 'APk"oc;', "^OaEb_|W", "A)yU8$GW", "[P^x2T(Q", ".wE3E;#)", "~PXMvor", "j2=P[%NQ", '_Xt"H', "{+Is6*G&", "h/N_56P&"]), Hx(zx = function() {
      var xx, px, gx, Zx = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      Hx(xx = void 0, px = []);
      try {
        Hx(xx = Object, px[Ix[22]]("".__proto__.constructor.name))
      } catch (sx) {}
      xx: for (gx = Ix[1]; gx < Zx[Ix[12]]; gx++) try {
        var Px;
        for (xx = Zx[gx](), Px = Ix[1]; Px < px[Ix[12]]; Px++)
          if (typeof xx[px[Px]] === Ix[13]) continue xx;
        return xx
      } catch (sx) {}
      return xx || this
    }() || {}, kx = zx.TextDecoder, sx = zx.Uint8Array, ax = zx.xs, wx = zx.String || String, Nx = zx.Array || Array, lx = function() {
      var xx, px, gx = new Nx(Ix[49]);
      return Hx(xx = wx[Ix[19]] || wx.fromCharCode, px = []),
        function(...Zx) {
          for (Hx(Zx[Ix[12]] = Ix[2], Zx[Ix[5]] = Ix[14], Zx[Ix[16]] = Ix[14], Zx[Ix[15]] = Zx[Ix[1]][Ix[12]], px[Ix[12]] = Ix[1]), Zx[Ix[10]] = Ix[1]; Zx[Ix[10]] < Zx[Ix[15]];) Hx(Zx[Ix[16]] = Zx[Ix[1]][Zx[Ix[10]]++], Zx[Ix[16]] <= Ix[61] ? Zx[Ix[5]] = Zx[Ix[16]] : Zx[Ix[16]] <= 223 ? Zx[Ix[5]] = (Zx[Ix[16]] & Ix[4]) << Ix[18] | Zx[Ix[1]][Zx[Ix[10]]++] & Ix[17] : Zx[Ix[16]] <= 239 ? Zx[Ix[5]] = (Zx[Ix[16]] & Ix[50]) << Ix[21] | (Zx[Ix[1]][Zx[Ix[10]]++] & Ix[17]) << Ix[18] | Zx[Ix[1]][Zx[Ix[10]]++] & Ix[17] : wx[Ix[19]] ? Zx[Ix[5]] = (Zx[Ix[16]] & Ix[20]) << Ix[51] | (Zx[Ix[1]][Zx[Ix[10]]++] & Ix[17]) << Ix[21] | (Zx[Ix[1]][Zx[Ix[10]]++] & Ix[17]) << Ix[18] | Zx[Ix[1]][Zx[Ix[10]]++] & Ix[17] : (Zx[Ix[5]] = Ix[17], Zx[Ix[10]] += Ix[23]), px[Ix[22]](gx[Zx[Ix[5]]] || (gx[Zx[Ix[5]]] = xx(Zx[Ix[5]]))));
          return px.join("")
        }
    }()), cx(Ix[110]) in dx && function(...xx) {
      xx[Ix[12]] = Ix[1]
    }();
    const Yx = Px()[cx(Ix[75])](),
      qx = Px()[cx(Ix[75])](),
      hx = Px()[cx(Ix[75])](),
      nx = Px()[cx(Ix[75])](),
      ox = Px()[cx(Ix[75])](),
      Lx = Px()[cx(Ix[75])](),
      Tx = Px()[cx(Ix[75])](),
      Cx = (...xx) => {
        function px(...xx) {
          return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = function(...xx) {
            for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[5]] = 'TEL47@uz~vw}*=OB$i|S_Z6r5Y^es%yJm:tah28#pxbHdR9W`!IK]/VDj1;Fo+<U0cMgX[G>NnkqQAC{3f,.l(P&?")', xx[Ix[0]] = "" + (xx[Ix[1]] || ""), xx[Ix[23]] = xx[Ix[0]].length, xx[Ix[76]] = [], xx[Ix[78]] = Ix[1], xx[Ix[18]] = Ix[1], xx[-Ix[30]] = -Ix[2]), xx[Ix[3]] = Ix[1]; xx[Ix[3]] < xx[Ix[23]]; xx[Ix[3]]++)
              if (xx[-Ix[77]] = xx[Ix[5]].indexOf(xx[Ix[0]][xx[Ix[3]]]), xx[-Ix[77]] !== -Ix[2])
                if (xx[-Ix[30]] < Ix[1]) xx[-Ix[30]] = xx[-Ix[77]];
                else {
                  Hx(xx[-Ix[30]] += xx[-Ix[77]] * Ix[24], xx[Ix[78]] |= xx[-Ix[30]] << xx[Ix[18]], xx[Ix[18]] += (xx[-Ix[30]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                  do {
                    Hx(xx[Ix[76]].push(xx[Ix[78]] & Ix[11]), xx[Ix[78]] >>= Ix[3], xx[Ix[18]] -= Ix[3])
                  } while (xx[Ix[18]] > Ix[20]);
                  xx[-Ix[30]] = -Ix[2]
                } return xx[-Ix[30]] > -Ix[2] && xx[Ix[76]].push((xx[Ix[78]] | xx[-Ix[30]] << xx[Ix[18]]) & Ix[11]), vx(xx[Ix[76]])
          }(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
        }
        xx[Ix[12]] = Ix[23], cx(126) in dx && function(...xx) {
          Hx(xx[Ix[12]] = Ix[1], xx[Ix[5]] = function(...xx) {
            for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[5]] = xx[Ix[1]].length, xx[Ix[52]] = [], xx[Ix[15]] = Ix[1]), xx[Ix[35]] = Ix[1]; xx[Ix[35]] < xx[Ix[5]]; xx[Ix[35]]++) xx[Ix[52]].push(xx[Ix[35]] !== Ix[1] && xx[Ix[1]][xx[Ix[35]]] > xx[Ix[1]][xx[Ix[35]] - Ix[2]] ? xx[Ix[52]][xx[Ix[35]] - Ix[2]] + Ix[2] : Ix[2]);
            for (xx[Ix[69]] = xx[Ix[5]] - Ix[2]; xx[Ix[69]] >= Ix[1]; xx[Ix[69]]--) xx[Ix[69]] !== xx[Ix[5]] - Ix[2] && xx[Ix[1]][xx[Ix[69]]] > xx[Ix[1]][xx[Ix[69]] + Ix[2]] && (xx[Ix[52]][xx[Ix[69]]] = Math.max(xx[Ix[52]][xx[Ix[69]]], xx[Ix[52]][xx[Ix[69]] + Ix[2]] + Ix[2])), xx[Ix[15]] += xx[Ix[52]][xx[Ix[69]]];
            return xx[Ix[15]]
          }, console.log(xx[Ix[5]]))
        }();
        const gx = Lx;
        return Px()[cx(Ix[61]) + px(Ix[49])](gx, xx[Ix[0]]), Px()[px(129)](xx[Ix[1]], gx, Px()[px(Ix[78])](gx, xx[Ix[2]]))
      };

    function Hx() {
      Hx = function() {}
    }
    bx = (...xx) => {
      function px(...xx) {
        return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = function(...xx) {
          for (Hx(xx[Ix[12]] = Ix[2], xx[-Ix[79]] = 'Md&Qgmy8=w3qT2D`}fBE(j^9P?7AGC"4_OvYh!W%Lbn/;FUeJo:+iV[0S#|5rRpt>au]Z{kIKx1zs6@.,*cN$)<XHl~', xx[Ix[0]] = "" + (xx[Ix[1]] || ""), xx[Ix[23]] = xx[Ix[0]].length, xx[Ix[35]] = [], xx[Ix[40]] = Ix[1], xx[-Ix[80]] = Ix[1], xx[Ix[20]] = -Ix[2]), xx[Ix[3]] = Ix[1]; xx[Ix[3]] < xx[Ix[23]]; xx[Ix[3]]++)
            if (xx[Ix[6]] = xx[-Ix[79]].indexOf(xx[Ix[0]][xx[Ix[3]]]), xx[Ix[6]] !== -Ix[2])
              if (xx[Ix[20]] < Ix[1]) xx[Ix[20]] = xx[Ix[6]];
              else {
                Hx(xx[Ix[20]] += xx[Ix[6]] * Ix[24], xx[Ix[40]] |= xx[Ix[20]] << xx[-Ix[80]], xx[-Ix[80]] += (xx[Ix[20]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                do {
                  Hx(xx[Ix[35]].push(xx[Ix[40]] & Ix[11]), xx[Ix[40]] >>= Ix[3], xx[-Ix[80]] -= Ix[3])
                } while (xx[-Ix[80]] > Ix[20]);
                xx[Ix[20]] = -Ix[2]
              } return xx[Ix[20]] > -Ix[2] && xx[Ix[35]].push((xx[Ix[40]] | xx[Ix[20]] << xx[-Ix[80]]) & Ix[11]), vx(xx[Ix[35]])
        }(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
      }
      xx[Ix[12]] = Ix[3], cx(131) + Ix[63] in dx && function(...xx) {
        Hx(xx[Ix[12]] = Ix[1], xx[Ix[5]] = function(...px) {
          return Hx(px[Ix[12]] = Ix[23], px[Ix[5]] = {}), px[Ix[0]].length !== px[Ix[1]].length + px[Ix[2]].length ? Ix[74] : xx[Ix[2]](px[Ix[1]], px[Ix[2]], px[Ix[0]], Ix[1], Ix[1], Ix[1], px[Ix[5]])
        }, xx[Ix[2]] = function(px, gx, Zx, Px, Ux, bx, Fx) {
          var fx = Ix[74];
          return bx >= Zx.length ? Ix[108] : Fx["" + Px + Ux + bx] !== Ix[14] ? Fx["" + Px + Ux + bx] : (Zx[bx] === px[Px] && Zx[bx] === gx[Ux] ? fx = xx[Ix[2]](px, gx, Zx, Px + Ix[2], Ux, bx + Ix[2], Fx) || xx[Ix[2]](px, gx, Zx, Px, Ux + Ix[2], bx + Ix[2], Fx) : Zx[bx] === px[Px] ? fx = xx[Ix[2]](px, gx, Zx, Px + Ix[2], Ux, bx + Ix[2], Fx) : Zx[bx] === gx[Ux] && (fx = xx[Ix[2]](px, gx, Zx, Px, Ux + Ix[2], bx + Ix[2], Fx)), Fx["" + Px + Ux + bx] = fx, fx)
        }, console.log(xx[Ix[5]]))
      }();
      const gx = xx[Ix[1]][px(Ix[77])][px(133) + px(134) + px(135)](xx[Ix[2]]);
      xx[Ix[5]] = xx[Ix[1]][px(Ix[77])][px(Ix[97]) + px(137) + px(138) + px(139)](gx);
      const Zx = xx[Ix[5]] === Ix[84] ? xx[Ix[1]][px(Ix[77])][px(Ix[87]) + px(Ix[88]) + px(Ix[89]) + px(Ix[90])](xx[Ix[2]], px(Ix[81]) + px(Ix[82]) + px(Ix[83]) + Ix[57]) : xx[Ix[5]][px(Ix[81]) + px(Ix[82]) + px(Ix[83]) + Ix[57]],
        bx = xx[Ix[5]] === Ix[84] ? xx[Ix[1]][px(Ix[77])][px(147) + px(Ix[8]) + px(149)](xx[Ix[2]], px(Ix[85]) + px(Ix[86]) + px(Ix[37])) : xx[Ix[5]][px(Ix[85]) + px(Ix[86]) + px(Ix[37])];
      Hx(Px()[px(153)](Yx, Ix[1], Ix[1], xx[Ix[40]]), Px().aI(Yx, Yx, Px()[px(154)], xx[Ix[23]].heading), Px()[px(Ix[109])](Tx, xx[Ix[10]].TI), Tx[Ix[2]] = Ix[1]);
      const zx = xx[Ix[0]][px(156) + px(Ix[67])]();
      if (Hx(xx[Ix[5]] = xx[Ix[1]][px(Ix[77])][px(158) + px(159) + px(160) + "s"](gx), xx[Ix[36]] = xx[Ix[5]] === Ix[84] ? xx[Ix[1]][px(Ix[77])][px(Ix[87]) + px(Ix[88]) + px(Ix[89]) + px(Ix[90])](xx[Ix[2]], px(Ix[91]) + px(Ix[92])) : xx[Ix[5]][px(Ix[91]) + px(Ix[92])]), !zx && Px()[Ix[96]](Tx) && (xx[Ix[5]] === Ix[84] ? xx[Ix[1]][px(Ix[77])][px(Ix[87]) + px(Ix[88]) + px(Ix[89]) + px(Ix[90])](xx[Ix[2]], px(Ix[31]) + px(Ix[93]) + px(Ix[94]) + px(Ix[95])) : xx[Ix[5]][px(Ix[31]) + px(Ix[93]) + px(Ix[94]) + px(Ix[95])])) {
        function Nx(...xx) {
          for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[16]] = '9,&.}Qx$N^2AZ3cawt~r7/p?|eBJ8"0m[y!R)KTi#VzvCDn5@P*+glW`d_6(]SofUjhu%YO=EMF;1<GkqIs4HLX{>b:', xx[Ix[15]] = "" + (xx[Ix[1]] || ""), xx[Ix[23]] = xx[Ix[15]].length, xx[Ix[10]] = [], xx[Ix[40]] = Ix[1], xx[Ix[7]] = Ix[1], xx[Ix[20]] = -Ix[2]), xx[Ix[6]] = Ix[1]; xx[Ix[6]] < xx[Ix[23]]; xx[Ix[6]]++)
            if (xx[Ix[36]] = xx[Ix[16]].indexOf(xx[Ix[15]][xx[Ix[6]]]), xx[Ix[36]] !== -Ix[2])
              if (xx[Ix[20]] < Ix[1]) xx[Ix[20]] = xx[Ix[36]];
              else {
                Hx(xx[Ix[20]] += xx[Ix[36]] * Ix[24], xx[Ix[40]] |= xx[Ix[20]] << xx[Ix[7]], xx[Ix[7]] += (xx[Ix[20]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                do {
                  Hx(xx[Ix[10]].push(xx[Ix[40]] & Ix[11]), xx[Ix[40]] >>= Ix[3], xx[Ix[7]] -= Ix[3])
                } while (xx[Ix[7]] > Ix[20]);
                xx[Ix[20]] = -Ix[2]
              } return xx[Ix[20]] > -Ix[2] && xx[Ix[10]].push((xx[Ix[40]] | xx[Ix[20]] << xx[Ix[7]]) & Ix[11]), vx(xx[Ix[10]])
        }

        function lx(...xx) {
          return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = Nx(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
        }
        Hx(Cx(qx, Yx, Tx), Cx(hx, Tx, Yx), Px()[lx(167)](nx, Tx, hx));
        const Lx = Px()[lx(168)](Tx),
          Bx = Px()[lx(Ix[68])](Yx, Tx) / xx[Ix[40]] / Lx,
          ex = Math[lx(Ix[101])](Bx, Ix[1]) + Ix[2];
        if (xx[Ix[40]] * xx[Ix[40]] < Px()[Ix[96]](hx)) {
          function Xx(...xx) {
            for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[5]] = ',8H=Ra_LmN7XCT}OrsEKn.g<+Zf|qx49Vh)^3c!1$FBoA[WuQS(eJ`i6wl#;tU{DG~MdI?]52j*P&bYp:0>vk/z@y%"', xx[Ix[16]] = "" + (xx[Ix[1]] || ""), xx[Ix[15]] = xx[Ix[16]].length, xx[-Ix[97]] = [], xx[Ix[40]] = Ix[1], xx[Ix[34]] = Ix[1], xx[Ix[7]] = -Ix[2]), xx[Ix[98]] = Ix[1]; xx[Ix[98]] < xx[Ix[15]]; xx[Ix[98]]++)
              if (xx[Ix[6]] = xx[Ix[5]].indexOf(xx[Ix[16]][xx[Ix[98]]]), xx[Ix[6]] !== -Ix[2])
                if (xx[Ix[7]] < Ix[1]) xx[Ix[7]] = xx[Ix[6]];
                else {
                  Hx(xx[Ix[7]] += xx[Ix[6]] * Ix[24], xx[Ix[40]] |= xx[Ix[7]] << xx[Ix[34]], xx[Ix[34]] += (xx[Ix[7]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                  do {
                    Hx(xx[-Ix[97]].push(xx[Ix[40]] & Ix[11]), xx[Ix[40]] >>= Ix[3], xx[Ix[34]] -= Ix[3])
                  } while (xx[Ix[34]] > Ix[20]);
                  xx[Ix[7]] = -Ix[2]
                } return xx[Ix[7]] > -Ix[2] && xx[-Ix[97]].push((xx[Ix[40]] | xx[Ix[7]] << xx[Ix[34]]) & Ix[11]), vx(xx[-Ix[97]])
          }

          function yx(xx) {
            return typeof Fx[xx] === Ix[13] ? Fx[xx] = Xx(fx[xx]) : Fx[xx]
          }

          function Dx(...xx) {
            Hx(xx[Ix[12]] = Ix[1], xx[Ix[28]] = function(...xx) {
              for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[2]] = xx[Ix[1]].length, xx[Ix[0]] = [], xx[Ix[100]] = Ix[1]), xx[Ix[39]] = Ix[1]; xx[Ix[39]] < xx[Ix[2]]; xx[Ix[39]]++) xx[Ix[0]].push(xx[Ix[39]] !== Ix[1] && xx[Ix[1]][xx[Ix[39]]] > xx[Ix[1]][xx[Ix[39]] - Ix[2]] ? xx[Ix[0]][xx[Ix[39]] - Ix[2]] + Ix[2] : Ix[2]);
              for (xx[-Ix[99]] = xx[Ix[2]] - Ix[2]; xx[-Ix[99]] >= Ix[1]; xx[-Ix[99]]--) xx[-Ix[99]] !== xx[Ix[2]] - Ix[2] && xx[Ix[1]][xx[-Ix[99]]] > xx[Ix[1]][xx[-Ix[99]] + Ix[2]] && (xx[Ix[0]][xx[-Ix[99]]] = Math.max(xx[Ix[0]][xx[-Ix[99]]], xx[Ix[0]][xx[-Ix[99]] + Ix[2]] + Ix[2])), xx[Ix[100]] += xx[Ix[0]][xx[-Ix[99]]];
              return xx[Ix[100]]
            }, console.log(xx[Ix[28]]))
          }
          yx(171) in dx && Dx(), Px()[yx(Ix[32])](Yx, Yx, hx, ex)
        }
        Hx(xx[Ix[36]] = (0, Ux.w)(xx[Ix[36]], 1, Math[lx(Ix[101])](Ix[2], Math[lx(173)](Ix[1], -Bx, Ix[2] - Lx / xx[Ix[40]]))), Px()[lx(174)](Yx, Yx, nx))
      }
      const kx = ox;
      if (Hx(Px()[px(Ix[39])](kx, Yx, Tx), kx[Ix[2]] = Ix[1], xx[Ix[46]] = Px()[px(176)](kx)), !zx) {
        function Jx() {
          var xx = function(...xx) {
            Hx(xx[Ix[12]] = Ix[2], this.capacity = xx[Ix[1]], this.length = Ix[1], this.map = {}, this.head = Ix[84], this.tail = Ix[84])
          };
          Hx(xx.prototype.get = function(...xx) {
            var px;
            return Hx(xx[Ix[12]] = Ix[2], px = this.map[xx[Ix[1]]]), px ? (this.remove(px), this.insert(px.key, px.val), px.val) : -Ix[2]
          }, xx.prototype.put = function(...xx) {
            Hx(xx[Ix[12]] = Ix[0], this.map[xx[Ix[1]]] ? (this.remove(this.map[xx[Ix[1]]]), this.insert(xx[Ix[1]], xx[Ix[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(xx[Ix[1]], xx[Ix[2]])) : (this.insert(xx[Ix[1]], xx[Ix[2]]), this.length++))
          }, xx.prototype.remove = function(...xx) {
            Hx(xx[Ix[12]] = Ix[2], xx[-Ix[43]] = xx[Ix[1]].prev, xx[Ix[33]] = xx[Ix[1]].next), xx[Ix[33]] && (xx[Ix[33]].prev = xx[-Ix[43]]), xx[-Ix[43]] && (xx[-Ix[43]].next = xx[Ix[33]]), this.head === xx[Ix[1]] && (this.head = xx[Ix[33]]), this.tail === xx[Ix[1]] && (this.tail = xx[-Ix[43]]), delete this.map[xx[Ix[1]].key]
          }, xx.prototype.insert = function(...xx) {
            Hx(xx[Ix[12]] = Ix[0], xx[Ix[5]] = new List(xx[Ix[1]], xx[Ix[2]]), this.tail ? (this.tail.next = xx[Ix[5]], xx[Ix[5]].prev = this.tail, this.tail = xx[Ix[5]]) : (this.tail = xx[Ix[5]], this.head = xx[Ix[5]]), this.map[xx[Ix[1]]] = xx[Ix[5]])
          }, console.log(xx))
        }
        px(177) in dx && Jx(), xx[Ix[46]] *= xx[Ix[36]]
      }
      const sx = xx[Ix[18]][px(Ix[64]) + px(179) + px(180)],
        ax = sx ? Math[px(181)](sx, xx[Ix[46]]) : xx[Ix[46]];
      Px()[px(182) + px(183)](kx, kx);
      const wx = xx[Ix[20]] !== Ix[84] && void 0 !== xx[Ix[20]] ? xx[Ix[20]] : xx[Ix[18]][px(184) + px(Ix[105]) + px(186)];
      if (ax > Ix[1]) {
        function Qx(...xx) {
          for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[2]] = 'rQWqhsIjMPEinadOfgpDGVtRJH)/;^v"U*bz[T|leCBc}&2`wNSX4A,@um80!YK(~{Z1LF7o<5x>+$_?=:3y#%]96.k', xx[Ix[0]] = "" + (xx[Ix[1]] || ""), xx[Ix[15]] = xx[Ix[0]].length, xx[Ix[35]] = [], xx[Ix[40]] = Ix[1], xx[Ix[18]] = Ix[1], xx[Ix[20]] = -Ix[2]), xx[Ix[54]] = Ix[1]; xx[Ix[54]] < xx[Ix[15]]; xx[Ix[54]]++)
            if (xx[Ix[3]] = xx[Ix[2]].indexOf(xx[Ix[0]][xx[Ix[54]]]), xx[Ix[3]] !== -Ix[2])
              if (xx[Ix[20]] < Ix[1]) xx[Ix[20]] = xx[Ix[3]];
              else {
                Hx(xx[Ix[20]] += xx[Ix[3]] * Ix[24], xx[Ix[40]] |= xx[Ix[20]] << xx[Ix[18]], xx[Ix[18]] += (xx[Ix[20]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                do {
                  Hx(xx[Ix[35]].push(xx[Ix[40]] & Ix[11]), xx[Ix[40]] >>= Ix[3], xx[Ix[18]] -= Ix[3])
                } while (xx[Ix[18]] > Ix[20]);
                xx[Ix[20]] = -Ix[2]
              } return xx[Ix[20]] > -Ix[2] && xx[Ix[35]].push((xx[Ix[40]] | xx[Ix[20]] << xx[Ix[18]]) & Ix[11]), vx(xx[Ix[35]])
        }

        function Kx(...xx) {
          return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = Qx(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
        }
        let Wx = xx[Ix[0]][Kx(187) + Kx(188)] * wx;
        if (!zx) {
          function Ox(...xx) {
            for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[103]] = ';0u>v6(d_D"w^rl{K/[CJG:8iVpfk7}*B3QO<PtSg)x!sya1WZN.Rn2~$XMIF4Ae#q,5LH&?%`9Y|zmbocU]+@jEh=T', xx[-Ix[102]] = "" + (xx[Ix[1]] || ""), xx[Ix[15]] = xx[-Ix[102]].length, xx[Ix[10]] = [], xx[Ix[57]] = Ix[1], xx[Ix[34]] = Ix[1], xx[Ix[55]] = -Ix[2]), xx[Ix[3]] = Ix[1]; xx[Ix[3]] < xx[Ix[15]]; xx[Ix[3]]++)
              if (xx[Ix[6]] = xx[Ix[103]].indexOf(xx[-Ix[102]][xx[Ix[3]]]), xx[Ix[6]] !== -Ix[2])
                if (xx[Ix[55]] < Ix[1]) xx[Ix[55]] = xx[Ix[6]];
                else {
                  Hx(xx[Ix[55]] += xx[Ix[6]] * Ix[24], xx[Ix[57]] |= xx[Ix[55]] << xx[Ix[34]], xx[Ix[34]] += (xx[Ix[55]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                  do {
                    Hx(xx[Ix[10]].push(xx[Ix[57]] & Ix[11]), xx[Ix[57]] >>= Ix[3], xx[Ix[34]] -= Ix[3])
                  } while (xx[Ix[34]] > Ix[20]);
                  xx[Ix[55]] = -Ix[2]
                } return xx[Ix[55]] > -Ix[2] && xx[Ix[10]].push((xx[Ix[57]] | xx[Ix[55]] << xx[Ix[34]]) & Ix[11]), vx(xx[Ix[10]])
          }

          function Vx(...xx) {
            return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = Ox(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
          }

          function Mx() {
            function xx(...xx) {
              return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = function(...xx) {
                for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[2]] = 'gCWyAjQLHlEXkDBpUePoFndNRYhmiOGMaIsrbcSfTZ]J#~%uqVtKz,3;1!90_/:6?{(8>)@<v&=`x54w*$7+2[.^}"|', xx[Ix[0]] = "" + (xx[Ix[1]] || ""), xx[-Ix[104]] = xx[Ix[0]].length, xx[Ix[35]] = [], xx[Ix[107]] = Ix[1], xx[-Ix[105]] = Ix[1], xx[Ix[20]] = -Ix[2]), xx[-Ix[106]] = Ix[1]; xx[-Ix[106]] < xx[-Ix[104]]; xx[-Ix[106]]++)
                  if (xx[Ix[6]] = xx[Ix[2]].indexOf(xx[Ix[0]][xx[-Ix[106]]]), xx[Ix[6]] !== -Ix[2])
                    if (xx[Ix[20]] < Ix[1]) xx[Ix[20]] = xx[Ix[6]];
                    else {
                      Hx(xx[Ix[20]] += xx[Ix[6]] * Ix[24], xx[Ix[107]] |= xx[Ix[20]] << xx[-Ix[105]], xx[-Ix[105]] += (xx[Ix[20]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                      do {
                        Hx(xx[Ix[35]].push(xx[Ix[107]] & Ix[11]), xx[Ix[107]] >>= Ix[3], xx[-Ix[105]] -= Ix[3])
                      } while (xx[-Ix[105]] > Ix[20]);
                      xx[Ix[20]] = -Ix[2]
                    } return xx[Ix[20]] > -Ix[2] && xx[Ix[35]].push((xx[Ix[107]] | xx[Ix[20]] << xx[-Ix[105]]) & Ix[11]), vx(xx[Ix[35]])
              }(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
            }
            const px = require("path"),
              {
                version: gx
              } = require("../../package"),
              {
                version: Zx
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Px
              } = require("@redacted/components/package"),
              {
                sdkVersion: Ux
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), px.resolve(__dirname, xx(190) + xx(191) + "js")
          }
          Kx(189) + "v" in dx && Mx(), Wx *= xx[Ix[0]][Vx(Ix[59]) + Vx(193)]
        }
        let tx = xx[Ix[0]][Kx(Ix[55]) + Kx(Ix[70]) + "ss"] * ax;
        if (ax < .3) {
          function Gx(...xx) {
            Hx(xx[Ix[12]] = Ix[1], xx[Ix[5]] = function(...px) {
              return Hx(px[Ix[12]] = Ix[23], px[-Ix[50]] = {}), px[Ix[0]].length !== px[Ix[1]].length + px[Ix[2]].length ? Ix[74] : xx[Ix[99]](px[Ix[1]], px[Ix[2]], px[Ix[0]], Ix[1], Ix[1], Ix[1], px[-Ix[50]])
            }, xx[Ix[99]] = function(...px) {
              return Hx(px[Ix[12]] = Ix[20], px[Ix[5]] = Ix[74]), px[Ix[40]] >= px[Ix[0]].length ? Ix[108] : px[Ix[18]]["" + px[Ix[23]] + px[Ix[10]] + px[Ix[40]]] !== Ix[14] ? px[Ix[18]]["" + px[Ix[23]] + px[Ix[10]] + px[Ix[40]]] : (px[Ix[0]][px[Ix[40]]] === px[Ix[1]][px[Ix[23]]] && px[Ix[0]][px[Ix[40]]] === px[Ix[2]][px[Ix[10]]] ? px[Ix[5]] = xx[Ix[99]](px[Ix[1]], px[Ix[2]], px[Ix[0]], px[Ix[23]] + Ix[2], px[Ix[10]], px[Ix[40]] + Ix[2], px[Ix[18]]) || xx[Ix[99]](px[Ix[1]], px[Ix[2]], px[Ix[0]], px[Ix[23]], px[Ix[10]] + Ix[2], px[Ix[40]] + Ix[2], px[Ix[18]]) : px[Ix[0]][px[Ix[40]]] === px[Ix[1]][px[Ix[23]]] ? px[Ix[5]] = xx[Ix[99]](px[Ix[1]], px[Ix[2]], px[Ix[0]], px[Ix[23]] + Ix[2], px[Ix[10]], px[Ix[40]] + Ix[2], px[Ix[18]]) : px[Ix[0]][px[Ix[40]]] === px[Ix[2]][px[Ix[10]]] && (px[Ix[5]] = xx[Ix[99]](px[Ix[1]], px[Ix[2]], px[Ix[0]], px[Ix[23]], px[Ix[10]] + Ix[2], px[Ix[40]] + Ix[2], px[Ix[18]])), px[Ix[18]]["" + px[Ix[23]] + px[Ix[10]] + px[Ix[40]]] = px[Ix[5]], px[Ix[5]])
            }, console.log(xx[Ix[5]]))
          }
          Kx(196) + "p" in dx && Gx(), tx *= ax
        }
        if (Wx > tx) {
          function Sx(...xx) {
            for (Hx(xx[Ix[12]] = Ix[2], xx[Ix[5]] = 'c6)@_u{!9CUv/tw,pB>W}xY[:]Ty(&r~#?e=lmE<8$aK+|4I7z103`^%Gs2oZ;Mg*"5RXdJnP.NSAfhQViHDjLkOFqb', xx[Ix[0]] = "" + (xx[Ix[1]] || ""), xx[Ix[23]] = xx[Ix[0]].length, xx[Ix[35]] = [], xx[-Ix[109]] = Ix[1], xx[Ix[110]] = Ix[1], xx[Ix[7]] = -Ix[2]), xx[Ix[41]] = Ix[1]; xx[Ix[41]] < xx[Ix[23]]; xx[Ix[41]]++)
              if (xx[Ix[6]] = xx[Ix[5]].indexOf(xx[Ix[0]][xx[Ix[41]]]), xx[Ix[6]] !== -Ix[2])
                if (xx[Ix[7]] < Ix[1]) xx[Ix[7]] = xx[Ix[6]];
                else {
                  Hx(xx[Ix[7]] += xx[Ix[6]] * Ix[24], xx[-Ix[109]] |= xx[Ix[7]] << xx[Ix[110]], xx[Ix[110]] += (xx[Ix[7]] & Ix[25]) > Ix[26] ? Ix[27] : Ix[28]);
                  do {
                    Hx(xx[Ix[35]].push(xx[-Ix[109]] & Ix[11]), xx[-Ix[109]] >>= Ix[3], xx[Ix[110]] -= Ix[3])
                  } while (xx[Ix[110]] > Ix[20]);
                  xx[Ix[7]] = -Ix[2]
                } return xx[Ix[7]] > -Ix[2] && xx[Ix[35]].push((xx[-Ix[109]] | xx[Ix[7]] << xx[Ix[110]]) & Ix[11]), vx(xx[Ix[35]])
          }

          function ux(...xx) {
            return xx[Ix[12]] = Ix[2], typeof Fx[xx[Ix[1]]] === Ix[13] ? Fx[xx[Ix[1]]] = Sx(fx[xx[Ix[1]]]) : Fx[xx[Ix[1]]]
          }

          function ix(...xx) {
            xx[Ix[12]] = Ix[1]
          }
          ux(197) in dx && ix(), Wx = tx
        }
        Hx(Px()[Kx(198)](kx, kx, Wx), xx[Ix[10]][Kx(199) + Kx(200)](kx))
      }
      xx[Ix[10]][px(201) + Ix[111]] = xx[Ix[0]][px(202) + px(Ix[82]) + Ix[111]] * (zx ? Zx : bx)
    }
  },
  41266: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      f: () => Fx
    });
    var Zx = gx(41272),
      Px = gx(2355);
    const Ux = 2,
      bx = 1,
      Fx = {
        Qb: 1,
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

    function fx(xx, px, gx, Fx, fx, zx, kx) {
      if (fx.speed) return (0, Zx.b)(px, gx, Fx, fx, zx, kx, xx), void(fx.ticksToReachMaxIdleFriction = Ux);
      const sx = Fx.isOnGround(),
        ax = px.bloxd.getSyncedClientOptions(px.bloxd.getPlayerReader(gx)),
        wx = null === ax ? px.bloxd.getClientPredictedOption(gx, "groundFrictionScale") : ax.groundFrictionScale,
        Nx = null === ax ? px.bloxd.getClientPredictedOption(gx, "airFrictionScale") : ax.airFrictionScale,
        lx = sx ? wx : Nx,
        Ix = Math.max(bx, lx),
        cx = fx.ticksToReachMaxIdleFriction / Ux,
        vx = (0, Px.w)(Ix, lx, cx);
      zx.friction = xx.standingFriction * ((null === ax ? px.bloxd.getClientPredictedOption(gx, "airMomentumConservation") : ax.airMomentumConservation) ? vx : lx), fx.ticksToReachMaxIdleFriction > 0 && fx.ticksToReachMaxIdleFriction--
    }
  },
  41842: (xx, px, gx) => {
    gx.d(px, {
      A: () => Bx,
      E: () => Nx,
      c: () => dx,
      g: () => nx,
      i: () => hx,
      m: () => Tx,
      o: () => Cx,
      q: () => Ix,
      s: () => wx,
      w: () => lx,
      z: () => Hx
    });
    var Zx = gx(8539),
      Px = gx(40621),
      Ux = gx(11659),
      bx = gx(41259);
    const Fx = (0, Ux.j)("Water"),
      fx = (0, Ux.j)("Lava"),
      zx = (0, Ux.j)("Air"),
      kx = {
        physicsState: {
          type: Zx.s.CAR,
          tier: Zx.j.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      sx = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function ax(xx, px, gx) {
      return {
        meshItemName: `INTERNAL_MESH_${xx}`,
        physicsState: {
          type: Zx.s.CAR,
          tier: px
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
            icon: xx
          },
          ...gx
        }
      }
    }
    const wx = {
        Boat: {
          meshItemName: "INTERNAL_MESH_Boat",
          physicsState: {
            type: Zx.s.BOAT,
            tier: Zx.g.WOOD
          },
          validBlockIds: [Fx, fx],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        "Obsidian Boat": {
          meshItemName: "INTERNAL_MESH_Obsidian Boat",
          physicsState: {
            type: Zx.s.BOAT,
            tier: Zx.g.OBSIDIAN
          },
          validBlockIds: [Fx, fx],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Speedboat: {
          meshItemName: "INTERNAL_MESH_Speedboat",
          physicsState: {
            type: Zx.s.BOAT,
            tier: Zx.g.SPEED
          },
          validBlockIds: [Fx],
          meshSize: 1.2,
          placeSound: "splash1"
        },
        Hovercraft: {
          meshItemName: "INTERNAL_MESH_Hovercraft",
          physicsState: {
            type: Zx.s.HOVERCRAFT,
            tier: null
          },
          validBlockIds: "solidBlocksOrFluid",
          meshSize: 4,
          placeSound: null
        },
        "Yellow Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Yellow Kart"
        },
        "White Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_White Kart"
        },
        "Red Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Red Kart"
        },
        "Purple Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Purple Kart"
        },
        "Pink Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Pink Kart"
        },
        "Orange Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Orange Kart"
        },
        "Magenta Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Magenta Kart"
        },
        "Lime Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Lime Kart"
        },
        "Light Gray Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Light Gray Kart"
        },
        "Light Blue Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Light Blue Kart"
        },
        "Green Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Green Kart"
        },
        "Gray Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Gray Kart"
        },
        "Cyan Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Cyan Kart"
        },
        "Brown Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Brown Kart"
        },
        "Blue Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Blue Kart"
        },
        "Black Kart": {
          ...kx,
          meshItemName: "INTERNAL_MESH_Black Kart"
        },
        "Off Roader": {
          meshItemName: "INTERNAL_MESH_Off Roader",
          physicsState: {
            type: Zx.s.CAR,
            tier: Zx.j.OFF_ROADER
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
          ...sx,
          meshItemName: "INTERNAL_MESH_Gold Mining Drill",
          physicsState: {
            type: Zx.s.CAR,
            tier: Zx.j.GOLD_MINING_DRILL
          }
        },
        "Iron Mining Drill": {
          ...sx,
          meshItemName: "INTERNAL_MESH_Iron Mining Drill",
          physicsState: {
            type: Zx.s.CAR,
            tier: Zx.j.IRON_MINING_DRILL
          }
        },
        "Diamond Mining Drill": {
          ...sx,
          meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
          physicsState: {
            type: Zx.s.CAR,
            tier: Zx.j.DIAMOND_MINING_DRILL
          }
        },
        "Moonstone Mining Drill": {
          ...sx,
          meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
          physicsState: {
            type: Zx.s.CAR,
            tier: Zx.j.MOONSTONE_MINING_DRILL
          }
        },
        "Armored Car": {
          meshItemName: "INTERNAL_MESH_Armored Car",
          physicsState: {
            type: Zx.s.CAR,
            tier: Zx.j.ARMORED_CAR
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
            type: Zx.s.CAR,
            tier: Zx.j.CAR
          },
          validBlockIds: "solidBlocks",
          meshSize: 4,
          placeSound: null
        },
        "City Mini": ax("City Mini", Zx.j.CAR),
        "Muscle Car": ax("Muscle Car", Zx.j.CAR),
        "Police Car": ax("Police Car", Zx.j.CAR),
        "F1 Racer": ax("F1 Racer", Zx.j.KART),
        Truck: ax("Truck", Zx.j.ARMORED_CAR),
        "Monster Truck": ax("Monster Truck", Zx.j.OFF_ROADER),
        "Amphibious Buggy": {
          ...ax("Amphibious Buggy", Zx.j.OFF_ROADER, {
            Qb: .5,
            fluidDragVertical: 2,
            fluidDragHorizontal: .5,
            fluidSpeedMultiplier: .6,
            steering: {
              ...(0, bx.m)(Zx.s.CAR, Zx.j.OFF_ROADER).steering,
              gripInFluid: !0
            }
          }),
          validBlockIds: "solidBlocksOrFluid",
          parkedBodySize: {
            width: .5,
            height: 1.2
          }
        },
        Motorcycle: ax("Motorcycle", Zx.j.KART)
      },
      Nx = Object.values(wx).map((xx => xx.meshItemName));

    function lx(xx) {
      for (const px of Px.c)
        if (wx[px].meshItemName === xx) return px;
      return null
    }

    function Ix(xx, px) {
      const gx = xx.validBlockIds;
      if (Array.isArray(gx)) return gx.includes(px);
      if (px === zx) return !1;
      if ("solidBlocks" === gx) return !0 !== Ux.i[px].Jw;
      if ("solidBlocksOrFluid" === gx) return !0;
      throw new Error(`Unsupported validBlockIds for ${px}: ${JSON.stringify(gx)}`)
    }
    const cx = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      vx = {
        "Yellow Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.YELLOW
          }
        },
        "White Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.WHITE
          }
        },
        "Red Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.RED
          }
        },
        "Purple Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.PINK
          }
        },
        "Orange Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.GREEN
          }
        },
        "Gray Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.CYAN
          }
        },
        "Brown Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.BROWN
          }
        },
        "Blue Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.BLUE
          }
        },
        "Black Balloon": {
          ...cx,
          physicsState: {
            type: Zx.s.BALLOON,
            tier: Zx.e.BLACK
          }
        }
      };

    function dx(xx) {
      var px;
      return null === xx || void 0 === xx ? null : null !== (px = vx[xx]) && void 0 !== px ? px : null
    }
    const Yx = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      qx = {
        "Wood Hang Glider": {
          ...Yx,
          physicsState: {
            type: Zx.s.GLIDER,
            tier: Zx.n.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Yx,
          physicsState: {
            type: Zx.s.GLIDER,
            tier: Zx.n.IRON
          }
        },
        "Gold Hang Glider": {
          ...Yx,
          physicsState: {
            type: Zx.s.GLIDER,
            tier: Zx.n.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Yx,
          physicsState: {
            type: Zx.s.GLIDER,
            tier: Zx.n.DIAMOND
          }
        }
      };

    function hx(xx, px) {
      return null === xx ? `none:${px}` : `${xx.physicsState.type}:${xx.physicsState.tier}:${px}`
    }

    function nx(xx) {
      var px;
      return null === xx || void 0 === xx ? null : null !== (px = qx[xx]) && void 0 !== px ? px : null
    }
    const ox = new Set(Object.values(vx).map((xx => xx.physicsState.type))),
      Lx = new Set(Object.values(qx).map((xx => xx.physicsState.type)));

    function Tx(xx) {
      return ox.has(xx)
    }

    function Cx(xx) {
      return Lx.has(xx)
    }

    function Hx(xx) {
      return xx === Zx.s.DEFAULT || function(xx) {
        return ox.has(xx) || Lx.has(xx)
      }(xx)
    }

    function Bx(xx) {
      return !Hx(xx) && xx !== Zx.s.SLEEPING
    }
  },
  8539: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      g: () => Px,
      j: () => fx,
      n: () => Ux,
      q: () => zx,
      s: () => Zx,
      t: () => Fx
    });
    let Zx = function(xx) {
        return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
      }({}),
      Px = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
      }({}),
      Ux = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.IRON = 1] = "IRON", xx[xx.GOLD = 2] = "GOLD", xx[xx.DIAMOND = 3] = "DIAMOND", xx
      }({}),
      bx = function(xx) {
        return xx[xx.YELLOW = 0] = "YELLOW", xx[xx.WHITE = 1] = "WHITE", xx[xx.RED = 2] = "RED", xx[xx.PURPLE = 3] = "PURPLE", xx[xx.PINK = 4] = "PINK", xx[xx.ORANGE = 5] = "ORANGE", xx[xx.MAGENTA = 6] = "MAGENTA", xx[xx.LIME = 7] = "LIME", xx[xx.LIGHT_GRAY = 8] = "LIGHT_GRAY", xx[xx.LIGHT_BLUE = 9] = "LIGHT_BLUE", xx[xx.GREEN = 10] = "GREEN", xx[xx.GRAY = 11] = "GRAY", xx[xx.CYAN = 12] = "CYAN", xx[xx.BROWN = 13] = "BROWN", xx[xx.BLUE = 14] = "BLUE", xx[xx.BLACK = 15] = "BLACK", xx
      }({}),
      Fx = function(xx) {
        return xx[xx.ROTATION_1 = 0] = "ROTATION_1", xx[xx.ROTATION_2 = 1] = "ROTATION_2", xx[xx.ROTATION_3 = 2] = "ROTATION_3", xx[xx.ROTATION_4 = 3] = "ROTATION_4", xx
      }({}),
      fx = function(xx) {
        return xx[xx.KART = 0] = "KART", xx[xx.OFF_ROADER = 1] = "OFF_ROADER", xx[xx.CAR = 2] = "CAR", xx[xx.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", xx[xx.ARMORED_CAR = 4] = "ARMORED_CAR", xx[xx.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", xx[xx.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", xx[xx.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", xx
      }({});
    Zx.DEFAULT, Zx.BOAT, Px.SPEED, Zx.GLIDER, Ux.DIAMOND, Zx.BALLOON, bx.BLACK, Zx.SLEEPING, Fx.ROTATION_4, Zx.RIDING_MOB, Zx.CAR, fx.MOONSTONE_MINING_DRILL, Zx.HOVERCRAFT;
    let zx = function(xx) {
      return xx[xx.NORMAL = 0] = "NORMAL", xx[xx.GLIDING = 1] = "GLIDING", xx[xx.FLOATING = 2] = "FLOATING", xx
    }({})
  },
  41861: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => bx,
      g: () => Px,
      i: () => Fx
    });
    var Zx = gx(496);
    const Px = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...gx(748).t.map((xx => `${xx} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Zx.f, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      Ux = ["Obby RPG"];

    function bx(xx) {
      const px = xx.indexOf("|");
      return -1 === px ? {
        item: xx,
        clientPredictedThrower: null
      } : {
        item: xx.slice(0, px),
        clientPredictedThrower: xx.slice(px + 1)
      }
    }
    const Fx = [...Px, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);