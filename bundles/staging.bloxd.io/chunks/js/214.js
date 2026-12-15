export const id = 214;
export const ids = [214];
export const modules = {
  44955: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      f: () => uD,
      i: () => dD
    });
    var kD = FD(132);
    const sD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let UD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xD = sD;
    new Map, new Map, new Map;

    function dD(DD) {
      var JD;
      return null !== (JD = (0, kD.b)(UD, DD)) && void 0 !== JD ? JD : null
    }

    function uD(DD) {
      var JD;
      return null !== (JD = (0, kD.b)(xD, DD)) && void 0 !== JD ? JD : null
    }

    function pD(DD, JD) {
      const FD = DD[JD];
      return void 0 === FD || null === ("pet" === JD ? dD(FD) : uD(FD)) ? null : FD
    }
  },
  38585: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => sD
    });
    var kD = FD(18);

    function sD(DD, JD) {
      return DD && !JD
    }

    function UD() {
      return sD(kD.e.get("isTouchScreen"), kD.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  12156: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      f: () => xD,
      g: () => dD,
      k: () => uD
    });
    var kD = FD(22);
    const sD = "touchSprintChanged";
    let UD = !0;

    function xD() {
      return UD
    }

    function dD(DD) {
      DD !== UD && (UD = DD, kD.h.zj(sD, DD))
    }

    function uD(DD, JD) {
      return null !== DD && null !== JD && DD > JD
    }
  },
  45299: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      f: () => dD
    });
    var kD = FD(12711),
      sD = FD(12684),
      UD = FD(424),
      xD = FD(12740);
    const dD = {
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
      ...uD("White"),
      ...uD("Orange"),
      ...uD("Magenta"),
      ...uD("Light Blue"),
      ...uD("Yellow"),
      ...uD("Lime"),
      ...uD("Pink"),
      ...uD("Gray"),
      ...uD("Light Gray"),
      ...uD("Cyan"),
      ...uD("Purple"),
      ...uD("Blue"),
      ...uD("Brown"),
      ...uD("Green"),
      ...uD("Red"),
      ...uD("Black"),
      ...uD("Draugr"),
      ...uD("Skull"),
      ...uD("Rainbow"),
      ...pD("Sheep"),
      ...pD("Cow"),
      ...pD("Pig"),
      ...pD("Horse"),
      ...pD("Camel"),
      ...pD("Wolf"),
      ...pD("Deer"),
      ...pD("Wildcat"),
      ...zD("Radar"),
      ...zD("Inactive Radar"),
      ...zD("Active Radar"),
      ...jD("Magenta"),
      ...jD("Light Gray"),
      ...jD("Red"),
      ...jD("White"),
      ...jD("Orange"),
      ...jD("Light Blue"),
      ...jD("Yellow"),
      ...jD("Lime"),
      ...jD("Pink"),
      ...jD("Gray"),
      ...jD("Cyan"),
      ...jD("Purple"),
      ...jD("Blue"),
      ...jD("Brown"),
      ...jD("Green"),
      ...jD("Black"),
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
        const DD = "Lunite Auto Miner";
        return {
          [DD]: {
            positions: [{
              block: DD,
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
          [`${DD}|meta|rot2`]: {
            positions: [{
              block: `${DD}|meta|rot2`,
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
          [`${DD}|meta|rot3`]: {
            positions: [{
              block: `${DD}|meta|rot3`,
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
          [`${DD}|meta|rot4`]: {
            positions: [{
              block: `${DD}|meta|rot4`,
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
        const DD = {
            1: DD => ({
              x: 0,
              z: DD
            }),
            2: DD => ({
              x: DD,
              z: 0
            }),
            3: DD => ({
              x: 0,
              z: -DD
            }),
            4: DD => ({
              x: -DD,
              z: 0
            })
          },
          JD = {};
        for (let FD = 1; FD <= 4; FD++) {
          const sD = 1 === FD ? "" : `|meta|rot${FD}`;
          JD[`${kD.e[0].block}${sD}`] = {
            positions: kD.e.map((JD => {
              let {
                block: kD,
                y: UD,
                z: xD
              } = JD;
              return {
                block: `${kD}${sD}`,
                y: UD,
                ...DD[FD](xD)
              }
            }))
          }
        }
        return JD
      }(),
      ... function() {
        const DD = {};
        for (let JD = 1; JD <= kD.o; JD++) {
          const FD = (0, kD.Yb)(JD),
            sD = kD.q[JD - 1],
            UD = [{
              block: FD,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const DD of kD.k)
            for (let JD = 1; JD <= sD; JD++) {
              if ("southwest" === DD && 1 === JD) continue;
              const {
                x: FD,
                z: sD
              } = kD.n[DD];
              UD.push({
                block: (0, kD.Wb)(DD, JD),
                x: FD,
                y: JD - 1,
                z: sD
              })
            }
          DD[FD] = {
            positions: UD
          }
        }
        return DD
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
      ... function() {
        const DD = {};
        for (const JD in sD.h) {
          const {
            model: FD,
            meta: kD
          } = sD.h[JD];
          if ("door" === FD && !JD.includes("|") && !JD.startsWith("_") && JD === kD.rootName)
            for (let sD = 1; sD <= 4; sD++)
              for (const FD of [!1, !0]) {
                const kD = (0, xD.f)(JD, sD, FD);
                DD[kD] = {
                  positions: [{
                    block: kD,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, xD.f)(`_${JD} Top`, sD, FD),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return DD
      }(),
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

    function uD(DD) {
      return {
        [`${DD} Banner`]: {
          positions: [{
            block: `${DD} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${DD} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${DD} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${DD} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function pD(DD) {
      const JD = (0, UD.jc)(DD);
      return {
        [JD]: {
          positions: [{
            block: JD,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JD} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JD} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${JD} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${JD}|meta|rot2`]: {
          positions: [{
            block: `${JD}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JD} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JD} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${JD} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${JD}|meta|rot3`]: {
          positions: [{
            block: `${JD}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JD} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JD} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${JD} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${JD}|meta|rot4`]: {
          positions: [{
            block: `${JD}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${JD} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${JD} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${JD} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function zD(DD) {
      const JD = `_${DD} Back`,
        FD = `_${DD} Dish`;
      return {
        [DD]: {
          positions: [{
            block: DD,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: JD,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: FD,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${DD}|meta|rot2`]: {
          positions: [{
            block: `${DD}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${JD}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${FD}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${DD}|meta|rot3`]: {
          positions: [{
            block: `${DD}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${JD}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${FD}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${DD}|meta|rot4`]: {
          positions: [{
            block: `${DD}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${JD}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${FD}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function jD(DD) {
      const JD = `Small ${DD} Pod`;
      return {
        [JD]: {
          positions: [{
            block: JD,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${DD} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${DD} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const eD in dD) {
      for (const DD of dD[eD].positions)
        if (DD.id = sD.h[DD.block].id, eD === DD.block && (0 !== DD.x || 0 !== DD.y || 0 !== DD.z)) throw new Error(`Multiblock "${eD}" has main block "${DD.block}" at non-origin position (${DD.x}, ${DD.y}, ${DD.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      dD[sD.h[eD].id] = dD[eD]
    }
    const tD = {};
    for (const eD in dD)
      for (const {
          block: DD,
          x: JD,
          y: FD,
          z: kD
        }
        of dD[eD].positions) {
        const UD = {
          mainMultiblock: eD,
          compX: JD,
          compY: FD,
          compZ: kD
        };
        tD[DD] = UD, tD[sD.h[DD].id] = UD
      }
  },
  45434: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      d: () => dD
    });
    var kD = FD(12684),
      sD = FD(12730),
      UD = FD(12733);
    const xD = sD.k.map((DD => {
      let {
        dx: JD,
        dz: FD
      } = DD;
      return [JD, 0, FD]
    }));

    function dD(DD) {
      const JD = kD.h[DD];
      return !!JD && DD !== kD.d && !JD.model && !JD.st && !1 !== JD.solid && !JD.Cr
    }
    class uD {
      constructor(DD) {
        this.model = DD, this.reshapeOffsets = [...xD, [0, -1, 0]]
      }
      handles(DD) {
        const JD = kD.h[DD];
        return (null === JD || void 0 === JD ? void 0 : JD.model) === this.model && void 0 !== JD.attachedTop
      }
      affects(DD) {
        return this.handles(DD) || dD(DD) || (0, UD.w)(kD.h[DD])
      }
      shape(DD, JD, FD, xD, uD) {
        let pD = this.handles(DD(JD, FD + 1, xD)) ? sD.f : 0;
        return sD.k.forEach(((uD, zD) => {
          let {
            dx: jD,
            dz: tD
          } = uD;
          const eD = DD(JD + jD, FD, xD + tD);
          (this.handles(eD) || dD(eD) || function(DD, JD) {
            const FD = kD.h[DD];
            return (0, UD.w)(FD) && (0, UD.p)(FD.meta.rot) === (0 !== sD.k[JD].dx)
          }(eD, zD)) && (pD |= 1 << zD)
        })), (0, kD.i)((0, sD.g)(kD.h[uD].meta.rootName, pD))
      }
    }
  },
  45397: (DD, JD, FD) => {
    function kD(DD, JD) {
      var FD;
      JD || (JD = {});
      const kD = null !== (FD = JD.customAttributes) && void 0 !== FD ? FD : {};
      var sD, UD, xD;
      "Gun" === (null === DD || void 0 === DD ? void 0 : DD.type) && (kD.shotsLeft = null !== (sD = null !== (UD = kD.shotsLeft) && void 0 !== UD ? UD : null === (xD = kD.gunStats) || void 0 === xD ? void 0 : xD.clipSize) && void 0 !== sD ? sD : DD.clipSize);
      if (kD.enchantmentTier && (kD.enchantmentTier = kD.enchantmentTier.toString()), kD.enchantments)
        for (const jD in kD.enchantments) {
          const DD = kD.enchantments[jD];
          if ("number" !== typeof DD) {
            const JD = parseInt(DD);
            isNaN(JD) || JD < 0 ? kD.enchantments[jD] = void 0 : kD.enchantments[jD] = JD > 1e9 ? 1e9 : JD
          }
        }
      if (kD.enchantmentData)
        for (const jD in kD.enchantmentData) {
          const DD = kD.enchantmentData[jD];
          if (!DD) continue;
          if ("object" !== typeof DD) {
            kD.enchantmentData[jD] = void 0;
            continue
          }
          const JD = DD.icon,
            FD = DD.description;
          var dD, uD, pD, zD;
          if ("string" !== typeof JD) kD.enchantmentData[jD].icon = null !== (dD = null === JD || void 0 === JD || null === (uD = JD.toString) || void 0 === uD ? void 0 : uD.call(JD)) && void 0 !== dD ? dD : void 0;
          if ("string" !== typeof FD) kD.enchantmentData[jD].description = null !== (pD = null === FD || void 0 === FD || null === (zD = FD.toString) || void 0 === zD ? void 0 : zD.call(FD)) && void 0 !== pD ? pD : void 0
        }
      return JD.customAttributes = kD, JD
    }
    FD.d(JD, {
      b: () => kD
    })
  },
  45427: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => nD,
      e: () => uD,
      f: () => qD
    });
    var kD = FD(12684),
      sD = FD(12723),
      UD = FD(45434);
    const xD = (0, kD.i)("Noticeboard"),
      dD = (0, kD.i)("Standing Noticeboard|meta|rot4|lrud");

    function uD(DD) {
      return xD <= DD && DD <= dD
    }
    const pD = new Uint8Array(dD - xD + 1);
    for (let ID = xD; ID <= dD; ID++) pD[ID - xD] = (0, sD.p)(kD.h[ID].meta.metaStr);
    const zD = 64,
      jD = zD * zD,
      [tD, eD, yD, hD] = [0, 1, 2, 3];

    function rD(DD) {
      var JD, FD;
      return "string" === typeof(null === DD || void 0 === DD || null === (JD = DD.persisted) || void 0 === JD || null === (FD = JD.shared) || void 0 === FD ? void 0 : FD.text)
    }

    function GD(DD, JD) {
      let [FD, , kD] = JD;
      const [UD, , xD] = sD.u[DD][eD];
      return FD * UD + kD * xD
    }

    function BD(DD, JD, FD) {
      return FD[1] - JD[1] || GD(DD, JD) - GD(DD, FD)
    }

    function LD(DD, JD, FD, UD, dD) {
      var uD;
      let zD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD(JD[0], JD[1], JD[2]);
      if (!(pD[zD - xD] & 1 << FD)) return null;
      const [jD, tD, eD] = sD.u[dD][FD], yD = [JD[0] + jD, JD[1] + tD, JD[2] + eD], hD = DD(yD[0], yD[1], yD[2]), rD = null === (uD = kD.h[hD]) || void 0 === uD ? void 0 : uD.meta;
      return (null === rD || void 0 === rD ? void 0 : rD.rootId) === UD && rD.rot === dD && pD[hD - xD] & 1 << (1 ^ FD) ? yD : null
    }

    function SD(DD, JD, FD, UD) {
      const xD = DD(JD, FD, UD);
      if (!uD(xD)) return null;
      const {
        rootId: dD,
        rot: pD
      } = kD.h[xD].meta, jD = (JD, FD) => {
        let kD = JD,
          sD = 1;
        for (let UD = LD(DD, kD, FD, dD, pD); UD && sD < zD; UD = LD(DD, kD, FD, dD, pD)) kD = UD, sD++;
        return {
          end: kD,
          cells: sD
        }
      }, rD = jD(jD([JD, FD, UD], tD).end, yD).end, GD = jD(rD, eD).cells, [BD, , SD] = sD.u[pD][eD];
      let fD = 1;
      DD: for (; fD < zD; fD++)
        for (let JD = 0; JD < GD; JD++)
          if (!LD(DD, [rD[0] + BD * JD, rD[1] - fD + 1, rD[2] + SD * JD], hD, dD, pD)) break DD;
      return {
        anchor: rD,
        rootId: dD,
        rot: pD,
        width: GD,
        height: fD
      }
    }

    function fD(DD, JD) {
      for (const FD of function(DD) {
          let {
            anchor: JD,
            rot: FD,
            width: kD,
            height: UD
          } = DD;
          const [xD, , dD] = sD.u[FD][eD], uD = [];
          for (let sD = 0; sD < UD; sD++)
            for (let DD = 0; DD < kD; DD++) uD.push([JD[0] + xD * DD, JD[1] - sD, JD[2] + dD * DD]);
          return uD
        }(DD))
        if (rD(JD(FD[0], FD[1], FD[2]))) return FD;
      return null
    }

    function nD(DD, JD, FD, sD, UD) {
      const xD = DD(FD, sD, UD);
      if (!uD(xD)) return null;
      const {
        rootId: dD,
        rot: pD
      } = kD.h[xD].meta, zD = [
        [FD, sD, UD]
      ], tD = new Set([zD[0].join()]);
      let eD = zD[0],
        yD = null;
      for (let kD = 0; kD < zD.length; kD++) {
        const FD = zD[kD];
        if (BD(pD, FD, eD) < 0 && (eD = FD), rD(JD(FD[0], FD[1], FD[2]))) {
          const JD = SD(DD, FD[0], FD[1], FD[2]);
          (!yD || BD(pD, JD.anchor, yD.anchor) < 0) && (yD = JD)
        }
        for (let JD = 0; JD < 4 && zD.length < jD; JD++) {
          const kD = LD(DD, FD, JD, dD, pD);
          kD && !tD.has(kD.join()) && (tD.add(kD.join()), zD.push(kD))
        }
      }
      return yD ??= SD(DD, eD[0], eD[1], eD[2]), {
        cells: zD,
        topLeft: eD,
        rect: yD,
        textCell: fD(yD, JD)
      }
    }

    function qD(DD, JD, FD, xD, dD) {
      if (null !== FD && uD(FD)) {
        const {
          rootName: DD,
          rot: JD
        } = kD.h[FD].meta;
        if (sD.u[JD].some((DD => {
            let [JD, FD, kD] = DD;
            return JD === xD[0] && FD === xD[1] && kD === xD[2]
          }))) return {
          root: DD,
          rot: JD
        }
      }
      const [pD, zD] = sD.l[dD], jD = DD(JD[0] - pD, JD[1], JD[2] - zD);
      return {
        root: (0, UD.d)(jD) ? sD.z : sD.v,
        rot: dD
      }
    }
  },
  45419: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    const kD = {
      Op: 1,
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
    }
  },
  45415: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => oD,
      g: () => aD,
      k: () => ED,
      n: () => QD,
      r: () => ND
    });
    var kD = FD(9259),
      sD = FD(12684),
      UD = FD(45419),
      xD = FD(424);
    const dD = {
        Op: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(xD.Hc.map((DD => [DD, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(xD.Hc.map((DD => [DD, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      uD = {
        [kD.i.WOOD]: {},
        [kD.i.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [kD.i.SPEED]: {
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
      pD = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      zD = {
        Op: 2.5,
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
        steering: pD
      },
      jD = {
        ...pD,
        gripStrength: 5,
        turnRate: 2.2
      },
      tD = {
        Op: 3,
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
        steering: jD,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function eD(DD, JD) {
      return {
        ...tD,
        speedMultiplier: JD,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: DD
        },
        horizontalBounciness: 0,
        steering: {
          ...jD,
          turnRate: 1.65
        }
      }
    }
    const yD = {
      [kD.k.KART]: {},
      [kD.k.OFF_ROADER]: tD,
      [kD.k.CAR]: {
        Op: 2.75,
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
          ...pD,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((DD => [DD, .6])))
      },
      [kD.k.GOLD_MINING_DRILL]: eD("Gold Mining Drill", 5),
      [kD.k.IRON_MINING_DRILL]: eD("Iron Mining Drill", 4),
      [kD.k.DIAMOND_MINING_DRILL]: eD("Diamond Mining Drill", 6),
      [kD.k.MOONSTONE_MINING_DRILL]: eD("Moonstone Mining Drill", 7),
      [kD.k.ARMORED_CAR]: {
        Op: 4.5,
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
          ...pD,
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

    function hD(DD) {
      return {
        model: "cameraDirection",
        maxSpeed: DD,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const rD = {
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
          activeMovementType: kD.r.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: hD(13)
      },
      GD = {
        [kD.o.WOOD]: {},
        [kD.o.IRON]: {
          airborneMovement: hD(17)
        },
        [kD.o.GOLD]: {
          airborneMovement: hD(21)
        },
        [kD.o.DIAMOND]: {
          airborneMovement: hD(25)
        }
      },
      BD = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...SD("Red"),
        airborneMode: {
          activeMovementType: kD.r.FLOATING,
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
      LD = {
        [kD.e.YELLOW]: SD("Yellow"),
        [kD.e.WHITE]: SD("White"),
        [kD.e.RED]: SD("Red"),
        [kD.e.PURPLE]: SD("Purple"),
        [kD.e.PINK]: SD("Pink"),
        [kD.e.ORANGE]: SD("Orange"),
        [kD.e.MAGENTA]: SD("Magenta"),
        [kD.e.LIME]: SD("Lime"),
        [kD.e.LIGHT_GRAY]: SD("Light Gray"),
        [kD.e.LIGHT_BLUE]: SD("Light Blue"),
        [kD.e.GREEN]: SD("Green"),
        [kD.e.GRAY]: SD("Gray"),
        [kD.e.CYAN]: SD("Cyan"),
        [kD.e.BROWN]: SD("Brown"),
        [kD.e.BLUE]: SD("Blue"),
        [kD.e.BLACK]: SD("Black")
      };

    function SD(DD) {
      return {
        effect: {
          name: "Floating",
          icon: `${DD} Balloon`,
          duration: 16e3
        }
      }
    }
    const fD = {
      [kD.u.ROTATION_1]: {
        fixedHeading: 0
      },
      [kD.u.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [kD.u.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [kD.u.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var nD = function(DD) {
      return DD[DD.Unset = 0] = "Unset", DD[DD.Off = 1] = "Off", DD[DD.On = 2] = "On", DD
    }(nD || {});
    class qD {
      constructor(DD, JD) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...UD.d,
          ...DD
        };
        const FD = {};
        for (const UD in JD) {
          const DD = Number(UD);
          FD[DD] = {
            ...this.baseSettings,
            ...JD[DD]
          }
        }
        this.tierSettings = {
          ...FD
        };
        const kD = {},
          sD = {};
        for (const UD in this.baseSettings) {
          const DD = this.baseSettings[UD];
          if ("number" !== typeof DD) continue;
          let JD = DD,
            FD = DD;
          for (const kD in this.tierSettings) {
            const DD = this.tierSettings[kD][UD];
            "number" === typeof DD && (DD > FD && (FD = DD), DD < JD && (JD = DD))
          }
          kD[UD] = JD, sD[UD] = FD
        }
        this.minSettings = {
          ...kD
        }, this.maxSettings = {
          ...sD
        };
        const xD = this.buildTierLookups((DD => DD.speedMultiplierByBlock), ID),
          dD = this.buildTierLookups((DD => DD.canAutoStepByBlock), cD);
        this.baseBlockLookups = {
          speedMultiplier: xD.base,
          canAutoStep: dD.base
        };
        const uD = {};
        for (const UD in this.tierSettings) {
          const DD = Number(UD);
          uD[DD] = {
            speedMultiplier: xD.tiers[DD],
            canAutoStep: dD.tiers[DD]
          }
        }
        this.tierBlockLookups = uD
      }
      getAllSettingsForTier(DD) {
        return null === DD ? this.baseSettings : this.tierSettings[DD]
      }
      getBlockLookupsForTier(DD) {
        return null === DD ? this.baseBlockLookups : this.tierBlockLookups[DD]
      }
      getMinSetting(DD) {
        return this.minSettings[DD]
      }
      getMaxSetting(DD) {
        return this.maxSettings[DD]
      }
      buildTierLookups(DD, JD) {
        const FD = DD(this.baseSettings),
          kD = JD(FD),
          sD = {};
        for (const UD in this.tierSettings) {
          const xD = Number(UD),
            dD = DD(this.tierSettings[xD]);
          sD[xD] = dD === FD ? kD : JD(dD)
        }
        return {
          base: kD,
          tiers: sD
        }
      }
    }

    function ID(DD) {
      return (0, xD.Oc)(DD) ? null : (0, xD.ab)(sD.k, (JD => {
        var FD;
        return null !== (FD = DD[(0, sD.e)(JD)]) && void 0 !== FD ? FD : 1
      }), Float64Array)
    }

    function cD(DD) {
      return (0, xD.Oc)(DD) ? null : (0, xD.ab)(sD.k, (JD => {
        const FD = DD[(0, sD.e)(JD)];
        return void 0 === FD ? nD.Unset : FD ? nD.On : nD.Off
      }), Uint8Array)
    }
    const CD = {
      [kD.s.DEFAULT]: new qD(UD.d, {}),
      [kD.s.BOAT]: new qD(dD, uD),
      [kD.s.GLIDER]: new qD(rD, GD),
      [kD.s.BALLOON]: new qD(BD, LD),
      [kD.s.SLEEPING]: new qD({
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
      }, fD),
      [kD.s.RIDING_MOB]: new qD({
        Op: 1,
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
      [kD.s.CAR]: new qD(zD, yD),
      [kD.s.HOVERCRAFT]: new qD({
        Op: .5,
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
    const ZD = (0, sD.i)("Water"),
      VD = (0, sD.i)("Lava"),
      bD = (0, sD.i)("Air"),
      TD = (0, sD.i)("River Water"),
      iD = {
        physicsState: {
          type: kD.s.CAR,
          tier: kD.k.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      mD = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function KD(DD, JD, FD) {
      return {
        meshItemName: `INTERNAL_MESH_${DD}`,
        physicsState: {
          type: kD.s.CAR,
          tier: JD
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
            icon: DD
          },
          ...FD
        }
      }
    }
    const ED = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: kD.s.BOAT,
          tier: kD.i.WOOD
        },
        validBlockIds: [ZD, VD],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: kD.s.BOAT,
          tier: kD.i.OBSIDIAN
        },
        validBlockIds: [ZD, VD],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: kD.s.BOAT,
          tier: kD.i.SPEED
        },
        validBlockIds: [ZD],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: kD.s.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...iD,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: kD.s.CAR,
          tier: kD.k.OFF_ROADER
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
        ...mD,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: kD.s.CAR,
          tier: kD.k.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...mD,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: kD.s.CAR,
          tier: kD.k.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...mD,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: kD.s.CAR,
          tier: kD.k.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...mD,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: kD.s.CAR,
          tier: kD.k.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: kD.s.CAR,
          tier: kD.k.ARMORED_CAR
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
          type: kD.s.CAR,
          tier: kD.k.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": KD("City Mini", kD.k.CAR),
      "Muscle Car": KD("Muscle Car", kD.k.CAR),
      "Police Car": KD("Police Car", kD.k.CAR),
      "F1 Racer": KD("F1 Racer", kD.k.KART),
      Truck: KD("Truck", kD.k.ARMORED_CAR),
      "Monster Truck": KD("Monster Truck", kD.k.OFF_ROADER),
      "Amphibious Buggy": {
        ...KD("Amphibious Buggy", kD.k.OFF_ROADER, {
          Op: .5,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...(YD = kD.s.CAR, MD = kD.k.OFF_ROADER, CD[YD].getAllSettingsForTier(MD)).steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: KD("Motorcycle", kD.k.KART)
    };
    var YD, MD;
    const ND = Object.values(ED).map((DD => DD.meshItemName));

    function aD(DD, JD) {
      const FD = DD.validBlockIds;
      if (Array.isArray(FD)) return FD.includes(JD) || JD === TD && FD.includes(ZD);
      if (JD === bD) return !1;
      if ("solidBlocks" === FD) return !0 !== sD.h[JD].st;
      if ("solidBlocksOrFluid" === FD) return !0;
      throw new Error(`Unsupported validBlockIds for ${JD}: ${JSON.stringify(FD)}`)
    }
    const RD = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      HD = {
        "Yellow Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.YELLOW
          }
        },
        "White Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.WHITE
          }
        },
        "Red Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.RED
          }
        },
        "Purple Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.PINK
          }
        },
        "Orange Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.GREEN
          }
        },
        "Gray Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.CYAN
          }
        },
        "Brown Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.BROWN
          }
        },
        "Blue Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.BLUE
          }
        },
        "Black Balloon": {
          ...RD,
          physicsState: {
            type: kD.s.BALLOON,
            tier: kD.e.BLACK
          }
        }
      };

    function oD(DD) {
      var JD;
      return null === DD || void 0 === DD ? null : null !== (JD = HD[DD]) && void 0 !== JD ? JD : null
    }
    const gD = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      vD = {
        "Wood Hang Glider": {
          ...gD,
          physicsState: {
            type: kD.s.GLIDER,
            tier: kD.o.WOOD
          }
        },
        "Iron Hang Glider": {
          ...gD,
          physicsState: {
            type: kD.s.GLIDER,
            tier: kD.o.IRON
          }
        },
        "Gold Hang Glider": {
          ...gD,
          physicsState: {
            type: kD.s.GLIDER,
            tier: kD.o.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...gD,
          physicsState: {
            type: kD.s.GLIDER,
            tier: kD.o.DIAMOND
          }
        }
      };
    const PD = new Set(Object.values(HD).map((DD => DD.physicsState.type))),
      lD = new Set(Object.values(vD).map((DD => DD.physicsState.type)));

    function OD(DD) {
      return DD === kD.s.DEFAULT || function(DD) {
        return PD.has(DD) || lD.has(DD)
      }(DD)
    }

    function QD(DD) {
      return !OD(DD) && DD !== kD.s.SLEEPING
    }
  },
  45439: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      h: () => xD,
      k: () => sD,
      o: () => dD
    });
    var kD = FD(430);
    const sD = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...FD(719).n.map((DD => `${DD} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...kD.i, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      UD = ["Obby RPG"];

    function xD(DD) {
      const JD = DD.indexOf("|");
      return -1 === JD ? {
        item: DD,
        clientPredictedThrower: null
      } : {
        item: DD.slice(0, JD),
        clientPredictedThrower: DD.slice(JD + 1)
      }
    }
    const dD = [...sD, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);