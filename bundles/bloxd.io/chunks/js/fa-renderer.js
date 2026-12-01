/*! For license information please see 1zrnn8.fa-renderer.0f7d673a.chunk.js.LICENSE.txt */
export const id = 41;
export const ids = [41];
export const modules = {
  7950: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      FontAwesomeIcon: () => be
    });
    var Be = Pe(7943),
      fe = Pe(6131),
      Ee = Pe.n(fe),
      Ne = Pe(59);

    function Qe(ee, Me) {
      (null == Me || Me > ee.length) && (Me = ee.length);
      for (var Pe = 0, Be = Array(Me); Pe < Me; Pe++) Be[Pe] = ee[Pe];
      return Be
    }

    function Fe(ee, Me, Pe) {
      return (Me = function(ee) {
        var Me = function(ee, Me) {
          if ("object" != typeof ee || !ee) return ee;
          var Pe = ee[Symbol.toPrimitive];
          if (void 0 !== Pe) {
            var Be = Pe.call(ee, Me || "default");
            if ("object" != typeof Be) return Be;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Me ? String : Number)(ee)
        }(ee, "string");
        return "symbol" == typeof Me ? Me : Me + ""
      }(Me)) in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }

    function ge(ee, Me) {
      var Pe = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Be = Object.getOwnPropertySymbols(ee);
        Me && (Be = Be.filter((function(Me) {
          return Object.getOwnPropertyDescriptor(ee, Me).enumerable
        }))), Pe.push.apply(Pe, Be)
      }
      return Pe
    }

    function Ue(ee) {
      for (var Me = 1; Me < arguments.length; Me++) {
        var Pe = null != arguments[Me] ? arguments[Me] : {};
        Me % 2 ? ge(Object(Pe), !0).forEach((function(Me) {
          Fe(ee, Me, Pe[Me])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : ge(Object(Pe)).forEach((function(Me) {
          Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
        }))
      }
      return ee
    }

    function Ke(ee, Me) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Me) {
        var Pe = null == ee ? null : "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null != Pe) {
          var Be, fe, Ee, Ne, Qe = [],
            Fe = !0,
            ge = !1;
          try {
            if (Ee = (Pe = Pe.call(ee)).next, 0 === Me) {
              if (Object(Pe) !== Pe) return;
              Fe = !1
            } else
              for (; !(Fe = (Be = Ee.call(Pe)).done) && (Qe.push(Be.value), Qe.length !== Me); Fe = !0);
          } catch (ee) {
            ge = !0, fe = ee
          } finally {
            try {
              if (!Fe && null != Pe.return && (Ne = Pe.return(), Object(Ne) !== Ne)) return
            } finally {
              if (ge) throw fe
            }
          }
          return Qe
        }
      }(ee, Me) || de(ee, Me) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ke(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return Qe(ee)
      }(ee) || function(ee) {
        if ("undefined" != typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || de(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ie(ee) {
      return ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, ie(ee)
    }

    function de(ee, Me) {
      if (ee) {
        if ("string" == typeof ee) return Qe(ee, Me);
        var Pe = {}.toString.call(ee).slice(8, -1);
        return "Object" === Pe && ee.constructor && (Pe = ee.constructor.name), "Map" === Pe || "Set" === Pe ? Array.from(ee) : "Arguments" === Pe || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Pe) ? Qe(ee, Me) : void 0
      }
    }
    var me;
    try {
      var Oe = Pe(7959);
      me = Oe.version
    } catch (ne) {
      me = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Re(ee) {
      var Me = ee.beat,
        Pe = ee.fade,
        Be = ee.beatFade,
        fe = ee.bounce,
        Ee = ee.shake,
        Ne = ee.flash,
        Qe = ee.spin,
        ge = ee.spinPulse,
        Ue = ee.spinReverse,
        ke = ee.pulse,
        ie = ee.fixedWidth,
        de = ee.inverse,
        Oe = ee.border,
        Re = ee.listItem,
        ue = ee.flip,
        Ze = ee.size,
        Se = ee.rotation,
        re = ee.pull,
        Ie = ee.swapOpacity,
        De = ee.rotateBy,
        be = ee.widthAuto,
        ve = function(ee, Me) {
          for (var Pe = Ke(ee.split("-"), 2), Be = Pe[0], fe = Pe[1], Ee = Ke(Me.split("-"), 2), Ne = Ee[0], Qe = Ee[1], Fe = Be.split("."), ge = Ne.split("."), Ue = 0; Ue < Math.max(Fe.length, ge.length); Ue++) {
            var ke = Fe[Ue] || "0",
              ie = ge[Ue] || "0",
              de = parseInt(ke, 10),
              me = parseInt(ie, 10);
            if (de !== me) return de > me
          }
          for (var Oe = 0; Oe < Math.max(Fe.length, ge.length); Oe++) {
            var Re = Fe[Oe] || "0",
              ue = ge[Oe] || "0";
            if (Re !== ue && Re.length !== ue.length) return Re.length < ue.length
          }
          return !(fe && !Qe)
        }(me, "7.0.0"),
        ne = Fe(Fe(Fe(Fe(Fe(Fe({
          "fa-beat": Me,
          "fa-fade": Pe,
          "fa-beat-fade": Be,
          "fa-bounce": fe,
          "fa-shake": Ee,
          "fa-flash": Ne,
          "fa-spin": Qe,
          "fa-spin-reverse": Ue,
          "fa-spin-pulse": ge,
          "fa-pulse": ke,
          "fa-fw": ie,
          "fa-inverse": de,
          "fa-border": Oe,
          "fa-li": Re,
          "fa-flip": !0 === ue,
          "fa-flip-horizontal": "horizontal" === ue || "both" === ue,
          "fa-flip-vertical": "vertical" === ue || "both" === ue
        }, "fa-".concat(Ze), "undefined" !== typeof Ze && null !== Ze), "fa-rotate-".concat(Se), "undefined" !== typeof Se && null !== Se && 0 !== Se), "fa-pull-".concat(re), "undefined" !== typeof re && null !== re), "fa-swap-opacity", Ie), "fa-rotate-by", ve && De), "fa-width-auto", ve && be);
      return Object.keys(ne).map((function(ee) {
        return ne[ee] ? ee : null
      })).filter((function(ee) {
        return ee
      }))
    }

    function ue(ee) {
      return Me = ee, (Me -= 0) === Me ? ee : (ee = ee.replace(/[\-_\s]+(.)?/g, (function(ee, Me) {
        return Me ? Me.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ee.substr(1);
      var Me
    }
    var Ze = ["style"];
    var Se = !1;
    try {
      Se = !0
    } catch (ne) {}

    function re(ee) {
      return ee && "object" === ie(ee) && ee.prefix && ee.iconName && ee.icon ? ee : Be.parse.icon ? Be.parse.icon(ee) : null === ee ? null : ee && "object" === ie(ee) && ee.prefix && ee.iconName ? ee : Array.isArray(ee) && 2 === ee.length ? {
        prefix: ee[0],
        iconName: ee[1]
      } : "string" === typeof ee ? {
        prefix: "fas",
        iconName: ee
      } : void 0
    }

    function Ie(ee, Me) {
      return Array.isArray(Me) && Me.length > 0 || !Array.isArray(Me) && Me ? Fe({}, ee, Me) : {}
    }
    var De = {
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
      be = Ne.forwardRef((function(ee, Me) {
        var Pe = Ue(Ue({}, De), ee),
          fe = Pe.icon,
          Ee = Pe.mask,
          Ne = Pe.symbol,
          Qe = Pe.className,
          Fe = Pe.title,
          ge = Pe.titleId,
          Ke = Pe.maskId,
          ie = re(fe),
          de = Ie("classes", [].concat(ke(Re(Pe)), ke((Qe || "").split(" ")))),
          me = Ie("transform", "string" === typeof Pe.transform ? Be.parse.transform(Pe.transform) : Pe.transform),
          Oe = Ie("mask", re(Ee)),
          ue = (0, Be.icon)(ie, Ue(Ue(Ue(Ue({}, de), me), Oe), {}, {
            symbol: Ne,
            title: Fe,
            titleId: ge,
            maskId: Ke
          }));
        if (!ue) return function() {
          var ee;
          !Se && console && "function" === typeof console.error && (ee = console).error.apply(ee, arguments)
        }("Could not find icon", ie), null;
        var Ze = ue.abstract,
          be = {
            ref: Me
          };
        return Object.keys(Pe).forEach((function(ee) {
          De.hasOwnProperty(ee) || (be[ee] = Pe[ee])
        })), ve(Ze[0], be)
      }));
    be.displayName = "FontAwesomeIcon", be.propTypes = {
      beat: Ee().bool,
      border: Ee().bool,
      beatFade: Ee().bool,
      bounce: Ee().bool,
      className: Ee().string,
      fade: Ee().bool,
      flash: Ee().bool,
      mask: Ee().oneOfType([Ee().object, Ee().array, Ee().string]),
      maskId: Ee().string,
      fixedWidth: Ee().bool,
      inverse: Ee().bool,
      flip: Ee().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Ee().oneOfType([Ee().object, Ee().array, Ee().string]),
      listItem: Ee().bool,
      pull: Ee().oneOf(["right", "left"]),
      pulse: Ee().bool,
      rotation: Ee().oneOf([0, 90, 180, 270]),
      rotateBy: Ee().bool,
      shake: Ee().bool,
      size: Ee().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Ee().bool,
      spinPulse: Ee().bool,
      spinReverse: Ee().bool,
      symbol: Ee().oneOfType([Ee().bool, Ee().string]),
      title: Ee().string,
      titleId: Ee().string,
      transform: Ee().oneOfType([Ee().string, Ee().object]),
      swapOpacity: Ee().bool,
      widthAuto: Ee().bool
    };
    var ve = function ee(Me, Pe) {
      var Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Pe) return Pe;
      var fe = (Pe.children || []).map((function(Pe) {
          return ee(Me, Pe)
        })),
        Ee = Object.keys(Pe.attributes || {}).reduce((function(ee, Me) {
          var Be = Pe.attributes[Me];
          switch (Me) {
            case "class":
              ee.attrs.className = Be, delete Pe.attributes.class;
              break;
            case "style":
              ee.attrs.style = Be.split(";").map((function(ee) {
                return ee.trim()
              })).filter((function(ee) {
                return ee
              })).reduce((function(ee, Me) {
                var Pe, Be = Me.indexOf(":"),
                  fe = ue(Me.slice(0, Be)),
                  Ee = Me.slice(Be + 1).trim();
                return fe.startsWith("webkit") ? ee[(Pe = fe, Pe.charAt(0).toUpperCase() + Pe.slice(1))] = Ee : ee[fe] = Ee, ee
              }), {});
              break;
            default:
              0 === Me.indexOf("aria-") || 0 === Me.indexOf("data-") ? ee.attrs[Me.toLowerCase()] = Be : ee.attrs[ue(Me)] = Be
          }
          return ee
        }), {
          attrs: {}
        }),
        Ne = Be.style,
        Qe = void 0 === Ne ? {} : Ne,
        Fe = function(ee, Me) {
          if (null == ee) return {};
          var Pe, Be, fe = function(ee, Me) {
            if (null == ee) return {};
            var Pe = {};
            for (var Be in ee)
              if ({}.hasOwnProperty.call(ee, Be)) {
                if (-1 !== Me.indexOf(Be)) continue;
                Pe[Be] = ee[Be]
              } return Pe
          }(ee, Me);
          if (Object.getOwnPropertySymbols) {
            var Ee = Object.getOwnPropertySymbols(ee);
            for (Be = 0; Be < Ee.length; Be++) Pe = Ee[Be], -1 === Me.indexOf(Pe) && {}.propertyIsEnumerable.call(ee, Pe) && (fe[Pe] = ee[Pe])
          }
          return fe
        }(Be, Ze);
      return Ee.attrs.style = Ue(Ue({}, Ee.attrs.style), Qe), Me.apply(void 0, [Pe.tag, Ue(Ue({}, Ee.attrs), Fe)].concat(ke(fe)))
    }.bind(null, Ne.createElement)
  },
  6138: (ee, Me, Pe) => {
    var Be = Pe(6143);

    function fe() {}

    function Ee() {}
    Ee.resetWarningCache = fe, ee.exports = function() {
      function ee(ee, Me, Pe, fe, Ee, Ne) {
        if (Ne !== Be) {
          var Qe = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Qe.name = "Invariant Violation", Qe
        }
      }

      function Me() {
        return ee
      }
      ee.isRequired = ee;
      var Pe = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Me,
        element: ee,
        elementType: ee,
        instanceOf: Me,
        node: ee,
        objectOf: Me,
        oneOf: Me,
        oneOfType: Me,
        shape: Me,
        exact: Me,
        checkPropTypes: Ee,
        resetWarningCache: fe
      };
      return Pe.PropTypes = Pe, Pe
    }
  },
  6131: (ee, Me, Pe) => {
    ee.exports = Pe(6138)()
  },
  6143: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7943: (ee, Me, Pe) => {
    function Be(ee, Me) {
      (null == Me || Me > ee.length) && (Me = ee.length);
      for (var Pe = 0, Be = Array(Me); Pe < Me; Pe++) Be[Pe] = ee[Pe];
      return Be
    }

    function fe(ee, Me) {
      for (var Pe = 0; Pe < Me.length; Pe++) {
        var Be = Me[Pe];
        Be.enumerable = Be.enumerable || !1, Be.configurable = !0, "value" in Be && (Be.writable = !0), Object.defineProperty(ee, Ke(Be.key), Be)
      }
    }

    function Ee(ee, Me) {
      var Pe = "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
      if (!Pe) {
        if (Array.isArray(ee) || (Pe = ie(ee)) || Me && ee && "number" == typeof ee.length) {
          Pe && (ee = Pe);
          var Be = 0,
            fe = function() {};
          return {
            s: fe,
            n: function() {
              return Be >= ee.length ? {
                done: !0
              } : {
                done: !1,
                value: ee[Be++]
              }
            },
            e: function(ee) {
              throw ee
            },
            f: fe
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ee, Ne = !0,
        Qe = !1;
      return {
        s: function() {
          Pe = Pe.call(ee)
        },
        n: function() {
          var ee = Pe.next();
          return Ne = ee.done, ee
        },
        e: function(ee) {
          Qe = !0, Ee = ee
        },
        f: function() {
          try {
            Ne || null == Pe.return || Pe.return()
          } finally {
            if (Qe) throw Ee
          }
        }
      }
    }

    function Ne(ee, Me, Pe) {
      return (Me = Ke(Me)) in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }

    function Qe(ee, Me) {
      var Pe = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Be = Object.getOwnPropertySymbols(ee);
        Me && (Be = Be.filter((function(Me) {
          return Object.getOwnPropertyDescriptor(ee, Me).enumerable
        }))), Pe.push.apply(Pe, Be)
      }
      return Pe
    }

    function Fe(ee) {
      for (var Me = 1; Me < arguments.length; Me++) {
        var Pe = null != arguments[Me] ? arguments[Me] : {};
        Me % 2 ? Qe(Object(Pe), !0).forEach((function(Me) {
          Ne(ee, Me, Pe[Me])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : Qe(Object(Pe)).forEach((function(Me) {
          Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
        }))
      }
      return ee
    }

    function ge(ee, Me) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Me) {
        var Pe = null == ee ? null : "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null != Pe) {
          var Be, fe, Ee, Ne, Qe = [],
            Fe = !0,
            ge = !1;
          try {
            if (Ee = (Pe = Pe.call(ee)).next, 0 === Me) {
              if (Object(Pe) !== Pe) return;
              Fe = !1
            } else
              for (; !(Fe = (Be = Ee.call(Pe)).done) && (Qe.push(Be.value), Qe.length !== Me); Fe = !0);
          } catch (ee) {
            ge = !0, fe = ee
          } finally {
            try {
              if (!Fe && null != Pe.return && (Ne = Pe.return(), Object(Ne) !== Ne)) return
            } finally {
              if (ge) throw fe
            }
          }
          return Qe
        }
      }(ee, Me) || ie(ee, Me) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ue(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return Be(ee)
      }(ee) || function(ee) {
        if ("undefined" != typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || ie(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ke(ee) {
      var Me = function(ee, Me) {
        if ("object" != typeof ee || !ee) return ee;
        var Pe = ee[Symbol.toPrimitive];
        if (void 0 !== Pe) {
          var Be = Pe.call(ee, Me || "default");
          if ("object" != typeof Be) return Be;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Me ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == typeof Me ? Me : Me + ""
    }

    function ke(ee) {
      return ke = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, ke(ee)
    }

    function ie(ee, Me) {
      if (ee) {
        if ("string" == typeof ee) return Be(ee, Me);
        var Pe = {}.toString.call(ee).slice(8, -1);
        return "Object" === Pe && ee.constructor && (Pe = ee.constructor.name), "Map" === Pe || "Set" === Pe ? Array.from(ee) : "Arguments" === Pe || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Pe) ? Be(ee, Me) : void 0
      }
    }
    Pe.r(Me), Pe.d(Me, {
      api: () => jP,
      config: () => Pf,
      counter: () => Kf,
      dom: () => ff,
      findIconDefinition: () => Nf,
      icon: () => Ff,
      layer: () => gf,
      library: () => Bf,
      noAuto: () => Mf,
      parse: () => Ef,
      text: () => Uf,
      toHtml: () => Qf
    });
    var de = function() {},
      me = {},
      Oe = {},
      Re = null,
      ue = {
        mark: de,
        measure: de
      };
    try {
      "undefined" !== typeof window && (me = window), "undefined" !== typeof document && (Oe = document), "undefined" !== typeof MutationObserver && (Re = MutationObserver), "undefined" !== typeof performance && (ue = performance)
    } catch (xe) {}
    var Ze, Se, re = (me.navigator || {}).userAgent,
      Ie = void 0 === re ? "" : re,
      De = me,
      be = Oe,
      ve = Re,
      ne = ue,
      Ae = (De.document, !!be.documentElement && !!be.head && "function" === typeof be.addEventListener && "function" === typeof be.createElement),
      ae = ~Ie.indexOf("MSIE") || ~Ie.indexOf("Trident/"),
      oe = {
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
      we = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Je = "classic",
      Xe = "duotone",
      le = "sharp",
      Ge = "sharp-duotone",
      Ve = "chisel",
      ye = "etch",
      Le = "graphite",
      Ce = "jelly",
      We = "jelly-duo",
      Ye = "jelly-fill",
      Te = "notdog",
      xe = "notdog-duo",
      He = "slab",
      qe = "slab-press",
      ze = "thumbprint",
      pe = "utility",
      ce = "utility-duo",
      je = "utility-fill",
      se = "whiteboard",
      he = [Je, Xe, le, Ge, Ve, ye, Le, Ce, We, Ye, Te, xe, He, qe, ze, pe, ce, je, se],
      te = (Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ze = {}, Je, "Classic"), Xe, "Duotone"), le, "Sharp"), Ge, "Sharp Duotone"), Ve, "Chisel"), ye, "Etch"), Le, "Graphite"), Ce, "Jelly"), We, "Jelly Duo"), Ye, "Jelly Fill"), Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ze, Te, "Notdog"), xe, "Notdog Duo"), He, "Slab"), qe, "Slab Press"), ze, "Thumbprint"), pe, "Utility"), ce, "Utility Duo"), je, "Utility Fill"), se, "Whiteboard"), new Map([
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
      eM = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      MM = {
        fak: "kit",
        "fa-kit": "kit"
      },
      PM = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      BM = (Ne(Ne({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      fM = {
        "kit-duotone": "fakd"
      },
      EM = "duotone-group",
      NM = "swap-opacity",
      QM = "primary",
      FM = "secondary",
      gM = (Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Se = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Ne(Se, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Ne(Ne({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      UM = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      KM = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      kM = KM.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      iM = [].concat(Ue(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", EM, NM, QM, FM]).concat(KM.map((function(ee) {
        return "".concat(ee, "x")
      }))).concat(kM.map((function(ee) {
        return "w-".concat(ee)
      }))),
      dM = "___FONT_AWESOME___",
      mM = "svg-inline--fa",
      OM = "data-fa-i2svg",
      RM = "data-fa-pseudo-element",
      uM = "data-prefix",
      ZM = "data-icon",
      SM = "fontawesome-i2svg",
      rM = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      IM = ["::before", "::after", ":before", ":after"],
      DM = function() {
        try {
          return !0
        } catch (ee) {
          return !1
        }
      }();

    function bM(ee) {
      return new Proxy(ee, {
        get: function(ee, Me) {
          return Me in ee ? ee[Me] : ee[Je]
        }
      })
    }
    var vM = Fe({}, oe);
    vM[Je] = Fe(Fe(Fe(Fe({}, {
      "fa-duotone": "duotone"
    }), oe[Je]), MM), PM);
    var nM = bM(vM),
      AM = Fe({}, {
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
    AM[Je] = Fe(Fe(Fe(Fe({}, {
      duotone: "fad"
    }), AM[Je]), BM), fM);
    var aM = bM(AM),
      oM = Fe({}, gM);
    oM[Je] = Fe(Fe({}, oM[Je]), {
      fak: "fa-kit"
    });
    var wM = bM(oM),
      JM = Fe({}, {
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
    JM[Je] = Fe(Fe({}, JM[Je]), {
      "fa-kit": "fak"
    });
    bM(JM);
    var XM = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      lM = "fa-layers-text",
      GM = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      VM = (bM(Fe({}, {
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
      yM = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      LM = [].concat(Ue(["kit"]), Ue(iM)),
      CM = De.FontAwesomeConfig || {};
    if (be && "function" === typeof be.querySelector) {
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
        var Me = ge(ee, 2),
          Pe = Me[0],
          Be = Me[1],
          fe = function(ee) {
            return "" === ee || "false" !== ee && ("true" === ee || ee)
          }(function(ee) {
            var Me = be.querySelector("script[" + ee + "]");
            if (Me) return Me.getAttribute(ee)
          }(Pe));
        void 0 !== fe && null !== fe && (CM[Be] = fe)
      }))
    }
    var WM = {
      styleDefault: "solid",
      familyDefault: Je,
      cssPrefix: "fa",
      replacementClass: mM,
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
    CM.familyPrefix && (CM.cssPrefix = CM.familyPrefix);
    var YM = Fe(Fe({}, WM), CM);
    YM.autoReplaceSvg || (YM.observeMutations = !1);
    var TM = {};
    Object.keys(WM).forEach((function(ee) {
      Object.defineProperty(TM, ee, {
        enumerable: !0,
        set: function(Me) {
          YM[ee] = Me, xM.forEach((function(ee) {
            return ee(TM)
          }))
        },
        get: function() {
          return YM[ee]
        }
      })
    })), Object.defineProperty(TM, "familyPrefix", {
      enumerable: !0,
      set: function(ee) {
        YM.cssPrefix = ee, xM.forEach((function(ee) {
          return ee(TM)
        }))
      },
      get: function() {
        return YM.cssPrefix
      }
    }), De.FontAwesomeConfig = TM;
    var xM = [];
    var HM = 16,
      qM = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function zM() {
      for (var ee = 12, Me = ""; ee-- > 0;) Me += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Me
    }

    function pM(ee) {
      for (var Me = [], Pe = (ee || []).length >>> 0; Pe--;) Me[Pe] = ee[Pe];
      return Me
    }

    function cM(ee) {
      return ee.classList ? pM(ee.classList) : (ee.getAttribute("class") || "").split(" ").filter((function(ee) {
        return ee
      }))
    }

    function jM(ee) {
      return "".concat(ee).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function sM(ee) {
      return Object.keys(ee || {}).reduce((function(Me, Pe) {
        return Me + "".concat(Pe, ": ").concat(ee[Pe].trim(), ";")
      }), "")
    }

    function hM(ee) {
      return ee.size !== qM.size || ee.x !== qM.x || ee.y !== qM.y || ee.rotate !== qM.rotate || ee.flipX || ee.flipY
    }

    function tM() {
      var ee = "fa",
        Me = mM,
        Pe = TM.cssPrefix,
        Be = TM.replacementClass,
        fe = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Pe !== ee || Be !== Me) {
        var Ee = new RegExp("\\.".concat(ee, "\\-"), "g"),
          Ne = new RegExp("\\--".concat(ee, "\\-"), "g"),
          Qe = new RegExp("\\.".concat(Me), "g");
        fe = fe.replace(Ee, ".".concat(Pe, "-")).replace(Ne, "--".concat(Pe, "-")).replace(Qe, ".".concat(Be))
      }
      return fe
    }
    var eP = !1;

    function MP() {
      TM.autoAddCss && !eP && (! function(ee) {
        if (ee && Ae) {
          var Me = be.createElement("style");
          Me.setAttribute("type", "text/css"), Me.innerHTML = ee;
          for (var Pe = be.head.childNodes, Be = null, fe = Pe.length - 1; fe > -1; fe--) {
            var Ee = Pe[fe],
              Ne = (Ee.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Ne) > -1 && (Be = Ee)
          }
          be.head.insertBefore(Me, Be)
        }
      }(tM()), eP = !0)
    }
    var PP = {
        mixout: function() {
          return {
            dom: {
              css: tM,
              insertCss: MP
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              MP()
            },
            beforeI2svg: function() {
              MP()
            }
          }
        }
      },
      BP = De || {};
    BP[dM] || (BP[dM] = {}), BP[dM].styles || (BP[dM].styles = {}), BP[dM].hooks || (BP[dM].hooks = {}), BP[dM].shims || (BP[dM].shims = []);
    var fP = BP[dM],
      EP = [],
      NP = function() {
        be.removeEventListener("DOMContentLoaded", NP), QP = 1, EP.map((function(ee) {
          return ee()
        }))
      },
      QP = !1;

    function FP(ee) {
      var Me = ee.tag,
        Pe = ee.attributes,
        Be = void 0 === Pe ? {} : Pe,
        fe = ee.children,
        Ee = void 0 === fe ? [] : fe;
      return "string" === typeof ee ? jM(ee) : "<".concat(Me, " ").concat(function(ee) {
        return Object.keys(ee || {}).reduce((function(Me, Pe) {
          return Me + "".concat(Pe, '="').concat(jM(ee[Pe]), '" ')
        }), "").trim()
      }(Be), ">").concat(Ee.map(FP).join(""), "</").concat(Me, ">")
    }

    function gP(ee, Me, Pe) {
      if (ee && ee[Me] && ee[Me][Pe]) return {
        prefix: Me,
        iconName: Pe,
        icon: ee[Me][Pe]
      }
    }
    Ae && ((QP = (be.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(be.readyState)) || be.addEventListener("DOMContentLoaded", NP));
    var UP = function(ee, Me, Pe, Be) {
      var fe, Ee, Ne, Qe = Object.keys(ee),
        Fe = Qe.length,
        ge = void 0 !== Be ? function(ee, Me) {
          return function(Pe, Be, fe, Ee) {
            return ee.call(Me, Pe, Be, fe, Ee)
          }
        }(Me, Be) : Me;
      for (void 0 === Pe ? (fe = 1, Ne = ee[Qe[0]]) : (fe = 0, Ne = Pe); fe < Fe; fe++) Ne = ge(Ne, ee[Ee = Qe[fe]], Ee, ee);
      return Ne
    };

    function KP(ee) {
      return 1 !== Ue(ee).length ? null : ee.codePointAt(0).toString(16)
    }

    function kP(ee) {
      return Object.keys(ee).reduce((function(Me, Pe) {
        var Be = ee[Pe];
        return !!Be.icon ? Me[Be.iconName] = Be.icon : Me[Pe] = Be, Me
      }), {})
    }

    function iP(ee, Me) {
      var Pe = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Be = void 0 !== Pe && Pe,
        fe = kP(Me);
      "function" !== typeof fP.hooks.addPack || Be ? fP.styles[ee] = Fe(Fe({}, fP.styles[ee] || {}), fe) : fP.hooks.addPack(ee, kP(Me)), "fas" === ee && iP("fa", Me)
    }
    var dP = fP.styles,
      mP = fP.shims,
      OP = Object.keys(wM),
      RP = OP.reduce((function(ee, Me) {
        return ee[Me] = Object.keys(wM[Me]), ee
      }), {}),
      uP = null,
      ZP = {},
      SP = {},
      rP = {},
      IP = {},
      DP = {};

    function bP(ee, Me) {
      var Pe, Be = Me.split("-"),
        fe = Be[0],
        Ee = Be.slice(1).join("-");
      return fe !== ee || "" === Ee || (Pe = Ee, ~LM.indexOf(Pe)) ? null : Ee
    }
    var vP, nP = function() {
      var ee = function(ee) {
        return UP(dP, (function(Me, Pe, Be) {
          return Me[Be] = UP(Pe, ee, {}), Me
        }), {})
      };
      ZP = ee((function(ee, Me, Pe) {
        (Me[3] && (ee[Me[3]] = Pe), Me[2]) && Me[2].filter((function(ee) {
          return "number" === typeof ee
        })).forEach((function(Me) {
          ee[Me.toString(16)] = Pe
        }));
        return ee
      })), SP = ee((function(ee, Me, Pe) {
        (ee[Pe] = Pe, Me[2]) && Me[2].filter((function(ee) {
          return "string" === typeof ee
        })).forEach((function(Me) {
          ee[Me] = Pe
        }));
        return ee
      })), DP = ee((function(ee, Me, Pe) {
        var Be = Me[2];
        return ee[Pe] = Pe, Be.forEach((function(Me) {
          ee[Me] = Pe
        })), ee
      }));
      var Me = "far" in dP || TM.autoFetchSvg,
        Pe = UP(mP, (function(ee, Pe) {
          var Be = Pe[0],
            fe = Pe[1],
            Ee = Pe[2];
          return "far" !== fe || Me || (fe = "fas"), "string" === typeof Be && (ee.names[Be] = {
            prefix: fe,
            iconName: Ee
          }), "number" === typeof Be && (ee.unicodes[Be.toString(16)] = {
            prefix: fe,
            iconName: Ee
          }), ee
        }), {
          names: {},
          unicodes: {}
        });
      rP = Pe.names, IP = Pe.unicodes, uP = JP(TM.styleDefault, {
        family: TM.familyDefault
      })
    };

    function AP(ee, Me) {
      return (ZP[ee] || {})[Me]
    }

    function aP(ee, Me) {
      return (DP[ee] || {})[Me]
    }

    function oP(ee) {
      return rP[ee] || {
        prefix: null,
        iconName: null
      }
    }

    function wP() {
      return uP
    }
    vP = function(ee) {
      uP = JP(ee.styleDefault, {
        family: TM.familyDefault
      })
    }, xM.push(vP), nP();

    function JP(ee) {
      var Me = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Pe = void 0 === Me ? Je : Me,
        Be = nM[Pe][ee];
      if (Pe === Xe && !ee) return "fad";
      var fe = aM[Pe][ee] || aM[Pe][Be],
        Ee = ee in fP.styles ? ee : null;
      return fe || Ee || null
    }

    function XP(ee) {
      return ee.sort().filter((function(ee, Me, Pe) {
        return Pe.indexOf(ee) === Me
      }))
    }
    var lP = UM.concat(eM);

    function GP(ee) {
      var Me = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Pe = void 0 !== Me && Me,
        Be = null,
        fe = XP(ee.filter((function(ee) {
          return lP.includes(ee)
        }))),
        Ee = XP(ee.filter((function(ee) {
          return !lP.includes(ee)
        }))),
        Ne = ge(fe.filter((function(ee) {
          return Be = ee, !we.includes(ee)
        })), 1)[0],
        Qe = void 0 === Ne ? null : Ne,
        Ue = function(ee) {
          var Me = Je,
            Pe = OP.reduce((function(ee, Me) {
              return ee[Me] = "".concat(TM.cssPrefix, "-").concat(Me), ee
            }), {});
          return he.forEach((function(Be) {
            (ee.includes(Pe[Be]) || ee.some((function(ee) {
              return RP[Be].includes(ee)
            }))) && (Me = Be)
          })), Me
        }(fe),
        Ke = Fe(Fe({}, function(ee) {
          var Me = [],
            Pe = null;
          return ee.forEach((function(ee) {
            var Be = bP(TM.cssPrefix, ee);
            Be ? Pe = Be : ee && Me.push(ee)
          })), {
            iconName: Pe,
            rest: Me
          }
        }(Ee)), {}, {
          prefix: JP(Qe, {
            family: Ue
          })
        });
      return Fe(Fe(Fe({}, Ke), function(ee) {
        var Me = ee.values,
          Pe = ee.family,
          Be = ee.canonical,
          fe = ee.givenPrefix,
          Ee = void 0 === fe ? "" : fe,
          Ne = ee.styles,
          Qe = void 0 === Ne ? {} : Ne,
          Fe = ee.config,
          ge = void 0 === Fe ? {} : Fe,
          Ue = Pe === Xe,
          Ke = Me.includes("fa-duotone") || Me.includes("fad"),
          ke = "duotone" === ge.familyDefault,
          ie = "fad" === Be.prefix || "fa-duotone" === Be.prefix;
        !Ue && (Ke || ke || ie) && (Be.prefix = "fad");
        (Me.includes("fa-brands") || Me.includes("fab")) && (Be.prefix = "fab");
        if (!Be.prefix && VP.includes(Pe)) {
          if (Object.keys(Qe).find((function(ee) {
              return yP.includes(ee)
            })) || ge.autoFetchSvg) {
            var de = te.get(Pe).defaultShortPrefixId;
            Be.prefix = de, Be.iconName = aP(Be.prefix, Be.iconName) || Be.iconName
          }
        }
        "fa" !== Be.prefix && "fa" !== Ee || (Be.prefix = wP() || "fas");
        return Be
      }({
        values: ee,
        family: Ue,
        styles: dP,
        config: TM,
        canonical: Ke,
        givenPrefix: Be
      })), function(ee, Me, Pe) {
        var Be = Pe.prefix,
          fe = Pe.iconName;
        if (ee || !Be || !fe) return {
          prefix: Be,
          iconName: fe
        };
        var Ee = "fa" === Me ? oP(fe) : {},
          Ne = aP(Be, fe);
        fe = Ee.iconName || Ne || fe, "far" !== (Be = Ee.prefix || Be) || dP.far || !dP.fas || TM.autoFetchSvg || (Be = "fas");
        return {
          prefix: Be,
          iconName: fe
        }
      }(Pe, Be, Ke))
    }
    var VP = he.filter((function(ee) {
        return ee !== Je || ee !== Xe
      })),
      yP = Object.keys(gM).filter((function(ee) {
        return ee !== Je
      })).map((function(ee) {
        return Object.keys(gM[ee])
      })).flat();
    var LP = function() {
        return function(ee, Me, Pe) {
          return Me && fe(ee.prototype, Me), Pe && fe(ee, Pe), Object.defineProperty(ee, "prototype", {
            writable: !1
          }), ee
        }((function ee() {
          ! function(ee, Me) {
            if (!(ee instanceof Me)) throw new TypeError("Cannot call a class as a function")
          }(this, ee), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ee = this, Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
            var fe = Pe.reduce(this._pullDefinitions, {});
            Object.keys(fe).forEach((function(Me) {
              ee.definitions[Me] = Fe(Fe({}, ee.definitions[Me] || {}), fe[Me]), iP(Me, fe[Me]);
              var Pe = wM[Je][Me];
              Pe && iP(Pe, fe[Me]), nP()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ee, Me) {
            var Pe = Me.prefix && Me.iconName && Me.icon ? {
              0: Me
            } : Me;
            return Object.keys(Pe).map((function(Me) {
              var Be = Pe[Me],
                fe = Be.prefix,
                Ee = Be.iconName,
                Ne = Be.icon,
                Qe = Ne[2];
              ee[fe] || (ee[fe] = {}), Qe.length > 0 && Qe.forEach((function(Me) {
                "string" === typeof Me && (ee[fe][Me] = Ne)
              })), ee[fe][Ee] = Ne
            })), ee
          }
        }])
      }(),
      CP = [],
      WP = {},
      YP = {},
      TP = Object.keys(YP);

    function xP(ee, Me) {
      for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
      return (WP[ee] || []).forEach((function(ee) {
        Me = ee.apply(null, [Me].concat(Be))
      })), Me
    }

    function HP(ee) {
      for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
      (WP[ee] || []).forEach((function(ee) {
        ee.apply(null, Pe)
      }))
    }

    function qP() {
      var ee = arguments[0],
        Me = Array.prototype.slice.call(arguments, 1);
      return YP[ee] ? YP[ee].apply(null, Me) : void 0
    }

    function zP(ee) {
      "fa" === ee.prefix && (ee.prefix = "fas");
      var Me = ee.iconName,
        Pe = ee.prefix || wP();
      if (Me) return Me = aP(Pe, Me) || Me, gP(pP.definitions, Pe, Me) || gP(fP.styles, Pe, Me)
    }
    var pP = new LP,
      cP = {
        i2svg: function() {
          var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Ae ? (HP("beforeI2svg", ee), qP("pseudoElements2svg", ee), qP("i2svg", ee)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ee, Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pe = Me.autoReplaceSvgRoot;
          !1 === TM.autoReplaceSvg && (TM.autoReplaceSvg = !0), TM.observeMutations = !0, ee = function() {
            sP({
              autoReplaceSvgRoot: Pe
            }), HP("watch", Me)
          }, Ae && (QP ? setTimeout(ee, 0) : EP.push(ee))
        }
      },
      jP = {
        noAuto: function() {
          TM.autoReplaceSvg = !1, TM.observeMutations = !1, HP("noAuto")
        },
        config: TM,
        dom: cP,
        parse: {
          icon: function(ee) {
            if (null === ee) return null;
            if ("object" === ke(ee) && ee.prefix && ee.iconName) return {
              prefix: ee.prefix,
              iconName: aP(ee.prefix, ee.iconName) || ee.iconName
            };
            if (Array.isArray(ee) && 2 === ee.length) {
              var Me = 0 === ee[1].indexOf("fa-") ? ee[1].slice(3) : ee[1],
                Pe = JP(ee[0]);
              return {
                prefix: Pe,
                iconName: aP(Pe, Me) || Me
              }
            }
            if ("string" === typeof ee && (ee.indexOf("".concat(TM.cssPrefix, "-")) > -1 || ee.match(XM))) {
              var Be = GP(ee.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Be.prefix || wP(),
                iconName: aP(Be.prefix, Be.iconName) || Be.iconName
              }
            }
            if ("string" === typeof ee) {
              var fe = wP();
              return {
                prefix: fe,
                iconName: aP(fe, ee) || ee
              }
            }
          }
        },
        library: pP,
        findIconDefinition: zP,
        toHtml: FP
      },
      sP = function() {
        var ee = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Me = void 0 === ee ? be : ee;
        (Object.keys(fP.styles).length > 0 || TM.autoFetchSvg) && Ae && TM.autoReplaceSvg && jP.dom.i2svg({
          node: Me
        })
      };

    function hP(ee, Me) {
      return Object.defineProperty(ee, "abstract", {
        get: Me
      }), Object.defineProperty(ee, "html", {
        get: function() {
          return ee.abstract.map((function(ee) {
            return FP(ee)
          }))
        }
      }), Object.defineProperty(ee, "node", {
        get: function() {
          if (Ae) {
            var Me = be.createElement("div");
            return Me.innerHTML = ee.html, Me.children
          }
        }
      }), ee
    }

    function tP(ee) {
      var Me = ee.icons,
        Pe = Me.main,
        Be = Me.mask,
        fe = ee.prefix,
        Ee = ee.iconName,
        Ne = ee.transform,
        Qe = ee.symbol,
        ge = ee.maskId,
        Ue = ee.extra,
        Ke = ee.watchable,
        ke = void 0 !== Ke && Ke,
        ie = Be.found ? Be : Pe,
        de = ie.width,
        me = ie.height,
        Oe = [TM.replacementClass, Ee ? "".concat(TM.cssPrefix, "-").concat(Ee) : ""].filter((function(ee) {
          return -1 === Ue.classes.indexOf(ee)
        })).filter((function(ee) {
          return "" !== ee || !!ee
        })).concat(Ue.classes).join(" "),
        Re = {
          children: [],
          attributes: Fe(Fe({}, Ue.attributes), {}, {
            "data-prefix": fe,
            "data-icon": Ee,
            class: Oe,
            role: Ue.attributes.role || "img",
            viewBox: "0 0 ".concat(de, " ").concat(me)
          })
        };
      (function(ee) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Me) {
          return Me in ee
        }))
      })(Ue.attributes) || Ue.attributes["aria-hidden"] || (Re.attributes["aria-hidden"] = "true"), ke && (Re.attributes[OM] = "");
      var ue = Fe(Fe({}, Re), {}, {
          prefix: fe,
          iconName: Ee,
          main: Pe,
          mask: Be,
          maskId: ge,
          transform: Ne,
          symbol: Qe,
          styles: Fe({}, Ue.styles)
        }),
        Ze = Be.found && Pe.found ? qP("generateAbstractMask", ue) || {
          children: [],
          attributes: {}
        } : qP("generateAbstractIcon", ue) || {
          children: [],
          attributes: {}
        },
        Se = Ze.children,
        re = Ze.attributes;
      return ue.children = Se, ue.attributes = re, Qe ? function(ee) {
        var Me = ee.prefix,
          Pe = ee.iconName,
          Be = ee.children,
          fe = ee.attributes,
          Ee = ee.symbol,
          Ne = !0 === Ee ? "".concat(Me, "-").concat(TM.cssPrefix, "-").concat(Pe) : Ee;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Fe(Fe({}, fe), {}, {
              id: Ne
            }),
            children: Be
          }]
        }]
      }(ue) : function(ee) {
        var Me = ee.children,
          Pe = ee.main,
          Be = ee.mask,
          fe = ee.attributes,
          Ee = ee.styles,
          Ne = ee.transform;
        if (hM(Ne) && Pe.found && !Be.found) {
          var Qe = {
            x: Pe.width / Pe.height / 2,
            y: .5
          };
          fe.style = sM(Fe(Fe({}, Ee), {}, {
            "transform-origin": "".concat(Qe.x + Ne.x / 16, "em ").concat(Qe.y + Ne.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: fe,
          children: Me
        }]
      }(ue)
    }

    function eB(ee) {
      var Me = ee.content,
        Pe = ee.width,
        Be = ee.height,
        fe = ee.transform,
        Ee = ee.extra,
        Ne = ee.watchable,
        Qe = void 0 !== Ne && Ne,
        ge = Fe(Fe({}, Ee.attributes), {}, {
          class: Ee.classes.join(" ")
        });
      Qe && (ge[OM] = "");
      var Ue = Fe({}, Ee.styles);
      hM(fe) && (Ue.transform = function(ee) {
        var Me = ee.transform,
          Pe = ee.width,
          Be = void 0 === Pe ? 16 : Pe,
          fe = ee.height,
          Ee = void 0 === fe ? 16 : fe,
          Ne = ee.startCentered,
          Qe = void 0 !== Ne && Ne,
          Fe = "";
        return Fe += Qe && ae ? "translate(".concat(Me.x / HM - Be / 2, "em, ").concat(Me.y / HM - Ee / 2, "em) ") : Qe ? "translate(calc(-50% + ".concat(Me.x / HM, "em), calc(-50% + ").concat(Me.y / HM, "em)) ") : "translate(".concat(Me.x / HM, "em, ").concat(Me.y / HM, "em) "), Fe += "scale(".concat(Me.size / HM * (Me.flipX ? -1 : 1), ", ").concat(Me.size / HM * (Me.flipY ? -1 : 1), ") "), Fe + "rotate(".concat(Me.rotate, "deg) ")
      }({
        transform: fe,
        startCentered: !0,
        width: Pe,
        height: Be
      }), Ue["-webkit-transform"] = Ue.transform);
      var Ke = sM(Ue);
      Ke.length > 0 && (ge.style = Ke);
      var ke = [];
      return ke.push({
        tag: "span",
        attributes: ge,
        children: [Me]
      }), ke
    }
    var MB = fP.styles;

    function PB(ee) {
      var Me = ee[0],
        Pe = ee[1],
        Be = ge(ee.slice(4), 1)[0];
      return {
        found: !0,
        width: Me,
        height: Pe,
        icon: Array.isArray(Be) ? {
          tag: "g",
          attributes: {
            class: "".concat(TM.cssPrefix, "-").concat(yM.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(TM.cssPrefix, "-").concat(yM.SECONDARY),
              fill: "currentColor",
              d: Be[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(TM.cssPrefix, "-").concat(yM.PRIMARY),
              fill: "currentColor",
              d: Be[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Be
          }
        }
      }
    }
    var BB = {
      found: !1,
      width: 512,
      height: 512
    };

    function fB(ee, Me) {
      var Pe = Me;
      return "fa" === Me && null !== TM.styleDefault && (Me = wP()), new Promise((function(Be, fe) {
        if ("fa" === Pe) {
          var Ee = oP(ee) || {};
          ee = Ee.iconName || ee, Me = Ee.prefix || Me
        }
        if (ee && Me && MB[Me] && MB[Me][ee]) return Be(PB(MB[Me][ee]));
        ! function(ee, Me) {
          DM || TM.showMissingIcons || !ee || console.error('Icon with name "'.concat(ee, '" and prefix "').concat(Me, '" is missing.'))
        }(ee, Me), Be(Fe(Fe({}, BB), {}, {
          icon: TM.showMissingIcons && ee && qP("missingIconAbstract") || {}
        }))
      }))
    }
    var EB = function() {},
      NB = TM.measurePerformance && ne && ne.mark && ne.measure ? ne : {
        mark: EB,
        measure: EB
      },
      QB = 'FA "7.2.0"',
      FB = function(ee) {
        NB.mark("".concat(QB, " ").concat(ee, " ends")), NB.measure("".concat(QB, " ").concat(ee), "".concat(QB, " ").concat(ee, " begins"), "".concat(QB, " ").concat(ee, " ends"))
      },
      gB = function(ee) {
        return NB.mark("".concat(QB, " ").concat(ee, " begins")),
          function() {
            return FB(ee)
          }
      },
      UB = function() {};

    function KB(ee) {
      return "string" === typeof(ee.getAttribute ? ee.getAttribute(OM) : null)
    }

    function kB(ee) {
      return be.createElementNS("http://www.w3.org/2000/svg", ee)
    }

    function iB(ee) {
      return be.createElement(ee)
    }

    function dB(ee) {
      var Me = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Pe = void 0 === Me ? "svg" === ee.tag ? kB : iB : Me;
      if ("string" === typeof ee) return be.createTextNode(ee);
      var Be = Pe(ee.tag);
      return Object.keys(ee.attributes || []).forEach((function(Me) {
        Be.setAttribute(Me, ee.attributes[Me])
      })), (ee.children || []).forEach((function(ee) {
        Be.appendChild(dB(ee, {
          ceFn: Pe
        }))
      })), Be
    }
    var mB = {
      replace: function(ee) {
        var Me = ee[0];
        if (Me.parentNode)
          if (ee[1].forEach((function(ee) {
              Me.parentNode.insertBefore(dB(ee), Me)
            })), null === Me.getAttribute(OM) && TM.keepOriginalSource) {
            var Pe = be.createComment(function(ee) {
              var Me = " ".concat(ee.outerHTML, " ");
              return "".concat(Me, "Font Awesome fontawesome.com ")
            }(Me));
            Me.parentNode.replaceChild(Pe, Me)
          } else Me.remove()
      },
      nest: function(ee) {
        var Me = ee[0],
          Pe = ee[1];
        if (~cM(Me).indexOf(TM.replacementClass)) return mB.replace(ee);
        var Be = new RegExp("".concat(TM.cssPrefix, "-.*"));
        if (delete Pe[0].attributes.id, Pe[0].attributes.class) {
          var fe = Pe[0].attributes.class.split(" ").reduce((function(ee, Me) {
            return Me === TM.replacementClass || Me.match(Be) ? ee.toSvg.push(Me) : ee.toNode.push(Me), ee
          }), {
            toNode: [],
            toSvg: []
          });
          Pe[0].attributes.class = fe.toSvg.join(" "), 0 === fe.toNode.length ? Me.removeAttribute("class") : Me.setAttribute("class", fe.toNode.join(" "))
        }
        var Ee = Pe.map((function(ee) {
          return FP(ee)
        })).join("\n");
        Me.setAttribute(OM, ""), Me.innerHTML = Ee
      }
    };

    function OB(ee) {
      ee()
    }

    function RB(ee, Me) {
      var Pe = "function" === typeof Me ? Me : UB;
      if (0 === ee.length) Pe();
      else {
        var Be = OB;
        "async" === TM.mutateApproach && (Be = De.requestAnimationFrame || OB), Be((function() {
          var Me = !0 === TM.autoReplaceSvg ? mB.replace : mB[TM.autoReplaceSvg] || mB.replace,
            Be = gB("mutate");
          ee.map(Me), Be(), Pe()
        }))
      }
    }
    var uB = !1;

    function ZB() {
      uB = !0
    }

    function SB() {
      uB = !1
    }
    var rB = null;

    function IB(ee) {
      if (ve && TM.observeMutations) {
        var Me = ee.treeCallback,
          Pe = void 0 === Me ? UB : Me,
          Be = ee.nodeCallback,
          fe = void 0 === Be ? UB : Be,
          Ee = ee.pseudoElementsCallback,
          Ne = void 0 === Ee ? UB : Ee,
          Qe = ee.observeMutationsRoot,
          Fe = void 0 === Qe ? be : Qe;
        rB = new ve((function(ee) {
          if (!uB) {
            var Me = wP();
            pM(ee).forEach((function(ee) {
              if ("childList" === ee.type && ee.addedNodes.length > 0 && !KB(ee.addedNodes[0]) && (TM.searchPseudoElements && Ne(ee.target), Pe(ee.target)), "attributes" === ee.type && ee.target.parentNode && TM.searchPseudoElements && Ne([ee.target], !0), "attributes" === ee.type && KB(ee.target) && ~VM.indexOf(ee.attributeName))
                if ("class" === ee.attributeName && function(ee) {
                    var Me = ee.getAttribute ? ee.getAttribute(uM) : null,
                      Pe = ee.getAttribute ? ee.getAttribute(ZM) : null;
                    return Me && Pe
                  }(ee.target)) {
                  var Be = GP(cM(ee.target)),
                    Ee = Be.prefix,
                    Qe = Be.iconName;
                  ee.target.setAttribute(uM, Ee || Me), Qe && ee.target.setAttribute(ZM, Qe)
                } else(Fe = ee.target) && Fe.classList && Fe.classList.contains && Fe.classList.contains(TM.replacementClass) && fe(ee.target);
              var Fe
            }))
          }
        })), Ae && rB.observe(Fe, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function DB(ee) {
      var Me, Pe, Be = ee.getAttribute("data-prefix"),
        fe = ee.getAttribute("data-icon"),
        Ee = void 0 !== ee.innerText ? ee.innerText.trim() : "",
        Ne = GP(cM(ee));
      return Ne.prefix || (Ne.prefix = wP()), Be && fe && (Ne.prefix = Be, Ne.iconName = fe), Ne.iconName && Ne.prefix || (Ne.prefix && Ee.length > 0 && (Ne.iconName = (Me = Ne.prefix, Pe = ee.innerText, (SP[Me] || {})[Pe] || AP(Ne.prefix, KP(ee.innerText)))), !Ne.iconName && TM.autoFetchSvg && ee.firstChild && ee.firstChild.nodeType === Node.TEXT_NODE && (Ne.iconName = ee.firstChild.data)), Ne
    }

    function bB(ee) {
      var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Pe = DB(ee),
        Be = Pe.iconName,
        fe = Pe.prefix,
        Ee = Pe.rest,
        Ne = function(ee) {
          return pM(ee.attributes).reduce((function(ee, Me) {
            return "class" !== ee.name && "style" !== ee.name && (ee[Me.name] = Me.value), ee
          }), {})
        }(ee),
        Qe = xP("parseNodeAttributes", {}, ee),
        ge = Me.styleParser ? function(ee) {
          var Me = ee.getAttribute("style"),
            Pe = [];
          return Me && (Pe = Me.split(";").reduce((function(ee, Me) {
            var Pe = Me.split(":"),
              Be = Pe[0],
              fe = Pe.slice(1);
            return Be && fe.length > 0 && (ee[Be] = fe.join(":").trim()), ee
          }), {})), Pe
        }(ee) : [];
      return Fe({
        iconName: Be,
        prefix: fe,
        transform: qM,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Ee,
          styles: ge,
          attributes: Ne
        }
      }, Qe)
    }
    var vB = fP.styles;

    function nB(ee) {
      var Me = "nest" === TM.autoReplaceSvg ? bB(ee, {
        styleParser: !1
      }) : bB(ee);
      return ~Me.extra.classes.indexOf(lM) ? qP("generateLayersText", ee, Me) : qP("generateSvgReplacementMutation", ee, Me)
    }

    function AB(ee) {
      var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Ae) return Promise.resolve();
      var Pe = be.documentElement.classList,
        Be = function(ee) {
          return Pe.add("".concat(SM, "-").concat(ee))
        },
        fe = function(ee) {
          return Pe.remove("".concat(SM, "-").concat(ee))
        },
        Ee = TM.autoFetchSvg ? [].concat(Ue(eM), Ue(UM)) : we.concat(Object.keys(vB));
      Ee.includes("fa") || Ee.push("fa");
      var Ne = [".".concat(lM, ":not([").concat(OM, "])")].concat(Ee.map((function(ee) {
        return ".".concat(ee, ":not([").concat(OM, "])")
      }))).join(", ");
      if (0 === Ne.length) return Promise.resolve();
      var Qe = [];
      try {
        Qe = pM(ee.querySelectorAll(Ne))
      } catch (Ke) {}
      if (!(Qe.length > 0)) return Promise.resolve();
      Be("pending"), fe("complete");
      var Fe = gB("onTree"),
        ge = Qe.reduce((function(ee, Me) {
          try {
            var Pe = nB(Me);
            Pe && ee.push(Pe)
          } catch (Ke) {
            DM || "MissingIcon" === Ke.name && console.error(Ke)
          }
          return ee
        }), []);
      return new Promise((function(ee, Pe) {
        Promise.all(ge).then((function(Pe) {
          RB(Pe, (function() {
            Be("active"), Be("complete"), fe("pending"), "function" === typeof Me && Me(), Fe(), ee()
          }))
        })).catch((function(ee) {
          Fe(), Pe(ee)
        }))
      }))
    }

    function aB(ee) {
      var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      nB(ee).then((function(ee) {
        ee && RB([ee], Me)
      }))
    }
    var oB = function(ee) {
        var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = Me.transform,
          Be = void 0 === Pe ? qM : Pe,
          fe = Me.symbol,
          Ee = void 0 !== fe && fe,
          Ne = Me.mask,
          Qe = void 0 === Ne ? null : Ne,
          ge = Me.maskId,
          Ue = void 0 === ge ? null : ge,
          Ke = Me.classes,
          ke = void 0 === Ke ? [] : Ke,
          ie = Me.attributes,
          de = void 0 === ie ? {} : ie,
          me = Me.styles,
          Oe = void 0 === me ? {} : me;
        if (ee) {
          var Re = ee.prefix,
            ue = ee.iconName,
            Ze = ee.icon;
          return hP(Fe({
            type: "icon"
          }, ee), (function() {
            return HP("beforeDOMElementCreation", {
              iconDefinition: ee,
              params: Me
            }), tP({
              icons: {
                main: PB(Ze),
                mask: Qe ? PB(Qe.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Re,
              iconName: ue,
              transform: Fe(Fe({}, qM), Be),
              symbol: Ee,
              maskId: Ue,
              extra: {
                attributes: de,
                styles: Oe,
                classes: ke
              }
            })
          }))
        }
      },
      wB = {
        mixout: function() {
          return {
            icon: (ee = oB, function(Me) {
              var Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Be = (Me || {}).icon ? Me : zP(Me || {}),
                fe = Pe.mask;
              return fe && (fe = (fe || {}).icon ? fe : zP(fe || {})), ee(Be, Fe(Fe({}, Pe), {}, {
                mask: fe
              }))
            })
          };
          var ee
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ee) {
              return ee.treeCallback = AB, ee.nodeCallback = aB, ee
            }
          }
        },
        provides: function(ee) {
          ee.i2svg = function(ee) {
            var Me = ee.node,
              Pe = void 0 === Me ? be : Me,
              Be = ee.callback;
            return AB(Pe, void 0 === Be ? function() {} : Be)
          }, ee.generateSvgReplacementMutation = function(ee, Me) {
            var Pe = Me.iconName,
              Be = Me.prefix,
              fe = Me.transform,
              Ee = Me.symbol,
              Ne = Me.mask,
              Qe = Me.maskId,
              Fe = Me.extra;
            return new Promise((function(Me, Ue) {
              Promise.all([fB(Pe, Be), Ne.iconName ? fB(Ne.iconName, Ne.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Ne) {
                var Ue = ge(Ne, 2),
                  Ke = Ue[0],
                  ke = Ue[1];
                Me([ee, tP({
                  icons: {
                    main: Ke,
                    mask: ke
                  },
                  prefix: Be,
                  iconName: Pe,
                  transform: fe,
                  symbol: Ee,
                  maskId: Qe,
                  extra: Fe,
                  watchable: !0
                })])
              })).catch(Ue)
            }))
          }, ee.generateAbstractIcon = function(ee) {
            var Me, Pe = ee.children,
              Be = ee.attributes,
              fe = ee.main,
              Ee = ee.transform,
              Ne = sM(ee.styles);
            return Ne.length > 0 && (Be.style = Ne), hM(Ee) && (Me = qP("generateAbstractTransformGrouping", {
              main: fe,
              transform: Ee,
              containerWidth: fe.width,
              iconWidth: fe.width
            })), Pe.push(Me || fe.icon), {
              children: Pe,
              attributes: Be
            }
          }
        }
      },
      JB = {
        mixout: function() {
          return {
            layer: function(ee) {
              var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Pe = Me.classes,
                Be = void 0 === Pe ? [] : Pe;
              return hP({
                type: "layer"
              }, (function() {
                HP("beforeDOMElementCreation", {
                  assembler: ee,
                  params: Me
                });
                var Pe = [];
                return ee((function(ee) {
                  Array.isArray(ee) ? ee.map((function(ee) {
                    Pe = Pe.concat(ee.abstract)
                  })) : Pe = Pe.concat(ee.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(TM.cssPrefix, "-layers")].concat(Ue(Be)).join(" ")
                  },
                  children: Pe
                }]
              }))
            }
          }
        }
      },
      XB = {
        mixout: function() {
          return {
            counter: function(ee) {
              var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Pe = Me.title,
                Be = void 0 === Pe ? null : Pe,
                fe = Me.classes,
                Ee = void 0 === fe ? [] : fe,
                Ne = Me.attributes,
                Qe = void 0 === Ne ? {} : Ne,
                ge = Me.styles,
                Ke = void 0 === ge ? {} : ge;
              return hP({
                type: "counter",
                content: ee
              }, (function() {
                return HP("beforeDOMElementCreation", {
                    content: ee,
                    params: Me
                  }),
                  function(ee) {
                    var Me = ee.content,
                      Pe = ee.extra,
                      Be = Fe(Fe({}, Pe.attributes), {}, {
                        class: Pe.classes.join(" ")
                      }),
                      fe = sM(Pe.styles);
                    fe.length > 0 && (Be.style = fe);
                    var Ee = [];
                    return Ee.push({
                      tag: "span",
                      attributes: Be,
                      children: [Me]
                    }), Ee
                  }({
                    content: ee.toString(),
                    title: Be,
                    extra: {
                      attributes: Qe,
                      styles: Ke,
                      classes: ["".concat(TM.cssPrefix, "-layers-counter")].concat(Ue(Ee))
                    }
                  })
              }))
            }
          }
        }
      },
      lB = {
        mixout: function() {
          return {
            text: function(ee) {
              var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Pe = Me.transform,
                Be = void 0 === Pe ? qM : Pe,
                fe = Me.classes,
                Ee = void 0 === fe ? [] : fe,
                Ne = Me.attributes,
                Qe = void 0 === Ne ? {} : Ne,
                ge = Me.styles,
                Ke = void 0 === ge ? {} : ge;
              return hP({
                type: "text",
                content: ee
              }, (function() {
                return HP("beforeDOMElementCreation", {
                  content: ee,
                  params: Me
                }), eB({
                  content: ee,
                  transform: Fe(Fe({}, qM), Be),
                  extra: {
                    attributes: Qe,
                    styles: Ke,
                    classes: ["".concat(TM.cssPrefix, "-layers-text")].concat(Ue(Ee))
                  }
                })
              }))
            }
          }
        },
        provides: function(ee) {
          ee.generateLayersText = function(ee, Me) {
            var Pe = Me.transform,
              Be = Me.extra,
              fe = null,
              Ee = null;
            if (ae) {
              var Ne = parseInt(getComputedStyle(ee).fontSize, 10),
                Qe = ee.getBoundingClientRect();
              fe = Qe.width / Ne, Ee = Qe.height / Ne
            }
            return Promise.resolve([ee, eB({
              content: ee.innerHTML,
              width: fe,
              height: Ee,
              transform: Pe,
              extra: Be,
              watchable: !0
            })])
          }
        }
      },
      GB = new RegExp('"', "ug"),
      VB = [1105920, 1112319],
      yB = Fe(Fe(Fe(Fe({}, {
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
      LB = Object.keys(yB).reduce((function(ee, Me) {
        return ee[Me.toLowerCase()] = yB[Me], ee
      }), {}),
      CB = Object.keys(LB).reduce((function(ee, Me) {
        var Pe = LB[Me];
        return ee[Me] = Pe[900] || Ue(Object.entries(Pe))[0][1], ee
      }), {});

    function WB(ee, Me) {
      var Pe = "".concat("data-fa-pseudo-element-pending").concat(Me.replace(":", "-"));
      return new Promise((function(Be, fe) {
        if (null !== ee.getAttribute(Pe)) return Be();
        var Ee = pM(ee.children).filter((function(ee) {
            return ee.getAttribute(RM) === Me
          }))[0],
          Ne = De.getComputedStyle(ee, Me),
          Qe = Ne.getPropertyValue("font-family"),
          ge = Qe.match(GM),
          Ke = Ne.getPropertyValue("font-weight"),
          ke = Ne.getPropertyValue("content");
        if (Ee && !ge) return ee.removeChild(Ee), Be();
        if (ge && "none" !== ke && "" !== ke) {
          var ie = Ne.getPropertyValue("content"),
            de = function(ee, Me) {
              var Pe = ee.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Be = parseInt(Me),
                fe = isNaN(Be) ? "normal" : Be;
              return (LB[Pe] || {})[fe] || CB[Pe]
            }(Qe, Ke),
            me = function(ee) {
              return KP(Ue(ee.replace(GB, ""))[0] || "")
            }(ie),
            Oe = ge[0].startsWith("FontAwesome"),
            Re = function(ee) {
              var Me = ee.getPropertyValue("font-feature-settings").includes("ss01"),
                Pe = ee.getPropertyValue("content").replace(GB, ""),
                Be = Pe.codePointAt(0),
                fe = Be >= VB[0] && Be <= VB[1],
                Ee = 2 === Pe.length && Pe[0] === Pe[1];
              return fe || Ee || Me
            }(Ne),
            ue = AP(de, me),
            Ze = ue;
          if (Oe) {
            var Se = function(ee) {
              var Me = IP[ee],
                Pe = AP("fas", ee);
              return Me || (Pe ? {
                prefix: "fas",
                iconName: Pe
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(me);
            Se.iconName && Se.prefix && (ue = Se.iconName, de = Se.prefix)
          }
          if (!ue || Re || Ee && Ee.getAttribute(uM) === de && Ee.getAttribute(ZM) === Ze) Be();
          else {
            ee.setAttribute(Pe, Ze), Ee && ee.removeChild(Ee);
            var re = {
                iconName: null,
                prefix: null,
                transform: qM,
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
              Ie = re.extra;
            Ie.attributes[RM] = Me, fB(ue, de).then((function(fe) {
              var Ee = tP(Fe(Fe({}, re), {}, {
                  icons: {
                    main: fe,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: de,
                  iconName: Ze,
                  extra: Ie,
                  watchable: !0
                })),
                Ne = be.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Me ? ee.insertBefore(Ne, ee.firstChild) : ee.appendChild(Ne), Ne.outerHTML = Ee.map((function(ee) {
                return FP(ee)
              })).join("\n"), ee.removeAttribute(Pe), Be()
            })).catch(fe)
          }
        } else Be()
      }))
    }

    function YB(ee) {
      return Promise.all([WB(ee, "::before"), WB(ee, "::after")])
    }

    function TB(ee) {
      return ee.parentNode !== document.head && !~rM.indexOf(ee.tagName.toUpperCase()) && !ee.getAttribute(RM) && (!ee.parentNode || "svg" !== ee.parentNode.tagName)
    }
    var xB = function(ee) {
        return !!ee && IM.some((function(Me) {
          return ee.includes(Me)
        }))
      },
      HB = function(ee) {
        if (!ee) return [];
        var Me = new Set,
          Pe = ee.split(/,(?![^()]*\))/).map((function(ee) {
            return ee.trim()
          }));
        Pe = Pe.flatMap((function(ee) {
          return ee.includes("(") ? ee : ee.split(",").map((function(ee) {
            return ee.trim()
          }))
        }));
        var Be, fe = Ee(Pe);
        try {
          for (fe.s(); !(Be = fe.n()).done;) {
            var Ne = Be.value;
            if (xB(Ne)) {
              var Qe = IM.reduce((function(ee, Me) {
                return ee.replace(Me, "")
              }), Ne);
              "" !== Qe && "*" !== Qe && Me.add(Qe)
            }
          }
        } catch (Fe) {
          fe.e(Fe)
        } finally {
          fe.f()
        }
        return Me
      };

    function qB(ee) {
      if (Ae) {
        var Me;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Me = ee;
        else if (TM.searchPseudoElementsFullScan) Me = ee.querySelectorAll("*");
        else {
          var Pe, Be = new Set,
            fe = Ee(document.styleSheets);
          try {
            for (fe.s(); !(Pe = fe.n()).done;) {
              var Ne = Pe.value;
              try {
                var Qe, Fe = Ee(Ne.cssRules);
                try {
                  for (Fe.s(); !(Qe = Fe.n()).done;) {
                    var ge, Ue = Qe.value,
                      Ke = Ee(HB(Ue.selectorText));
                    try {
                      for (Ke.s(); !(ge = Ke.n()).done;) {
                        var ke = ge.value;
                        Be.add(ke)
                      }
                    } catch (de) {
                      Ke.e(de)
                    } finally {
                      Ke.f()
                    }
                  }
                } catch (de) {
                  Fe.e(de)
                } finally {
                  Fe.f()
                }
              } catch (me) {
                TM.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Ne.href, " (").concat(me.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (de) {
            fe.e(de)
          } finally {
            fe.f()
          }
          if (!Be.size) return;
          var ie = Array.from(Be).join(", ");
          try {
            Me = ee.querySelectorAll(ie)
          } catch (Oe) {}
        }
        return new Promise((function(ee, Pe) {
          var Be = pM(Me).filter(TB).map(YB),
            fe = gB("searchPseudoElements");
          ZB(), Promise.all(Be).then((function() {
            fe(), SB(), ee()
          })).catch((function() {
            fe(), SB(), Pe()
          }))
        }))
      }
    }
    var zB = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ee) {
              return ee.pseudoElementsCallback = qB, ee
            }
          }
        },
        provides: function(ee) {
          ee.pseudoElements2svg = function(ee) {
            var Me = ee.node,
              Pe = void 0 === Me ? be : Me;
            TM.searchPseudoElements && qB(Pe)
          }
        }
      },
      pB = !1,
      cB = function(ee) {
        return ee.toLowerCase().split(" ").reduce((function(ee, Me) {
          var Pe = Me.toLowerCase().split("-"),
            Be = Pe[0],
            fe = Pe.slice(1).join("-");
          if (Be && "h" === fe) return ee.flipX = !0, ee;
          if (Be && "v" === fe) return ee.flipY = !0, ee;
          if (fe = parseFloat(fe), isNaN(fe)) return ee;
          switch (Be) {
            case "grow":
              ee.size = ee.size + fe;
              break;
            case "shrink":
              ee.size = ee.size - fe;
              break;
            case "left":
              ee.x = ee.x - fe;
              break;
            case "right":
              ee.x = ee.x + fe;
              break;
            case "up":
              ee.y = ee.y - fe;
              break;
            case "down":
              ee.y = ee.y + fe;
              break;
            case "rotate":
              ee.rotate = ee.rotate + fe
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
      jB = {
        mixout: function() {
          return {
            parse: {
              transform: function(ee) {
                return cB(ee)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ee, Me) {
              var Pe = Me.getAttribute("data-fa-transform");
              return Pe && (ee.transform = cB(Pe)), ee
            }
          }
        },
        provides: function(ee) {
          ee.generateAbstractTransformGrouping = function(ee) {
            var Me = ee.main,
              Pe = ee.transform,
              Be = ee.containerWidth,
              fe = ee.iconWidth,
              Ee = {
                transform: "translate(".concat(Be / 2, " 256)")
              },
              Ne = "translate(".concat(32 * Pe.x, ", ").concat(32 * Pe.y, ") "),
              Qe = "scale(".concat(Pe.size / 16 * (Pe.flipX ? -1 : 1), ", ").concat(Pe.size / 16 * (Pe.flipY ? -1 : 1), ") "),
              ge = "rotate(".concat(Pe.rotate, " 0 0)"),
              Ue = {
                outer: Ee,
                inner: {
                  transform: "".concat(Ne, " ").concat(Qe, " ").concat(ge)
                },
                path: {
                  transform: "translate(".concat(fe / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Fe({}, Ue.outer),
              children: [{
                tag: "g",
                attributes: Fe({}, Ue.inner),
                children: [{
                  tag: Me.icon.tag,
                  children: Me.icon.children,
                  attributes: Fe(Fe({}, Me.icon.attributes), Ue.path)
                }]
              }]
            }
          }
        }
      },
      sB = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function hB(ee) {
      var Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ee.attributes && (ee.attributes.fill || Me) && (ee.attributes.fill = "black"), ee
    }
    var tB = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ee, Me) {
              var Pe = Me.getAttribute("data-fa-mask"),
                Be = Pe ? GP(Pe.split(" ").map((function(ee) {
                  return ee.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Be.prefix || (Be.prefix = wP()), ee.mask = Be, ee.maskId = Me.getAttribute("data-fa-mask-id"), ee
            }
          }
        },
        provides: function(ee) {
          ee.generateAbstractMask = function(ee) {
            var Me, Pe = ee.children,
              Be = ee.attributes,
              fe = ee.main,
              Ee = ee.mask,
              Ne = ee.maskId,
              Qe = ee.transform,
              ge = fe.width,
              Ue = fe.icon,
              Ke = Ee.width,
              ke = Ee.icon,
              ie = function(ee) {
                var Me = ee.transform,
                  Pe = ee.containerWidth,
                  Be = ee.iconWidth,
                  fe = {
                    transform: "translate(".concat(Pe / 2, " 256)")
                  },
                  Ee = "translate(".concat(32 * Me.x, ", ").concat(32 * Me.y, ") "),
                  Ne = "scale(".concat(Me.size / 16 * (Me.flipX ? -1 : 1), ", ").concat(Me.size / 16 * (Me.flipY ? -1 : 1), ") "),
                  Qe = "rotate(".concat(Me.rotate, " 0 0)");
                return {
                  outer: fe,
                  inner: {
                    transform: "".concat(Ee, " ").concat(Ne, " ").concat(Qe)
                  },
                  path: {
                    transform: "translate(".concat(Be / 2 * -1, " -256)")
                  }
                }
              }({
                transform: Qe,
                containerWidth: Ke,
                iconWidth: ge
              }),
              de = {
                tag: "rect",
                attributes: Fe(Fe({}, sB), {}, {
                  fill: "white"
                })
              },
              me = Ue.children ? {
                children: Ue.children.map(hB)
              } : {},
              Oe = {
                tag: "g",
                attributes: Fe({}, ie.inner),
                children: [hB(Fe({
                  tag: Ue.tag,
                  attributes: Fe(Fe({}, Ue.attributes), ie.path)
                }, me))]
              },
              Re = {
                tag: "g",
                attributes: Fe({}, ie.outer),
                children: [Oe]
              },
              ue = "mask-".concat(Ne || zM()),
              Ze = "clip-".concat(Ne || zM()),
              Se = {
                tag: "mask",
                attributes: Fe(Fe({}, sB), {}, {
                  id: ue,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [de, Re]
              },
              re = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Ze
                  },
                  children: (Me = ke, "g" === Me.tag ? Me.children : [Me])
                }, Se]
              };
            return Pe.push(re, {
              tag: "rect",
              attributes: Fe({
                fill: "currentColor",
                "clip-path": "url(#".concat(Ze, ")"),
                mask: "url(#".concat(ue, ")")
              }, sB)
            }), {
              children: Pe,
              attributes: Be
            }
          }
        }
      },
      ef = {
        provides: function(ee) {
          var Me = !1;
          De.matchMedia && (Me = De.matchMedia("(prefers-reduced-motion: reduce)").matches), ee.missingIconAbstract = function() {
            var ee = [],
              Pe = {
                fill: "currentColor"
              },
              Be = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ee.push({
              tag: "path",
              attributes: Fe(Fe({}, Pe), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var fe = Fe(Fe({}, Be), {}, {
                attributeName: "opacity"
              }),
              Ee = {
                tag: "circle",
                attributes: Fe(Fe({}, Pe), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Me || Ee.children.push({
              tag: "animate",
              attributes: Fe(Fe({}, Be), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Fe(Fe({}, fe), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ee.push(Ee), ee.push({
              tag: "path",
              attributes: Fe(Fe({}, Pe), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Me ? [] : [{
                tag: "animate",
                attributes: Fe(Fe({}, fe), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Me || ee.push({
              tag: "path",
              attributes: Fe(Fe({}, Pe), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Fe(Fe({}, fe), {}, {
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
    ! function(ee, Me) {
      var Pe = Me.mixoutsTo;
      CP = ee, WP = {}, Object.keys(YP).forEach((function(ee) {
        -1 === TP.indexOf(ee) && delete YP[ee]
      })), CP.forEach((function(ee) {
        var Me = ee.mixout ? ee.mixout() : {};
        if (Object.keys(Me).forEach((function(ee) {
            "function" === typeof Me[ee] && (Pe[ee] = Me[ee]), "object" === ke(Me[ee]) && Object.keys(Me[ee]).forEach((function(Be) {
              Pe[ee] || (Pe[ee] = {}), Pe[ee][Be] = Me[ee][Be]
            }))
          })), ee.hooks) {
          var Be = ee.hooks();
          Object.keys(Be).forEach((function(ee) {
            WP[ee] || (WP[ee] = []), WP[ee].push(Be[ee])
          }))
        }
        ee.provides && ee.provides(YP)
      }))
    }([PP, wB, JB, XB, lB, zB, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              ZB(), pB = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            IB(xP("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            rB && rB.disconnect()
          },
          watch: function(ee) {
            var Me = ee.observeMutationsRoot;
            pB ? SB() : IB(xP("mutationObserverCallbacks", {
              observeMutationsRoot: Me
            }))
          }
        }
      }
    }, jB, tB, ef, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ee, Me) {
            var Pe = Me.getAttribute("data-fa-symbol"),
              Be = null !== Pe && ("" === Pe || Pe);
            return ee.symbol = Be, ee
          }
        }
      }
    }], {
      mixoutsTo: jP
    });
    var Mf = jP.noAuto,
      Pf = jP.config,
      Bf = jP.library,
      ff = jP.dom,
      Ef = jP.parse,
      Nf = jP.findIconDefinition,
      Qf = jP.toHtml,
      Ff = jP.icon,
      gf = jP.layer,
      Uf = jP.text,
      Kf = jP.counter
  },
  7959: ee => {
    ee.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);