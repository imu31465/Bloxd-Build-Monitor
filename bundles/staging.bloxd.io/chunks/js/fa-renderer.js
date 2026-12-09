/*! For license information please see pj3onf.fa-renderer.6549998e.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  8803: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      FontAwesomeIcon: () => Ge
    });
    var le = je(8795),
      Me = je(7022),
      ae = je.n(Me),
      Re = je(69);

    function ne(ee, Qe) {
      (null == Qe || Qe > ee.length) && (Qe = ee.length);
      for (var je = 0, le = Array(Qe); je < Qe; je++) le[je] = ee[je];
      return le
    }

    function Ye(ee, Qe, je) {
      return (Qe = function(ee) {
        var Qe = function(ee, Qe) {
          if ("object" != typeof ee || !ee) return ee;
          var je = ee[Symbol.toPrimitive];
          if (void 0 !== je) {
            var le = je.call(ee, Qe || "default");
            if ("object" != typeof le) return le;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Qe ? String : Number)(ee)
        }(ee, "string");
        return "symbol" == typeof Qe ? Qe : Qe + ""
      }(Qe)) in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }

    function re(ee, Qe) {
      var je = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var le = Object.getOwnPropertySymbols(ee);
        Qe && (le = le.filter((function(Qe) {
          return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
        }))), je.push.apply(je, le)
      }
      return je
    }

    function oe(ee) {
      for (var Qe = 1; Qe < arguments.length; Qe++) {
        var je = null != arguments[Qe] ? arguments[Qe] : {};
        Qe % 2 ? re(Object(je), !0).forEach((function(Qe) {
          Ye(ee, Qe, je[Qe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : re(Object(je)).forEach((function(Qe) {
          Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
        }))
      }
      return ee
    }

    function Ke(ee, Qe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Qe) {
        var je = null == ee ? null : "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null != je) {
          var le, Me, ae, Re, ne = [],
            Ye = !0,
            re = !1;
          try {
            if (ae = (je = je.call(ee)).next, 0 === Qe) {
              if (Object(je) !== je) return;
              Ye = !1
            } else
              for (; !(Ye = (le = ae.call(je)).done) && (ne.push(le.value), ne.length !== Qe); Ye = !0);
          } catch (ee) {
            re = !0, Me = ee
          } finally {
            try {
              if (!Ye && null != je.return && (Re = je.return(), Object(Re) !== Re)) return
            } finally {
              if (re) throw Me
            }
          }
          return ne
        }
      }(ee, Qe) || we(ee, Qe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ie(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return ne(ee)
      }(ee) || function(ee) {
        if ("undefined" != typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || we(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ae(ee) {
      return Ae = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, Ae(ee)
    }

    function we(ee, Qe) {
      if (ee) {
        if ("string" == typeof ee) return ne(ee, Qe);
        var je = {}.toString.call(ee).slice(8, -1);
        return "Object" === je && ee.constructor && (je = ee.constructor.name), "Map" === je || "Set" === je ? Array.from(ee) : "Arguments" === je || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(je) ? ne(ee, Qe) : void 0
      }
    }
    var fe;
    try {
      var Ne = je(8809);
      fe = Ne.version
    } catch (ge) {
      fe = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Pe(ee) {
      var Qe = ee.beat,
        je = ee.fade,
        le = ee.beatFade,
        Me = ee.bounce,
        ae = ee.shake,
        Re = ee.flash,
        ne = ee.spin,
        re = ee.spinPulse,
        oe = ee.spinReverse,
        ie = ee.pulse,
        Ae = ee.fixedWidth,
        we = ee.inverse,
        Ne = ee.border,
        Pe = ee.listItem,
        me = ee.flip,
        pe = ee.size,
        ce = ee.rotation,
        ve = ee.pull,
        Se = ee.swapOpacity,
        he = ee.rotateBy,
        Ge = ee.widthAuto,
        Fe = function(ee, Qe) {
          for (var je = Ke(ee.split("-"), 2), le = je[0], Me = je[1], ae = Ke(Qe.split("-"), 2), Re = ae[0], ne = ae[1], Ye = le.split("."), re = Re.split("."), oe = 0; oe < Math.max(Ye.length, re.length); oe++) {
            var ie = Ye[oe] || "0",
              Ae = re[oe] || "0",
              we = parseInt(ie, 10),
              fe = parseInt(Ae, 10);
            if (we !== fe) return we > fe
          }
          for (var Ne = 0; Ne < Math.max(Ye.length, re.length); Ne++) {
            var Pe = Ye[Ne] || "0",
              me = re[Ne] || "0";
            if (Pe !== me && Pe.length !== me.length) return Pe.length < me.length
          }
          return !(Me && !ne)
        }(fe, "7.0.0"),
        ge = Ye(Ye(Ye(Ye(Ye(Ye({
          "fa-beat": Qe,
          "fa-fade": je,
          "fa-beat-fade": le,
          "fa-bounce": Me,
          "fa-shake": ae,
          "fa-flash": Re,
          "fa-spin": ne,
          "fa-spin-reverse": oe,
          "fa-spin-pulse": re,
          "fa-pulse": ie,
          "fa-fw": Ae,
          "fa-inverse": we,
          "fa-border": Ne,
          "fa-li": Pe,
          "fa-flip": !0 === me,
          "fa-flip-horizontal": "horizontal" === me || "both" === me,
          "fa-flip-vertical": "vertical" === me || "both" === me
        }, "fa-".concat(pe), "undefined" !== typeof pe && null !== pe), "fa-rotate-".concat(ce), "undefined" !== typeof ce && null !== ce && 0 !== ce), "fa-pull-".concat(ve), "undefined" !== typeof ve && null !== ve), "fa-swap-opacity", Se), "fa-rotate-by", Fe && he), "fa-width-auto", Fe && Ge);
      return Object.keys(ge).map((function(ee) {
        return ge[ee] ? ee : null
      })).filter((function(ee) {
        return ee
      }))
    }

    function me(ee) {
      return Qe = ee, (Qe -= 0) === Qe ? ee : (ee = ee.replace(/[\-_\s]+(.)?/g, (function(ee, Qe) {
        return Qe ? Qe.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + ee.substr(1);
      var Qe
    }
    var pe = ["style"];
    var ce = !1;
    try {
      ce = !0
    } catch (ge) {}

    function ve(ee) {
      return ee && "object" === Ae(ee) && ee.prefix && ee.iconName && ee.icon ? ee : le.parse.icon ? le.parse.icon(ee) : null === ee ? null : ee && "object" === Ae(ee) && ee.prefix && ee.iconName ? ee : Array.isArray(ee) && 2 === ee.length ? {
        prefix: ee[0],
        iconName: ee[1]
      } : "string" === typeof ee ? {
        prefix: "fas",
        iconName: ee
      } : void 0
    }

    function Se(ee, Qe) {
      return Array.isArray(Qe) && Qe.length > 0 || !Array.isArray(Qe) && Qe ? Ye({}, ee, Qe) : {}
    }
    var he = {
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
      Ge = Re.forwardRef((function(ee, Qe) {
        var je = oe(oe({}, he), ee),
          Me = je.icon,
          ae = je.mask,
          Re = je.symbol,
          ne = je.className,
          Ye = je.title,
          re = je.titleId,
          Ke = je.maskId,
          Ae = ve(Me),
          we = Se("classes", [].concat(ie(Pe(je)), ie((ne || "").split(" ")))),
          fe = Se("transform", "string" === typeof je.transform ? le.parse.transform(je.transform) : je.transform),
          Ne = Se("mask", ve(ae)),
          me = (0, le.icon)(Ae, oe(oe(oe(oe({}, we), fe), Ne), {}, {
            symbol: Re,
            title: Ye,
            titleId: re,
            maskId: Ke
          }));
        if (!me) return function() {
          var ee;
          !ce && console && "function" === typeof console.error && (ee = console).error.apply(ee, arguments)
        }("Could not find icon", Ae), null;
        var pe = me.abstract,
          Ge = {
            ref: Qe
          };
        return Object.keys(je).forEach((function(ee) {
          he.hasOwnProperty(ee) || (Ge[ee] = je[ee])
        })), Fe(pe[0], Ge)
      }));
    Ge.displayName = "FontAwesomeIcon", Ge.propTypes = {
      beat: ae().bool,
      border: ae().bool,
      beatFade: ae().bool,
      bounce: ae().bool,
      className: ae().string,
      fade: ae().bool,
      flash: ae().bool,
      mask: ae().oneOfType([ae().object, ae().array, ae().string]),
      maskId: ae().string,
      fixedWidth: ae().bool,
      inverse: ae().bool,
      flip: ae().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: ae().oneOfType([ae().object, ae().array, ae().string]),
      listItem: ae().bool,
      pull: ae().oneOf(["right", "left"]),
      pulse: ae().bool,
      rotation: ae().oneOf([0, 90, 180, 270]),
      rotateBy: ae().bool,
      shake: ae().bool,
      size: ae().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: ae().bool,
      spinPulse: ae().bool,
      spinReverse: ae().bool,
      symbol: ae().oneOfType([ae().bool, ae().string]),
      title: ae().string,
      titleId: ae().string,
      transform: ae().oneOfType([ae().string, ae().object]),
      swapOpacity: ae().bool,
      widthAuto: ae().bool
    };
    var Fe = function ee(Qe, je) {
      var le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof je) return je;
      var Me = (je.children || []).map((function(je) {
          return ee(Qe, je)
        })),
        ae = Object.keys(je.attributes || {}).reduce((function(ee, Qe) {
          var le = je.attributes[Qe];
          switch (Qe) {
            case "class":
              ee.attrs.className = le, delete je.attributes.class;
              break;
            case "style":
              ee.attrs.style = le.split(";").map((function(ee) {
                return ee.trim()
              })).filter((function(ee) {
                return ee
              })).reduce((function(ee, Qe) {
                var je, le = Qe.indexOf(":"),
                  Me = me(Qe.slice(0, le)),
                  ae = Qe.slice(le + 1).trim();
                return Me.startsWith("webkit") ? ee[(je = Me, je.charAt(0).toUpperCase() + je.slice(1))] = ae : ee[Me] = ae, ee
              }), {});
              break;
            default:
              0 === Qe.indexOf("aria-") || 0 === Qe.indexOf("data-") ? ee.attrs[Qe.toLowerCase()] = le : ee.attrs[me(Qe)] = le
          }
          return ee
        }), {
          attrs: {}
        }),
        Re = le.style,
        ne = void 0 === Re ? {} : Re,
        Ye = function(ee, Qe) {
          if (null == ee) return {};
          var je, le, Me = function(ee, Qe) {
            if (null == ee) return {};
            var je = {};
            for (var le in ee)
              if ({}.hasOwnProperty.call(ee, le)) {
                if (-1 !== Qe.indexOf(le)) continue;
                je[le] = ee[le]
              } return je
          }(ee, Qe);
          if (Object.getOwnPropertySymbols) {
            var ae = Object.getOwnPropertySymbols(ee);
            for (le = 0; le < ae.length; le++) je = ae[le], -1 === Qe.indexOf(je) && {}.propertyIsEnumerable.call(ee, je) && (Me[je] = ee[je])
          }
          return Me
        }(le, pe);
      return ae.attrs.style = oe(oe({}, ae.attrs.style), ne), Qe.apply(void 0, [je.tag, oe(oe({}, ae.attrs), Ye)].concat(ie(Me)))
    }.bind(null, Re.createElement)
  },
  7027: (ee, Qe, je) => {
    var le = je(7030);

    function Me() {}

    function ae() {}
    ae.resetWarningCache = Me, ee.exports = function() {
      function ee(ee, Qe, je, Me, ae, Re) {
        if (Re !== le) {
          var ne = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ne.name = "Invariant Violation", ne
        }
      }

      function Qe() {
        return ee
      }
      ee.isRequired = ee;
      var je = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Qe,
        element: ee,
        elementType: ee,
        instanceOf: Qe,
        node: ee,
        objectOf: Qe,
        oneOf: Qe,
        oneOfType: Qe,
        shape: Qe,
        exact: Qe,
        checkPropTypes: ae,
        resetWarningCache: Me
      };
      return je.PropTypes = je, je
    }
  },
  7022: (ee, Qe, je) => {
    ee.exports = je(7027)()
  },
  7030: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8795: (ee, Qe, je) => {
    function le(ee, Qe) {
      (null == Qe || Qe > ee.length) && (Qe = ee.length);
      for (var je = 0, le = Array(Qe); je < Qe; je++) le[je] = ee[je];
      return le
    }

    function Me(ee, Qe) {
      for (var je = 0; je < Qe.length; je++) {
        var le = Qe[je];
        le.enumerable = le.enumerable || !1, le.configurable = !0, "value" in le && (le.writable = !0), Object.defineProperty(ee, Ke(le.key), le)
      }
    }

    function ae(ee, Qe) {
      var je = "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
      if (!je) {
        if (Array.isArray(ee) || (je = Ae(ee)) || Qe && ee && "number" == typeof ee.length) {
          je && (ee = je);
          var le = 0,
            Me = function() {};
          return {
            s: Me,
            n: function() {
              return le >= ee.length ? {
                done: !0
              } : {
                done: !1,
                value: ee[le++]
              }
            },
            e: function(ee) {
              throw ee
            },
            f: Me
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var ae, Re = !0,
        ne = !1;
      return {
        s: function() {
          je = je.call(ee)
        },
        n: function() {
          var ee = je.next();
          return Re = ee.done, ee
        },
        e: function(ee) {
          ne = !0, ae = ee
        },
        f: function() {
          try {
            Re || null == je.return || je.return()
          } finally {
            if (ne) throw ae
          }
        }
      }
    }

    function Re(ee, Qe, je) {
      return (Qe = Ke(Qe)) in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }

    function ne(ee, Qe) {
      var je = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var le = Object.getOwnPropertySymbols(ee);
        Qe && (le = le.filter((function(Qe) {
          return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
        }))), je.push.apply(je, le)
      }
      return je
    }

    function Ye(ee) {
      for (var Qe = 1; Qe < arguments.length; Qe++) {
        var je = null != arguments[Qe] ? arguments[Qe] : {};
        Qe % 2 ? ne(Object(je), !0).forEach((function(Qe) {
          Re(ee, Qe, je[Qe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : ne(Object(je)).forEach((function(Qe) {
          Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
        }))
      }
      return ee
    }

    function re(ee, Qe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Qe) {
        var je = null == ee ? null : "undefined" != typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null != je) {
          var le, Me, ae, Re, ne = [],
            Ye = !0,
            re = !1;
          try {
            if (ae = (je = je.call(ee)).next, 0 === Qe) {
              if (Object(je) !== je) return;
              Ye = !1
            } else
              for (; !(Ye = (le = ae.call(je)).done) && (ne.push(le.value), ne.length !== Qe); Ye = !0);
          } catch (ee) {
            re = !0, Me = ee
          } finally {
            try {
              if (!Ye && null != je.return && (Re = je.return(), Object(Re) !== Re)) return
            } finally {
              if (re) throw Me
            }
          }
          return ne
        }
      }(ee, Qe) || Ae(ee, Qe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oe(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return le(ee)
      }(ee) || function(ee) {
        if ("undefined" != typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || Ae(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ke(ee) {
      var Qe = function(ee, Qe) {
        if ("object" != typeof ee || !ee) return ee;
        var je = ee[Symbol.toPrimitive];
        if (void 0 !== je) {
          var le = je.call(ee, Qe || "default");
          if ("object" != typeof le) return le;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qe ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == typeof Qe ? Qe : Qe + ""
    }

    function ie(ee) {
      return ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, ie(ee)
    }

    function Ae(ee, Qe) {
      if (ee) {
        if ("string" == typeof ee) return le(ee, Qe);
        var je = {}.toString.call(ee).slice(8, -1);
        return "Object" === je && ee.constructor && (je = ee.constructor.name), "Map" === je || "Set" === je ? Array.from(ee) : "Arguments" === je || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(je) ? le(ee, Qe) : void 0
      }
    }
    je.r(Qe), je.d(Qe, {
      api: () => Vj,
      config: () => jM,
      counter: () => KM,
      dom: () => MM,
      findIconDefinition: () => RM,
      icon: () => YM,
      layer: () => rM,
      library: () => lM,
      noAuto: () => QM,
      parse: () => aM,
      text: () => oM,
      toHtml: () => nM
    });
    var we = function() {},
      fe = {},
      Ne = {},
      Pe = null,
      me = {
        mark: we,
        measure: we
      };
    try {
      "undefined" !== typeof window && (fe = window), "undefined" !== typeof document && (Ne = document), "undefined" !== typeof MutationObserver && (Pe = MutationObserver), "undefined" !== typeof performance && (me = performance)
    } catch (de) {}
    var pe, ce, ve = (fe.navigator || {}).userAgent,
      Se = void 0 === ve ? "" : ve,
      he = fe,
      Ge = Ne,
      Fe = Pe,
      ge = me,
      te = (he.document, !!Ge.documentElement && !!Ge.head && "function" === typeof Ge.addEventListener && "function" === typeof Ge.createElement),
      Be = ~Se.indexOf("MSIE") || ~Se.indexOf("Trident/"),
      ze = {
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
      Le = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      Te = "classic",
      Ue = "duotone",
      qe = "sharp",
      Je = "sharp-duotone",
      We = "chisel",
      Ce = "etch",
      ye = "graphite",
      Ie = "jelly",
      He = "jelly-duo",
      se = "jelly-fill",
      be = "notdog",
      de = "notdog-duo",
      ke = "slab",
      Oe = "slab-press",
      Xe = "thumbprint",
      xe = "utility",
      Ee = "utility-duo",
      Ve = "utility-fill",
      ue = "whiteboard",
      Ze = [Te, Ue, qe, Je, We, Ce, ye, Ie, He, se, be, de, ke, Oe, Xe, xe, Ee, Ve, ue],
      De = (Re(Re(Re(Re(Re(Re(Re(Re(Re(Re(pe = {}, Te, "Classic"), Ue, "Duotone"), qe, "Sharp"), Je, "Sharp Duotone"), We, "Chisel"), Ce, "Etch"), ye, "Graphite"), Ie, "Jelly"), He, "Jelly Duo"), se, "Jelly Fill"), Re(Re(Re(Re(Re(Re(Re(Re(Re(pe, be, "Notdog"), de, "Notdog Duo"), ke, "Slab"), Oe, "Slab Press"), Xe, "Thumbprint"), xe, "Utility"), Ee, "Utility Duo"), Ve, "Utility Fill"), ue, "Whiteboard"), new Map([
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
      eQ = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      QQ = {
        fak: "kit",
        "fa-kit": "kit"
      },
      jQ = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      lQ = (Re(Re({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      MQ = {
        "kit-duotone": "fakd"
      },
      aQ = "duotone-group",
      RQ = "swap-opacity",
      nQ = "primary",
      YQ = "secondary",
      rQ = (Re(Re(Re(Re(Re(Re(Re(Re(Re(Re(ce = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Re(Re(Re(Re(Re(Re(Re(Re(Re(ce, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Re(Re({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      oQ = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      KQ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      iQ = KQ.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      AQ = [].concat(oe(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", aQ, RQ, nQ, YQ]).concat(KQ.map((function(ee) {
        return "".concat(ee, "x")
      }))).concat(iQ.map((function(ee) {
        return "w-".concat(ee)
      }))),
      wQ = "___FONT_AWESOME___",
      fQ = "svg-inline--fa",
      NQ = "data-fa-i2svg",
      PQ = "data-fa-pseudo-element",
      mQ = "data-prefix",
      pQ = "data-icon",
      cQ = "fontawesome-i2svg",
      vQ = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      SQ = ["::before", "::after", ":before", ":after"],
      hQ = function() {
        try {
          return !0
        } catch (ee) {
          return !1
        }
      }();

    function GQ(ee) {
      return new Proxy(ee, {
        get: function(ee, Qe) {
          return Qe in ee ? ee[Qe] : ee[Te]
        }
      })
    }
    var FQ = Ye({}, ze);
    FQ[Te] = Ye(Ye(Ye(Ye({}, {
      "fa-duotone": "duotone"
    }), ze[Te]), QQ), jQ);
    var gQ = GQ(FQ),
      tQ = Ye({}, {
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
    tQ[Te] = Ye(Ye(Ye(Ye({}, {
      duotone: "fad"
    }), tQ[Te]), lQ), MQ);
    var BQ = GQ(tQ),
      zQ = Ye({}, rQ);
    zQ[Te] = Ye(Ye({}, zQ[Te]), {
      fak: "fa-kit"
    });
    var LQ = GQ(zQ),
      TQ = Ye({}, {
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
    TQ[Te] = Ye(Ye({}, TQ[Te]), {
      "fa-kit": "fak"
    });
    GQ(TQ);
    var UQ = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      qQ = "fa-layers-text",
      JQ = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      WQ = (GQ(Ye({}, {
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
      CQ = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      yQ = [].concat(oe(["kit"]), oe(AQ)),
      IQ = he.FontAwesomeConfig || {};
    if (Ge && "function" === typeof Ge.querySelector) {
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
        var Qe = re(ee, 2),
          je = Qe[0],
          le = Qe[1],
          Me = function(ee) {
            return "" === ee || "false" !== ee && ("true" === ee || ee)
          }(function(ee) {
            var Qe = Ge.querySelector("script[" + ee + "]");
            if (Qe) return Qe.getAttribute(ee)
          }(je));
        void 0 !== Me && null !== Me && (IQ[le] = Me)
      }))
    }
    var HQ = {
      styleDefault: "solid",
      familyDefault: Te,
      cssPrefix: "fa",
      replacementClass: fQ,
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
    IQ.familyPrefix && (IQ.cssPrefix = IQ.familyPrefix);
    var sQ = Ye(Ye({}, HQ), IQ);
    sQ.autoReplaceSvg || (sQ.observeMutations = !1);
    var bQ = {};
    Object.keys(HQ).forEach((function(ee) {
      Object.defineProperty(bQ, ee, {
        enumerable: !0,
        set: function(Qe) {
          sQ[ee] = Qe, dQ.forEach((function(ee) {
            return ee(bQ)
          }))
        },
        get: function() {
          return sQ[ee]
        }
      })
    })), Object.defineProperty(bQ, "familyPrefix", {
      enumerable: !0,
      set: function(ee) {
        sQ.cssPrefix = ee, dQ.forEach((function(ee) {
          return ee(bQ)
        }))
      },
      get: function() {
        return sQ.cssPrefix
      }
    }), he.FontAwesomeConfig = bQ;
    var dQ = [];
    var kQ = 16,
      OQ = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function XQ() {
      for (var ee = 12, Qe = ""; ee-- > 0;) Qe += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Qe
    }

    function xQ(ee) {
      for (var Qe = [], je = (ee || []).length >>> 0; je--;) Qe[je] = ee[je];
      return Qe
    }

    function EQ(ee) {
      return ee.classList ? xQ(ee.classList) : (ee.getAttribute("class") || "").split(" ").filter((function(ee) {
        return ee
      }))
    }

    function VQ(ee) {
      return "".concat(ee).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function uQ(ee) {
      return Object.keys(ee || {}).reduce((function(Qe, je) {
        return Qe + "".concat(je, ": ").concat(ee[je].trim(), ";")
      }), "")
    }

    function ZQ(ee) {
      return ee.size !== OQ.size || ee.x !== OQ.x || ee.y !== OQ.y || ee.rotate !== OQ.rotate || ee.flipX || ee.flipY
    }

    function DQ() {
      var ee = "fa",
        Qe = fQ,
        je = bQ.cssPrefix,
        le = bQ.replacementClass,
        Me = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (je !== ee || le !== Qe) {
        var ae = new RegExp("\\.".concat(ee, "\\-"), "g"),
          Re = new RegExp("\\--".concat(ee, "\\-"), "g"),
          ne = new RegExp("\\.".concat(Qe), "g");
        Me = Me.replace(ae, ".".concat(je, "-")).replace(Re, "--".concat(je, "-")).replace(ne, ".".concat(le))
      }
      return Me
    }
    var ej = !1;

    function Qj() {
      bQ.autoAddCss && !ej && (! function(ee) {
        if (ee && te) {
          var Qe = Ge.createElement("style");
          Qe.setAttribute("type", "text/css"), Qe.innerHTML = ee;
          for (var je = Ge.head.childNodes, le = null, Me = je.length - 1; Me > -1; Me--) {
            var ae = je[Me],
              Re = (ae.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Re) > -1 && (le = ae)
          }
          Ge.head.insertBefore(Qe, le)
        }
      }(DQ()), ej = !0)
    }
    var jj = {
        mixout: function() {
          return {
            dom: {
              css: DQ,
              insertCss: Qj
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Qj()
            },
            beforeI2svg: function() {
              Qj()
            }
          }
        }
      },
      lj = he || {};
    lj[wQ] || (lj[wQ] = {}), lj[wQ].styles || (lj[wQ].styles = {}), lj[wQ].hooks || (lj[wQ].hooks = {}), lj[wQ].shims || (lj[wQ].shims = []);
    var Mj = lj[wQ],
      aj = [],
      Rj = function() {
        Ge.removeEventListener("DOMContentLoaded", Rj), nj = 1, aj.map((function(ee) {
          return ee()
        }))
      },
      nj = !1;

    function Yj(ee) {
      var Qe = ee.tag,
        je = ee.attributes,
        le = void 0 === je ? {} : je,
        Me = ee.children,
        ae = void 0 === Me ? [] : Me;
      return "string" === typeof ee ? VQ(ee) : "<".concat(Qe, " ").concat(function(ee) {
        return Object.keys(ee || {}).reduce((function(Qe, je) {
          return Qe + "".concat(je, '="').concat(VQ(ee[je]), '" ')
        }), "").trim()
      }(le), ">").concat(ae.map(Yj).join(""), "</").concat(Qe, ">")
    }

    function rj(ee, Qe, je) {
      if (ee && ee[Qe] && ee[Qe][je]) return {
        prefix: Qe,
        iconName: je,
        icon: ee[Qe][je]
      }
    }
    te && ((nj = (Ge.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(Ge.readyState)) || Ge.addEventListener("DOMContentLoaded", Rj));
    var oj = function(ee, Qe, je, le) {
      var Me, ae, Re, ne = Object.keys(ee),
        Ye = ne.length,
        re = void 0 !== le ? function(ee, Qe) {
          return function(je, le, Me, ae) {
            return ee.call(Qe, je, le, Me, ae)
          }
        }(Qe, le) : Qe;
      for (void 0 === je ? (Me = 1, Re = ee[ne[0]]) : (Me = 0, Re = je); Me < Ye; Me++) Re = re(Re, ee[ae = ne[Me]], ae, ee);
      return Re
    };

    function Kj(ee) {
      return 1 !== oe(ee).length ? null : ee.codePointAt(0).toString(16)
    }

    function ij(ee) {
      return Object.keys(ee).reduce((function(Qe, je) {
        var le = ee[je];
        return !!le.icon ? Qe[le.iconName] = le.icon : Qe[je] = le, Qe
      }), {})
    }

    function Aj(ee, Qe) {
      var je = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        le = void 0 !== je && je,
        Me = ij(Qe);
      "function" !== typeof Mj.hooks.addPack || le ? Mj.styles[ee] = Ye(Ye({}, Mj.styles[ee] || {}), Me) : Mj.hooks.addPack(ee, ij(Qe)), "fas" === ee && Aj("fa", Qe)
    }
    var wj = Mj.styles,
      fj = Mj.shims,
      Nj = Object.keys(LQ),
      Pj = Nj.reduce((function(ee, Qe) {
        return ee[Qe] = Object.keys(LQ[Qe]), ee
      }), {}),
      mj = null,
      pj = {},
      cj = {},
      vj = {},
      Sj = {},
      hj = {};

    function Gj(ee, Qe) {
      var je, le = Qe.split("-"),
        Me = le[0],
        ae = le.slice(1).join("-");
      return Me !== ee || "" === ae || (je = ae, ~yQ.indexOf(je)) ? null : ae
    }
    var Fj, gj = function() {
      var ee = function(ee) {
        return oj(wj, (function(Qe, je, le) {
          return Qe[le] = oj(je, ee, {}), Qe
        }), {})
      };
      pj = ee((function(ee, Qe, je) {
        (Qe[3] && (ee[Qe[3]] = je), Qe[2]) && Qe[2].filter((function(ee) {
          return "number" === typeof ee
        })).forEach((function(Qe) {
          ee[Qe.toString(16)] = je
        }));
        return ee
      })), cj = ee((function(ee, Qe, je) {
        (ee[je] = je, Qe[2]) && Qe[2].filter((function(ee) {
          return "string" === typeof ee
        })).forEach((function(Qe) {
          ee[Qe] = je
        }));
        return ee
      })), hj = ee((function(ee, Qe, je) {
        var le = Qe[2];
        return ee[je] = je, le.forEach((function(Qe) {
          ee[Qe] = je
        })), ee
      }));
      var Qe = "far" in wj || bQ.autoFetchSvg,
        je = oj(fj, (function(ee, je) {
          var le = je[0],
            Me = je[1],
            ae = je[2];
          return "far" !== Me || Qe || (Me = "fas"), "string" === typeof le && (ee.names[le] = {
            prefix: Me,
            iconName: ae
          }), "number" === typeof le && (ee.unicodes[le.toString(16)] = {
            prefix: Me,
            iconName: ae
          }), ee
        }), {
          names: {},
          unicodes: {}
        });
      vj = je.names, Sj = je.unicodes, mj = Tj(bQ.styleDefault, {
        family: bQ.familyDefault
      })
    };

    function tj(ee, Qe) {
      return (pj[ee] || {})[Qe]
    }

    function Bj(ee, Qe) {
      return (hj[ee] || {})[Qe]
    }

    function zj(ee) {
      return vj[ee] || {
        prefix: null,
        iconName: null
      }
    }

    function Lj() {
      return mj
    }
    Fj = function(ee) {
      mj = Tj(ee.styleDefault, {
        family: bQ.familyDefault
      })
    }, dQ.push(Fj), gj();

    function Tj(ee) {
      var Qe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        je = void 0 === Qe ? Te : Qe,
        le = gQ[je][ee];
      if (je === Ue && !ee) return "fad";
      var Me = BQ[je][ee] || BQ[je][le],
        ae = ee in Mj.styles ? ee : null;
      return Me || ae || null
    }

    function Uj(ee) {
      return ee.sort().filter((function(ee, Qe, je) {
        return je.indexOf(ee) === Qe
      }))
    }
    var qj = oQ.concat(eQ);

    function Jj(ee) {
      var Qe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        je = void 0 !== Qe && Qe,
        le = null,
        Me = Uj(ee.filter((function(ee) {
          return qj.includes(ee)
        }))),
        ae = Uj(ee.filter((function(ee) {
          return !qj.includes(ee)
        }))),
        Re = re(Me.filter((function(ee) {
          return le = ee, !Le.includes(ee)
        })), 1)[0],
        ne = void 0 === Re ? null : Re,
        oe = function(ee) {
          var Qe = Te,
            je = Nj.reduce((function(ee, Qe) {
              return ee[Qe] = "".concat(bQ.cssPrefix, "-").concat(Qe), ee
            }), {});
          return Ze.forEach((function(le) {
            (ee.includes(je[le]) || ee.some((function(ee) {
              return Pj[le].includes(ee)
            }))) && (Qe = le)
          })), Qe
        }(Me),
        Ke = Ye(Ye({}, function(ee) {
          var Qe = [],
            je = null;
          return ee.forEach((function(ee) {
            var le = Gj(bQ.cssPrefix, ee);
            le ? je = le : ee && Qe.push(ee)
          })), {
            iconName: je,
            rest: Qe
          }
        }(ae)), {}, {
          prefix: Tj(ne, {
            family: oe
          })
        });
      return Ye(Ye(Ye({}, Ke), function(ee) {
        var Qe = ee.values,
          je = ee.family,
          le = ee.canonical,
          Me = ee.givenPrefix,
          ae = void 0 === Me ? "" : Me,
          Re = ee.styles,
          ne = void 0 === Re ? {} : Re,
          Ye = ee.config,
          re = void 0 === Ye ? {} : Ye,
          oe = je === Ue,
          Ke = Qe.includes("fa-duotone") || Qe.includes("fad"),
          ie = "duotone" === re.familyDefault,
          Ae = "fad" === le.prefix || "fa-duotone" === le.prefix;
        !oe && (Ke || ie || Ae) && (le.prefix = "fad");
        (Qe.includes("fa-brands") || Qe.includes("fab")) && (le.prefix = "fab");
        if (!le.prefix && Wj.includes(je)) {
          if (Object.keys(ne).find((function(ee) {
              return Cj.includes(ee)
            })) || re.autoFetchSvg) {
            var we = De.get(je).defaultShortPrefixId;
            le.prefix = we, le.iconName = Bj(le.prefix, le.iconName) || le.iconName
          }
        }
        "fa" !== le.prefix && "fa" !== ae || (le.prefix = Lj() || "fas");
        return le
      }({
        values: ee,
        family: oe,
        styles: wj,
        config: bQ,
        canonical: Ke,
        givenPrefix: le
      })), function(ee, Qe, je) {
        var le = je.prefix,
          Me = je.iconName;
        if (ee || !le || !Me) return {
          prefix: le,
          iconName: Me
        };
        var ae = "fa" === Qe ? zj(Me) : {},
          Re = Bj(le, Me);
        Me = ae.iconName || Re || Me, "far" !== (le = ae.prefix || le) || wj.far || !wj.fas || bQ.autoFetchSvg || (le = "fas");
        return {
          prefix: le,
          iconName: Me
        }
      }(je, le, Ke))
    }
    var Wj = Ze.filter((function(ee) {
        return ee !== Te || ee !== Ue
      })),
      Cj = Object.keys(rQ).filter((function(ee) {
        return ee !== Te
      })).map((function(ee) {
        return Object.keys(rQ[ee])
      })).flat();
    var yj = function() {
        return function(ee, Qe, je) {
          return Qe && Me(ee.prototype, Qe), je && Me(ee, je), Object.defineProperty(ee, "prototype", {
            writable: !1
          }), ee
        }((function ee() {
          ! function(ee, Qe) {
            if (!(ee instanceof Qe)) throw new TypeError("Cannot call a class as a function")
          }(this, ee), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var ee = this, Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
            var Me = je.reduce(this._pullDefinitions, {});
            Object.keys(Me).forEach((function(Qe) {
              ee.definitions[Qe] = Ye(Ye({}, ee.definitions[Qe] || {}), Me[Qe]), Aj(Qe, Me[Qe]);
              var je = LQ[Te][Qe];
              je && Aj(je, Me[Qe]), gj()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(ee, Qe) {
            var je = Qe.prefix && Qe.iconName && Qe.icon ? {
              0: Qe
            } : Qe;
            return Object.keys(je).map((function(Qe) {
              var le = je[Qe],
                Me = le.prefix,
                ae = le.iconName,
                Re = le.icon,
                ne = Re[2];
              ee[Me] || (ee[Me] = {}), ne.length > 0 && ne.forEach((function(Qe) {
                "string" === typeof Qe && (ee[Me][Qe] = Re)
              })), ee[Me][ae] = Re
            })), ee
          }
        }])
      }(),
      Ij = [],
      Hj = {},
      sj = {},
      bj = Object.keys(sj);

    function dj(ee, Qe) {
      for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
      return (Hj[ee] || []).forEach((function(ee) {
        Qe = ee.apply(null, [Qe].concat(le))
      })), Qe
    }

    function kj(ee) {
      for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
      (Hj[ee] || []).forEach((function(ee) {
        ee.apply(null, je)
      }))
    }

    function Oj() {
      var ee = arguments[0],
        Qe = Array.prototype.slice.call(arguments, 1);
      return sj[ee] ? sj[ee].apply(null, Qe) : void 0
    }

    function Xj(ee) {
      "fa" === ee.prefix && (ee.prefix = "fas");
      var Qe = ee.iconName,
        je = ee.prefix || Lj();
      if (Qe) return Qe = Bj(je, Qe) || Qe, rj(xj.definitions, je, Qe) || rj(Mj.styles, je, Qe)
    }
    var xj = new yj,
      Ej = {
        i2svg: function() {
          var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return te ? (kj("beforeI2svg", ee), Oj("pseudoElements2svg", ee), Oj("i2svg", ee)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var ee, Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            je = Qe.autoReplaceSvgRoot;
          !1 === bQ.autoReplaceSvg && (bQ.autoReplaceSvg = !0), bQ.observeMutations = !0, ee = function() {
            uj({
              autoReplaceSvgRoot: je
            }), kj("watch", Qe)
          }, te && (nj ? setTimeout(ee, 0) : aj.push(ee))
        }
      },
      Vj = {
        noAuto: function() {
          bQ.autoReplaceSvg = !1, bQ.observeMutations = !1, kj("noAuto")
        },
        config: bQ,
        dom: Ej,
        parse: {
          icon: function(ee) {
            if (null === ee) return null;
            if ("object" === ie(ee) && ee.prefix && ee.iconName) return {
              prefix: ee.prefix,
              iconName: Bj(ee.prefix, ee.iconName) || ee.iconName
            };
            if (Array.isArray(ee) && 2 === ee.length) {
              var Qe = 0 === ee[1].indexOf("fa-") ? ee[1].slice(3) : ee[1],
                je = Tj(ee[0]);
              return {
                prefix: je,
                iconName: Bj(je, Qe) || Qe
              }
            }
            if ("string" === typeof ee && (ee.indexOf("".concat(bQ.cssPrefix, "-")) > -1 || ee.match(UQ))) {
              var le = Jj(ee.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: le.prefix || Lj(),
                iconName: Bj(le.prefix, le.iconName) || le.iconName
              }
            }
            if ("string" === typeof ee) {
              var Me = Lj();
              return {
                prefix: Me,
                iconName: Bj(Me, ee) || ee
              }
            }
          }
        },
        library: xj,
        findIconDefinition: Xj,
        toHtml: Yj
      },
      uj = function() {
        var ee = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Qe = void 0 === ee ? Ge : ee;
        (Object.keys(Mj.styles).length > 0 || bQ.autoFetchSvg) && te && bQ.autoReplaceSvg && Vj.dom.i2svg({
          node: Qe
        })
      };

    function Zj(ee, Qe) {
      return Object.defineProperty(ee, "abstract", {
        get: Qe
      }), Object.defineProperty(ee, "html", {
        get: function() {
          return ee.abstract.map((function(ee) {
            return Yj(ee)
          }))
        }
      }), Object.defineProperty(ee, "node", {
        get: function() {
          if (te) {
            var Qe = Ge.createElement("div");
            return Qe.innerHTML = ee.html, Qe.children
          }
        }
      }), ee
    }

    function Dj(ee) {
      var Qe = ee.icons,
        je = Qe.main,
        le = Qe.mask,
        Me = ee.prefix,
        ae = ee.iconName,
        Re = ee.transform,
        ne = ee.symbol,
        re = ee.maskId,
        oe = ee.extra,
        Ke = ee.watchable,
        ie = void 0 !== Ke && Ke,
        Ae = le.found ? le : je,
        we = Ae.width,
        fe = Ae.height,
        Ne = [bQ.replacementClass, ae ? "".concat(bQ.cssPrefix, "-").concat(ae) : ""].filter((function(ee) {
          return -1 === oe.classes.indexOf(ee)
        })).filter((function(ee) {
          return "" !== ee || !!ee
        })).concat(oe.classes).join(" "),
        Pe = {
          children: [],
          attributes: Ye(Ye({}, oe.attributes), {}, {
            "data-prefix": Me,
            "data-icon": ae,
            class: Ne,
            role: oe.attributes.role || "img",
            viewBox: "0 0 ".concat(we, " ").concat(fe)
          })
        };
      (function(ee) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Qe) {
          return Qe in ee
        }))
      })(oe.attributes) || oe.attributes["aria-hidden"] || (Pe.attributes["aria-hidden"] = "true"), ie && (Pe.attributes[NQ] = "");
      var me = Ye(Ye({}, Pe), {}, {
          prefix: Me,
          iconName: ae,
          main: je,
          mask: le,
          maskId: re,
          transform: Re,
          symbol: ne,
          styles: Ye({}, oe.styles)
        }),
        pe = le.found && je.found ? Oj("generateAbstractMask", me) || {
          children: [],
          attributes: {}
        } : Oj("generateAbstractIcon", me) || {
          children: [],
          attributes: {}
        },
        ce = pe.children,
        ve = pe.attributes;
      return me.children = ce, me.attributes = ve, ne ? function(ee) {
        var Qe = ee.prefix,
          je = ee.iconName,
          le = ee.children,
          Me = ee.attributes,
          ae = ee.symbol,
          Re = !0 === ae ? "".concat(Qe, "-").concat(bQ.cssPrefix, "-").concat(je) : ae;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Ye(Ye({}, Me), {}, {
              id: Re
            }),
            children: le
          }]
        }]
      }(me) : function(ee) {
        var Qe = ee.children,
          je = ee.main,
          le = ee.mask,
          Me = ee.attributes,
          ae = ee.styles,
          Re = ee.transform;
        if (ZQ(Re) && je.found && !le.found) {
          var ne = {
            x: je.width / je.height / 2,
            y: .5
          };
          Me.style = uQ(Ye(Ye({}, ae), {}, {
            "transform-origin": "".concat(ne.x + Re.x / 16, "em ").concat(ne.y + Re.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Me,
          children: Qe
        }]
      }(me)
    }

    function el(ee) {
      var Qe = ee.content,
        je = ee.width,
        le = ee.height,
        Me = ee.transform,
        ae = ee.extra,
        Re = ee.watchable,
        ne = void 0 !== Re && Re,
        re = Ye(Ye({}, ae.attributes), {}, {
          class: ae.classes.join(" ")
        });
      ne && (re[NQ] = "");
      var oe = Ye({}, ae.styles);
      ZQ(Me) && (oe.transform = function(ee) {
        var Qe = ee.transform,
          je = ee.width,
          le = void 0 === je ? 16 : je,
          Me = ee.height,
          ae = void 0 === Me ? 16 : Me,
          Re = ee.startCentered,
          ne = void 0 !== Re && Re,
          Ye = "";
        return Ye += ne && Be ? "translate(".concat(Qe.x / kQ - le / 2, "em, ").concat(Qe.y / kQ - ae / 2, "em) ") : ne ? "translate(calc(-50% + ".concat(Qe.x / kQ, "em), calc(-50% + ").concat(Qe.y / kQ, "em)) ") : "translate(".concat(Qe.x / kQ, "em, ").concat(Qe.y / kQ, "em) "), Ye += "scale(".concat(Qe.size / kQ * (Qe.flipX ? -1 : 1), ", ").concat(Qe.size / kQ * (Qe.flipY ? -1 : 1), ") "), Ye + "rotate(".concat(Qe.rotate, "deg) ")
      }({
        transform: Me,
        startCentered: !0,
        width: je,
        height: le
      }), oe["-webkit-transform"] = oe.transform);
      var Ke = uQ(oe);
      Ke.length > 0 && (re.style = Ke);
      var ie = [];
      return ie.push({
        tag: "span",
        attributes: re,
        children: [Qe]
      }), ie
    }
    var Ql = Mj.styles;

    function jl(ee) {
      var Qe = ee[0],
        je = ee[1],
        le = re(ee.slice(4), 1)[0];
      return {
        found: !0,
        width: Qe,
        height: je,
        icon: Array.isArray(le) ? {
          tag: "g",
          attributes: {
            class: "".concat(bQ.cssPrefix, "-").concat(CQ.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(bQ.cssPrefix, "-").concat(CQ.SECONDARY),
              fill: "currentColor",
              d: le[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(bQ.cssPrefix, "-").concat(CQ.PRIMARY),
              fill: "currentColor",
              d: le[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: le
          }
        }
      }
    }
    var ll = {
      found: !1,
      width: 512,
      height: 512
    };

    function Ml(ee, Qe) {
      var je = Qe;
      return "fa" === Qe && null !== bQ.styleDefault && (Qe = Lj()), new Promise((function(le, Me) {
        if ("fa" === je) {
          var ae = zj(ee) || {};
          ee = ae.iconName || ee, Qe = ae.prefix || Qe
        }
        if (ee && Qe && Ql[Qe] && Ql[Qe][ee]) return le(jl(Ql[Qe][ee]));
        ! function(ee, Qe) {
          hQ || bQ.showMissingIcons || !ee || console.error('Icon with name "'.concat(ee, '" and prefix "').concat(Qe, '" is missing.'))
        }(ee, Qe), le(Ye(Ye({}, ll), {}, {
          icon: bQ.showMissingIcons && ee && Oj("missingIconAbstract") || {}
        }))
      }))
    }
    var al = function() {},
      Rl = bQ.measurePerformance && ge && ge.mark && ge.measure ? ge : {
        mark: al,
        measure: al
      },
      nl = 'FA "7.2.0"',
      Yl = function(ee) {
        Rl.mark("".concat(nl, " ").concat(ee, " ends")), Rl.measure("".concat(nl, " ").concat(ee), "".concat(nl, " ").concat(ee, " begins"), "".concat(nl, " ").concat(ee, " ends"))
      },
      rl = function(ee) {
        return Rl.mark("".concat(nl, " ").concat(ee, " begins")),
          function() {
            return Yl(ee)
          }
      },
      ol = function() {};

    function Kl(ee) {
      return "string" === typeof(ee.getAttribute ? ee.getAttribute(NQ) : null)
    }

    function il(ee) {
      return Ge.createElementNS("http://www.w3.org/2000/svg", ee)
    }

    function Al(ee) {
      return Ge.createElement(ee)
    }

    function wl(ee) {
      var Qe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        je = void 0 === Qe ? "svg" === ee.tag ? il : Al : Qe;
      if ("string" === typeof ee) return Ge.createTextNode(ee);
      var le = je(ee.tag);
      return Object.keys(ee.attributes || []).forEach((function(Qe) {
        le.setAttribute(Qe, ee.attributes[Qe])
      })), (ee.children || []).forEach((function(ee) {
        le.appendChild(wl(ee, {
          ceFn: je
        }))
      })), le
    }
    var fl = {
      replace: function(ee) {
        var Qe = ee[0];
        if (Qe.parentNode)
          if (ee[1].forEach((function(ee) {
              Qe.parentNode.insertBefore(wl(ee), Qe)
            })), null === Qe.getAttribute(NQ) && bQ.keepOriginalSource) {
            var je = Ge.createComment(function(ee) {
              var Qe = " ".concat(ee.outerHTML, " ");
              return "".concat(Qe, "Font Awesome fontawesome.com ")
            }(Qe));
            Qe.parentNode.replaceChild(je, Qe)
          } else Qe.remove()
      },
      nest: function(ee) {
        var Qe = ee[0],
          je = ee[1];
        if (~EQ(Qe).indexOf(bQ.replacementClass)) return fl.replace(ee);
        var le = new RegExp("".concat(bQ.cssPrefix, "-.*"));
        if (delete je[0].attributes.id, je[0].attributes.class) {
          var Me = je[0].attributes.class.split(" ").reduce((function(ee, Qe) {
            return Qe === bQ.replacementClass || Qe.match(le) ? ee.toSvg.push(Qe) : ee.toNode.push(Qe), ee
          }), {
            toNode: [],
            toSvg: []
          });
          je[0].attributes.class = Me.toSvg.join(" "), 0 === Me.toNode.length ? Qe.removeAttribute("class") : Qe.setAttribute("class", Me.toNode.join(" "))
        }
        var ae = je.map((function(ee) {
          return Yj(ee)
        })).join("\n");
        Qe.setAttribute(NQ, ""), Qe.innerHTML = ae
      }
    };

    function Nl(ee) {
      ee()
    }

    function Pl(ee, Qe) {
      var je = "function" === typeof Qe ? Qe : ol;
      if (0 === ee.length) je();
      else {
        var le = Nl;
        "async" === bQ.mutateApproach && (le = he.requestAnimationFrame || Nl), le((function() {
          var Qe = !0 === bQ.autoReplaceSvg ? fl.replace : fl[bQ.autoReplaceSvg] || fl.replace,
            le = rl("mutate");
          ee.map(Qe), le(), je()
        }))
      }
    }
    var ml = !1;

    function pl() {
      ml = !0
    }

    function cl() {
      ml = !1
    }
    var vl = null;

    function Sl(ee) {
      if (Fe && bQ.observeMutations) {
        var Qe = ee.treeCallback,
          je = void 0 === Qe ? ol : Qe,
          le = ee.nodeCallback,
          Me = void 0 === le ? ol : le,
          ae = ee.pseudoElementsCallback,
          Re = void 0 === ae ? ol : ae,
          ne = ee.observeMutationsRoot,
          Ye = void 0 === ne ? Ge : ne;
        vl = new Fe((function(ee) {
          if (!ml) {
            var Qe = Lj();
            xQ(ee).forEach((function(ee) {
              if ("childList" === ee.type && ee.addedNodes.length > 0 && !Kl(ee.addedNodes[0]) && (bQ.searchPseudoElements && Re(ee.target), je(ee.target)), "attributes" === ee.type && ee.target.parentNode && bQ.searchPseudoElements && Re([ee.target], !0), "attributes" === ee.type && Kl(ee.target) && ~WQ.indexOf(ee.attributeName))
                if ("class" === ee.attributeName && function(ee) {
                    var Qe = ee.getAttribute ? ee.getAttribute(mQ) : null,
                      je = ee.getAttribute ? ee.getAttribute(pQ) : null;
                    return Qe && je
                  }(ee.target)) {
                  var le = Jj(EQ(ee.target)),
                    ae = le.prefix,
                    ne = le.iconName;
                  ee.target.setAttribute(mQ, ae || Qe), ne && ee.target.setAttribute(pQ, ne)
                } else(Ye = ee.target) && Ye.classList && Ye.classList.contains && Ye.classList.contains(bQ.replacementClass) && Me(ee.target);
              var Ye
            }))
          }
        })), te && vl.observe(Ye, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function hl(ee) {
      var Qe, je, le = ee.getAttribute("data-prefix"),
        Me = ee.getAttribute("data-icon"),
        ae = void 0 !== ee.innerText ? ee.innerText.trim() : "",
        Re = Jj(EQ(ee));
      return Re.prefix || (Re.prefix = Lj()), le && Me && (Re.prefix = le, Re.iconName = Me), Re.iconName && Re.prefix || (Re.prefix && ae.length > 0 && (Re.iconName = (Qe = Re.prefix, je = ee.innerText, (cj[Qe] || {})[je] || tj(Re.prefix, Kj(ee.innerText)))), !Re.iconName && bQ.autoFetchSvg && ee.firstChild && ee.firstChild.nodeType === Node.TEXT_NODE && (Re.iconName = ee.firstChild.data)), Re
    }

    function Gl(ee) {
      var Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        je = hl(ee),
        le = je.iconName,
        Me = je.prefix,
        ae = je.rest,
        Re = function(ee) {
          return xQ(ee.attributes).reduce((function(ee, Qe) {
            return "class" !== ee.name && "style" !== ee.name && (ee[Qe.name] = Qe.value), ee
          }), {})
        }(ee),
        ne = dj("parseNodeAttributes", {}, ee),
        re = Qe.styleParser ? function(ee) {
          var Qe = ee.getAttribute("style"),
            je = [];
          return Qe && (je = Qe.split(";").reduce((function(ee, Qe) {
            var je = Qe.split(":"),
              le = je[0],
              Me = je.slice(1);
            return le && Me.length > 0 && (ee[le] = Me.join(":").trim()), ee
          }), {})), je
        }(ee) : [];
      return Ye({
        iconName: le,
        prefix: Me,
        transform: OQ,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: ae,
          styles: re,
          attributes: Re
        }
      }, ne)
    }
    var Fl = Mj.styles;

    function gl(ee) {
      var Qe = "nest" === bQ.autoReplaceSvg ? Gl(ee, {
        styleParser: !1
      }) : Gl(ee);
      return ~Qe.extra.classes.indexOf(qQ) ? Oj("generateLayersText", ee, Qe) : Oj("generateSvgReplacementMutation", ee, Qe)
    }

    function tl(ee) {
      var Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!te) return Promise.resolve();
      var je = Ge.documentElement.classList,
        le = function(ee) {
          return je.add("".concat(cQ, "-").concat(ee))
        },
        Me = function(ee) {
          return je.remove("".concat(cQ, "-").concat(ee))
        },
        ae = bQ.autoFetchSvg ? [].concat(oe(eQ), oe(oQ)) : Le.concat(Object.keys(Fl));
      ae.includes("fa") || ae.push("fa");
      var Re = [".".concat(qQ, ":not([").concat(NQ, "])")].concat(ae.map((function(ee) {
        return ".".concat(ee, ":not([").concat(NQ, "])")
      }))).join(", ");
      if (0 === Re.length) return Promise.resolve();
      var ne = [];
      try {
        ne = xQ(ee.querySelectorAll(Re))
      } catch (Ke) {}
      if (!(ne.length > 0)) return Promise.resolve();
      le("pending"), Me("complete");
      var Ye = rl("onTree"),
        re = ne.reduce((function(ee, Qe) {
          try {
            var je = gl(Qe);
            je && ee.push(je)
          } catch (Ke) {
            hQ || "MissingIcon" === Ke.name && console.error(Ke)
          }
          return ee
        }), []);
      return new Promise((function(ee, je) {
        Promise.all(re).then((function(je) {
          Pl(je, (function() {
            le("active"), le("complete"), Me("pending"), "function" === typeof Qe && Qe(), Ye(), ee()
          }))
        })).catch((function(ee) {
          Ye(), je(ee)
        }))
      }))
    }

    function Bl(ee) {
      var Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      gl(ee).then((function(ee) {
        ee && Pl([ee], Qe)
      }))
    }
    var zl = function(ee) {
        var Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = Qe.transform,
          le = void 0 === je ? OQ : je,
          Me = Qe.symbol,
          ae = void 0 !== Me && Me,
          Re = Qe.mask,
          ne = void 0 === Re ? null : Re,
          re = Qe.maskId,
          oe = void 0 === re ? null : re,
          Ke = Qe.classes,
          ie = void 0 === Ke ? [] : Ke,
          Ae = Qe.attributes,
          we = void 0 === Ae ? {} : Ae,
          fe = Qe.styles,
          Ne = void 0 === fe ? {} : fe;
        if (ee) {
          var Pe = ee.prefix,
            me = ee.iconName,
            pe = ee.icon;
          return Zj(Ye({
            type: "icon"
          }, ee), (function() {
            return kj("beforeDOMElementCreation", {
              iconDefinition: ee,
              params: Qe
            }), Dj({
              icons: {
                main: jl(pe),
                mask: ne ? jl(ne.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Pe,
              iconName: me,
              transform: Ye(Ye({}, OQ), le),
              symbol: ae,
              maskId: oe,
              extra: {
                attributes: we,
                styles: Ne,
                classes: ie
              }
            })
          }))
        }
      },
      Ll = {
        mixout: function() {
          return {
            icon: (ee = zl, function(Qe) {
              var je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                le = (Qe || {}).icon ? Qe : Xj(Qe || {}),
                Me = je.mask;
              return Me && (Me = (Me || {}).icon ? Me : Xj(Me || {})), ee(le, Ye(Ye({}, je), {}, {
                mask: Me
              }))
            })
          };
          var ee
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ee) {
              return ee.treeCallback = tl, ee.nodeCallback = Bl, ee
            }
          }
        },
        provides: function(ee) {
          ee.i2svg = function(ee) {
            var Qe = ee.node,
              je = void 0 === Qe ? Ge : Qe,
              le = ee.callback;
            return tl(je, void 0 === le ? function() {} : le)
          }, ee.generateSvgReplacementMutation = function(ee, Qe) {
            var je = Qe.iconName,
              le = Qe.prefix,
              Me = Qe.transform,
              ae = Qe.symbol,
              Re = Qe.mask,
              ne = Qe.maskId,
              Ye = Qe.extra;
            return new Promise((function(Qe, oe) {
              Promise.all([Ml(je, le), Re.iconName ? Ml(Re.iconName, Re.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Re) {
                var oe = re(Re, 2),
                  Ke = oe[0],
                  ie = oe[1];
                Qe([ee, Dj({
                  icons: {
                    main: Ke,
                    mask: ie
                  },
                  prefix: le,
                  iconName: je,
                  transform: Me,
                  symbol: ae,
                  maskId: ne,
                  extra: Ye,
                  watchable: !0
                })])
              })).catch(oe)
            }))
          }, ee.generateAbstractIcon = function(ee) {
            var Qe, je = ee.children,
              le = ee.attributes,
              Me = ee.main,
              ae = ee.transform,
              Re = uQ(ee.styles);
            return Re.length > 0 && (le.style = Re), ZQ(ae) && (Qe = Oj("generateAbstractTransformGrouping", {
              main: Me,
              transform: ae,
              containerWidth: Me.width,
              iconWidth: Me.width
            })), je.push(Qe || Me.icon), {
              children: je,
              attributes: le
            }
          }
        }
      },
      Tl = {
        mixout: function() {
          return {
            layer: function(ee) {
              var Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                je = Qe.classes,
                le = void 0 === je ? [] : je;
              return Zj({
                type: "layer"
              }, (function() {
                kj("beforeDOMElementCreation", {
                  assembler: ee,
                  params: Qe
                });
                var je = [];
                return ee((function(ee) {
                  Array.isArray(ee) ? ee.map((function(ee) {
                    je = je.concat(ee.abstract)
                  })) : je = je.concat(ee.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(bQ.cssPrefix, "-layers")].concat(oe(le)).join(" ")
                  },
                  children: je
                }]
              }))
            }
          }
        }
      },
      Ul = {
        mixout: function() {
          return {
            counter: function(ee) {
              var Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                je = Qe.title,
                le = void 0 === je ? null : je,
                Me = Qe.classes,
                ae = void 0 === Me ? [] : Me,
                Re = Qe.attributes,
                ne = void 0 === Re ? {} : Re,
                re = Qe.styles,
                Ke = void 0 === re ? {} : re;
              return Zj({
                type: "counter",
                content: ee
              }, (function() {
                return kj("beforeDOMElementCreation", {
                    content: ee,
                    params: Qe
                  }),
                  function(ee) {
                    var Qe = ee.content,
                      je = ee.extra,
                      le = Ye(Ye({}, je.attributes), {}, {
                        class: je.classes.join(" ")
                      }),
                      Me = uQ(je.styles);
                    Me.length > 0 && (le.style = Me);
                    var ae = [];
                    return ae.push({
                      tag: "span",
                      attributes: le,
                      children: [Qe]
                    }), ae
                  }({
                    content: ee.toString(),
                    title: le,
                    extra: {
                      attributes: ne,
                      styles: Ke,
                      classes: ["".concat(bQ.cssPrefix, "-layers-counter")].concat(oe(ae))
                    }
                  })
              }))
            }
          }
        }
      },
      ql = {
        mixout: function() {
          return {
            text: function(ee) {
              var Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                je = Qe.transform,
                le = void 0 === je ? OQ : je,
                Me = Qe.classes,
                ae = void 0 === Me ? [] : Me,
                Re = Qe.attributes,
                ne = void 0 === Re ? {} : Re,
                re = Qe.styles,
                Ke = void 0 === re ? {} : re;
              return Zj({
                type: "text",
                content: ee
              }, (function() {
                return kj("beforeDOMElementCreation", {
                  content: ee,
                  params: Qe
                }), el({
                  content: ee,
                  transform: Ye(Ye({}, OQ), le),
                  extra: {
                    attributes: ne,
                    styles: Ke,
                    classes: ["".concat(bQ.cssPrefix, "-layers-text")].concat(oe(ae))
                  }
                })
              }))
            }
          }
        },
        provides: function(ee) {
          ee.generateLayersText = function(ee, Qe) {
            var je = Qe.transform,
              le = Qe.extra,
              Me = null,
              ae = null;
            if (Be) {
              var Re = parseInt(getComputedStyle(ee).fontSize, 10),
                ne = ee.getBoundingClientRect();
              Me = ne.width / Re, ae = ne.height / Re
            }
            return Promise.resolve([ee, el({
              content: ee.innerHTML,
              width: Me,
              height: ae,
              transform: je,
              extra: le,
              watchable: !0
            })])
          }
        }
      },
      Jl = new RegExp('"', "ug"),
      Wl = [1105920, 1112319],
      Cl = Ye(Ye(Ye(Ye({}, {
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
      yl = Object.keys(Cl).reduce((function(ee, Qe) {
        return ee[Qe.toLowerCase()] = Cl[Qe], ee
      }), {}),
      Il = Object.keys(yl).reduce((function(ee, Qe) {
        var je = yl[Qe];
        return ee[Qe] = je[900] || oe(Object.entries(je))[0][1], ee
      }), {});

    function Hl(ee, Qe) {
      var je = "".concat("data-fa-pseudo-element-pending").concat(Qe.replace(":", "-"));
      return new Promise((function(le, Me) {
        if (null !== ee.getAttribute(je)) return le();
        var ae = xQ(ee.children).filter((function(ee) {
            return ee.getAttribute(PQ) === Qe
          }))[0],
          Re = he.getComputedStyle(ee, Qe),
          ne = Re.getPropertyValue("font-family"),
          re = ne.match(JQ),
          Ke = Re.getPropertyValue("font-weight"),
          ie = Re.getPropertyValue("content");
        if (ae && !re) return ee.removeChild(ae), le();
        if (re && "none" !== ie && "" !== ie) {
          var Ae = Re.getPropertyValue("content"),
            we = function(ee, Qe) {
              var je = ee.replace(/^['"]|['"]$/g, "").toLowerCase(),
                le = parseInt(Qe),
                Me = isNaN(le) ? "normal" : le;
              return (yl[je] || {})[Me] || Il[je]
            }(ne, Ke),
            fe = function(ee) {
              return Kj(oe(ee.replace(Jl, ""))[0] || "")
            }(Ae),
            Ne = re[0].startsWith("FontAwesome"),
            Pe = function(ee) {
              var Qe = ee.getPropertyValue("font-feature-settings").includes("ss01"),
                je = ee.getPropertyValue("content").replace(Jl, ""),
                le = je.codePointAt(0),
                Me = le >= Wl[0] && le <= Wl[1],
                ae = 2 === je.length && je[0] === je[1];
              return Me || ae || Qe
            }(Re),
            me = tj(we, fe),
            pe = me;
          if (Ne) {
            var ce = function(ee) {
              var Qe = Sj[ee],
                je = tj("fas", ee);
              return Qe || (je ? {
                prefix: "fas",
                iconName: je
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(fe);
            ce.iconName && ce.prefix && (me = ce.iconName, we = ce.prefix)
          }
          if (!me || Pe || ae && ae.getAttribute(mQ) === we && ae.getAttribute(pQ) === pe) le();
          else {
            ee.setAttribute(je, pe), ae && ee.removeChild(ae);
            var ve = {
                iconName: null,
                prefix: null,
                transform: OQ,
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
              Se = ve.extra;
            Se.attributes[PQ] = Qe, Ml(me, we).then((function(Me) {
              var ae = Dj(Ye(Ye({}, ve), {}, {
                  icons: {
                    main: Me,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: we,
                  iconName: pe,
                  extra: Se,
                  watchable: !0
                })),
                Re = Ge.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Qe ? ee.insertBefore(Re, ee.firstChild) : ee.appendChild(Re), Re.outerHTML = ae.map((function(ee) {
                return Yj(ee)
              })).join("\n"), ee.removeAttribute(je), le()
            })).catch(Me)
          }
        } else le()
      }))
    }

    function sl(ee) {
      return Promise.all([Hl(ee, "::before"), Hl(ee, "::after")])
    }

    function bl(ee) {
      return ee.parentNode !== document.head && !~vQ.indexOf(ee.tagName.toUpperCase()) && !ee.getAttribute(PQ) && (!ee.parentNode || "svg" !== ee.parentNode.tagName)
    }
    var dl = function(ee) {
        return !!ee && SQ.some((function(Qe) {
          return ee.includes(Qe)
        }))
      },
      kl = function(ee) {
        if (!ee) return [];
        var Qe = new Set,
          je = ee.split(/,(?![^()]*\))/).map((function(ee) {
            return ee.trim()
          }));
        je = je.flatMap((function(ee) {
          return ee.includes("(") ? ee : ee.split(",").map((function(ee) {
            return ee.trim()
          }))
        }));
        var le, Me = ae(je);
        try {
          for (Me.s(); !(le = Me.n()).done;) {
            var Re = le.value;
            if (dl(Re)) {
              var ne = SQ.reduce((function(ee, Qe) {
                return ee.replace(Qe, "")
              }), Re);
              "" !== ne && "*" !== ne && Qe.add(ne)
            }
          }
        } catch (Ye) {
          Me.e(Ye)
        } finally {
          Me.f()
        }
        return Qe
      };

    function Ol(ee) {
      if (te) {
        var Qe;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Qe = ee;
        else if (bQ.searchPseudoElementsFullScan) Qe = ee.querySelectorAll("*");
        else {
          var je, le = new Set,
            Me = ae(document.styleSheets);
          try {
            for (Me.s(); !(je = Me.n()).done;) {
              var Re = je.value;
              try {
                var ne, Ye = ae(Re.cssRules);
                try {
                  for (Ye.s(); !(ne = Ye.n()).done;) {
                    var re, oe = ne.value,
                      Ke = ae(kl(oe.selectorText));
                    try {
                      for (Ke.s(); !(re = Ke.n()).done;) {
                        var ie = re.value;
                        le.add(ie)
                      }
                    } catch (we) {
                      Ke.e(we)
                    } finally {
                      Ke.f()
                    }
                  }
                } catch (we) {
                  Ye.e(we)
                } finally {
                  Ye.f()
                }
              } catch (fe) {
                bQ.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Re.href, " (").concat(fe.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (we) {
            Me.e(we)
          } finally {
            Me.f()
          }
          if (!le.size) return;
          var Ae = Array.from(le).join(", ");
          try {
            Qe = ee.querySelectorAll(Ae)
          } catch (Ne) {}
        }
        return new Promise((function(ee, je) {
          var le = xQ(Qe).filter(bl).map(sl),
            Me = rl("searchPseudoElements");
          pl(), Promise.all(le).then((function() {
            Me(), cl(), ee()
          })).catch((function() {
            Me(), cl(), je()
          }))
        }))
      }
    }
    var Xl = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(ee) {
              return ee.pseudoElementsCallback = Ol, ee
            }
          }
        },
        provides: function(ee) {
          ee.pseudoElements2svg = function(ee) {
            var Qe = ee.node,
              je = void 0 === Qe ? Ge : Qe;
            bQ.searchPseudoElements && Ol(je)
          }
        }
      },
      xl = !1,
      El = function(ee) {
        return ee.toLowerCase().split(" ").reduce((function(ee, Qe) {
          var je = Qe.toLowerCase().split("-"),
            le = je[0],
            Me = je.slice(1).join("-");
          if (le && "h" === Me) return ee.flipX = !0, ee;
          if (le && "v" === Me) return ee.flipY = !0, ee;
          if (Me = parseFloat(Me), isNaN(Me)) return ee;
          switch (le) {
            case "grow":
              ee.size = ee.size + Me;
              break;
            case "shrink":
              ee.size = ee.size - Me;
              break;
            case "left":
              ee.x = ee.x - Me;
              break;
            case "right":
              ee.x = ee.x + Me;
              break;
            case "up":
              ee.y = ee.y - Me;
              break;
            case "down":
              ee.y = ee.y + Me;
              break;
            case "rotate":
              ee.rotate = ee.rotate + Me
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
      Vl = {
        mixout: function() {
          return {
            parse: {
              transform: function(ee) {
                return El(ee)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(ee, Qe) {
              var je = Qe.getAttribute("data-fa-transform");
              return je && (ee.transform = El(je)), ee
            }
          }
        },
        provides: function(ee) {
          ee.generateAbstractTransformGrouping = function(ee) {
            var Qe = ee.main,
              je = ee.transform,
              le = ee.containerWidth,
              Me = ee.iconWidth,
              ae = {
                transform: "translate(".concat(le / 2, " 256)")
              },
              Re = "translate(".concat(32 * je.x, ", ").concat(32 * je.y, ") "),
              ne = "scale(".concat(je.size / 16 * (je.flipX ? -1 : 1), ", ").concat(je.size / 16 * (je.flipY ? -1 : 1), ") "),
              re = "rotate(".concat(je.rotate, " 0 0)"),
              oe = {
                outer: ae,
                inner: {
                  transform: "".concat(Re, " ").concat(ne, " ").concat(re)
                },
                path: {
                  transform: "translate(".concat(Me / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Ye({}, oe.outer),
              children: [{
                tag: "g",
                attributes: Ye({}, oe.inner),
                children: [{
                  tag: Qe.icon.tag,
                  children: Qe.icon.children,
                  attributes: Ye(Ye({}, Qe.icon.attributes), oe.path)
                }]
              }]
            }
          }
        }
      },
      ul = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function Zl(ee) {
      var Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return ee.attributes && (ee.attributes.fill || Qe) && (ee.attributes.fill = "black"), ee
    }
    var Dl = {
        hooks: function() {
          return {
            parseNodeAttributes: function(ee, Qe) {
              var je = Qe.getAttribute("data-fa-mask"),
                le = je ? Jj(je.split(" ").map((function(ee) {
                  return ee.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return le.prefix || (le.prefix = Lj()), ee.mask = le, ee.maskId = Qe.getAttribute("data-fa-mask-id"), ee
            }
          }
        },
        provides: function(ee) {
          ee.generateAbstractMask = function(ee) {
            var Qe, je = ee.children,
              le = ee.attributes,
              Me = ee.main,
              ae = ee.mask,
              Re = ee.maskId,
              ne = ee.transform,
              re = Me.width,
              oe = Me.icon,
              Ke = ae.width,
              ie = ae.icon,
              Ae = function(ee) {
                var Qe = ee.transform,
                  je = ee.containerWidth,
                  le = ee.iconWidth,
                  Me = {
                    transform: "translate(".concat(je / 2, " 256)")
                  },
                  ae = "translate(".concat(32 * Qe.x, ", ").concat(32 * Qe.y, ") "),
                  Re = "scale(".concat(Qe.size / 16 * (Qe.flipX ? -1 : 1), ", ").concat(Qe.size / 16 * (Qe.flipY ? -1 : 1), ") "),
                  ne = "rotate(".concat(Qe.rotate, " 0 0)");
                return {
                  outer: Me,
                  inner: {
                    transform: "".concat(ae, " ").concat(Re, " ").concat(ne)
                  },
                  path: {
                    transform: "translate(".concat(le / 2 * -1, " -256)")
                  }
                }
              }({
                transform: ne,
                containerWidth: Ke,
                iconWidth: re
              }),
              we = {
                tag: "rect",
                attributes: Ye(Ye({}, ul), {}, {
                  fill: "white"
                })
              },
              fe = oe.children ? {
                children: oe.children.map(Zl)
              } : {},
              Ne = {
                tag: "g",
                attributes: Ye({}, Ae.inner),
                children: [Zl(Ye({
                  tag: oe.tag,
                  attributes: Ye(Ye({}, oe.attributes), Ae.path)
                }, fe))]
              },
              Pe = {
                tag: "g",
                attributes: Ye({}, Ae.outer),
                children: [Ne]
              },
              me = "mask-".concat(Re || XQ()),
              pe = "clip-".concat(Re || XQ()),
              ce = {
                tag: "mask",
                attributes: Ye(Ye({}, ul), {}, {
                  id: me,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [we, Pe]
              },
              ve = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: pe
                  },
                  children: (Qe = ie, "g" === Qe.tag ? Qe.children : [Qe])
                }, ce]
              };
            return je.push(ve, {
              tag: "rect",
              attributes: Ye({
                fill: "currentColor",
                "clip-path": "url(#".concat(pe, ")"),
                mask: "url(#".concat(me, ")")
              }, ul)
            }), {
              children: je,
              attributes: le
            }
          }
        }
      },
      eM = {
        provides: function(ee) {
          var Qe = !1;
          he.matchMedia && (Qe = he.matchMedia("(prefers-reduced-motion: reduce)").matches), ee.missingIconAbstract = function() {
            var ee = [],
              je = {
                fill: "currentColor"
              },
              le = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            ee.push({
              tag: "path",
              attributes: Ye(Ye({}, je), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Me = Ye(Ye({}, le), {}, {
                attributeName: "opacity"
              }),
              ae = {
                tag: "circle",
                attributes: Ye(Ye({}, je), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Qe || ae.children.push({
              tag: "animate",
              attributes: Ye(Ye({}, le), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Ye(Ye({}, Me), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), ee.push(ae), ee.push({
              tag: "path",
              attributes: Ye(Ye({}, je), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Qe ? [] : [{
                tag: "animate",
                attributes: Ye(Ye({}, Me), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Qe || ee.push({
              tag: "path",
              attributes: Ye(Ye({}, je), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Ye(Ye({}, Me), {}, {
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
    ! function(ee, Qe) {
      var je = Qe.mixoutsTo;
      Ij = ee, Hj = {}, Object.keys(sj).forEach((function(ee) {
        -1 === bj.indexOf(ee) && delete sj[ee]
      })), Ij.forEach((function(ee) {
        var Qe = ee.mixout ? ee.mixout() : {};
        if (Object.keys(Qe).forEach((function(ee) {
            "function" === typeof Qe[ee] && (je[ee] = Qe[ee]), "object" === ie(Qe[ee]) && Object.keys(Qe[ee]).forEach((function(le) {
              je[ee] || (je[ee] = {}), je[ee][le] = Qe[ee][le]
            }))
          })), ee.hooks) {
          var le = ee.hooks();
          Object.keys(le).forEach((function(ee) {
            Hj[ee] || (Hj[ee] = []), Hj[ee].push(le[ee])
          }))
        }
        ee.provides && ee.provides(sj)
      }))
    }([jj, Ll, Tl, Ul, ql, Xl, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              pl(), xl = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            Sl(dj("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            vl && vl.disconnect()
          },
          watch: function(ee) {
            var Qe = ee.observeMutationsRoot;
            xl ? cl() : Sl(dj("mutationObserverCallbacks", {
              observeMutationsRoot: Qe
            }))
          }
        }
      }
    }, Vl, Dl, eM, {
      hooks: function() {
        return {
          parseNodeAttributes: function(ee, Qe) {
            var je = Qe.getAttribute("data-fa-symbol"),
              le = null !== je && ("" === je || je);
            return ee.symbol = le, ee
          }
        }
      }
    }], {
      mixoutsTo: Vj
    });
    var QM = Vj.noAuto,
      jM = Vj.config,
      lM = Vj.library,
      MM = Vj.dom,
      aM = Vj.parse,
      RM = Vj.findIconDefinition,
      nM = Vj.toHtml,
      YM = Vj.icon,
      rM = Vj.layer,
      oM = Vj.text,
      KM = Vj.counter
  },
  8809: ee => {
    ee.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);