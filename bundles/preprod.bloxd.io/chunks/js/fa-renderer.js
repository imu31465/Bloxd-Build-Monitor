/*! For license information please see wnn0nb.fa-renderer.1af3f2b4.chunk.js.LICENSE.txt */
export const id = 43;
export const ids = [43];
export const modules = {
  10429: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      FontAwesomeIcon: () => je
    });
    var Me = Ne(10422),
      qe = Ne(8068),
      ye = Ne.n(qe),
      Ye = Ne(64);

    function te(ee, Pe) {
      (null == Pe || Pe > ee.length) && (Pe = ee.length);
      for (var Ne = 0, Me = Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
      return Me
    }

    function le(ee, Pe, Ne) {
      return (Pe = function(ee) {
        var Pe = function(ee, Pe) {
          if ("object" != typeof ee || !ee) return ee;
          var Ne = ee[Symbol.toPrimitive];
          if (void 0 !== Ne) {
            var Me = Ne.call(ee, Pe || "default");
            if ("object" != typeof Me) return Me;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Pe ? String : Number)(ee)
        }(ee, "string");
        return "symbol" == typeof Pe ? Pe : Pe + ""
      }(Pe)) in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }

    function se(ee, Pe) {
      var Ne = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Me = Object.getOwnPropertySymbols(ee);
        Pe && (Me = Me.filter((function(Pe) {
          return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
        }))), Ne.push.apply(Ne, Me)
      }
      return Ne
    }

    function Qe(ee) {
      for (var Pe = 1; Pe < arguments.length; Pe++) {
        var Ne = null != arguments[Pe] ? arguments[Pe] : {};
        Pe % 2 ? se(Object(Ne), !0).forEach((function(Pe) {
          le(ee, Pe, Ne[Pe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : se(Object(Ne)).forEach((function(Pe) {
          Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
        }))
      }
      return ee
    }

    function xe(ee, Pe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Pe) {
        var Ne = null == ee ? null : "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null != Ne) {
          var Me, qe, ye, Ye, te = [],
            le = !0,
            se = !1;
          try {
            if (ye = (Ne = Ne.call(ee)).next, 0 === Pe) {
              if (Object(Ne) !== Ne) return;
              le = !1
            } else
              for (; !(le = (Me = ye.call(Ne)).done) && (te.push(Me.value), te.length !== Pe); le = !0);
          } catch (ee) {
            se = !0, qe = ee
          } finally {
            try {
              if (!le && null != Ne.return && (Ye = Ne.return(), Object(Ye) !== Ye)) return
            } finally {
              if (se) throw qe
            }
          }
          return te
        }
      }(ee, Pe) || me(ee, Pe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Re(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return te(ee)
      }(ee) || function(ee) {
        if ("undefined" != typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || me(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Le(ee) {
      return Le = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, Le(ee)
    }

    function me(ee, Pe) {
      if (ee) {
        if ("string" == typeof ee) return te(ee, Pe);
        var Ne = {}.toString.call(ee).slice(8, -1);
        return "Object" === Ne && ee.constructor && (Ne = ee.constructor.name), "Map" === Ne || "Set" === Ne ? Array.from(ee) : "Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne) ? te(ee, Pe) : void 0
      }
    }
    var he;
    try {
      var ue = Ne(10431);
      he = ue.version
    } catch (ze) {
      he = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function He(ee) {
      var Pe = ee.beat,
        Ne = ee.fade,
        Me = ee.beatFade,
        qe = ee.bounce,
        ye = ee.shake,
        Ye = ee.flash,
        te = ee.spin,
        se = ee.spinPulse,
        Qe = ee.spinReverse,
        Re = ee.pulse,
        Le = ee.fixedWidth,
        me = ee.inverse,
        ue = ee.border,
        He = ee.listItem,
        Xe = ee.flip,
        de = ee.size,
        Ve = ee.rotation,
        Fe = ee.pull,
        Se = ee.swapOpacity,
        Ze = ee.rotateBy,
        je = ee.widthAuto,
        Ke = function(ee, Pe) {
          for (var Ne = xe(ee.split("-"), 2), Me = Ne[0], qe = Ne[1], ye = xe(Pe.split("-"), 2), Ye = ye[0], te = ye[1], le = Me.split("."), se = Ye.split("."), Qe = 0; Qe < Math.max(le.length, se.length); Qe++) {
            var Re = le[Qe] || "0",
              Le = se[Qe] || "0",
              me = parseInt(Re, 10),
              he = parseInt(Le, 10);
            if (me !== he) return me > he
          }
          for (var ue = 0; ue < Math.max(le.length, se.length); ue++) {
            var He = le[ue] || "0",
              Xe = se[ue] || "0";
            if (He !== Xe && He.length !== Xe.length) return He.length < Xe.length
          }
          return !(qe && !te)
        }(he, "7.0.0"),
        ze = le(le(le(le(le(le({
          "fa-beat": Pe,
          "fa-fade": Ne,
          "fa-beat-fade": Me,
          "fa-bounce": qe,
          "fa-shake": ye,
          "fa-flash": Ye,
          "fa-spin": te,
          "fa-spin-reverse": Qe,
          "fa-spin-pulse": se,
          "fa-pulse": Re,
          "fa-fw": Le,
          "fa-inverse": me,
          "fa-border": ue,
          "fa-li": He,
          "fa-flip": !0 === Xe,
          "fa-flip-horizontal": "horizontal" === Xe || "both" === Xe,
          "fa-flip-vertical": "vertical" === Xe || "both" === Xe
        }, "fa-".concat(de), "undefined" !== typeof de && null !== de), "fa-rotate-".concat(Ve), "undefined" !== typeof Ve && null !== Ve && 0 !== Ve), "fa-pull-".concat(Fe), "undefined" !== typeof Fe && null !== Fe), "fa-swap-opacity", Se), "fa-rotate-by", Ke && Ze), "fa-width-auto", Ke && je);
      return Object.keys(ze).map((function(ee) {
        return ze[ee] ? ee : null
      })).filter((function(ee) {
        return ee
      }))
    }

    function Xe(ee) {
      return Pe = ee, (Pe -= 0) === Pe ? ee : (ee = ee.replace(/[\-_\s]+(.)?/g, (function(ee, Pe) {
        return Pe ? Pe.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ee.substr(1);
      var Pe
    }
    var de = ["style"];
    var Ve = !1;
    try {
      Ve = !0
    } catch (ze) {}

    function Fe(ee) {
      return ee && "object" === Le(ee) && ee.prefix && ee.iconName && ee.icon ? ee : Me.parse.icon ? Me.parse.icon(ee) : null === ee ? null : ee && "object" === Le(ee) && ee.prefix && ee.iconName ? ee : Array.isArray(ee) && 2 === ee.length ? {
        prefix: ee[0],
        iconName: ee[1]
      } : "string" === typeof ee ? {
        prefix: "fas",
        iconName: ee
      } : void 0
    }

    function Se(ee, Pe) {
      return Array.isArray(Pe) && Pe.length > 0 || !Array.isArray(Pe) && Pe ? le({}, ee, Pe) : {}
    }
    var Ze = {
        border: !1,
        className: "",
        mask: null,
        maskId: null,
        fixedWidth: !1,
        inverse: !1,
        flip: !1,
        icon: null,
        listItem: !1,
        pull: null,
        pulse: !1,
        rotation: null,
        rotateBy: !1,
        size: null,
        spin: !1,
        spinPulse: !1,
        spinReverse: !1,
        beat: !1,
        fade: !1,
        beatFade: !1,
        bounce: !1,
        shake: !1,
        symbol: !1,
        title: "",
        titleId: null,
        transform: null,
        swapOpacity: !1,
        widthAuto: !1
      },
      je = Ye.forwardRef((function(ee, Pe) {
        var Ne = Qe(Qe({}, Ze), ee),
          qe = Ne.icon,
          ye = Ne.mask,
          Ye = Ne.symbol,
          te = Ne.className,
          le = Ne.title,
          se = Ne.titleId,
          xe = Ne.maskId,
          Le = Fe(qe),
          me = Se("classes", [].concat(Re(He(Ne)), Re((te || "").split(" ")))),
          he = Se("transform", "string" === typeof Ne.transform ? Me.parse.transform(Ne.transform) : Ne.transform),
          ue = Se("mask", Fe(ye)),
          Xe = (0, Me.icon)(Le, Qe(Qe(Qe(Qe({}, me), he), ue), {}, {
            symbol: Ye,
            title: le,
            titleId: se,
            maskId: xe
          }));
        if (!Xe) return function() {
          var ee;
          !Ve && console && "function" === typeof console.error && (ee = console).error.apply(ee, arguments)
        }("Could not find icon", Le), null;
        var de = Xe.abstract,
          je = {
            ref: Pe
          };
        return Object.keys(Ne).forEach((function(ee) {
          Ze.hasOwnProperty(ee) || (je[ee] = Ne[ee])
        })), Ke(de[0], je)
      }));
    je.displayName = "FontAwesomeIcon", je.propTypes = {
      beat: ye().bool,
      border: ye().bool,
      beatFade: ye().bool,
      bounce: ye().bool,
      className: ye().string,
      fade: ye().bool,
      flash: ye().bool,
      mask: ye().oneOfType([ye().object, ye().array, ye().string]),
      maskId: ye().string,
      fixedWidth: ye().bool,
      inverse: ye().bool,
      flip: ye().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: ye().oneOfType([ye().object, ye().array, ye().string]),
      listItem: ye().bool,
      pull: ye().oneOf(["right", "left"]),
      pulse: ye().bool,
      rotation: ye().oneOf([0, 90, 180, 270]),
      rotateBy: ye().bool,
      shake: ye().bool,
      size: ye().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: ye().bool,
      spinPulse: ye().bool,
      spinReverse: ye().bool,
      symbol: ye().oneOfType([ye().bool, ye().string]),
      title: ye().string,
      titleId: ye().string,
      transform: ye().oneOfType([ye().string, ye().object]),
      swapOpacity: ye().bool,
      widthAuto: ye().bool
    };
    var Ke = function ee(Pe, Ne) {
      var Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Ne) return Ne;
      var qe = (Ne.children || []).map((function(Ne) {
          return ee(Pe, Ne)
        })),
        ye = Object.keys(Ne.attributes || {}).reduce((function(ee, Pe) {
          var Me = Ne.attributes[Pe];
          switch (Pe) {
            case "class":
              ee.attrs.className = Me, delete Ne.attributes.class;
              break;
            case "style":
              ee.attrs.style = Me.split(";").map((function(ee) {
                return ee.trim()
              })).filter((function(ee) {
                return ee
              })).reduce((function(ee, Pe) {
                var Ne, Me = Pe.indexOf(":"),
                  qe = Xe(Pe.slice(0, Me)),
                  ye = Pe.slice(Me + 1).trim();
                return qe.startsWith("webkit") ? ee[(Ne = qe, Ne.charAt(0).toUpperCase() + Ne.slice(1))] = ye : ee[qe] = ye, ee
              }), {});
              break;
            default:
              0 === Pe.indexOf("aria-") || 0 === Pe.indexOf("data-") ? ee.attrs[Pe.toLowerCase()] = Me : ee.attrs[Xe(Pe)] = Me
          }
          return ee
        }), {
          attrs: {}
        }),
        Ye = Me.style,
        te = void 0 === Ye ? {} : Ye,
        le = function(ee, Pe) {
          if (null == ee) return {};
          var Ne, Me, qe = function(ee, Pe) {
            if (null == ee) return {};
            var Ne = {};
            for (var Me in ee)
              if ({}.hasOwnProperty.call(ee, Me)) {
                if (-1 !== Pe.indexOf(Me)) continue;
                Ne[Me] = ee[Me]
              } return Ne
          }(ee, Pe);
          if (Object.getOwnPropertySymbols) {
            var ye = Object.getOwnPropertySymbols(ee);
            for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], -1 === Pe.indexOf(Ne) && {}.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
          }
          return qe
        }(Me, de);
      return ye.attrs.style = Qe(Qe({}, ye.attrs.style), te), Pe.apply(void 0, [Ne.tag, Qe(Qe({}, ye.attrs), le)].concat(Re(qe)))
    }.bind(null, Ye.createElement)
  },
  8075: (ee, Pe, Ne) => {
    var Me = Ne(8081);

    function qe() {}

    function ye() {}
    ye.resetWarningCache = qe, ee.exports = function() {
      function ee(ee, Pe, Ne, qe, ye, Ye) {
        if (Ye !== Me) {
          var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw te.name = "Invariant Violation", te
        }
      }

      function Pe() {
        return ee
      }
      ee.isRequired = ee;
      var Ne = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Pe,
        element: ee,
        elementType: ee,
        instanceOf: Pe,
        node: ee,
        objectOf: Pe,
        oneOf: Pe,
        oneOfType: Pe,
        shape: Pe,
        exact: Pe,
        checkPropTypes: ye,
        resetWarningCache: qe
      };
      return Ne.PropTypes = Ne, Ne
    }
  },
  8068: (ee, Pe, Ne) => {
    ee.exports = Ne(8075)()
  },
  8081: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10422: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      (null == Pe || Pe > ee.length) && (Pe = ee.length);
      for (var Ne = 0, Me = Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
      return Me
    }

    function qe(ee, Pe) {
      for (var Ne = 0; Ne < Pe.length; Ne++) {
        var Me = Pe[Ne];
        Me.enumerable = Me.enumerable || !1, Me.configurable = !0, "value" in Me && (Me.writable = !0), Object.defineProperty(ee, xe(Me.key), Me)
      }
    }

    function ye(ee, Pe) {
      var Ne = "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
      if (!Ne) {
        if (Array.isArray(ee) || (Ne = Le(ee)) || Pe && ee && "number" == typeof ee.length) {
          Ne && (ee = Ne);
          var Me = 0,
            qe = function() {};
          return {
            s: qe,
            n: function() {
              return Me >= ee.length ? {
                done: !0
              } : {
                done: !1,
                value: ee[Me++]
              }
            },
            e: function(ee) {
              throw ee
            },
            f: qe
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var ye, Ye = !0,
        te = !1;
      return {
        s: function() {
          Ne = Ne.call(ee)
        },
        n: function() {
          var ee = Ne.next();
          return Ye = ee.done, ee
        },
        e: function(ee) {
          te = !0, ye = ee
        },
        f: function() {
          try {
            Ye || null == Ne.return || Ne.return()
          } finally {
            if (te) throw ye
          }
        }
      }
    }

    function Ye(ee, Pe, Ne) {
      return (Pe = xe(Pe)) in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }

    function te(ee, Pe) {
      var Ne = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Me = Object.getOwnPropertySymbols(ee);
        Pe && (Me = Me.filter((function(Pe) {
          return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
        }))), Ne.push.apply(Ne, Me)
      }
      return Ne
    }

    function le(ee) {
      for (var Pe = 1; Pe < arguments.length; Pe++) {
        var Ne = null != arguments[Pe] ? arguments[Pe] : {};
        Pe % 2 ? te(Object(Ne), !0).forEach((function(Pe) {
          Ye(ee, Pe, Ne[Pe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : te(Object(Ne)).forEach((function(Pe) {
          Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
        }))
      }
      return ee
    }

    function se(ee, Pe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Pe) {
        var Ne = null == ee ? null : "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null != Ne) {
          var Me, qe, ye, Ye, te = [],
            le = !0,
            se = !1;
          try {
            if (ye = (Ne = Ne.call(ee)).next, 0 === Pe) {
              if (Object(Ne) !== Ne) return;
              le = !1
            } else
              for (; !(le = (Me = ye.call(Ne)).done) && (te.push(Me.value), te.length !== Pe); le = !0);
          } catch (ee) {
            se = !0, qe = ee
          } finally {
            try {
              if (!le && null != Ne.return && (Ye = Ne.return(), Object(Ye) !== Ye)) return
            } finally {
              if (se) throw qe
            }
          }
          return te
        }
      }(ee, Pe) || Le(ee, Pe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qe(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return Me(ee)
      }(ee) || function(ee) {
        if ("undefined" != typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || Le(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xe(ee) {
      var Pe = function(ee, Pe) {
        if ("object" != typeof ee || !ee) return ee;
        var Ne = ee[Symbol.toPrimitive];
        if (void 0 !== Ne) {
          var Me = Ne.call(ee, Pe || "default");
          if ("object" != typeof Me) return Me;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pe ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == typeof Pe ? Pe : Pe + ""
    }

    function Re(ee) {
      return Re = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, Re(ee)
    }

    function Le(ee, Pe) {
      if (ee) {
        if ("string" == typeof ee) return Me(ee, Pe);
        var Ne = {}.toString.call(ee).slice(8, -1);
        return "Object" === Ne && ee.constructor && (Ne = ee.constructor.name), "Map" === Ne || "Set" === Ne ? Array.from(ee) : "Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne) ? Me(ee, Pe) : void 0
      }
    }
    Ne.r(Pe), Ne.d(Pe, {
      api: () => ON,
      config: () => Nq,
      counter: () => xq,
      dom: () => qq,
      findIconDefinition: () => Yq,
      icon: () => lq,
      layer: () => sq,
      library: () => Mq,
      noAuto: () => Pq,
      parse: () => yq,
      text: () => Qq,
      toHtml: () => tq
    });
    var me = function() {},
      he = {},
      ue = {},
      He = null,
      Xe = {
        mark: me,
        measure: me
      };
    try {
      "undefined" !== typeof window && (he = window), "undefined" !== typeof document && (ue = document), "undefined" !== typeof MutationObserver && (He = MutationObserver), "undefined" !== typeof performance && (Xe = performance)
    } catch (re) {}
    var de, Ve, Fe = (he.navigator || {}).userAgent,
      Se = void 0 === Fe ? "" : Fe,
      Ze = he,
      je = ue,
      Ke = He,
      ze = Xe,
      We = (Ze.document, !!je.documentElement && !!je.head && "function" === typeof je.addEventListener && "function" === typeof je.createElement),
      ke = ~Se.indexOf("MSIE") || ~Se.indexOf("Trident/"),
      De = {
        classic: {
          fa: "solid",
          fas: "solid",
          "fa-solid": "solid",
          far: "regular",
          "fa-regular": "regular",
          fal: "light",
          "fa-light": "light",
          fat: "thin",
          "fa-thin": "thin",
          fab: "brands",
          "fa-brands": "brands"
        },
        duotone: {
          fa: "solid",
          fad: "solid",
          "fa-solid": "solid",
          "fa-duotone": "solid",
          fadr: "regular",
          "fa-regular": "regular",
          fadl: "light",
          "fa-light": "light",
          fadt: "thin",
          "fa-thin": "thin"
        },
        sharp: {
          fa: "solid",
          fass: "solid",
          "fa-solid": "solid",
          fasr: "regular",
          "fa-regular": "regular",
          fasl: "light",
          "fa-light": "light",
          fast: "thin",
          "fa-thin": "thin"
        },
        "sharp-duotone": {
          fa: "solid",
          fasds: "solid",
          "fa-solid": "solid",
          fasdr: "regular",
          "fa-regular": "regular",
          fasdl: "light",
          "fa-light": "light",
          fasdt: "thin",
          "fa-thin": "thin"
        },
        slab: {
          "fa-regular": "regular",
          faslr: "regular"
        },
        "slab-press": {
          "fa-regular": "regular",
          faslpr: "regular"
        },
        thumbprint: {
          "fa-light": "light",
          fatl: "light"
        },
        whiteboard: {
          "fa-semibold": "semibold",
          fawsb: "semibold"
        },
        notdog: {
          "fa-solid": "solid",
          fans: "solid"
        },
        "notdog-duo": {
          "fa-solid": "solid",
          fands: "solid"
        },
        etch: {
          "fa-solid": "solid",
          faes: "solid"
        },
        graphite: {
          "fa-thin": "thin",
          fagt: "thin"
        },
        jelly: {
          "fa-regular": "regular",
          fajr: "regular"
        },
        "jelly-fill": {
          "fa-regular": "regular",
          fajfr: "regular"
        },
        "jelly-duo": {
          "fa-regular": "regular",
          fajdr: "regular"
        },
        chisel: {
          "fa-regular": "regular",
          facr: "regular"
        },
        utility: {
          "fa-semibold": "semibold",
          fausb: "semibold"
        },
        "utility-duo": {
          "fa-semibold": "semibold",
          faudsb: "semibold"
        },
        "utility-fill": {
          "fa-semibold": "semibold",
          faufsb: "semibold"
        }
      },
      Je = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      ve = "classic",
      pe = "duotone",
      Ae = "sharp",
      ne = "sharp-duotone",
      Ue = "chisel",
      we = "etch",
      Ee = "graphite",
      Te = "jelly",
      oe = "jelly-duo",
      ge = "jelly-fill",
      Ge = "notdog",
      re = "notdog-duo",
      Be = "slab",
      Ce = "slab-press",
      fe = "thumbprint",
      Ie = "utility",
      ie = "utility-duo",
      Oe = "utility-fill",
      ce = "whiteboard",
      ae = [ve, pe, Ae, ne, Ue, we, Ee, Te, oe, ge, Ge, re, Be, Ce, fe, Ie, ie, Oe, ce],
      be = (Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(de = {}, ve, "Classic"), pe, "Duotone"), Ae, "Sharp"), ne, "Sharp Duotone"), Ue, "Chisel"), we, "Etch"), Ee, "Graphite"), Te, "Jelly"), oe, "Jelly Duo"), ge, "Jelly Fill"), Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(de, Ge, "Notdog"), re, "Notdog Duo"), Be, "Slab"), Ce, "Slab Press"), fe, "Thumbprint"), Ie, "Utility"), ie, "Utility Duo"), Oe, "Utility Fill"), ce, "Whiteboard"), new Map([
        ["classic", {
          defaultShortPrefixId: "fas",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin", "brands"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["duotone", {
          defaultShortPrefixId: "fad",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp", {
          defaultShortPrefixId: "fass",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["sharp-duotone", {
          defaultShortPrefixId: "fasds",
          defaultStyleId: "solid",
          styleIds: ["solid", "regular", "light", "thin"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["chisel", {
          defaultShortPrefixId: "facr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["etch", {
          defaultShortPrefixId: "faes",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["graphite", {
          defaultShortPrefixId: "fagt",
          defaultStyleId: "thin",
          styleIds: ["thin"],
          futureStyleIds: [],
          defaultFontWeight: 100
        }],
        ["jelly", {
          defaultShortPrefixId: "fajr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-duo", {
          defaultShortPrefixId: "fajdr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["jelly-fill", {
          defaultShortPrefixId: "fajfr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["notdog", {
          defaultShortPrefixId: "fans",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["notdog-duo", {
          defaultShortPrefixId: "fands",
          defaultStyleId: "solid",
          styleIds: ["solid"],
          futureStyleIds: [],
          defaultFontWeight: 900
        }],
        ["slab", {
          defaultShortPrefixId: "faslr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["slab-press", {
          defaultShortPrefixId: "faslpr",
          defaultStyleId: "regular",
          styleIds: ["regular"],
          futureStyleIds: [],
          defaultFontWeight: 400
        }],
        ["thumbprint", {
          defaultShortPrefixId: "fatl",
          defaultStyleId: "light",
          styleIds: ["light"],
          futureStyleIds: [],
          defaultFontWeight: 300
        }],
        ["utility", {
          defaultShortPrefixId: "fausb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-duo", {
          defaultShortPrefixId: "faudsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["utility-fill", {
          defaultShortPrefixId: "faufsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }],
        ["whiteboard", {
          defaultShortPrefixId: "fawsb",
          defaultStyleId: "semibold",
          styleIds: ["semibold"],
          futureStyleIds: [],
          defaultFontWeight: 600
        }]
      ])),
      eP = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      PP = {
        fak: "kit",
        "fa-kit": "kit"
      },
      NP = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      MP = (Ye(Ye({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      qP = {
        "kit-duotone": "fakd"
      },
      yP = "duotone-group",
      YP = "swap-opacity",
      tP = "primary",
      lP = "secondary",
      sP = (Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ve = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ye(Ve, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Ye(Ye({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        classic: {
          fab: "fa-brands",
          fad: "fa-duotone",
          fal: "fa-light",
          far: "fa-regular",
          fas: "fa-solid",
          fat: "fa-thin"
        },
        duotone: {
          fadr: "fa-regular",
          fadl: "fa-light",
          fadt: "fa-thin"
        },
        sharp: {
          fass: "fa-solid",
          fasr: "fa-regular",
          fasl: "fa-light",
          fast: "fa-thin"
        },
        "sharp-duotone": {
          fasds: "fa-solid",
          fasdr: "fa-regular",
          fasdl: "fa-light",
          fasdt: "fa-thin"
        },
        slab: {
          faslr: "fa-regular"
        },
        "slab-press": {
          faslpr: "fa-regular"
        },
        whiteboard: {
          fawsb: "fa-semibold"
        },
        thumbprint: {
          fatl: "fa-light"
        },
        notdog: {
          fans: "fa-solid"
        },
        "notdog-duo": {
          fands: "fa-solid"
        },
        etch: {
          faes: "fa-solid"
        },
        graphite: {
          fagt: "fa-thin"
        },
        jelly: {
          fajr: "fa-regular"
        },
        "jelly-fill": {
          fajfr: "fa-regular"
        },
        "jelly-duo": {
          fajdr: "fa-regular"
        },
        chisel: {
          facr: "fa-regular"
        },
        utility: {
          fausb: "fa-semibold"
        },
        "utility-duo": {
          faudsb: "fa-semibold"
        },
        "utility-fill": {
          faufsb: "fa-semibold"
        }
      }),
      QP = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      xP = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      RP = xP.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      LP = [].concat(Qe(Object.keys({
        classic: ["fas", "far", "fal", "fat", "fad"],
        duotone: ["fadr", "fadl", "fadt"],
        sharp: ["fass", "fasr", "fasl", "fast"],
        "sharp-duotone": ["fasds", "fasdr", "fasdl", "fasdt"],
        slab: ["faslr"],
        "slab-press": ["faslpr"],
        whiteboard: ["fawsb"],
        thumbprint: ["fatl"],
        notdog: ["fans"],
        "notdog-duo": ["fands"],
        etch: ["faes"],
        graphite: ["fagt"],
        jelly: ["fajr"],
        "jelly-fill": ["fajfr"],
        "jelly-duo": ["fajdr"],
        chisel: ["facr"],
        utility: ["fausb"],
        "utility-duo": ["faudsb"],
        "utility-fill": ["faufsb"]
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", yP, YP, tP, lP]).concat(xP.map((function(ee) {
        return "".concat(ee, "x")
      }))).concat(RP.map((function(ee) {
        return "w-".concat(ee)
      }))),
      mP = "___FONT_AWESOME___",
      hP = "svg-inline--fa",
      uP = "data-fa-i2svg",
      HP = "data-fa-pseudo-element",
      XP = "data-prefix",
      dP = "data-icon",
      VP = "fontawesome-i2svg",
      FP = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      SP = ["::before", "::after", ":before", ":after"],
      ZP = function() {
        try {
          return !0
        } catch (ee) {
          return !1
        }
      }();

    function jP(ee) {
      return new Proxy(ee, {
        get: function(ee, Pe) {
          return Pe in ee ? ee[Pe] : ee[ve]
        }
      })
    }
    var KP = le({}, De);
    KP[ve] = le(le(le(le({}, {
      "fa-duotone": "duotone"
    }), De[ve]), PP), NP);
    var zP = jP(KP),
      WP = le({}, {
        chisel: {
          regular: "facr"
        },
        classic: {
          brands: "fab",
          light: "fal",
          regular: "far",
          solid: "fas",
          thin: "fat"
        },
        duotone: {
          light: "fadl",
          regular: "fadr",
          solid: "fad",
          thin: "fadt"
        },
        etch: {
          solid: "faes"
        },
        graphite: {
          thin: "fagt"
        },
        jelly: {
          regular: "fajr"
        },
        "jelly-duo": {
          regular: "fajdr"
        },
        "jelly-fill": {
          regular: "fajfr"
        },
        notdog: {
          solid: "fans"
        },
        "notdog-duo": {
          solid: "fands"
        },
        sharp: {
          light: "fasl",
          regular: "fasr",
          solid: "fass",
          thin: "fast"
        },
        "sharp-duotone": {
          light: "fasdl",
          regular: "fasdr",
          solid: "fasds",
          thin: "fasdt"
        },
        slab: {
          regular: "faslr"
        },
        "slab-press": {
          regular: "faslpr"
        },
        thumbprint: {
          light: "fatl"
        },
        utility: {
          semibold: "fausb"
        },
        "utility-duo": {
          semibold: "faudsb"
        },
        "utility-fill": {
          semibold: "faufsb"
        },
        whiteboard: {
          semibold: "fawsb"
        }
      });
    WP[ve] = le(le(le(le({}, {
      duotone: "fad"
    }), WP[ve]), MP), qP);
    var kP = jP(WP),
      DP = le({}, sP);
    DP[ve] = le(le({}, DP[ve]), {
      fak: "fa-kit"
    });
    var JP = jP(DP),
      vP = le({}, {
        classic: {
          "fa-brands": "fab",
          "fa-duotone": "fad",
          "fa-light": "fal",
          "fa-regular": "far",
          "fa-solid": "fas",
          "fa-thin": "fat"
        },
        duotone: {
          "fa-regular": "fadr",
          "fa-light": "fadl",
          "fa-thin": "fadt"
        },
        sharp: {
          "fa-solid": "fass",
          "fa-regular": "fasr",
          "fa-light": "fasl",
          "fa-thin": "fast"
        },
        "sharp-duotone": {
          "fa-solid": "fasds",
          "fa-regular": "fasdr",
          "fa-light": "fasdl",
          "fa-thin": "fasdt"
        },
        slab: {
          "fa-regular": "faslr"
        },
        "slab-press": {
          "fa-regular": "faslpr"
        },
        whiteboard: {
          "fa-semibold": "fawsb"
        },
        thumbprint: {
          "fa-light": "fatl"
        },
        notdog: {
          "fa-solid": "fans"
        },
        "notdog-duo": {
          "fa-solid": "fands"
        },
        etch: {
          "fa-solid": "faes"
        },
        graphite: {
          "fa-thin": "fagt"
        },
        jelly: {
          "fa-regular": "fajr"
        },
        "jelly-fill": {
          "fa-regular": "fajfr"
        },
        "jelly-duo": {
          "fa-regular": "fajdr"
        },
        chisel: {
          "fa-regular": "facr"
        },
        utility: {
          "fa-semibold": "fausb"
        },
        "utility-duo": {
          "fa-semibold": "faudsb"
        },
        "utility-fill": {
          "fa-semibold": "faufsb"
        }
      });
    vP[ve] = le(le({}, vP[ve]), {
      "fa-kit": "fak"
    });
    jP(vP);
    var pP = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      AP = "fa-layers-text",
      nP = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      UP = (jP(le({}, {
        classic: {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        duotone: {
          900: "fad",
          400: "fadr",
          300: "fadl",
          100: "fadt"
        },
        sharp: {
          900: "fass",
          400: "fasr",
          300: "fasl",
          100: "fast"
        },
        "sharp-duotone": {
          900: "fasds",
          400: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        slab: {
          400: "faslr"
        },
        "slab-press": {
          400: "faslpr"
        },
        whiteboard: {
          600: "fawsb"
        },
        thumbprint: {
          300: "fatl"
        },
        notdog: {
          900: "fans"
        },
        "notdog-duo": {
          900: "fands"
        },
        etch: {
          900: "faes"
        },
        graphite: {
          100: "fagt"
        },
        chisel: {
          400: "facr"
        },
        jelly: {
          400: "fajr"
        },
        "jelly-fill": {
          400: "fajfr"
        },
        "jelly-duo": {
          400: "fajdr"
        },
        utility: {
          600: "fausb"
        },
        "utility-duo": {
          600: "faudsb"
        },
        "utility-fill": {
          600: "faufsb"
        }
      })), ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"]),
      wP = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      EP = [].concat(Qe(["kit"]), Qe(LP)),
      TP = Ze.FontAwesomeConfig || {};
    if (je && "function" === typeof je.querySelector) {
      [
        ["data-family-prefix", "familyPrefix"],
        ["data-css-prefix", "cssPrefix"],
        ["data-family-default", "familyDefault"],
        ["data-style-default", "styleDefault"],
        ["data-replacement-class", "replacementClass"],
        ["data-auto-replace-svg", "autoReplaceSvg"],
        ["data-auto-add-css", "autoAddCss"],
        ["data-search-pseudo-elements", "searchPseudoElements"],
        ["data-search-pseudo-elements-warnings", "searchPseudoElementsWarnings"],
        ["data-search-pseudo-elements-full-scan", "searchPseudoElementsFullScan"],
        ["data-observe-mutations", "observeMutations"],
        ["data-mutate-approach", "mutateApproach"],
        ["data-keep-original-source", "keepOriginalSource"],
        ["data-measure-performance", "measurePerformance"],
        ["data-show-missing-icons", "showMissingIcons"]
      ].forEach((function(ee) {
        var Pe = se(ee, 2),
          Ne = Pe[0],
          Me = Pe[1],
          qe = function(ee) {
            return "" === ee || "false" !== ee && ("true" === ee || ee)
          }(function(ee) {
            var Pe = je.querySelector("script[" + ee + "]");
            if (Pe) return Pe.getAttribute(ee)
          }(Ne));
        void 0 !== qe && null !== qe && (TP[Me] = qe)
      }))
    }
    var oP = {
      styleDefault: "solid",
      familyDefault: ve,
      cssPrefix: "fa",
      replacementClass: hP,
      autoReplaceSvg: !0,
      autoAddCss: !0,
      searchPseudoElements: !1,
      searchPseudoElementsWarnings: !0,
      searchPseudoElementsFullScan: !1,
      observeMutations: !0,
      mutateApproach: "async",
      keepOriginalSource: !0,
      measurePerformance: !1,
      showMissingIcons: !0
    };
    TP.familyPrefix && (TP.cssPrefix = TP.familyPrefix);
    var gP = le(le({}, oP), TP);
    gP.autoReplaceSvg || (gP.observeMutations = !1);
    var GP = {};
    Object.keys(oP).forEach((function(ee) {
      Object.defineProperty(GP, ee, {
        enumerable: !0,
        set: function(Pe) {
          gP[ee] = Pe, rP.forEach((function(ee) {
            return ee(GP)
          }))
        },
        get: function() {
          return gP[ee]
        }
      })
    })), Object.defineProperty(GP, "familyPrefix", {
      enumerable: !0,
      set: function(ee) {
        gP.cssPrefix = ee, rP.forEach((function(ee) {
          return ee(GP)
        }))
      },
      get: function() {
        return gP.cssPrefix
      }
    }), Ze.FontAwesomeConfig = GP;
    var rP = [];
    var BP = 16,
      CP = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function fP() {
      for (var ee = 12, Pe = ""; ee-- > 0;) Pe += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Pe
    }

    function IP(ee) {
      for (var Pe = [], Ne = (ee || []).length >>> 0; Ne--;) Pe[Ne] = ee[Ne];
      return Pe
    }

    function iP(ee) {
      return ee.classList ? IP(ee.classList) : (ee.getAttribute("class") || "").split(" ").filter((function(ee) {
        return ee
      }))
    }

    function OP(ee) {
      return "".concat(ee).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function cP(ee) {
      return Object.keys(ee || {}).reduce((function(Pe, Ne) {
        return Pe + "".concat(Ne, ": ").concat(ee[Ne].trim(), ";")
      }), "")
    }

    function aP(ee) {
      return ee.size !== CP.size || ee.x !== CP.x || ee.y !== CP.y || ee.rotate !== CP.rotate || ee.flipX || ee.flipY
    }

    function bP() {
      var ee = "fa",
        Pe = hP,
        Ne = GP.cssPrefix,
        Me = GP.replacementClass,
        qe = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Ne !== ee || Me !== Pe) {
        var ye = new RegExp("\\.".concat(ee, "\\-"), "g"),
          Ye = new RegExp("\\--".concat(ee, "\\-"), "g"),
          te = new RegExp("\\.".concat(Pe), "g");
        qe = qe.replace(ye, ".".concat(Ne, "-")).replace(Ye, "--".concat(Ne, "-")).replace(te, ".".concat(Me))
      }
      return qe
    }
    var eN = !1;

    function PN() {
      GP.autoAddCss && !eN && (! function(ee) {
        if (ee && We) {
          var Pe = je.createElement("style");
          Pe.setAttribute("type", "text/css"), Pe.innerHTML = ee;
          for (var Ne = je.head.childNodes, Me = null, qe = Ne.length - 1; qe > -1; qe--) {
            var ye = Ne[qe],
              Ye = (ye.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Ye) > -1 && (Me = ye)
          }
          je.head.insertBefore(Pe, Me)
        }
      }(bP()), eN = !0)
    }
    var NN = {
        mixout: function() {
          return {
            dom: {
              css: bP,
              insertCss: PN
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              PN()
            },
            beforeI2svg: function() {
              PN()
            }
          }
        }
      },
      MN = Ze || {};
    MN[mP] || (MN[mP] = {}), MN[mP].styles || (MN[mP].styles = {}), MN[mP].hooks || (MN[mP].hooks = {}), MN[mP].shims || (MN[mP].shims = []);
    var qN = MN[mP],
      yN = [],
      YN = function() {
        je.removeEventListener("DOMContentLoaded", YN), tN = 1, yN.map((function(ee) {
          return ee()
        }))
      },
      tN = !1;

    function lN(ee) {
      var Pe = ee.tag,
        Ne = ee.attributes,
        Me = void 0 === Ne ? {} : Ne,
        qe = ee.children,
        ye = void 0 === qe ? [] : qe;
      return "string" === typeof ee ? OP(ee) : "<".concat(Pe, " ").concat(function(ee) {
        return Object.keys(ee || {}).reduce((function(Pe, Ne) {
          return Pe + "".concat(Ne, '="').concat(OP(ee[Ne]), '" ')
        }), "").trim()
      }(Me), ">").concat(ye.map(lN).join(""), "</").concat(Pe, ">")
    }

    function sN(ee, Pe, Ne) {
      if (ee && ee[Pe] && ee[Pe][Ne]) return {
        prefix: Pe,
        iconName: Ne,
        icon: ee[Pe][Ne]
      }
    }
    We && ((tN = (je.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(je.readyState)) || je.addEventListener("DOMContentLoaded", YN));
    var QN = function(ee, Pe, Ne, Me) {
      var qe, ye, Ye, te = Object.keys(ee),
        le = te.length,
        se = void 0 !== Me ? function(ee, Pe) {
          return function(Ne, Me, qe, ye) {
            return ee.call(Pe, Ne, Me, qe, ye)
          }
        }(Pe, Me) : Pe;
      for (void 0 === Ne ? (qe = 1, Ye = ee[te[0]]) : (qe = 0, Ye = Ne); qe < le; qe++) Ye = se(Ye, ee[ye = te[qe]], ye, ee);
      return Ye
    };

    function xN(ee) {
      return 1 !== Qe(ee).length ? null : ee.codePointAt(0).toString(16)
    }

    function RN(ee) {
      return Object.keys(ee).reduce((function(Pe, Ne) {
        var Me = ee[Ne];
        return !!Me.icon ? Pe[Me.iconName] = Me.icon : Pe[Ne] = Me, Pe
      }), {})
    }

    function LN(ee, Pe) {
      var Ne = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Me = void 0 !== Ne && Ne,
        qe = RN(Pe);
      "function" !== typeof qN.hooks.addPack || Me ? qN.styles[ee] = le(le({}, qN.styles[ee] || {}), qe) : qN.hooks.addPack(ee, RN(Pe)), "fas" === ee && LN("fa", Pe)
    }
    var mN = qN.styles,
      hN = qN.shims,
      uN = Object.keys(JP),
      HN = uN.reduce((function(ee, Pe) {
        return ee[Pe] = Object.keys(JP[Pe]), ee
      }), {}),
      XN = null,
      dN = {},
      VN = {},
      FN = {},
      SN = {},
      ZN = {};

    function jN(ee, Pe) {
      var Ne, Me = Pe.split("-"),
        qe = Me[0],
        ye = Me.slice(1).join("-");
      return qe !== ee || "" === ye || (Ne = ye, ~EP.indexOf(Ne)) ? null : ye
    }
    var KN, zN = function() {
      var ee = function(ee) {
        return QN(mN, (function(Pe, Ne, Me) {
          return Pe[Me] = QN(Ne, ee, {}), Pe
        }), {})
      };
      dN = ee((function(ee, Pe, Ne) {
        (Pe[3] && (ee[Pe[3]] = Ne), Pe[2]) && Pe[2].filter((function(ee) {
          return "number" === typeof ee
        })).forEach((function(Pe) {
          ee[Pe.toString(16)] = Ne
        }));
        return ee
      })), VN = ee((function(ee, Pe, Ne) {
        (ee[Ne] = Ne, Pe[2]) && Pe[2].filter((function(ee) {
          return "string" === typeof ee
        })).forEach((function(Pe) {
          ee[Pe] = Ne
        }));
        return ee
      })), ZN = ee((function(ee, Pe, Ne) {
        var Me = Pe[2];
        return ee[Ne] = Ne, Me.forEach((function(Pe) {
          ee[Pe] = Ne
        })), ee
      }));
      var Pe = "far" in mN || GP.autoFetchSvg,
        Ne = QN(hN, (function(ee, Ne) {
          var Me = Ne[0],
            qe = Ne[1],
            ye = Ne[2];
          return "far" !== qe || Pe || (qe = "fas"), "string" === typeof Me && (ee.names[Me] = {
            prefix: qe,
            iconName: ye
          }), "number" === typeof Me && (ee.unicodes[Me.toString(16)] = {
            prefix: qe,
            iconName: ye
          }), ee
        }), {
          names: {},
          unicodes: {}
        });
      FN = Ne.names, SN = Ne.unicodes, XN = vN(GP.styleDefault, {
        family: GP.familyDefault
      })
    };

    function WN(ee, Pe) {
      return (dN[ee] || {})[Pe]
    }

    function kN(ee, Pe) {
      return (ZN[ee] || {})[Pe]
    }

    function DN(ee) {
      return FN[ee] || {
        prefix: null,
        iconName: null
      }
    }

    function JN() {
      return XN
    }
    KN = function(ee) {
      XN = vN(ee.styleDefault, {
        family: GP.familyDefault
      })
    }, rP.push(KN), zN();

    function vN(ee) {
      var Pe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Ne = void 0 === Pe ? ve : Pe,
        Me = zP[Ne][ee];
      if (Ne === pe && !ee) return "fad";
      var qe = kP[Ne][ee] || kP[Ne][Me],
        ye = ee in qN.styles ? ee : null;
      return qe || ye || null
    }

    function pN(ee) {
      return ee.sort().filter((function(ee, Pe, Ne) {
        return Ne.indexOf(ee) === Pe
      }))
    }
    var AN = QP.concat(eP);

    function nN(ee) {
      var Pe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Ne = void 0 !== Pe && Pe,
        Me = null,
        qe = pN(ee.filter((function(ee) {
          return AN.includes(ee)
        }))),
        ye = pN(ee.filter((function(ee) {
          return !AN.includes(ee)
        }))),
        Ye = se(qe.filter((function(ee) {
          return Me = ee, !Je.includes(ee)
        })), 1)[0],
        te = void 0 === Ye ? null : Ye,
        Qe = function(ee) {
          var Pe = ve,
            Ne = uN.reduce((function(ee, Pe) {
              return ee[Pe] = "".concat(GP.cssPrefix, "-").concat(Pe), ee
            }), {});
          return ae.forEach((function(Me) {
            (ee.includes(Ne[Me]) || ee.some((function(ee) {
              return HN[Me].includes(ee)
            }))) && (Pe = Me)
          })), Pe
        }(qe),
        xe = le(le({}, function(ee) {
          var Pe = [],
            Ne = null;
          return ee.forEach((function(ee) {
            var Me = jN(GP.cssPrefix, ee);
            Me ? Ne = Me : ee && Pe.push(ee)
          })), {
            iconName: Ne,
            rest: Pe
          }
        }(ye)), {}, {
          prefix: vN(te, {
            family: Qe
          })
        });
      return le(le(le({}, xe), function(ee) {
        var Pe = ee.values,
          Ne = ee.family,
          Me = ee.canonical,
          qe = ee.givenPrefix,
          ye = void 0 === qe ? "" : qe,
          Ye = ee.styles,
          te = void 0 === Ye ? {} : Ye,
          le = ee.config,
          se = void 0 === le ? {} : le,
          Qe = Ne === pe,
          xe = Pe.includes("fa-duotone") || Pe.includes("fad"),
          Re = "duotone" === se.familyDefault,
          Le = "fad" === Me.prefix || "fa-duotone" === Me.prefix;
        !Qe && (xe || Re || Le) && (Me.prefix = "fad");
        (Pe.includes("fa-brands") || Pe.includes("fab")) && (Me.prefix = "fab");
        if (!Me.prefix && UN.includes(Ne)) {
          if (Object.keys(te).find((function(ee) {
              return wN.includes(ee)
            })) || se.autoFetchSvg) {
            var me = be.get(Ne).defaultShortPrefixId;
            Me.prefix = me, Me.iconName = kN(Me.prefix, Me.iconName) || Me.iconName
          }
        }
        "fa" !== Me.prefix && "fa" !== ye || (Me.prefix = JN() || "fas");
        return Me
      }({
        values: ee,
        family: Qe,
        styles: mN,
        config: GP,
        canonical: xe,
        givenPrefix: Me
      })), function(ee, Pe, Ne) {
        var Me = Ne.prefix,
          qe = Ne.iconName;
        if (ee || !Me || !qe) return {
          prefix: Me,
          iconName: qe
        };
        var ye = "fa" === Pe ? DN(qe) : {},
          Ye = kN(Me, qe);
        qe = ye.iconName || Ye || qe, "far" !== (Me = ye.prefix || Me) || mN.far || !mN.fas || GP.autoFetchSvg || (Me = "fas");
        return {
          prefix: Me,
          iconName: qe
        }
      }(Ne, Me, xe))
    }
    var UN = ae.filter((function(ee) {
        return ee !== ve || ee !== pe
      })),
      wN = Object.keys(sP).filter((function(ee) {
        return ee !== ve
      })).map((function(ee) {
        return Object.keys(sP[ee])
      })).flat();
    var EN = function() {
        return function(ee, Pe, Ne) {
          return Pe && qe(ee.prototype, Pe), Ne && qe(ee, Ne), Object.defineProperty(ee, "prototype", {
            writable: !1
          }), ee
        }((function ee() {
          ! function(ee, Pe) {
            if (!(ee instanceof Pe)) throw new TypeError("Cannot call a class as a function")
          }(this, ee), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ee = this, Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
            var qe = Ne.reduce(this._pullDefinitions, {});
            Object.keys(qe).forEach((function(Pe) {
              ee.definitions[Pe] = le(le({}, ee.definitions[Pe] || {}), qe[Pe]), LN(Pe, qe[Pe]);
              var Ne = JP[ve][Pe];
              Ne && LN(Ne, qe[Pe]), zN()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ee, Pe) {
            var Ne = Pe.prefix && Pe.iconName && Pe.icon ? {
              0: Pe
            } : Pe;
            return Object.keys(Ne).map((function(Pe) {
              var Me = Ne[Pe],
                qe = Me.prefix,
                ye = Me.iconName,
                Ye = Me.icon,
                te = Ye[2];
              ee[qe] || (ee[qe] = {}), te.length > 0 && te.forEach((function(Pe) {
                "string" === typeof Pe && (ee[qe][Pe] = Ye)
              })), ee[qe][ye] = Ye
            })), ee
          }
        }])
      }(),
      TN = [],
      oN = {},
      gN = {},
      GN = Object.keys(gN);

    function rN(ee, Pe) {
      for (var Ne = arguments.length, Me = new Array(Ne > 2 ? Ne - 2 : 0), qe = 2; qe < Ne; qe++) Me[qe - 2] = arguments[qe];
      return (oN[ee] || []).forEach((function(ee) {
        Pe = ee.apply(null, [Pe].concat(Me))
      })), Pe
    }

    function BN(ee) {
      for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
      (oN[ee] || []).forEach((function(ee) {
        ee.apply(null, Ne)
      }))
    }

    function CN() {
      var ee = arguments[0],
        Pe = Array.prototype.slice.call(arguments, 1);
      return gN[ee] ? gN[ee].apply(null, Pe) : void 0
    }

    function fN(ee) {
      "fa" === ee.prefix && (ee.prefix = "fas");
      var Pe = ee.iconName,
        Ne = ee.prefix || JN();
      if (Pe) return Pe = kN(Ne, Pe) || Pe, sN(IN.definitions, Ne, Pe) || sN(qN.styles, Ne, Pe)
    }
    var IN = new EN,
      iN = {
        i2svg: function() {
          var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return We ? (BN("beforeI2svg", ee), CN("pseudoElements2svg", ee), CN("i2svg", ee)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ee, Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ne = Pe.autoReplaceSvgRoot;
          !1 === GP.autoReplaceSvg && (GP.autoReplaceSvg = !0), GP.observeMutations = !0, ee = function() {
            cN({
              autoReplaceSvgRoot: Ne
            }), BN("watch", Pe)
          }, We && (tN ? setTimeout(ee, 0) : yN.push(ee))
        }
      },
      ON = {
        noAuto: function() {
          GP.autoReplaceSvg = !1, GP.observeMutations = !1, BN("noAuto")
        },
        config: GP,
        dom: iN,
        parse: {
          icon: function(ee) {
            if (null === ee) return null;
            if ("object" === Re(ee) && ee.prefix && ee.iconName) return {
              prefix: ee.prefix,
              iconName: kN(ee.prefix, ee.iconName) || ee.iconName
            };
            if (Array.isArray(ee) && 2 === ee.length) {
              var Pe = 0 === ee[1].indexOf("fa-") ? ee[1].slice(3) : ee[1],
                Ne = vN(ee[0]);
              return {
                prefix: Ne,
                iconName: kN(Ne, Pe) || Pe
              }
            }
            if ("string" === typeof ee && (ee.indexOf("".concat(GP.cssPrefix, "-")) > -1 || ee.match(pP))) {
              var Me = nN(ee.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Me.prefix || JN(),
                iconName: kN(Me.prefix, Me.iconName) || Me.iconName
              }
            }
            if ("string" === typeof ee) {
              var qe = JN();
              return {
                prefix: qe,
                iconName: kN(qe, ee) || ee
              }
            }
          }
        },
        library: IN,
        findIconDefinition: fN,
        toHtml: lN
      },
      cN = function() {
        var ee = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Pe = void 0 === ee ? je : ee;
        (Object.keys(qN.styles).length > 0 || GP.autoFetchSvg) && We && GP.autoReplaceSvg && ON.dom.i2svg({
          node: Pe
        })
      };

    function aN(ee, Pe) {
      return Object.defineProperty(ee, "abstract", {
        get: Pe
      }), Object.defineProperty(ee, "html", {
        get: function() {
          return ee.abstract.map((function(ee) {
            return lN(ee)
          }))
        }
      }), Object.defineProperty(ee, "node", {
        get: function() {
          if (We) {
            var Pe = je.createElement("div");
            return Pe.innerHTML = ee.html, Pe.children
          }
        }
      }), ee
    }

    function bN(ee) {
      var Pe = ee.icons,
        Ne = Pe.main,
        Me = Pe.mask,
        qe = ee.prefix,
        ye = ee.iconName,
        Ye = ee.transform,
        te = ee.symbol,
        se = ee.maskId,
        Qe = ee.extra,
        xe = ee.watchable,
        Re = void 0 !== xe && xe,
        Le = Me.found ? Me : Ne,
        me = Le.width,
        he = Le.height,
        ue = [GP.replacementClass, ye ? "".concat(GP.cssPrefix, "-").concat(ye) : ""].filter((function(ee) {
          return -1 === Qe.classes.indexOf(ee)
        })).filter((function(ee) {
          return "" !== ee || !!ee
        })).concat(Qe.classes).join(" "),
        He = {
          children: [],
          attributes: le(le({}, Qe.attributes), {}, {
            "data-prefix": qe,
            "data-icon": ye,
            class: ue,
            role: Qe.attributes.role || "img",
            viewBox: "0 0 ".concat(me, " ").concat(he)
          })
        };
      (function(ee) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Pe) {
          return Pe in ee
        }))
      })(Qe.attributes) || Qe.attributes["aria-hidden"] || (He.attributes["aria-hidden"] = "true"), Re && (He.attributes[uP] = "");
      var Xe = le(le({}, He), {}, {
          prefix: qe,
          iconName: ye,
          main: Ne,
          mask: Me,
          maskId: se,
          transform: Ye,
          symbol: te,
          styles: le({}, Qe.styles)
        }),
        de = Me.found && Ne.found ? CN("generateAbstractMask", Xe) || {
          children: [],
          attributes: {}
        } : CN("generateAbstractIcon", Xe) || {
          children: [],
          attributes: {}
        },
        Ve = de.children,
        Fe = de.attributes;
      return Xe.children = Ve, Xe.attributes = Fe, te ? function(ee) {
        var Pe = ee.prefix,
          Ne = ee.iconName,
          Me = ee.children,
          qe = ee.attributes,
          ye = ee.symbol,
          Ye = !0 === ye ? "".concat(Pe, "-").concat(GP.cssPrefix, "-").concat(Ne) : ye;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: le(le({}, qe), {}, {
              id: Ye
            }),
            children: Me
          }]
        }]
      }(Xe) : function(ee) {
        var Pe = ee.children,
          Ne = ee.main,
          Me = ee.mask,
          qe = ee.attributes,
          ye = ee.styles,
          Ye = ee.transform;
        if (aP(Ye) && Ne.found && !Me.found) {
          var te = {
            x: Ne.width / Ne.height / 2,
            y: .5
          };
          qe.style = cP(le(le({}, ye), {}, {
            "transform-origin": "".concat(te.x + Ye.x / 16, "em ").concat(te.y + Ye.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: qe,
          children: Pe
        }]
      }(Xe)
    }

    function eM(ee) {
      var Pe = ee.content,
        Ne = ee.width,
        Me = ee.height,
        qe = ee.transform,
        ye = ee.extra,
        Ye = ee.watchable,
        te = void 0 !== Ye && Ye,
        se = le(le({}, ye.attributes), {}, {
          class: ye.classes.join(" ")
        });
      te && (se[uP] = "");
      var Qe = le({}, ye.styles);
      aP(qe) && (Qe.transform = function(ee) {
        var Pe = ee.transform,
          Ne = ee.width,
          Me = void 0 === Ne ? 16 : Ne,
          qe = ee.height,
          ye = void 0 === qe ? 16 : qe,
          Ye = ee.startCentered,
          te = void 0 !== Ye && Ye,
          le = "";
        return le += te && ke ? "translate(".concat(Pe.x / BP - Me / 2, "em, ").concat(Pe.y / BP - ye / 2, "em) ") : te ? "translate(calc(-50% + ".concat(Pe.x / BP, "em), calc(-50% + ").concat(Pe.y / BP, "em)) ") : "translate(".concat(Pe.x / BP, "em, ").concat(Pe.y / BP, "em) "), le += "scale(".concat(Pe.size / BP * (Pe.flipX ? -1 : 1), ", ").concat(Pe.size / BP * (Pe.flipY ? -1 : 1), ") "), le + "rotate(".concat(Pe.rotate, "deg) ")
      }({
        transform: qe,
        startCentered: !0,
        width: Ne,
        height: Me
      }), Qe["-webkit-transform"] = Qe.transform);
      var xe = cP(Qe);
      xe.length > 0 && (se.style = xe);
      var Re = [];
      return Re.push({
        tag: "span",
        attributes: se,
        children: [Pe]
      }), Re
    }
    var PM = qN.styles;

    function NM(ee) {
      var Pe = ee[0],
        Ne = ee[1],
        Me = se(ee.slice(4), 1)[0];
      return {
        found: !0,
        width: Pe,
        height: Ne,
        icon: Array.isArray(Me) ? {
          tag: "g",
          attributes: {
            class: "".concat(GP.cssPrefix, "-").concat(wP.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(GP.cssPrefix, "-").concat(wP.SECONDARY),
              fill: "currentColor",
              d: Me[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(GP.cssPrefix, "-").concat(wP.PRIMARY),
              fill: "currentColor",
              d: Me[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Me
          }
        }
      }
    }
    var MM = {
      found: !1,
      width: 512,
      height: 512
    };

    function qM(ee, Pe) {
      var Ne = Pe;
      return "fa" === Pe && null !== GP.styleDefault && (Pe = JN()), new Promise((function(Me, qe) {
        if ("fa" === Ne) {
          var ye = DN(ee) || {};
          ee = ye.iconName || ee, Pe = ye.prefix || Pe
        }
        if (ee && Pe && PM[Pe] && PM[Pe][ee]) return Me(NM(PM[Pe][ee]));
        ! function(ee, Pe) {
          ZP || GP.showMissingIcons || !ee || console.error('Icon with name "'.concat(ee, '" and prefix "').concat(Pe, '" is missing.'))
        }(ee, Pe), Me(le(le({}, MM), {}, {
          icon: GP.showMissingIcons && ee && CN("missingIconAbstract") || {}
        }))
      }))
    }
    var yM = function() {},
      YM = GP.measurePerformance && ze && ze.mark && ze.measure ? ze : {
        mark: yM,
        measure: yM
      },
      tM = 'FA "7.2.0"',
      lM = function(ee) {
        YM.mark("".concat(tM, " ").concat(ee, " ends")), YM.measure("".concat(tM, " ").concat(ee), "".concat(tM, " ").concat(ee, " begins"), "".concat(tM, " ").concat(ee, " ends"))
      },
      sM = function(ee) {
        return YM.mark("".concat(tM, " ").concat(ee, " begins")),
          function() {
            return lM(ee)
          }
      },
      QM = function() {};

    function xM(ee) {
      return "string" === typeof(ee.getAttribute ? ee.getAttribute(uP) : null)
    }

    function RM(ee) {
      return je.createElementNS("http://www.w3.org/2000/svg", ee)
    }

    function LM(ee) {
      return je.createElement(ee)
    }

    function mM(ee) {
      var Pe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Ne = void 0 === Pe ? "svg" === ee.tag ? RM : LM : Pe;
      if ("string" === typeof ee) return je.createTextNode(ee);
      var Me = Ne(ee.tag);
      return Object.keys(ee.attributes || []).forEach((function(Pe) {
        Me.setAttribute(Pe, ee.attributes[Pe])
      })), (ee.children || []).forEach((function(ee) {
        Me.appendChild(mM(ee, {
          ceFn: Ne
        }))
      })), Me
    }
    var hM = {
      replace: function(ee) {
        var Pe = ee[0];
        if (Pe.parentNode)
          if (ee[1].forEach((function(ee) {
              Pe.parentNode.insertBefore(mM(ee), Pe)
            })), null === Pe.getAttribute(uP) && GP.keepOriginalSource) {
            var Ne = je.createComment(function(ee) {
              var Pe = " ".concat(ee.outerHTML, " ");
              return "".concat(Pe, "Font Awesome fontawesome.com ")
            }(Pe));
            Pe.parentNode.replaceChild(Ne, Pe)
          } else Pe.remove()
      },
      nest: function(ee) {
        var Pe = ee[0],
          Ne = ee[1];
        if (~iP(Pe).indexOf(GP.replacementClass)) return hM.replace(ee);
        var Me = new RegExp("".concat(GP.cssPrefix, "-.*"));
        if (delete Ne[0].attributes.id, Ne[0].attributes.class) {
          var qe = Ne[0].attributes.class.split(" ").reduce((function(ee, Pe) {
            return Pe === GP.replacementClass || Pe.match(Me) ? ee.toSvg.push(Pe) : ee.toNode.push(Pe), ee
          }), {
            toNode: [],
            toSvg: []
          });
          Ne[0].attributes.class = qe.toSvg.join(" "), 0 === qe.toNode.length ? Pe.removeAttribute("class") : Pe.setAttribute("class", qe.toNode.join(" "))
        }
        var ye = Ne.map((function(ee) {
          return lN(ee)
        })).join("\n");
        Pe.setAttribute(uP, ""), Pe.innerHTML = ye
      }
    };

    function uM(ee) {
      ee()
    }

    function HM(ee, Pe) {
      var Ne = "function" === typeof Pe ? Pe : QM;
      if (0 === ee.length) Ne();
      else {
        var Me = uM;
        "async" === GP.mutateApproach && (Me = Ze.requestAnimationFrame || uM), Me((function() {
          var Pe = !0 === GP.autoReplaceSvg ? hM.replace : hM[GP.autoReplaceSvg] || hM.replace,
            Me = sM("mutate");
          ee.map(Pe), Me(), Ne()
        }))
      }
    }
    var XM = !1;

    function dM() {
      XM = !0
    }

    function VM() {
      XM = !1
    }
    var FM = null;

    function SM(ee) {
      if (Ke && GP.observeMutations) {
        var Pe = ee.treeCallback,
          Ne = void 0 === Pe ? QM : Pe,
          Me = ee.nodeCallback,
          qe = void 0 === Me ? QM : Me,
          ye = ee.pseudoElementsCallback,
          Ye = void 0 === ye ? QM : ye,
          te = ee.observeMutationsRoot,
          le = void 0 === te ? je : te;
        FM = new Ke((function(ee) {
          if (!XM) {
            var Pe = JN();
            IP(ee).forEach((function(ee) {
              if ("childList" === ee.type && ee.addedNodes.length > 0 && !xM(ee.addedNodes[0]) && (GP.searchPseudoElements && Ye(ee.target), Ne(ee.target)), "attributes" === ee.type && ee.target.parentNode && GP.searchPseudoElements && Ye([ee.target], !0), "attributes" === ee.type && xM(ee.target) && ~UP.indexOf(ee.attributeName))
                if ("class" === ee.attributeName && function(ee) {
                    var Pe = ee.getAttribute ? ee.getAttribute(XP) : null,
                      Ne = ee.getAttribute ? ee.getAttribute(dP) : null;
                    return Pe && Ne
                  }(ee.target)) {
                  var Me = nN(iP(ee.target)),
                    ye = Me.prefix,
                    te = Me.iconName;
                  ee.target.setAttribute(XP, ye || Pe), te && ee.target.setAttribute(dP, te)
                } else(le = ee.target) && le.classList && le.classList.contains && le.classList.contains(GP.replacementClass) && qe(ee.target);
              var le
            }))
          }
        })), We && FM.observe(le, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function ZM(ee) {
      var Pe, Ne, Me = ee.getAttribute("data-prefix"),
        qe = ee.getAttribute("data-icon"),
        ye = void 0 !== ee.innerText ? ee.innerText.trim() : "",
        Ye = nN(iP(ee));
      return Ye.prefix || (Ye.prefix = JN()), Me && qe && (Ye.prefix = Me, Ye.iconName = qe), Ye.iconName && Ye.prefix || (Ye.prefix && ye.length > 0 && (Ye.iconName = (Pe = Ye.prefix, Ne = ee.innerText, (VN[Pe] || {})[Ne] || WN(Ye.prefix, xN(ee.innerText)))), !Ye.iconName && GP.autoFetchSvg && ee.firstChild && ee.firstChild.nodeType === Node.TEXT_NODE && (Ye.iconName = ee.firstChild.data)), Ye
    }

    function jM(ee) {
      var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Ne = ZM(ee),
        Me = Ne.iconName,
        qe = Ne.prefix,
        ye = Ne.rest,
        Ye = function(ee) {
          return IP(ee.attributes).reduce((function(ee, Pe) {
            return "class" !== ee.name && "style" !== ee.name && (ee[Pe.name] = Pe.value), ee
          }), {})
        }(ee),
        te = rN("parseNodeAttributes", {}, ee),
        se = Pe.styleParser ? function(ee) {
          var Pe = ee.getAttribute("style"),
            Ne = [];
          return Pe && (Ne = Pe.split(";").reduce((function(ee, Pe) {
            var Ne = Pe.split(":"),
              Me = Ne[0],
              qe = Ne.slice(1);
            return Me && qe.length > 0 && (ee[Me] = qe.join(":").trim()), ee
          }), {})), Ne
        }(ee) : [];
      return le({
        iconName: Me,
        prefix: qe,
        transform: CP,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: ye,
          styles: se,
          attributes: Ye
        }
      }, te)
    }
    var KM = qN.styles;

    function zM(ee) {
      var Pe = "nest" === GP.autoReplaceSvg ? jM(ee, {
        styleParser: !1
      }) : jM(ee);
      return ~Pe.extra.classes.indexOf(AP) ? CN("generateLayersText", ee, Pe) : CN("generateSvgReplacementMutation", ee, Pe)
    }

    function WM(ee) {
      var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!We) return Promise.resolve();
      var Ne = je.documentElement.classList,
        Me = function(ee) {
          return Ne.add("".concat(VP, "-").concat(ee))
        },
        qe = function(ee) {
          return Ne.remove("".concat(VP, "-").concat(ee))
        },
        ye = GP.autoFetchSvg ? [].concat(Qe(eP), Qe(QP)) : Je.concat(Object.keys(KM));
      ye.includes("fa") || ye.push("fa");
      var Ye = [".".concat(AP, ":not([").concat(uP, "])")].concat(ye.map((function(ee) {
        return ".".concat(ee, ":not([").concat(uP, "])")
      }))).join(", ");
      if (0 === Ye.length) return Promise.resolve();
      var te = [];
      try {
        te = IP(ee.querySelectorAll(Ye))
      } catch (xe) {}
      if (!(te.length > 0)) return Promise.resolve();
      Me("pending"), qe("complete");
      var le = sM("onTree"),
        se = te.reduce((function(ee, Pe) {
          try {
            var Ne = zM(Pe);
            Ne && ee.push(Ne)
          } catch (xe) {
            ZP || "MissingIcon" === xe.name && console.error(xe)
          }
          return ee
        }), []);
      return new Promise((function(ee, Ne) {
        Promise.all(se).then((function(Ne) {
          HM(Ne, (function() {
            Me("active"), Me("complete"), qe("pending"), "function" === typeof Pe && Pe(), le(), ee()
          }))
        })).catch((function(ee) {
          le(), Ne(ee)
        }))
      }))
    }

    function kM(ee) {
      var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      zM(ee).then((function(ee) {
        ee && HM([ee], Pe)
      }))
    }
    var DM = function(ee) {
        var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ne = Pe.transform,
          Me = void 0 === Ne ? CP : Ne,
          qe = Pe.symbol,
          ye = void 0 !== qe && qe,
          Ye = Pe.mask,
          te = void 0 === Ye ? null : Ye,
          se = Pe.maskId,
          Qe = void 0 === se ? null : se,
          xe = Pe.classes,
          Re = void 0 === xe ? [] : xe,
          Le = Pe.attributes,
          me = void 0 === Le ? {} : Le,
          he = Pe.styles,
          ue = void 0 === he ? {} : he;
        if (ee) {
          var He = ee.prefix,
            Xe = ee.iconName,
            de = ee.icon;
          return aN(le({
            type: "icon"
          }, ee), (function() {
            return BN("beforeDOMElementCreation", {
              iconDefinition: ee,
              params: Pe
            }), bN({
              icons: {
                main: NM(de),
                mask: te ? NM(te.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: He,
              iconName: Xe,
              transform: le(le({}, CP), Me),
              symbol: ye,
              maskId: Qe,
              extra: {
                attributes: me,
                styles: ue,
                classes: Re
              }
            })
          }))
        }
      },
      JM = {
        mixout: function() {
          return {
            icon: (ee = DM, function(Pe) {
              var Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Me = (Pe || {}).icon ? Pe : fN(Pe || {}),
                qe = Ne.mask;
              return qe && (qe = (qe || {}).icon ? qe : fN(qe || {})), ee(Me, le(le({}, Ne), {}, {
                mask: qe
              }))
            })
          };
          var ee
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ee) {
              return ee.treeCallback = WM, ee.nodeCallback = kM, ee
            }
          }
        },
        provides: function(ee) {
          ee.i2svg = function(ee) {
            var Pe = ee.node,
              Ne = void 0 === Pe ? je : Pe,
              Me = ee.callback;
            return WM(Ne, void 0 === Me ? function() {} : Me)
          }, ee.generateSvgReplacementMutation = function(ee, Pe) {
            var Ne = Pe.iconName,
              Me = Pe.prefix,
              qe = Pe.transform,
              ye = Pe.symbol,
              Ye = Pe.mask,
              te = Pe.maskId,
              le = Pe.extra;
            return new Promise((function(Pe, Qe) {
              Promise.all([qM(Ne, Me), Ye.iconName ? qM(Ye.iconName, Ye.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Ye) {
                var Qe = se(Ye, 2),
                  xe = Qe[0],
                  Re = Qe[1];
                Pe([ee, bN({
                  icons: {
                    main: xe,
                    mask: Re
                  },
                  prefix: Me,
                  iconName: Ne,
                  transform: qe,
                  symbol: ye,
                  maskId: te,
                  extra: le,
                  watchable: !0
                })])
              })).catch(Qe)
            }))
          }, ee.generateAbstractIcon = function(ee) {
            var Pe, Ne = ee.children,
              Me = ee.attributes,
              qe = ee.main,
              ye = ee.transform,
              Ye = cP(ee.styles);
            return Ye.length > 0 && (Me.style = Ye), aP(ye) && (Pe = CN("generateAbstractTransformGrouping", {
              main: qe,
              transform: ye,
              containerWidth: qe.width,
              iconWidth: qe.width
            })), Ne.push(Pe || qe.icon), {
              children: Ne,
              attributes: Me
            }
          }
        }
      },
      vM = {
        mixout: function() {
          return {
            layer: function(ee) {
              var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ne = Pe.classes,
                Me = void 0 === Ne ? [] : Ne;
              return aN({
                type: "layer"
              }, (function() {
                BN("beforeDOMElementCreation", {
                  assembler: ee,
                  params: Pe
                });
                var Ne = [];
                return ee((function(ee) {
                  Array.isArray(ee) ? ee.map((function(ee) {
                    Ne = Ne.concat(ee.abstract)
                  })) : Ne = Ne.concat(ee.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(GP.cssPrefix, "-layers")].concat(Qe(Me)).join(" ")
                  },
                  children: Ne
                }]
              }))
            }
          }
        }
      },
      pM = {
        mixout: function() {
          return {
            counter: function(ee) {
              var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ne = Pe.title,
                Me = void 0 === Ne ? null : Ne,
                qe = Pe.classes,
                ye = void 0 === qe ? [] : qe,
                Ye = Pe.attributes,
                te = void 0 === Ye ? {} : Ye,
                se = Pe.styles,
                xe = void 0 === se ? {} : se;
              return aN({
                type: "counter",
                content: ee
              }, (function() {
                return BN("beforeDOMElementCreation", {
                    content: ee,
                    params: Pe
                  }),
                  function(ee) {
                    var Pe = ee.content,
                      Ne = ee.extra,
                      Me = le(le({}, Ne.attributes), {}, {
                        class: Ne.classes.join(" ")
                      }),
                      qe = cP(Ne.styles);
                    qe.length > 0 && (Me.style = qe);
                    var ye = [];
                    return ye.push({
                      tag: "span",
                      attributes: Me,
                      children: [Pe]
                    }), ye
                  }({
                    content: ee.toString(),
                    title: Me,
                    extra: {
                      attributes: te,
                      styles: xe,
                      classes: ["".concat(GP.cssPrefix, "-layers-counter")].concat(Qe(ye))
                    }
                  })
              }))
            }
          }
        }
      },
      AM = {
        mixout: function() {
          return {
            text: function(ee) {
              var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ne = Pe.transform,
                Me = void 0 === Ne ? CP : Ne,
                qe = Pe.classes,
                ye = void 0 === qe ? [] : qe,
                Ye = Pe.attributes,
                te = void 0 === Ye ? {} : Ye,
                se = Pe.styles,
                xe = void 0 === se ? {} : se;
              return aN({
                type: "text",
                content: ee
              }, (function() {
                return BN("beforeDOMElementCreation", {
                  content: ee,
                  params: Pe
                }), eM({
                  content: ee,
                  transform: le(le({}, CP), Me),
                  extra: {
                    attributes: te,
                    styles: xe,
                    classes: ["".concat(GP.cssPrefix, "-layers-text")].concat(Qe(ye))
                  }
                })
              }))
            }
          }
        },
        provides: function(ee) {
          ee.generateLayersText = function(ee, Pe) {
            var Ne = Pe.transform,
              Me = Pe.extra,
              qe = null,
              ye = null;
            if (ke) {
              var Ye = parseInt(getComputedStyle(ee).fontSize, 10),
                te = ee.getBoundingClientRect();
              qe = te.width / Ye, ye = te.height / Ye
            }
            return Promise.resolve([ee, eM({
              content: ee.innerHTML,
              width: qe,
              height: ye,
              transform: Ne,
              extra: Me,
              watchable: !0
            })])
          }
        }
      },
      nM = new RegExp('"', "ug"),
      UM = [1105920, 1112319],
      wM = le(le(le(le({}, {
        FontAwesome: {
          normal: "fas",
          400: "fas"
        }
      }), {
        "Font Awesome 7 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 7 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal",
          100: "fat"
        },
        "Font Awesome 7 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 7 Duotone": {
          900: "fad",
          400: "fadr",
          normal: "fadr",
          300: "fadl",
          100: "fadt"
        },
        "Font Awesome 7 Sharp": {
          900: "fass",
          400: "fasr",
          normal: "fasr",
          300: "fasl",
          100: "fast"
        },
        "Font Awesome 7 Sharp Duotone": {
          900: "fasds",
          400: "fasdr",
          normal: "fasdr",
          300: "fasdl",
          100: "fasdt"
        },
        "Font Awesome 7 Jelly": {
          400: "fajr",
          normal: "fajr"
        },
        "Font Awesome 7 Jelly Fill": {
          400: "fajfr",
          normal: "fajfr"
        },
        "Font Awesome 7 Jelly Duo": {
          400: "fajdr",
          normal: "fajdr"
        },
        "Font Awesome 7 Slab": {
          400: "faslr",
          normal: "faslr"
        },
        "Font Awesome 7 Slab Press": {
          400: "faslpr",
          normal: "faslpr"
        },
        "Font Awesome 7 Thumbprint": {
          300: "fatl",
          normal: "fatl"
        },
        "Font Awesome 7 Notdog": {
          900: "fans",
          normal: "fans"
        },
        "Font Awesome 7 Notdog Duo": {
          900: "fands",
          normal: "fands"
        },
        "Font Awesome 7 Etch": {
          900: "faes",
          normal: "faes"
        },
        "Font Awesome 7 Graphite": {
          100: "fagt",
          normal: "fagt"
        },
        "Font Awesome 7 Chisel": {
          400: "facr",
          normal: "facr"
        },
        "Font Awesome 7 Whiteboard": {
          600: "fawsb",
          normal: "fawsb"
        },
        "Font Awesome 7 Utility": {
          600: "fausb",
          normal: "fausb"
        },
        "Font Awesome 7 Utility Duo": {
          600: "faudsb",
          normal: "faudsb"
        },
        "Font Awesome 7 Utility Fill": {
          600: "faufsb",
          normal: "faufsb"
        }
      }), {
        "Font Awesome 5 Free": {
          900: "fas",
          400: "far"
        },
        "Font Awesome 5 Pro": {
          900: "fas",
          400: "far",
          normal: "far",
          300: "fal"
        },
        "Font Awesome 5 Brands": {
          400: "fab",
          normal: "fab"
        },
        "Font Awesome 5 Duotone": {
          900: "fad"
        }
      }), {
        "Font Awesome Kit": {
          400: "fak",
          normal: "fak"
        },
        "Font Awesome Kit Duotone": {
          400: "fakd",
          normal: "fakd"
        }
      }),
      EM = Object.keys(wM).reduce((function(ee, Pe) {
        return ee[Pe.toLowerCase()] = wM[Pe], ee
      }), {}),
      TM = Object.keys(EM).reduce((function(ee, Pe) {
        var Ne = EM[Pe];
        return ee[Pe] = Ne[900] || Qe(Object.entries(Ne))[0][1], ee
      }), {});

    function oM(ee, Pe) {
      var Ne = "".concat("data-fa-pseudo-element-pending").concat(Pe.replace(":", "-"));
      return new Promise((function(Me, qe) {
        if (null !== ee.getAttribute(Ne)) return Me();
        var ye = IP(ee.children).filter((function(ee) {
            return ee.getAttribute(HP) === Pe
          }))[0],
          Ye = Ze.getComputedStyle(ee, Pe),
          te = Ye.getPropertyValue("font-family"),
          se = te.match(nP),
          xe = Ye.getPropertyValue("font-weight"),
          Re = Ye.getPropertyValue("content");
        if (ye && !se) return ee.removeChild(ye), Me();
        if (se && "none" !== Re && "" !== Re) {
          var Le = Ye.getPropertyValue("content"),
            me = function(ee, Pe) {
              var Ne = ee.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Me = parseInt(Pe),
                qe = isNaN(Me) ? "normal" : Me;
              return (EM[Ne] || {})[qe] || TM[Ne]
            }(te, xe),
            he = function(ee) {
              return xN(Qe(ee.replace(nM, ""))[0] || "")
            }(Le),
            ue = se[0].startsWith("FontAwesome"),
            He = function(ee) {
              var Pe = ee.getPropertyValue("font-feature-settings").includes("ss01"),
                Ne = ee.getPropertyValue("content").replace(nM, ""),
                Me = Ne.codePointAt(0),
                qe = Me >= UM[0] && Me <= UM[1],
                ye = 2 === Ne.length && Ne[0] === Ne[1];
              return qe || ye || Pe
            }(Ye),
            Xe = WN(me, he),
            de = Xe;
          if (ue) {
            var Ve = function(ee) {
              var Pe = SN[ee],
                Ne = WN("fas", ee);
              return Pe || (Ne ? {
                prefix: "fas",
                iconName: Ne
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(he);
            Ve.iconName && Ve.prefix && (Xe = Ve.iconName, me = Ve.prefix)
          }
          if (!Xe || He || ye && ye.getAttribute(XP) === me && ye.getAttribute(dP) === de) Me();
          else {
            ee.setAttribute(Ne, de), ye && ee.removeChild(ye);
            var Fe = {
                iconName: null,
                prefix: null,
                transform: CP,
                symbol: !1,
                mask: {
                  iconName: null,
                  prefix: null,
                  rest: []
                },
                maskId: null,
                extra: {
                  classes: [],
                  styles: {},
                  attributes: {}
                }
              },
              Se = Fe.extra;
            Se.attributes[HP] = Pe, qM(Xe, me).then((function(qe) {
              var ye = bN(le(le({}, Fe), {}, {
                  icons: {
                    main: qe,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: me,
                  iconName: de,
                  extra: Se,
                  watchable: !0
                })),
                Ye = je.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Pe ? ee.insertBefore(Ye, ee.firstChild) : ee.appendChild(Ye), Ye.outerHTML = ye.map((function(ee) {
                return lN(ee)
              })).join("\n"), ee.removeAttribute(Ne), Me()
            })).catch(qe)
          }
        } else Me()
      }))
    }

    function gM(ee) {
      return Promise.all([oM(ee, "::before"), oM(ee, "::after")])
    }

    function GM(ee) {
      return ee.parentNode !== document.head && !~FP.indexOf(ee.tagName.toUpperCase()) && !ee.getAttribute(HP) && (!ee.parentNode || "svg" !== ee.parentNode.tagName)
    }
    var rM = function(ee) {
        return !!ee && SP.some((function(Pe) {
          return ee.includes(Pe)
        }))
      },
      BM = function(ee) {
        if (!ee) return [];
        var Pe = new Set,
          Ne = ee.split(/,(?![^()]*\))/).map((function(ee) {
            return ee.trim()
          }));
        Ne = Ne.flatMap((function(ee) {
          return ee.includes("(") ? ee : ee.split(",").map((function(ee) {
            return ee.trim()
          }))
        }));
        var Me, qe = ye(Ne);
        try {
          for (qe.s(); !(Me = qe.n()).done;) {
            var Ye = Me.value;
            if (rM(Ye)) {
              var te = SP.reduce((function(ee, Pe) {
                return ee.replace(Pe, "")
              }), Ye);
              "" !== te && "*" !== te && Pe.add(te)
            }
          }
        } catch (le) {
          qe.e(le)
        } finally {
          qe.f()
        }
        return Pe
      };

    function CM(ee) {
      if (We) {
        var Pe;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Pe = ee;
        else if (GP.searchPseudoElementsFullScan) Pe = ee.querySelectorAll("*");
        else {
          var Ne, Me = new Set,
            qe = ye(document.styleSheets);
          try {
            for (qe.s(); !(Ne = qe.n()).done;) {
              var Ye = Ne.value;
              try {
                var te, le = ye(Ye.cssRules);
                try {
                  for (le.s(); !(te = le.n()).done;) {
                    var se, Qe = te.value,
                      xe = ye(BM(Qe.selectorText));
                    try {
                      for (xe.s(); !(se = xe.n()).done;) {
                        var Re = se.value;
                        Me.add(Re)
                      }
                    } catch (me) {
                      xe.e(me)
                    } finally {
                      xe.f()
                    }
                  }
                } catch (me) {
                  le.e(me)
                } finally {
                  le.f()
                }
              } catch (he) {
                GP.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Ye.href, " (").concat(he.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (me) {
            qe.e(me)
          } finally {
            qe.f()
          }
          if (!Me.size) return;
          var Le = Array.from(Me).join(", ");
          try {
            Pe = ee.querySelectorAll(Le)
          } catch (ue) {}
        }
        return new Promise((function(ee, Ne) {
          var Me = IP(Pe).filter(GM).map(gM),
            qe = sM("searchPseudoElements");
          dM(), Promise.all(Me).then((function() {
            qe(), VM(), ee()
          })).catch((function() {
            qe(), VM(), Ne()
          }))
        }))
      }
    }
    var fM = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ee) {
              return ee.pseudoElementsCallback = CM, ee
            }
          }
        },
        provides: function(ee) {
          ee.pseudoElements2svg = function(ee) {
            var Pe = ee.node,
              Ne = void 0 === Pe ? je : Pe;
            GP.searchPseudoElements && CM(Ne)
          }
        }
      },
      IM = !1,
      iM = function(ee) {
        return ee.toLowerCase().split(" ").reduce((function(ee, Pe) {
          var Ne = Pe.toLowerCase().split("-"),
            Me = Ne[0],
            qe = Ne.slice(1).join("-");
          if (Me && "h" === qe) return ee.flipX = !0, ee;
          if (Me && "v" === qe) return ee.flipY = !0, ee;
          if (qe = parseFloat(qe), isNaN(qe)) return ee;
          switch (Me) {
            case "grow":
              ee.size = ee.size + qe;
              break;
            case "shrink":
              ee.size = ee.size - qe;
              break;
            case "left":
              ee.x = ee.x - qe;
              break;
            case "right":
              ee.x = ee.x + qe;
              break;
            case "up":
              ee.y = ee.y - qe;
              break;
            case "down":
              ee.y = ee.y + qe;
              break;
            case "rotate":
              ee.rotate = ee.rotate + qe
          }
          return ee
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      OM = {
        mixout: function() {
          return {
            parse: {
              transform: function(ee) {
                return iM(ee)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ee, Pe) {
              var Ne = Pe.getAttribute("data-fa-transform");
              return Ne && (ee.transform = iM(Ne)), ee
            }
          }
        },
        provides: function(ee) {
          ee.generateAbstractTransformGrouping = function(ee) {
            var Pe = ee.main,
              Ne = ee.transform,
              Me = ee.containerWidth,
              qe = ee.iconWidth,
              ye = {
                transform: "translate(".concat(Me / 2, " 256)")
              },
              Ye = "translate(".concat(32 * Ne.x, ", ").concat(32 * Ne.y, ") "),
              te = "scale(".concat(Ne.size / 16 * (Ne.flipX ? -1 : 1), ", ").concat(Ne.size / 16 * (Ne.flipY ? -1 : 1), ") "),
              se = "rotate(".concat(Ne.rotate, " 0 0)"),
              Qe = {
                outer: ye,
                inner: {
                  transform: "".concat(Ye, " ").concat(te, " ").concat(se)
                },
                path: {
                  transform: "translate(".concat(qe / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: le({}, Qe.outer),
              children: [{
                tag: "g",
                attributes: le({}, Qe.inner),
                children: [{
                  tag: Pe.icon.tag,
                  children: Pe.icon.children,
                  attributes: le(le({}, Pe.icon.attributes), Qe.path)
                }]
              }]
            }
          }
        }
      },
      cM = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function aM(ee) {
      var Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ee.attributes && (ee.attributes.fill || Pe) && (ee.attributes.fill = "black"), ee
    }
    var bM = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ee, Pe) {
              var Ne = Pe.getAttribute("data-fa-mask"),
                Me = Ne ? nN(Ne.split(" ").map((function(ee) {
                  return ee.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Me.prefix || (Me.prefix = JN()), ee.mask = Me, ee.maskId = Pe.getAttribute("data-fa-mask-id"), ee
            }
          }
        },
        provides: function(ee) {
          ee.generateAbstractMask = function(ee) {
            var Pe, Ne = ee.children,
              Me = ee.attributes,
              qe = ee.main,
              ye = ee.mask,
              Ye = ee.maskId,
              te = ee.transform,
              se = qe.width,
              Qe = qe.icon,
              xe = ye.width,
              Re = ye.icon,
              Le = function(ee) {
                var Pe = ee.transform,
                  Ne = ee.containerWidth,
                  Me = ee.iconWidth,
                  qe = {
                    transform: "translate(".concat(Ne / 2, " 256)")
                  },
                  ye = "translate(".concat(32 * Pe.x, ", ").concat(32 * Pe.y, ") "),
                  Ye = "scale(".concat(Pe.size / 16 * (Pe.flipX ? -1 : 1), ", ").concat(Pe.size / 16 * (Pe.flipY ? -1 : 1), ") "),
                  te = "rotate(".concat(Pe.rotate, " 0 0)");
                return {
                  outer: qe,
                  inner: {
                    transform: "".concat(ye, " ").concat(Ye, " ").concat(te)
                  },
                  path: {
                    transform: "translate(".concat(Me / 2 * -1, " -256)")
                  }
                }
              }({
                transform: te,
                containerWidth: xe,
                iconWidth: se
              }),
              me = {
                tag: "rect",
                attributes: le(le({}, cM), {}, {
                  fill: "white"
                })
              },
              he = Qe.children ? {
                children: Qe.children.map(aM)
              } : {},
              ue = {
                tag: "g",
                attributes: le({}, Le.inner),
                children: [aM(le({
                  tag: Qe.tag,
                  attributes: le(le({}, Qe.attributes), Le.path)
                }, he))]
              },
              He = {
                tag: "g",
                attributes: le({}, Le.outer),
                children: [ue]
              },
              Xe = "mask-".concat(Ye || fP()),
              de = "clip-".concat(Ye || fP()),
              Ve = {
                tag: "mask",
                attributes: le(le({}, cM), {}, {
                  id: Xe,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [me, He]
              },
              Fe = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: de
                  },
                  children: (Pe = Re, "g" === Pe.tag ? Pe.children : [Pe])
                }, Ve]
              };
            return Ne.push(Fe, {
              tag: "rect",
              attributes: le({
                fill: "currentColor",
                "clip-path": "url(#".concat(de, ")"),
                mask: "url(#".concat(Xe, ")")
              }, cM)
            }), {
              children: Ne,
              attributes: Me
            }
          }
        }
      },
      eq = {
        provides: function(ee) {
          var Pe = !1;
          Ze.matchMedia && (Pe = Ze.matchMedia("(prefers-reduced-motion: reduce)").matches), ee.missingIconAbstract = function() {
            var ee = [],
              Ne = {
                fill: "currentColor"
              },
              Me = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ee.push({
              tag: "path",
              attributes: le(le({}, Ne), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var qe = le(le({}, Me), {}, {
                attributeName: "opacity"
              }),
              ye = {
                tag: "circle",
                attributes: le(le({}, Ne), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Pe || ye.children.push({
              tag: "animate",
              attributes: le(le({}, Me), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: le(le({}, qe), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ee.push(ye), ee.push({
              tag: "path",
              attributes: le(le({}, Ne), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Pe ? [] : [{
                tag: "animate",
                attributes: le(le({}, qe), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Pe || ee.push({
              tag: "path",
              attributes: le(le({}, Ne), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: le(le({}, qe), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: ee
            }
          }
        }
      };
    ! function(ee, Pe) {
      var Ne = Pe.mixoutsTo;
      TN = ee, oN = {}, Object.keys(gN).forEach((function(ee) {
        -1 === GN.indexOf(ee) && delete gN[ee]
      })), TN.forEach((function(ee) {
        var Pe = ee.mixout ? ee.mixout() : {};
        if (Object.keys(Pe).forEach((function(ee) {
            "function" === typeof Pe[ee] && (Ne[ee] = Pe[ee]), "object" === Re(Pe[ee]) && Object.keys(Pe[ee]).forEach((function(Me) {
              Ne[ee] || (Ne[ee] = {}), Ne[ee][Me] = Pe[ee][Me]
            }))
          })), ee.hooks) {
          var Me = ee.hooks();
          Object.keys(Me).forEach((function(ee) {
            oN[ee] || (oN[ee] = []), oN[ee].push(Me[ee])
          }))
        }
        ee.provides && ee.provides(gN)
      }))
    }([NN, JM, vM, pM, AM, fM, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              dM(), IM = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            SM(rN("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            FM && FM.disconnect()
          },
          watch: function(ee) {
            var Pe = ee.observeMutationsRoot;
            IM ? VM() : SM(rN("mutationObserverCallbacks", {
              observeMutationsRoot: Pe
            }))
          }
        }
      }
    }, OM, bM, eq, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ee, Pe) {
            var Ne = Pe.getAttribute("data-fa-symbol"),
              Me = null !== Ne && ("" === Ne || Ne);
            return ee.symbol = Me, ee
          }
        }
      }
    }], {
      mixoutsTo: ON
    });
    var Pq = ON.noAuto,
      Nq = ON.config,
      Mq = ON.library,
      qq = ON.dom,
      yq = ON.parse,
      Yq = ON.findIconDefinition,
      tq = ON.toHtml,
      lq = ON.icon,
      sq = ON.layer,
      Qq = ON.text,
      xq = ON.counter
  },
  10431: ee => {
    ee.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);