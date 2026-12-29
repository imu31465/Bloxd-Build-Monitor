/*! For license information please see gzjsf9.fa-renderer.5d60f2cb.chunk.js.LICENSE.txt */
export const id = 42;
export const ids = [42];
export const modules = {
  11365: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      FontAwesomeIcon: () => pk
    });
    var Xk = Ck(11360),
      Sk = Ck(8807),
      Tk = Ck.n(Sk),
      wk = Ck(62);

    function ik(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function Gk(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk, ek) {
          if ("object" != typeof kk || !kk) return kk;
          var Ck = kk[Symbol.toPrimitive];
          if (void 0 !== Ck) {
            var Xk = Ck.call(kk, ek || "default");
            if ("object" != typeof Xk) return Xk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ek ? String : Number)(kk)
        }(kk, "string");
        return "symbol" == typeof ek ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Vk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Yk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Vk(Object(Ck), !0).forEach((function(ek) {
          Gk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Vk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function dk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || Qk(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return ik(kk)
      }(kk) || function(kk) {
        if ("undefined" != typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || Qk(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kk(kk) {
      return Kk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Kk(kk)
    }

    function Qk(kk, ek) {
      if (kk) {
        if ("string" == typeof kk) return ik(kk, ek);
        var Ck = {}.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? ik(kk, ek) : void 0
      }
    }
    var Jk;
    try {
      var Pk = Ck(11369);
      Jk = Pk.version
    } catch (fk) {
      Jk = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function xk(kk) {
      var ek = kk.beat,
        Ck = kk.fade,
        Xk = kk.beatFade,
        Sk = kk.bounce,
        Tk = kk.shake,
        wk = kk.flash,
        ik = kk.spin,
        Vk = kk.spinPulse,
        Yk = kk.spinReverse,
        uk = kk.pulse,
        Kk = kk.fixedWidth,
        Qk = kk.inverse,
        Pk = kk.border,
        xk = kk.listItem,
        ck = kk.flip,
        Ak = kk.size,
        yk = kk.rotation,
        Uk = kk.pull,
        Rk = kk.swapOpacity,
        lk = kk.rotateBy,
        pk = kk.widthAuto,
        nk = function(kk, ek) {
          for (var Ck = dk(kk.split("-"), 2), Xk = Ck[0], Sk = Ck[1], Tk = dk(ek.split("-"), 2), wk = Tk[0], ik = Tk[1], Gk = Xk.split("."), Vk = wk.split("."), Yk = 0; Yk < Math.max(Gk.length, Vk.length); Yk++) {
            var uk = Gk[Yk] || "0",
              Kk = Vk[Yk] || "0",
              Qk = parseInt(uk, 10),
              Jk = parseInt(Kk, 10);
            if (Qk !== Jk) return Qk > Jk
          }
          for (var Pk = 0; Pk < Math.max(Gk.length, Vk.length); Pk++) {
            var xk = Gk[Pk] || "0",
              ck = Vk[Pk] || "0";
            if (xk !== ck && xk.length !== ck.length) return xk.length < ck.length
          }
          return !(Sk && !ik)
        }(Jk, "7.0.0"),
        fk = Gk(Gk(Gk(Gk(Gk(Gk({
          "fa-beat": ek,
          "fa-fade": Ck,
          "fa-beat-fade": Xk,
          "fa-bounce": Sk,
          "fa-shake": Tk,
          "fa-flash": wk,
          "fa-spin": ik,
          "fa-spin-reverse": Yk,
          "fa-spin-pulse": Vk,
          "fa-pulse": uk,
          "fa-fw": Kk,
          "fa-inverse": Qk,
          "fa-border": Pk,
          "fa-li": xk,
          "fa-flip": !0 === ck,
          "fa-flip-horizontal": "horizontal" === ck || "both" === ck,
          "fa-flip-vertical": "vertical" === ck || "both" === ck
        }, "fa-".concat(Ak), "undefined" !== typeof Ak && null !== Ak), "fa-rotate-".concat(yk), "undefined" !== typeof yk && null !== yk && 0 !== yk), "fa-pull-".concat(Uk), "undefined" !== typeof Uk && null !== Uk), "fa-swap-opacity", Rk), "fa-rotate-by", nk && lk), "fa-width-auto", nk && pk);
      return Object.keys(fk).map((function(kk) {
        return fk[kk] ? kk : null
      })).filter((function(kk) {
        return kk
      }))
    }

    function ck(kk) {
      return ek = kk, (ek -= 0) === ek ? kk : (kk = kk.replace(/[\-_\s]+(.)?/g, (function(kk, ek) {
        return ek ? ek.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + kk.substr(1);
      var ek
    }
    var Ak = ["style"];
    var yk = !1;
    try {
      yk = !0
    } catch (fk) {}

    function Uk(kk) {
      return kk && "object" === Kk(kk) && kk.prefix && kk.iconName && kk.icon ? kk : Xk.parse.icon ? Xk.parse.icon(kk) : null === kk ? null : kk && "object" === Kk(kk) && kk.prefix && kk.iconName ? kk : Array.isArray(kk) && 2 === kk.length ? {
        prefix: kk[0],
        iconName: kk[1]
      } : "string" === typeof kk ? {
        prefix: "fas",
        iconName: kk
      } : void 0
    }

    function Rk(kk, ek) {
      return Array.isArray(ek) && ek.length > 0 || !Array.isArray(ek) && ek ? Gk({}, kk, ek) : {}
    }
    var lk = {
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
      pk = wk.forwardRef((function(kk, ek) {
        var Ck = Yk(Yk({}, lk), kk),
          Sk = Ck.icon,
          Tk = Ck.mask,
          wk = Ck.symbol,
          ik = Ck.className,
          Gk = Ck.title,
          Vk = Ck.titleId,
          dk = Ck.maskId,
          Kk = Uk(Sk),
          Qk = Rk("classes", [].concat(uk(xk(Ck)), uk((ik || "").split(" ")))),
          Jk = Rk("transform", "string" === typeof Ck.transform ? Xk.parse.transform(Ck.transform) : Ck.transform),
          Pk = Rk("mask", Uk(Tk)),
          ck = (0, Xk.icon)(Kk, Yk(Yk(Yk(Yk({}, Qk), Jk), Pk), {}, {
            symbol: wk,
            title: Gk,
            titleId: Vk,
            maskId: dk
          }));
        if (!ck) return function() {
          var kk;
          !yk && console && "function" === typeof console.error && (kk = console).error.apply(kk, arguments)
        }("Could not find icon", Kk), null;
        var Ak = ck.abstract,
          pk = {
            ref: ek
          };
        return Object.keys(Ck).forEach((function(kk) {
          lk.hasOwnProperty(kk) || (pk[kk] = Ck[kk])
        })), nk(Ak[0], pk)
      }));
    pk.displayName = "FontAwesomeIcon", pk.propTypes = {
      beat: Tk().bool,
      border: Tk().bool,
      beatFade: Tk().bool,
      bounce: Tk().bool,
      className: Tk().string,
      fade: Tk().bool,
      flash: Tk().bool,
      mask: Tk().oneOfType([Tk().object, Tk().array, Tk().string]),
      maskId: Tk().string,
      fixedWidth: Tk().bool,
      inverse: Tk().bool,
      flip: Tk().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Tk().oneOfType([Tk().object, Tk().array, Tk().string]),
      listItem: Tk().bool,
      pull: Tk().oneOf(["right", "left"]),
      pulse: Tk().bool,
      rotation: Tk().oneOf([0, 90, 180, 270]),
      rotateBy: Tk().bool,
      shake: Tk().bool,
      size: Tk().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Tk().bool,
      spinPulse: Tk().bool,
      spinReverse: Tk().bool,
      symbol: Tk().oneOfType([Tk().bool, Tk().string]),
      title: Tk().string,
      titleId: Tk().string,
      transform: Tk().oneOfType([Tk().string, Tk().object]),
      swapOpacity: Tk().bool,
      widthAuto: Tk().bool
    };
    var nk = function kk(ek, Ck) {
      var Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof Ck) return Ck;
      var Sk = (Ck.children || []).map((function(Ck) {
          return kk(ek, Ck)
        })),
        Tk = Object.keys(Ck.attributes || {}).reduce((function(kk, ek) {
          var Xk = Ck.attributes[ek];
          switch (ek) {
            case "class":
              kk.attrs.className = Xk, delete Ck.attributes.class;
              break;
            case "style":
              kk.attrs.style = Xk.split(";").map((function(kk) {
                return kk.trim()
              })).filter((function(kk) {
                return kk
              })).reduce((function(kk, ek) {
                var Ck, Xk = ek.indexOf(":"),
                  Sk = ck(ek.slice(0, Xk)),
                  Tk = ek.slice(Xk + 1).trim();
                return Sk.startsWith("webkit") ? kk[(Ck = Sk, Ck.charAt(0).toUpperCase() + Ck.slice(1))] = Tk : kk[Sk] = Tk, kk
              }), {});
              break;
            default:
              0 === ek.indexOf("aria-") || 0 === ek.indexOf("data-") ? kk.attrs[ek.toLowerCase()] = Xk : kk.attrs[ck(ek)] = Xk
          }
          return kk
        }), {
          attrs: {}
        }),
        wk = Xk.style,
        ik = void 0 === wk ? {} : wk,
        Gk = function(kk, ek) {
          if (null == kk) return {};
          var Ck, Xk, Sk = function(kk, ek) {
            if (null == kk) return {};
            var Ck = {};
            for (var Xk in kk)
              if ({}.hasOwnProperty.call(kk, Xk)) {
                if (-1 !== ek.indexOf(Xk)) continue;
                Ck[Xk] = kk[Xk]
              } return Ck
          }(kk, ek);
          if (Object.getOwnPropertySymbols) {
            var Tk = Object.getOwnPropertySymbols(kk);
            for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], -1 === ek.indexOf(Ck) && {}.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
          }
          return Sk
        }(Xk, Ak);
      return Tk.attrs.style = Yk(Yk({}, Tk.attrs.style), ik), ek.apply(void 0, [Ck.tag, Yk(Yk({}, Tk.attrs), Gk)].concat(uk(Sk)))
    }.bind(null, wk.createElement)
  },
  8813: (kk, ek, Ck) => {
    var Xk = Ck(8818);

    function Sk() {}

    function Tk() {}
    Tk.resetWarningCache = Sk, kk.exports = function() {
      function kk(kk, ek, Ck, Sk, Tk, wk) {
        if (wk !== Xk) {
          var ik = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ik.name = "Invariant Violation", ik
        }
      }

      function ek() {
        return kk
      }
      kk.isRequired = kk;
      var Ck = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: ek,
        element: kk,
        elementType: kk,
        instanceOf: ek,
        node: kk,
        objectOf: ek,
        oneOf: ek,
        oneOfType: ek,
        shape: ek,
        exact: ek,
        checkPropTypes: Tk,
        resetWarningCache: Sk
      };
      return Ck.PropTypes = Ck, Ck
    }
  },
  8807: (kk, ek, Ck) => {
    kk.exports = Ck(8813)()
  },
  8818: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11360: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function Sk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, dk(Xk.key), Xk)
      }
    }

    function Tk(kk, ek) {
      var Ck = "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
      if (!Ck) {
        if (Array.isArray(kk) || (Ck = Kk(kk)) || ek && kk && "number" == typeof kk.length) {
          Ck && (kk = Ck);
          var Xk = 0,
            Sk = function() {};
          return {
            s: Sk,
            n: function() {
              return Xk >= kk.length ? {
                done: !0
              } : {
                done: !1,
                value: kk[Xk++]
              }
            },
            e: function(kk) {
              throw kk
            },
            f: Sk
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Tk, wk = !0,
        ik = !1;
      return {
        s: function() {
          Ck = Ck.call(kk)
        },
        n: function() {
          var kk = Ck.next();
          return wk = kk.done, kk
        },
        e: function(kk) {
          ik = !0, Tk = kk
        },
        f: function() {
          try {
            wk || null == Ck.return || Ck.return()
          } finally {
            if (ik) throw Tk
          }
        }
      }
    }

    function wk(kk, ek, Ck) {
      return (ek = dk(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function ik(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Gk(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? ik(Object(Ck), !0).forEach((function(ek) {
          wk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : ik(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Vk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" != typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null != Ck) {
          var Xk, Sk, Tk, wk, ik = [],
            Gk = !0,
            Vk = !1;
          try {
            if (Tk = (Ck = Ck.call(kk)).next, 0 === ek) {
              if (Object(Ck) !== Ck) return;
              Gk = !1
            } else
              for (; !(Gk = (Xk = Tk.call(Ck)).done) && (ik.push(Xk.value), ik.length !== ek); Gk = !0);
          } catch (kk) {
            Vk = !0, Sk = kk
          } finally {
            try {
              if (!Gk && null != Ck.return && (wk = Ck.return(), Object(wk) !== wk)) return
            } finally {
              if (Vk) throw Sk
            }
          }
          return ik
        }
      }(kk, ek) || Kk(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Xk(kk)
      }(kk) || function(kk) {
        if ("undefined" != typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || Kk(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dk(kk) {
      var ek = function(kk, ek) {
        if ("object" != typeof kk || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != typeof Xk) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == typeof ek ? ek : ek + ""
    }

    function uk(kk) {
      return uk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, uk(kk)
    }

    function Kk(kk, ek) {
      if (kk) {
        if ("string" == typeof kk) return Xk(kk, ek);
        var Ck = {}.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? Xk(kk, ek) : void 0
      }
    }
    Ck.r(ek), Ck.d(ek, {
      api: () => NC,
      config: () => XS,
      counter: () => dS,
      dom: () => oS,
      findIconDefinition: () => wS,
      icon: () => GS,
      layer: () => VS,
      library: () => SS,
      noAuto: () => CS,
      parse: () => TS,
      text: () => YS,
      toHtml: () => iS
    });
    var Qk = function() {},
      Jk = {},
      Pk = {},
      xk = null,
      ck = {
        mark: Qk,
        measure: Qk
      };
    try {
      "undefined" !== typeof window && (Jk = window), "undefined" !== typeof document && (Pk = document), "undefined" !== typeof MutationObserver && (xk = MutationObserver), "undefined" !== typeof performance && (ck = performance)
    } catch (Wk) {}
    var Ak, yk, Uk = (Jk.navigator || {}).userAgent,
      Rk = void 0 === Uk ? "" : Uk,
      lk = Jk,
      pk = Pk,
      nk = xk,
      fk = ck,
      Zk = (lk.document, !!pk.documentElement && !!pk.head && "function" === typeof pk.addEventListener && "function" === typeof pk.createElement),
      ak = ~Rk.indexOf("MSIE") || ~Rk.indexOf("Trident/"),
      qk = {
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
      bk = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      rk = "classic",
      Mk = "duotone",
      jk = "sharp",
      Lk = "sharp-duotone",
      zk = "chisel",
      hk = "etch",
      Dk = "graphite",
      Ek = "jelly",
      sk = "jelly-duo",
      Ik = "jelly-fill",
      tk = "notdog",
      Wk = "notdog-duo",
      Hk = "slab",
      vk = "slab-press",
      mk = "thumbprint",
      Ok = "utility",
      gk = "utility-duo",
      Nk = "utility-fill",
      Bk = "whiteboard",
      Fk = [rk, Mk, jk, Lk, zk, hk, Dk, Ek, sk, Ik, tk, Wk, Hk, vk, mk, Ok, gk, Nk, Bk],
      ke = (wk(wk(wk(wk(wk(wk(wk(wk(wk(wk(Ak = {}, rk, "Classic"), Mk, "Duotone"), jk, "Sharp"), Lk, "Sharp Duotone"), zk, "Chisel"), hk, "Etch"), Dk, "Graphite"), Ek, "Jelly"), sk, "Jelly Duo"), Ik, "Jelly Fill"), wk(wk(wk(wk(wk(wk(wk(wk(wk(Ak, tk, "Notdog"), Wk, "Notdog Duo"), Hk, "Slab"), vk, "Slab Press"), mk, "Thumbprint"), Ok, "Utility"), gk, "Utility Duo"), Nk, "Utility Fill"), Bk, "Whiteboard"), new Map([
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
      ee = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      Ce = {
        fak: "kit",
        "fa-kit": "kit"
      },
      Xe = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      Se = (wk(wk({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      oe = {
        "kit-duotone": "fakd"
      },
      Te = "duotone-group",
      we = "swap-opacity",
      ie = "primary",
      Ge = "secondary",
      Ve = (wk(wk(wk(wk(wk(wk(wk(wk(wk(wk(yk = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), wk(wk(wk(wk(wk(wk(wk(wk(wk(yk, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), wk(wk({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      Ye = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      de = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      ue = de.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      Ke = [].concat(Yk(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", Te, we, ie, Ge]).concat(de.map((function(kk) {
        return "".concat(kk, "x")
      }))).concat(ue.map((function(kk) {
        return "w-".concat(kk)
      }))),
      Qe = "___FONT_AWESOME___",
      Je = "svg-inline--fa",
      Pe = "data-fa-i2svg",
      xe = "data-fa-pseudo-element",
      ce = "data-prefix",
      Ae = "data-icon",
      ye = "fontawesome-i2svg",
      Ue = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      Re = ["::before", "::after", ":before", ":after"],
      le = function() {
        try {
          return !0
        } catch (kk) {
          return !1
        }
      }();

    function pe(kk) {
      return new Proxy(kk, {
        get: function(kk, ek) {
          return ek in kk ? kk[ek] : kk[rk]
        }
      })
    }
    var ne = Gk({}, qk);
    ne[rk] = Gk(Gk(Gk(Gk({}, {
      "fa-duotone": "duotone"
    }), qk[rk]), Ce), Xe);
    var fe = pe(ne),
      Ze = Gk({}, {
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
    Ze[rk] = Gk(Gk(Gk(Gk({}, {
      duotone: "fad"
    }), Ze[rk]), Se), oe);
    var ae = pe(Ze),
      qe = Gk({}, Ve);
    qe[rk] = Gk(Gk({}, qe[rk]), {
      fak: "fa-kit"
    });
    var be = pe(qe),
      re = Gk({}, {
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
    re[rk] = Gk(Gk({}, re[rk]), {
      "fa-kit": "fak"
    });
    pe(re);
    var Me = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      je = "fa-layers-text",
      Le = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      ze = (pe(Gk({}, {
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
      he = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      De = [].concat(Yk(["kit"]), Yk(Ke)),
      Ee = lk.FontAwesomeConfig || {};
    if (pk && "function" === typeof pk.querySelector) {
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
      ].forEach((function(kk) {
        var ek = Vk(kk, 2),
          Ck = ek[0],
          Xk = ek[1],
          Sk = function(kk) {
            return "" === kk || "false" !== kk && ("true" === kk || kk)
          }(function(kk) {
            var ek = pk.querySelector("script[" + kk + "]");
            if (ek) return ek.getAttribute(kk)
          }(Ck));
        void 0 !== Sk && null !== Sk && (Ee[Xk] = Sk)
      }))
    }
    var se = {
      styleDefault: "solid",
      familyDefault: rk,
      cssPrefix: "fa",
      replacementClass: Je,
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
    Ee.familyPrefix && (Ee.cssPrefix = Ee.familyPrefix);
    var Ie = Gk(Gk({}, se), Ee);
    Ie.autoReplaceSvg || (Ie.observeMutations = !1);
    var te = {};
    Object.keys(se).forEach((function(kk) {
      Object.defineProperty(te, kk, {
        enumerable: !0,
        set: function(ek) {
          Ie[kk] = ek, We.forEach((function(kk) {
            return kk(te)
          }))
        },
        get: function() {
          return Ie[kk]
        }
      })
    })), Object.defineProperty(te, "familyPrefix", {
      enumerable: !0,
      set: function(kk) {
        Ie.cssPrefix = kk, We.forEach((function(kk) {
          return kk(te)
        }))
      },
      get: function() {
        return Ie.cssPrefix
      }
    }), lk.FontAwesomeConfig = te;
    var We = [];
    var He = 16,
      ve = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function me() {
      for (var kk = 12, ek = ""; kk-- > 0;) ek += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return ek
    }

    function Oe(kk) {
      for (var ek = [], Ck = (kk || []).length >>> 0; Ck--;) ek[Ck] = kk[Ck];
      return ek
    }

    function ge(kk) {
      return kk.classList ? Oe(kk.classList) : (kk.getAttribute("class") || "").split(" ").filter((function(kk) {
        return kk
      }))
    }

    function Ne(kk) {
      return "".concat(kk).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Be(kk) {
      return Object.keys(kk || {}).reduce((function(ek, Ck) {
        return ek + "".concat(Ck, ": ").concat(kk[Ck].trim(), ";")
      }), "")
    }

    function Fe(kk) {
      return kk.size !== ve.size || kk.x !== ve.x || kk.y !== ve.y || kk.rotate !== ve.rotate || kk.flipX || kk.flipY
    }

    function kC() {
      var kk = "fa",
        ek = Je,
        Ck = te.cssPrefix,
        Xk = te.replacementClass,
        Sk = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (Ck !== kk || Xk !== ek) {
        var Tk = new RegExp("\\.".concat(kk, "\\-"), "g"),
          wk = new RegExp("\\--".concat(kk, "\\-"), "g"),
          ik = new RegExp("\\.".concat(ek), "g");
        Sk = Sk.replace(Tk, ".".concat(Ck, "-")).replace(wk, "--".concat(Ck, "-")).replace(ik, ".".concat(Xk))
      }
      return Sk
    }
    var eC = !1;

    function CC() {
      te.autoAddCss && !eC && (! function(kk) {
        if (kk && Zk) {
          var ek = pk.createElement("style");
          ek.setAttribute("type", "text/css"), ek.innerHTML = kk;
          for (var Ck = pk.head.childNodes, Xk = null, Sk = Ck.length - 1; Sk > -1; Sk--) {
            var Tk = Ck[Sk],
              wk = (Tk.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(wk) > -1 && (Xk = Tk)
          }
          pk.head.insertBefore(ek, Xk)
        }
      }(kC()), eC = !0)
    }
    var XC = {
        mixout: function() {
          return {
            dom: {
              css: kC,
              insertCss: CC
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              CC()
            },
            beforeI2svg: function() {
              CC()
            }
          }
        }
      },
      SC = lk || {};
    SC[Qe] || (SC[Qe] = {}), SC[Qe].styles || (SC[Qe].styles = {}), SC[Qe].hooks || (SC[Qe].hooks = {}), SC[Qe].shims || (SC[Qe].shims = []);
    var oC = SC[Qe],
      TC = [],
      wC = function() {
        pk.removeEventListener("DOMContentLoaded", wC), iC = 1, TC.map((function(kk) {
          return kk()
        }))
      },
      iC = !1;

    function GC(kk) {
      var ek = kk.tag,
        Ck = kk.attributes,
        Xk = void 0 === Ck ? {} : Ck,
        Sk = kk.children,
        Tk = void 0 === Sk ? [] : Sk;
      return "string" === typeof kk ? Ne(kk) : "<".concat(ek, " ").concat(function(kk) {
        return Object.keys(kk || {}).reduce((function(ek, Ck) {
          return ek + "".concat(Ck, '="').concat(Ne(kk[Ck]), '" ')
        }), "").trim()
      }(Xk), ">").concat(Tk.map(GC).join(""), "</").concat(ek, ">")
    }

    function VC(kk, ek, Ck) {
      if (kk && kk[ek] && kk[ek][Ck]) return {
        prefix: ek,
        iconName: Ck,
        icon: kk[ek][Ck]
      }
    }
    Zk && ((iC = (pk.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(pk.readyState)) || pk.addEventListener("DOMContentLoaded", wC));
    var YC = function(kk, ek, Ck, Xk) {
      var Sk, Tk, wk, ik = Object.keys(kk),
        Gk = ik.length,
        Vk = void 0 !== Xk ? function(kk, ek) {
          return function(Ck, Xk, Sk, Tk) {
            return kk.call(ek, Ck, Xk, Sk, Tk)
          }
        }(ek, Xk) : ek;
      for (void 0 === Ck ? (Sk = 1, wk = kk[ik[0]]) : (Sk = 0, wk = Ck); Sk < Gk; Sk++) wk = Vk(wk, kk[Tk = ik[Sk]], Tk, kk);
      return wk
    };

    function dC(kk) {
      return 1 !== Yk(kk).length ? null : kk.codePointAt(0).toString(16)
    }

    function uC(kk) {
      return Object.keys(kk).reduce((function(ek, Ck) {
        var Xk = kk[Ck];
        return !!Xk.icon ? ek[Xk.iconName] = Xk.icon : ek[Ck] = Xk, ek
      }), {})
    }

    function KC(kk, ek) {
      var Ck = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        Xk = void 0 !== Ck && Ck,
        Sk = uC(ek);
      "function" !== typeof oC.hooks.addPack || Xk ? oC.styles[kk] = Gk(Gk({}, oC.styles[kk] || {}), Sk) : oC.hooks.addPack(kk, uC(ek)), "fas" === kk && KC("fa", ek)
    }
    var QC = oC.styles,
      JC = oC.shims,
      PC = Object.keys(be),
      xC = PC.reduce((function(kk, ek) {
        return kk[ek] = Object.keys(be[ek]), kk
      }), {}),
      cC = null,
      AC = {},
      yC = {},
      UC = {},
      RC = {},
      lC = {};

    function pC(kk, ek) {
      var Ck, Xk = ek.split("-"),
        Sk = Xk[0],
        Tk = Xk.slice(1).join("-");
      return Sk !== kk || "" === Tk || (Ck = Tk, ~De.indexOf(Ck)) ? null : Tk
    }
    var nC, fC = function() {
      var kk = function(kk) {
        return YC(QC, (function(ek, Ck, Xk) {
          return ek[Xk] = YC(Ck, kk, {}), ek
        }), {})
      };
      AC = kk((function(kk, ek, Ck) {
        (ek[3] && (kk[ek[3]] = Ck), ek[2]) && ek[2].filter((function(kk) {
          return "number" === typeof kk
        })).forEach((function(ek) {
          kk[ek.toString(16)] = Ck
        }));
        return kk
      })), yC = kk((function(kk, ek, Ck) {
        (kk[Ck] = Ck, ek[2]) && ek[2].filter((function(kk) {
          return "string" === typeof kk
        })).forEach((function(ek) {
          kk[ek] = Ck
        }));
        return kk
      })), lC = kk((function(kk, ek, Ck) {
        var Xk = ek[2];
        return kk[Ck] = Ck, Xk.forEach((function(ek) {
          kk[ek] = Ck
        })), kk
      }));
      var ek = "far" in QC || te.autoFetchSvg,
        Ck = YC(JC, (function(kk, Ck) {
          var Xk = Ck[0],
            Sk = Ck[1],
            Tk = Ck[2];
          return "far" !== Sk || ek || (Sk = "fas"), "string" === typeof Xk && (kk.names[Xk] = {
            prefix: Sk,
            iconName: Tk
          }), "number" === typeof Xk && (kk.unicodes[Xk.toString(16)] = {
            prefix: Sk,
            iconName: Tk
          }), kk
        }), {
          names: {},
          unicodes: {}
        });
      UC = Ck.names, RC = Ck.unicodes, cC = rC(te.styleDefault, {
        family: te.familyDefault
      })
    };

    function ZC(kk, ek) {
      return (AC[kk] || {})[ek]
    }

    function aC(kk, ek) {
      return (lC[kk] || {})[ek]
    }

    function qC(kk) {
      return UC[kk] || {
        prefix: null,
        iconName: null
      }
    }

    function bC() {
      return cC
    }
    nC = function(kk) {
      cC = rC(kk.styleDefault, {
        family: te.familyDefault
      })
    }, We.push(nC), fC();

    function rC(kk) {
      var ek = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        Ck = void 0 === ek ? rk : ek,
        Xk = fe[Ck][kk];
      if (Ck === Mk && !kk) return "fad";
      var Sk = ae[Ck][kk] || ae[Ck][Xk],
        Tk = kk in oC.styles ? kk : null;
      return Sk || Tk || null
    }

    function MC(kk) {
      return kk.sort().filter((function(kk, ek, Ck) {
        return Ck.indexOf(kk) === ek
      }))
    }
    var jC = Ye.concat(ee);

    function LC(kk) {
      var ek = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        Ck = void 0 !== ek && ek,
        Xk = null,
        Sk = MC(kk.filter((function(kk) {
          return jC.includes(kk)
        }))),
        Tk = MC(kk.filter((function(kk) {
          return !jC.includes(kk)
        }))),
        wk = Vk(Sk.filter((function(kk) {
          return Xk = kk, !bk.includes(kk)
        })), 1)[0],
        ik = void 0 === wk ? null : wk,
        Yk = function(kk) {
          var ek = rk,
            Ck = PC.reduce((function(kk, ek) {
              return kk[ek] = "".concat(te.cssPrefix, "-").concat(ek), kk
            }), {});
          return Fk.forEach((function(Xk) {
            (kk.includes(Ck[Xk]) || kk.some((function(kk) {
              return xC[Xk].includes(kk)
            }))) && (ek = Xk)
          })), ek
        }(Sk),
        dk = Gk(Gk({}, function(kk) {
          var ek = [],
            Ck = null;
          return kk.forEach((function(kk) {
            var Xk = pC(te.cssPrefix, kk);
            Xk ? Ck = Xk : kk && ek.push(kk)
          })), {
            iconName: Ck,
            rest: ek
          }
        }(Tk)), {}, {
          prefix: rC(ik, {
            family: Yk
          })
        });
      return Gk(Gk(Gk({}, dk), function(kk) {
        var ek = kk.values,
          Ck = kk.family,
          Xk = kk.canonical,
          Sk = kk.givenPrefix,
          Tk = void 0 === Sk ? "" : Sk,
          wk = kk.styles,
          ik = void 0 === wk ? {} : wk,
          Gk = kk.config,
          Vk = void 0 === Gk ? {} : Gk,
          Yk = Ck === Mk,
          dk = ek.includes("fa-duotone") || ek.includes("fad"),
          uk = "duotone" === Vk.familyDefault,
          Kk = "fad" === Xk.prefix || "fa-duotone" === Xk.prefix;
        !Yk && (dk || uk || Kk) && (Xk.prefix = "fad");
        (ek.includes("fa-brands") || ek.includes("fab")) && (Xk.prefix = "fab");
        if (!Xk.prefix && zC.includes(Ck)) {
          if (Object.keys(ik).find((function(kk) {
              return hC.includes(kk)
            })) || Vk.autoFetchSvg) {
            var Qk = ke.get(Ck).defaultShortPrefixId;
            Xk.prefix = Qk, Xk.iconName = aC(Xk.prefix, Xk.iconName) || Xk.iconName
          }
        }
        "fa" !== Xk.prefix && "fa" !== Tk || (Xk.prefix = bC() || "fas");
        return Xk
      }({
        values: kk,
        family: Yk,
        styles: QC,
        config: te,
        canonical: dk,
        givenPrefix: Xk
      })), function(kk, ek, Ck) {
        var Xk = Ck.prefix,
          Sk = Ck.iconName;
        if (kk || !Xk || !Sk) return {
          prefix: Xk,
          iconName: Sk
        };
        var Tk = "fa" === ek ? qC(Sk) : {},
          wk = aC(Xk, Sk);
        Sk = Tk.iconName || wk || Sk, "far" !== (Xk = Tk.prefix || Xk) || QC.far || !QC.fas || te.autoFetchSvg || (Xk = "fas");
        return {
          prefix: Xk,
          iconName: Sk
        }
      }(Ck, Xk, dk))
    }
    var zC = Fk.filter((function(kk) {
        return kk !== rk || kk !== Mk
      })),
      hC = Object.keys(Ve).filter((function(kk) {
        return kk !== rk
      })).map((function(kk) {
        return Object.keys(Ve[kk])
      })).flat();
    var DC = function() {
        return function(kk, ek, Ck) {
          return ek && Sk(kk.prototype, ek), Ck && Sk(kk, Ck), Object.defineProperty(kk, "prototype", {
            writable: !1
          }), kk
        }((function kk() {
          ! function(kk, ek) {
            if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
          }(this, kk), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var kk = this, ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
            var Sk = Ck.reduce(this._pullDefinitions, {});
            Object.keys(Sk).forEach((function(ek) {
              kk.definitions[ek] = Gk(Gk({}, kk.definitions[ek] || {}), Sk[ek]), KC(ek, Sk[ek]);
              var Ck = be[rk][ek];
              Ck && KC(Ck, Sk[ek]), fC()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(kk, ek) {
            var Ck = ek.prefix && ek.iconName && ek.icon ? {
              0: ek
            } : ek;
            return Object.keys(Ck).map((function(ek) {
              var Xk = Ck[ek],
                Sk = Xk.prefix,
                Tk = Xk.iconName,
                wk = Xk.icon,
                ik = wk[2];
              kk[Sk] || (kk[Sk] = {}), ik.length > 0 && ik.forEach((function(ek) {
                "string" === typeof ek && (kk[Sk][ek] = wk)
              })), kk[Sk][Tk] = wk
            })), kk
          }
        }])
      }(),
      EC = [],
      sC = {},
      IC = {},
      tC = Object.keys(IC);

    function WC(kk, ek) {
      for (var Ck = arguments.length, Xk = new Array(Ck > 2 ? Ck - 2 : 0), Sk = 2; Sk < Ck; Sk++) Xk[Sk - 2] = arguments[Sk];
      return (sC[kk] || []).forEach((function(kk) {
        ek = kk.apply(null, [ek].concat(Xk))
      })), ek
    }

    function HC(kk) {
      for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
      (sC[kk] || []).forEach((function(kk) {
        kk.apply(null, Ck)
      }))
    }

    function vC() {
      var kk = arguments[0],
        ek = Array.prototype.slice.call(arguments, 1);
      return IC[kk] ? IC[kk].apply(null, ek) : void 0
    }

    function mC(kk) {
      "fa" === kk.prefix && (kk.prefix = "fas");
      var ek = kk.iconName,
        Ck = kk.prefix || bC();
      if (ek) return ek = aC(Ck, ek) || ek, VC(OC.definitions, Ck, ek) || VC(oC.styles, Ck, ek)
    }
    var OC = new DC,
      gC = {
        i2svg: function() {
          var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Zk ? (HC("beforeI2svg", kk), vC("pseudoElements2svg", kk), vC("i2svg", kk)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var kk, ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ck = ek.autoReplaceSvgRoot;
          !1 === te.autoReplaceSvg && (te.autoReplaceSvg = !0), te.observeMutations = !0, kk = function() {
            BC({
              autoReplaceSvgRoot: Ck
            }), HC("watch", ek)
          }, Zk && (iC ? setTimeout(kk, 0) : TC.push(kk))
        }
      },
      NC = {
        noAuto: function() {
          te.autoReplaceSvg = !1, te.observeMutations = !1, HC("noAuto")
        },
        config: te,
        dom: gC,
        parse: {
          icon: function(kk) {
            if (null === kk) return null;
            if ("object" === uk(kk) && kk.prefix && kk.iconName) return {
              prefix: kk.prefix,
              iconName: aC(kk.prefix, kk.iconName) || kk.iconName
            };
            if (Array.isArray(kk) && 2 === kk.length) {
              var ek = 0 === kk[1].indexOf("fa-") ? kk[1].slice(3) : kk[1],
                Ck = rC(kk[0]);
              return {
                prefix: Ck,
                iconName: aC(Ck, ek) || ek
              }
            }
            if ("string" === typeof kk && (kk.indexOf("".concat(te.cssPrefix, "-")) > -1 || kk.match(Me))) {
              var Xk = LC(kk.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: Xk.prefix || bC(),
                iconName: aC(Xk.prefix, Xk.iconName) || Xk.iconName
              }
            }
            if ("string" === typeof kk) {
              var Sk = bC();
              return {
                prefix: Sk,
                iconName: aC(Sk, kk) || kk
              }
            }
          }
        },
        library: OC,
        findIconDefinition: mC,
        toHtml: GC
      },
      BC = function() {
        var kk = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          ek = void 0 === kk ? pk : kk;
        (Object.keys(oC.styles).length > 0 || te.autoFetchSvg) && Zk && te.autoReplaceSvg && NC.dom.i2svg({
          node: ek
        })
      };

    function FC(kk, ek) {
      return Object.defineProperty(kk, "abstract", {
        get: ek
      }), Object.defineProperty(kk, "html", {
        get: function() {
          return kk.abstract.map((function(kk) {
            return GC(kk)
          }))
        }
      }), Object.defineProperty(kk, "node", {
        get: function() {
          if (Zk) {
            var ek = pk.createElement("div");
            return ek.innerHTML = kk.html, ek.children
          }
        }
      }), kk
    }

    function kX(kk) {
      var ek = kk.icons,
        Ck = ek.main,
        Xk = ek.mask,
        Sk = kk.prefix,
        Tk = kk.iconName,
        wk = kk.transform,
        ik = kk.symbol,
        Vk = kk.maskId,
        Yk = kk.extra,
        dk = kk.watchable,
        uk = void 0 !== dk && dk,
        Kk = Xk.found ? Xk : Ck,
        Qk = Kk.width,
        Jk = Kk.height,
        Pk = [te.replacementClass, Tk ? "".concat(te.cssPrefix, "-").concat(Tk) : ""].filter((function(kk) {
          return -1 === Yk.classes.indexOf(kk)
        })).filter((function(kk) {
          return "" !== kk || !!kk
        })).concat(Yk.classes).join(" "),
        xk = {
          children: [],
          attributes: Gk(Gk({}, Yk.attributes), {}, {
            "data-prefix": Sk,
            "data-icon": Tk,
            class: Pk,
            role: Yk.attributes.role || "img",
            viewBox: "0 0 ".concat(Qk, " ").concat(Jk)
          })
        };
      (function(kk) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(ek) {
          return ek in kk
        }))
      })(Yk.attributes) || Yk.attributes["aria-hidden"] || (xk.attributes["aria-hidden"] = "true"), uk && (xk.attributes[Pe] = "");
      var ck = Gk(Gk({}, xk), {}, {
          prefix: Sk,
          iconName: Tk,
          main: Ck,
          mask: Xk,
          maskId: Vk,
          transform: wk,
          symbol: ik,
          styles: Gk({}, Yk.styles)
        }),
        Ak = Xk.found && Ck.found ? vC("generateAbstractMask", ck) || {
          children: [],
          attributes: {}
        } : vC("generateAbstractIcon", ck) || {
          children: [],
          attributes: {}
        },
        yk = Ak.children,
        Uk = Ak.attributes;
      return ck.children = yk, ck.attributes = Uk, ik ? function(kk) {
        var ek = kk.prefix,
          Ck = kk.iconName,
          Xk = kk.children,
          Sk = kk.attributes,
          Tk = kk.symbol,
          wk = !0 === Tk ? "".concat(ek, "-").concat(te.cssPrefix, "-").concat(Ck) : Tk;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: Gk(Gk({}, Sk), {}, {
              id: wk
            }),
            children: Xk
          }]
        }]
      }(ck) : function(kk) {
        var ek = kk.children,
          Ck = kk.main,
          Xk = kk.mask,
          Sk = kk.attributes,
          Tk = kk.styles,
          wk = kk.transform;
        if (Fe(wk) && Ck.found && !Xk.found) {
          var ik = {
            x: Ck.width / Ck.height / 2,
            y: .5
          };
          Sk.style = Be(Gk(Gk({}, Tk), {}, {
            "transform-origin": "".concat(ik.x + wk.x / 16, "em ").concat(ik.y + wk.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: Sk,
          children: ek
        }]
      }(ck)
    }

    function eX(kk) {
      var ek = kk.content,
        Ck = kk.width,
        Xk = kk.height,
        Sk = kk.transform,
        Tk = kk.extra,
        wk = kk.watchable,
        ik = void 0 !== wk && wk,
        Vk = Gk(Gk({}, Tk.attributes), {}, {
          class: Tk.classes.join(" ")
        });
      ik && (Vk[Pe] = "");
      var Yk = Gk({}, Tk.styles);
      Fe(Sk) && (Yk.transform = function(kk) {
        var ek = kk.transform,
          Ck = kk.width,
          Xk = void 0 === Ck ? 16 : Ck,
          Sk = kk.height,
          Tk = void 0 === Sk ? 16 : Sk,
          wk = kk.startCentered,
          ik = void 0 !== wk && wk,
          Gk = "";
        return Gk += ik && ak ? "translate(".concat(ek.x / He - Xk / 2, "em, ").concat(ek.y / He - Tk / 2, "em) ") : ik ? "translate(calc(-50% + ".concat(ek.x / He, "em), calc(-50% + ").concat(ek.y / He, "em)) ") : "translate(".concat(ek.x / He, "em, ").concat(ek.y / He, "em) "), Gk += "scale(".concat(ek.size / He * (ek.flipX ? -1 : 1), ", ").concat(ek.size / He * (ek.flipY ? -1 : 1), ") "), Gk + "rotate(".concat(ek.rotate, "deg) ")
      }({
        transform: Sk,
        startCentered: !0,
        width: Ck,
        height: Xk
      }), Yk["-webkit-transform"] = Yk.transform);
      var dk = Be(Yk);
      dk.length > 0 && (Vk.style = dk);
      var uk = [];
      return uk.push({
        tag: "span",
        attributes: Vk,
        children: [ek]
      }), uk
    }
    var CX = oC.styles;

    function XX(kk) {
      var ek = kk[0],
        Ck = kk[1],
        Xk = Vk(kk.slice(4), 1)[0];
      return {
        found: !0,
        width: ek,
        height: Ck,
        icon: Array.isArray(Xk) ? {
          tag: "g",
          attributes: {
            class: "".concat(te.cssPrefix, "-").concat(he.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(te.cssPrefix, "-").concat(he.SECONDARY),
              fill: "currentColor",
              d: Xk[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(te.cssPrefix, "-").concat(he.PRIMARY),
              fill: "currentColor",
              d: Xk[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: Xk
          }
        }
      }
    }
    var SX = {
      found: !1,
      width: 512,
      height: 512
    };

    function oX(kk, ek) {
      var Ck = ek;
      return "fa" === ek && null !== te.styleDefault && (ek = bC()), new Promise((function(Xk, Sk) {
        if ("fa" === Ck) {
          var Tk = qC(kk) || {};
          kk = Tk.iconName || kk, ek = Tk.prefix || ek
        }
        if (kk && ek && CX[ek] && CX[ek][kk]) return Xk(XX(CX[ek][kk]));
        ! function(kk, ek) {
          le || te.showMissingIcons || !kk || console.error('Icon with name "'.concat(kk, '" and prefix "').concat(ek, '" is missing.'))
        }(kk, ek), Xk(Gk(Gk({}, SX), {}, {
          icon: te.showMissingIcons && kk && vC("missingIconAbstract") || {}
        }))
      }))
    }
    var TX = function() {},
      wX = te.measurePerformance && fk && fk.mark && fk.measure ? fk : {
        mark: TX,
        measure: TX
      },
      iX = 'FA "7.2.0"',
      GX = function(kk) {
        wX.mark("".concat(iX, " ").concat(kk, " ends")), wX.measure("".concat(iX, " ").concat(kk), "".concat(iX, " ").concat(kk, " begins"), "".concat(iX, " ").concat(kk, " ends"))
      },
      VX = function(kk) {
        return wX.mark("".concat(iX, " ").concat(kk, " begins")),
          function() {
            return GX(kk)
          }
      },
      YX = function() {};

    function dX(kk) {
      return "string" === typeof(kk.getAttribute ? kk.getAttribute(Pe) : null)
    }

    function uX(kk) {
      return pk.createElementNS("http://www.w3.org/2000/svg", kk)
    }

    function KX(kk) {
      return pk.createElement(kk)
    }

    function QX(kk) {
      var ek = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        Ck = void 0 === ek ? "svg" === kk.tag ? uX : KX : ek;
      if ("string" === typeof kk) return pk.createTextNode(kk);
      var Xk = Ck(kk.tag);
      return Object.keys(kk.attributes || []).forEach((function(ek) {
        Xk.setAttribute(ek, kk.attributes[ek])
      })), (kk.children || []).forEach((function(kk) {
        Xk.appendChild(QX(kk, {
          ceFn: Ck
        }))
      })), Xk
    }
    var JX = {
      replace: function(kk) {
        var ek = kk[0];
        if (ek.parentNode)
          if (kk[1].forEach((function(kk) {
              ek.parentNode.insertBefore(QX(kk), ek)
            })), null === ek.getAttribute(Pe) && te.keepOriginalSource) {
            var Ck = pk.createComment(function(kk) {
              var ek = " ".concat(kk.outerHTML, " ");
              return "".concat(ek, "Font Awesome fontawesome.com ")
            }(ek));
            ek.parentNode.replaceChild(Ck, ek)
          } else ek.remove()
      },
      nest: function(kk) {
        var ek = kk[0],
          Ck = kk[1];
        if (~ge(ek).indexOf(te.replacementClass)) return JX.replace(kk);
        var Xk = new RegExp("".concat(te.cssPrefix, "-.*"));
        if (delete Ck[0].attributes.id, Ck[0].attributes.class) {
          var Sk = Ck[0].attributes.class.split(" ").reduce((function(kk, ek) {
            return ek === te.replacementClass || ek.match(Xk) ? kk.toSvg.push(ek) : kk.toNode.push(ek), kk
          }), {
            toNode: [],
            toSvg: []
          });
          Ck[0].attributes.class = Sk.toSvg.join(" "), 0 === Sk.toNode.length ? ek.removeAttribute("class") : ek.setAttribute("class", Sk.toNode.join(" "))
        }
        var Tk = Ck.map((function(kk) {
          return GC(kk)
        })).join("\n");
        ek.setAttribute(Pe, ""), ek.innerHTML = Tk
      }
    };

    function PX(kk) {
      kk()
    }

    function xX(kk, ek) {
      var Ck = "function" === typeof ek ? ek : YX;
      if (0 === kk.length) Ck();
      else {
        var Xk = PX;
        "async" === te.mutateApproach && (Xk = lk.requestAnimationFrame || PX), Xk((function() {
          var ek = !0 === te.autoReplaceSvg ? JX.replace : JX[te.autoReplaceSvg] || JX.replace,
            Xk = VX("mutate");
          kk.map(ek), Xk(), Ck()
        }))
      }
    }
    var cX = !1;

    function AX() {
      cX = !0
    }

    function yX() {
      cX = !1
    }
    var UX = null;

    function RX(kk) {
      if (nk && te.observeMutations) {
        var ek = kk.treeCallback,
          Ck = void 0 === ek ? YX : ek,
          Xk = kk.nodeCallback,
          Sk = void 0 === Xk ? YX : Xk,
          Tk = kk.pseudoElementsCallback,
          wk = void 0 === Tk ? YX : Tk,
          ik = kk.observeMutationsRoot,
          Gk = void 0 === ik ? pk : ik;
        UX = new nk((function(kk) {
          if (!cX) {
            var ek = bC();
            Oe(kk).forEach((function(kk) {
              if ("childList" === kk.type && kk.addedNodes.length > 0 && !dX(kk.addedNodes[0]) && (te.searchPseudoElements && wk(kk.target), Ck(kk.target)), "attributes" === kk.type && kk.target.parentNode && te.searchPseudoElements && wk([kk.target], !0), "attributes" === kk.type && dX(kk.target) && ~ze.indexOf(kk.attributeName))
                if ("class" === kk.attributeName && function(kk) {
                    var ek = kk.getAttribute ? kk.getAttribute(ce) : null,
                      Ck = kk.getAttribute ? kk.getAttribute(Ae) : null;
                    return ek && Ck
                  }(kk.target)) {
                  var Xk = LC(ge(kk.target)),
                    Tk = Xk.prefix,
                    ik = Xk.iconName;
                  kk.target.setAttribute(ce, Tk || ek), ik && kk.target.setAttribute(Ae, ik)
                } else(Gk = kk.target) && Gk.classList && Gk.classList.contains && Gk.classList.contains(te.replacementClass) && Sk(kk.target);
              var Gk
            }))
          }
        })), Zk && UX.observe(Gk, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function lX(kk) {
      var ek, Ck, Xk = kk.getAttribute("data-prefix"),
        Sk = kk.getAttribute("data-icon"),
        Tk = void 0 !== kk.innerText ? kk.innerText.trim() : "",
        wk = LC(ge(kk));
      return wk.prefix || (wk.prefix = bC()), Xk && Sk && (wk.prefix = Xk, wk.iconName = Sk), wk.iconName && wk.prefix || (wk.prefix && Tk.length > 0 && (wk.iconName = (ek = wk.prefix, Ck = kk.innerText, (yC[ek] || {})[Ck] || ZC(wk.prefix, dC(kk.innerText)))), !wk.iconName && te.autoFetchSvg && kk.firstChild && kk.firstChild.nodeType === Node.TEXT_NODE && (wk.iconName = kk.firstChild.data)), wk
    }

    function pX(kk) {
      var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        Ck = lX(kk),
        Xk = Ck.iconName,
        Sk = Ck.prefix,
        Tk = Ck.rest,
        wk = function(kk) {
          return Oe(kk.attributes).reduce((function(kk, ek) {
            return "class" !== kk.name && "style" !== kk.name && (kk[ek.name] = ek.value), kk
          }), {})
        }(kk),
        ik = WC("parseNodeAttributes", {}, kk),
        Vk = ek.styleParser ? function(kk) {
          var ek = kk.getAttribute("style"),
            Ck = [];
          return ek && (Ck = ek.split(";").reduce((function(kk, ek) {
            var Ck = ek.split(":"),
              Xk = Ck[0],
              Sk = Ck.slice(1);
            return Xk && Sk.length > 0 && (kk[Xk] = Sk.join(":").trim()), kk
          }), {})), Ck
        }(kk) : [];
      return Gk({
        iconName: Xk,
        prefix: Sk,
        transform: ve,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Tk,
          styles: Vk,
          attributes: wk
        }
      }, ik)
    }
    var nX = oC.styles;

    function fX(kk) {
      var ek = "nest" === te.autoReplaceSvg ? pX(kk, {
        styleParser: !1
      }) : pX(kk);
      return ~ek.extra.classes.indexOf(je) ? vC("generateLayersText", kk, ek) : vC("generateSvgReplacementMutation", kk, ek)
    }

    function ZX(kk) {
      var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Zk) return Promise.resolve();
      var Ck = pk.documentElement.classList,
        Xk = function(kk) {
          return Ck.add("".concat(ye, "-").concat(kk))
        },
        Sk = function(kk) {
          return Ck.remove("".concat(ye, "-").concat(kk))
        },
        Tk = te.autoFetchSvg ? [].concat(Yk(ee), Yk(Ye)) : bk.concat(Object.keys(nX));
      Tk.includes("fa") || Tk.push("fa");
      var wk = [".".concat(je, ":not([").concat(Pe, "])")].concat(Tk.map((function(kk) {
        return ".".concat(kk, ":not([").concat(Pe, "])")
      }))).join(", ");
      if (0 === wk.length) return Promise.resolve();
      var ik = [];
      try {
        ik = Oe(kk.querySelectorAll(wk))
      } catch (dk) {}
      if (!(ik.length > 0)) return Promise.resolve();
      Xk("pending"), Sk("complete");
      var Gk = VX("onTree"),
        Vk = ik.reduce((function(kk, ek) {
          try {
            var Ck = fX(ek);
            Ck && kk.push(Ck)
          } catch (dk) {
            le || "MissingIcon" === dk.name && console.error(dk)
          }
          return kk
        }), []);
      return new Promise((function(kk, Ck) {
        Promise.all(Vk).then((function(Ck) {
          xX(Ck, (function() {
            Xk("active"), Xk("complete"), Sk("pending"), "function" === typeof ek && ek(), Gk(), kk()
          }))
        })).catch((function(kk) {
          Gk(), Ck(kk)
        }))
      }))
    }

    function aX(kk) {
      var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      fX(kk).then((function(kk) {
        kk && xX([kk], ek)
      }))
    }
    var qX = function(kk) {
        var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ck = ek.transform,
          Xk = void 0 === Ck ? ve : Ck,
          Sk = ek.symbol,
          Tk = void 0 !== Sk && Sk,
          wk = ek.mask,
          ik = void 0 === wk ? null : wk,
          Vk = ek.maskId,
          Yk = void 0 === Vk ? null : Vk,
          dk = ek.classes,
          uk = void 0 === dk ? [] : dk,
          Kk = ek.attributes,
          Qk = void 0 === Kk ? {} : Kk,
          Jk = ek.styles,
          Pk = void 0 === Jk ? {} : Jk;
        if (kk) {
          var xk = kk.prefix,
            ck = kk.iconName,
            Ak = kk.icon;
          return FC(Gk({
            type: "icon"
          }, kk), (function() {
            return HC("beforeDOMElementCreation", {
              iconDefinition: kk,
              params: ek
            }), kX({
              icons: {
                main: XX(Ak),
                mask: ik ? XX(ik.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: xk,
              iconName: ck,
              transform: Gk(Gk({}, ve), Xk),
              symbol: Tk,
              maskId: Yk,
              extra: {
                attributes: Qk,
                styles: Pk,
                classes: uk
              }
            })
          }))
        }
      },
      bX = {
        mixout: function() {
          return {
            icon: (kk = qX, function(ek) {
              var Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Xk = (ek || {}).icon ? ek : mC(ek || {}),
                Sk = Ck.mask;
              return Sk && (Sk = (Sk || {}).icon ? Sk : mC(Sk || {})), kk(Xk, Gk(Gk({}, Ck), {}, {
                mask: Sk
              }))
            })
          };
          var kk
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(kk) {
              return kk.treeCallback = ZX, kk.nodeCallback = aX, kk
            }
          }
        },
        provides: function(kk) {
          kk.i2svg = function(kk) {
            var ek = kk.node,
              Ck = void 0 === ek ? pk : ek,
              Xk = kk.callback;
            return ZX(Ck, void 0 === Xk ? function() {} : Xk)
          }, kk.generateSvgReplacementMutation = function(kk, ek) {
            var Ck = ek.iconName,
              Xk = ek.prefix,
              Sk = ek.transform,
              Tk = ek.symbol,
              wk = ek.mask,
              ik = ek.maskId,
              Gk = ek.extra;
            return new Promise((function(ek, Yk) {
              Promise.all([oX(Ck, Xk), wk.iconName ? oX(wk.iconName, wk.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(wk) {
                var Yk = Vk(wk, 2),
                  dk = Yk[0],
                  uk = Yk[1];
                ek([kk, kX({
                  icons: {
                    main: dk,
                    mask: uk
                  },
                  prefix: Xk,
                  iconName: Ck,
                  transform: Sk,
                  symbol: Tk,
                  maskId: ik,
                  extra: Gk,
                  watchable: !0
                })])
              })).catch(Yk)
            }))
          }, kk.generateAbstractIcon = function(kk) {
            var ek, Ck = kk.children,
              Xk = kk.attributes,
              Sk = kk.main,
              Tk = kk.transform,
              wk = Be(kk.styles);
            return wk.length > 0 && (Xk.style = wk), Fe(Tk) && (ek = vC("generateAbstractTransformGrouping", {
              main: Sk,
              transform: Tk,
              containerWidth: Sk.width,
              iconWidth: Sk.width
            })), Ck.push(ek || Sk.icon), {
              children: Ck,
              attributes: Xk
            }
          }
        }
      },
      rX = {
        mixout: function() {
          return {
            layer: function(kk) {
              var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ck = ek.classes,
                Xk = void 0 === Ck ? [] : Ck;
              return FC({
                type: "layer"
              }, (function() {
                HC("beforeDOMElementCreation", {
                  assembler: kk,
                  params: ek
                });
                var Ck = [];
                return kk((function(kk) {
                  Array.isArray(kk) ? kk.map((function(kk) {
                    Ck = Ck.concat(kk.abstract)
                  })) : Ck = Ck.concat(kk.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(te.cssPrefix, "-layers")].concat(Yk(Xk)).join(" ")
                  },
                  children: Ck
                }]
              }))
            }
          }
        }
      },
      MX = {
        mixout: function() {
          return {
            counter: function(kk) {
              var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ck = ek.title,
                Xk = void 0 === Ck ? null : Ck,
                Sk = ek.classes,
                Tk = void 0 === Sk ? [] : Sk,
                wk = ek.attributes,
                ik = void 0 === wk ? {} : wk,
                Vk = ek.styles,
                dk = void 0 === Vk ? {} : Vk;
              return FC({
                type: "counter",
                content: kk
              }, (function() {
                return HC("beforeDOMElementCreation", {
                    content: kk,
                    params: ek
                  }),
                  function(kk) {
                    var ek = kk.content,
                      Ck = kk.extra,
                      Xk = Gk(Gk({}, Ck.attributes), {}, {
                        class: Ck.classes.join(" ")
                      }),
                      Sk = Be(Ck.styles);
                    Sk.length > 0 && (Xk.style = Sk);
                    var Tk = [];
                    return Tk.push({
                      tag: "span",
                      attributes: Xk,
                      children: [ek]
                    }), Tk
                  }({
                    content: kk.toString(),
                    title: Xk,
                    extra: {
                      attributes: ik,
                      styles: dk,
                      classes: ["".concat(te.cssPrefix, "-layers-counter")].concat(Yk(Tk))
                    }
                  })
              }))
            }
          }
        }
      },
      jX = {
        mixout: function() {
          return {
            text: function(kk) {
              var ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                Ck = ek.transform,
                Xk = void 0 === Ck ? ve : Ck,
                Sk = ek.classes,
                Tk = void 0 === Sk ? [] : Sk,
                wk = ek.attributes,
                ik = void 0 === wk ? {} : wk,
                Vk = ek.styles,
                dk = void 0 === Vk ? {} : Vk;
              return FC({
                type: "text",
                content: kk
              }, (function() {
                return HC("beforeDOMElementCreation", {
                  content: kk,
                  params: ek
                }), eX({
                  content: kk,
                  transform: Gk(Gk({}, ve), Xk),
                  extra: {
                    attributes: ik,
                    styles: dk,
                    classes: ["".concat(te.cssPrefix, "-layers-text")].concat(Yk(Tk))
                  }
                })
              }))
            }
          }
        },
        provides: function(kk) {
          kk.generateLayersText = function(kk, ek) {
            var Ck = ek.transform,
              Xk = ek.extra,
              Sk = null,
              Tk = null;
            if (ak) {
              var wk = parseInt(getComputedStyle(kk).fontSize, 10),
                ik = kk.getBoundingClientRect();
              Sk = ik.width / wk, Tk = ik.height / wk
            }
            return Promise.resolve([kk, eX({
              content: kk.innerHTML,
              width: Sk,
              height: Tk,
              transform: Ck,
              extra: Xk,
              watchable: !0
            })])
          }
        }
      },
      LX = new RegExp('"', "ug"),
      zX = [1105920, 1112319],
      hX = Gk(Gk(Gk(Gk({}, {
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
      DX = Object.keys(hX).reduce((function(kk, ek) {
        return kk[ek.toLowerCase()] = hX[ek], kk
      }), {}),
      EX = Object.keys(DX).reduce((function(kk, ek) {
        var Ck = DX[ek];
        return kk[ek] = Ck[900] || Yk(Object.entries(Ck))[0][1], kk
      }), {});

    function sX(kk, ek) {
      var Ck = "".concat("data-fa-pseudo-element-pending").concat(ek.replace(":", "-"));
      return new Promise((function(Xk, Sk) {
        if (null !== kk.getAttribute(Ck)) return Xk();
        var Tk = Oe(kk.children).filter((function(kk) {
            return kk.getAttribute(xe) === ek
          }))[0],
          wk = lk.getComputedStyle(kk, ek),
          ik = wk.getPropertyValue("font-family"),
          Vk = ik.match(Le),
          dk = wk.getPropertyValue("font-weight"),
          uk = wk.getPropertyValue("content");
        if (Tk && !Vk) return kk.removeChild(Tk), Xk();
        if (Vk && "none" !== uk && "" !== uk) {
          var Kk = wk.getPropertyValue("content"),
            Qk = function(kk, ek) {
              var Ck = kk.replace(/^['"]|['"]$/g, "").toLowerCase(),
                Xk = parseInt(ek),
                Sk = isNaN(Xk) ? "normal" : Xk;
              return (DX[Ck] || {})[Sk] || EX[Ck]
            }(ik, dk),
            Jk = function(kk) {
              return dC(Yk(kk.replace(LX, ""))[0] || "")
            }(Kk),
            Pk = Vk[0].startsWith("FontAwesome"),
            xk = function(kk) {
              var ek = kk.getPropertyValue("font-feature-settings").includes("ss01"),
                Ck = kk.getPropertyValue("content").replace(LX, ""),
                Xk = Ck.codePointAt(0),
                Sk = Xk >= zX[0] && Xk <= zX[1],
                Tk = 2 === Ck.length && Ck[0] === Ck[1];
              return Sk || Tk || ek
            }(wk),
            ck = ZC(Qk, Jk),
            Ak = ck;
          if (Pk) {
            var yk = function(kk) {
              var ek = RC[kk],
                Ck = ZC("fas", kk);
              return ek || (Ck ? {
                prefix: "fas",
                iconName: Ck
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(Jk);
            yk.iconName && yk.prefix && (ck = yk.iconName, Qk = yk.prefix)
          }
          if (!ck || xk || Tk && Tk.getAttribute(ce) === Qk && Tk.getAttribute(Ae) === Ak) Xk();
          else {
            kk.setAttribute(Ck, Ak), Tk && kk.removeChild(Tk);
            var Uk = {
                iconName: null,
                prefix: null,
                transform: ve,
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
              Rk = Uk.extra;
            Rk.attributes[xe] = ek, oX(ck, Qk).then((function(Sk) {
              var Tk = kX(Gk(Gk({}, Uk), {}, {
                  icons: {
                    main: Sk,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Qk,
                  iconName: Ak,
                  extra: Rk,
                  watchable: !0
                })),
                wk = pk.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === ek ? kk.insertBefore(wk, kk.firstChild) : kk.appendChild(wk), wk.outerHTML = Tk.map((function(kk) {
                return GC(kk)
              })).join("\n"), kk.removeAttribute(Ck), Xk()
            })).catch(Sk)
          }
        } else Xk()
      }))
    }

    function IX(kk) {
      return Promise.all([sX(kk, "::before"), sX(kk, "::after")])
    }

    function tX(kk) {
      return kk.parentNode !== document.head && !~Ue.indexOf(kk.tagName.toUpperCase()) && !kk.getAttribute(xe) && (!kk.parentNode || "svg" !== kk.parentNode.tagName)
    }
    var WX = function(kk) {
        return !!kk && Re.some((function(ek) {
          return kk.includes(ek)
        }))
      },
      HX = function(kk) {
        if (!kk) return [];
        var ek = new Set,
          Ck = kk.split(/,(?![^()]*\))/).map((function(kk) {
            return kk.trim()
          }));
        Ck = Ck.flatMap((function(kk) {
          return kk.includes("(") ? kk : kk.split(",").map((function(kk) {
            return kk.trim()
          }))
        }));
        var Xk, Sk = Tk(Ck);
        try {
          for (Sk.s(); !(Xk = Sk.n()).done;) {
            var wk = Xk.value;
            if (WX(wk)) {
              var ik = Re.reduce((function(kk, ek) {
                return kk.replace(ek, "")
              }), wk);
              "" !== ik && "*" !== ik && ek.add(ik)
            }
          }
        } catch (Gk) {
          Sk.e(Gk)
        } finally {
          Sk.f()
        }
        return ek
      };

    function vX(kk) {
      if (Zk) {
        var ek;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) ek = kk;
        else if (te.searchPseudoElementsFullScan) ek = kk.querySelectorAll("*");
        else {
          var Ck, Xk = new Set,
            Sk = Tk(document.styleSheets);
          try {
            for (Sk.s(); !(Ck = Sk.n()).done;) {
              var wk = Ck.value;
              try {
                var ik, Gk = Tk(wk.cssRules);
                try {
                  for (Gk.s(); !(ik = Gk.n()).done;) {
                    var Vk, Yk = ik.value,
                      dk = Tk(HX(Yk.selectorText));
                    try {
                      for (dk.s(); !(Vk = dk.n()).done;) {
                        var uk = Vk.value;
                        Xk.add(uk)
                      }
                    } catch (Qk) {
                      dk.e(Qk)
                    } finally {
                      dk.f()
                    }
                  }
                } catch (Qk) {
                  Gk.e(Qk)
                } finally {
                  Gk.f()
                }
              } catch (Jk) {
                te.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(wk.href, " (").concat(Jk.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Qk) {
            Sk.e(Qk)
          } finally {
            Sk.f()
          }
          if (!Xk.size) return;
          var Kk = Array.from(Xk).join(", ");
          try {
            ek = kk.querySelectorAll(Kk)
          } catch (Pk) {}
        }
        return new Promise((function(kk, Ck) {
          var Xk = Oe(ek).filter(tX).map(IX),
            Sk = VX("searchPseudoElements");
          AX(), Promise.all(Xk).then((function() {
            Sk(), yX(), kk()
          })).catch((function() {
            Sk(), yX(), Ck()
          }))
        }))
      }
    }
    var mX = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(kk) {
              return kk.pseudoElementsCallback = vX, kk
            }
          }
        },
        provides: function(kk) {
          kk.pseudoElements2svg = function(kk) {
            var ek = kk.node,
              Ck = void 0 === ek ? pk : ek;
            te.searchPseudoElements && vX(Ck)
          }
        }
      },
      OX = !1,
      gX = function(kk) {
        return kk.toLowerCase().split(" ").reduce((function(kk, ek) {
          var Ck = ek.toLowerCase().split("-"),
            Xk = Ck[0],
            Sk = Ck.slice(1).join("-");
          if (Xk && "h" === Sk) return kk.flipX = !0, kk;
          if (Xk && "v" === Sk) return kk.flipY = !0, kk;
          if (Sk = parseFloat(Sk), isNaN(Sk)) return kk;
          switch (Xk) {
            case "grow":
              kk.size = kk.size + Sk;
              break;
            case "shrink":
              kk.size = kk.size - Sk;
              break;
            case "left":
              kk.x = kk.x - Sk;
              break;
            case "right":
              kk.x = kk.x + Sk;
              break;
            case "up":
              kk.y = kk.y - Sk;
              break;
            case "down":
              kk.y = kk.y + Sk;
              break;
            case "rotate":
              kk.rotate = kk.rotate + Sk
          }
          return kk
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      NX = {
        mixout: function() {
          return {
            parse: {
              transform: function(kk) {
                return gX(kk)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(kk, ek) {
              var Ck = ek.getAttribute("data-fa-transform");
              return Ck && (kk.transform = gX(Ck)), kk
            }
          }
        },
        provides: function(kk) {
          kk.generateAbstractTransformGrouping = function(kk) {
            var ek = kk.main,
              Ck = kk.transform,
              Xk = kk.containerWidth,
              Sk = kk.iconWidth,
              Tk = {
                transform: "translate(".concat(Xk / 2, " 256)")
              },
              wk = "translate(".concat(32 * Ck.x, ", ").concat(32 * Ck.y, ") "),
              ik = "scale(".concat(Ck.size / 16 * (Ck.flipX ? -1 : 1), ", ").concat(Ck.size / 16 * (Ck.flipY ? -1 : 1), ") "),
              Vk = "rotate(".concat(Ck.rotate, " 0 0)"),
              Yk = {
                outer: Tk,
                inner: {
                  transform: "".concat(wk, " ").concat(ik, " ").concat(Vk)
                },
                path: {
                  transform: "translate(".concat(Sk / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: Gk({}, Yk.outer),
              children: [{
                tag: "g",
                attributes: Gk({}, Yk.inner),
                children: [{
                  tag: ek.icon.tag,
                  children: ek.icon.children,
                  attributes: Gk(Gk({}, ek.icon.attributes), Yk.path)
                }]
              }]
            }
          }
        }
      },
      BX = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function FX(kk) {
      var ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return kk.attributes && (kk.attributes.fill || ek) && (kk.attributes.fill = "black"), kk
    }
    var kS = {
        hooks: function() {
          return {
            parseNodeAttributes: function(kk, ek) {
              var Ck = ek.getAttribute("data-fa-mask"),
                Xk = Ck ? LC(Ck.split(" ").map((function(kk) {
                  return kk.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return Xk.prefix || (Xk.prefix = bC()), kk.mask = Xk, kk.maskId = ek.getAttribute("data-fa-mask-id"), kk
            }
          }
        },
        provides: function(kk) {
          kk.generateAbstractMask = function(kk) {
            var ek, Ck = kk.children,
              Xk = kk.attributes,
              Sk = kk.main,
              Tk = kk.mask,
              wk = kk.maskId,
              ik = kk.transform,
              Vk = Sk.width,
              Yk = Sk.icon,
              dk = Tk.width,
              uk = Tk.icon,
              Kk = function(kk) {
                var ek = kk.transform,
                  Ck = kk.containerWidth,
                  Xk = kk.iconWidth,
                  Sk = {
                    transform: "translate(".concat(Ck / 2, " 256)")
                  },
                  Tk = "translate(".concat(32 * ek.x, ", ").concat(32 * ek.y, ") "),
                  wk = "scale(".concat(ek.size / 16 * (ek.flipX ? -1 : 1), ", ").concat(ek.size / 16 * (ek.flipY ? -1 : 1), ") "),
                  ik = "rotate(".concat(ek.rotate, " 0 0)");
                return {
                  outer: Sk,
                  inner: {
                    transform: "".concat(Tk, " ").concat(wk, " ").concat(ik)
                  },
                  path: {
                    transform: "translate(".concat(Xk / 2 * -1, " -256)")
                  }
                }
              }({
                transform: ik,
                containerWidth: dk,
                iconWidth: Vk
              }),
              Qk = {
                tag: "rect",
                attributes: Gk(Gk({}, BX), {}, {
                  fill: "white"
                })
              },
              Jk = Yk.children ? {
                children: Yk.children.map(FX)
              } : {},
              Pk = {
                tag: "g",
                attributes: Gk({}, Kk.inner),
                children: [FX(Gk({
                  tag: Yk.tag,
                  attributes: Gk(Gk({}, Yk.attributes), Kk.path)
                }, Jk))]
              },
              xk = {
                tag: "g",
                attributes: Gk({}, Kk.outer),
                children: [Pk]
              },
              ck = "mask-".concat(wk || me()),
              Ak = "clip-".concat(wk || me()),
              yk = {
                tag: "mask",
                attributes: Gk(Gk({}, BX), {}, {
                  id: ck,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Qk, xk]
              },
              Uk = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: Ak
                  },
                  children: (ek = uk, "g" === ek.tag ? ek.children : [ek])
                }, yk]
              };
            return Ck.push(Uk, {
              tag: "rect",
              attributes: Gk({
                fill: "currentColor",
                "clip-path": "url(#".concat(Ak, ")"),
                mask: "url(#".concat(ck, ")")
              }, BX)
            }), {
              children: Ck,
              attributes: Xk
            }
          }
        }
      },
      eS = {
        provides: function(kk) {
          var ek = !1;
          lk.matchMedia && (ek = lk.matchMedia("(prefers-reduced-motion: reduce)").matches), kk.missingIconAbstract = function() {
            var kk = [],
              Ck = {
                fill: "currentColor"
              },
              Xk = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            kk.push({
              tag: "path",
              attributes: Gk(Gk({}, Ck), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var Sk = Gk(Gk({}, Xk), {}, {
                attributeName: "opacity"
              }),
              Tk = {
                tag: "circle",
                attributes: Gk(Gk({}, Ck), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return ek || Tk.children.push({
              tag: "animate",
              attributes: Gk(Gk({}, Xk), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: Gk(Gk({}, Sk), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), kk.push(Tk), kk.push({
              tag: "path",
              attributes: Gk(Gk({}, Ck), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: ek ? [] : [{
                tag: "animate",
                attributes: Gk(Gk({}, Sk), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), ek || kk.push({
              tag: "path",
              attributes: Gk(Gk({}, Ck), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: Gk(Gk({}, Sk), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: kk
            }
          }
        }
      };
    ! function(kk, ek) {
      var Ck = ek.mixoutsTo;
      EC = kk, sC = {}, Object.keys(IC).forEach((function(kk) {
        -1 === tC.indexOf(kk) && delete IC[kk]
      })), EC.forEach((function(kk) {
        var ek = kk.mixout ? kk.mixout() : {};
        if (Object.keys(ek).forEach((function(kk) {
            "function" === typeof ek[kk] && (Ck[kk] = ek[kk]), "object" === uk(ek[kk]) && Object.keys(ek[kk]).forEach((function(Xk) {
              Ck[kk] || (Ck[kk] = {}), Ck[kk][Xk] = ek[kk][Xk]
            }))
          })), kk.hooks) {
          var Xk = kk.hooks();
          Object.keys(Xk).forEach((function(kk) {
            sC[kk] || (sC[kk] = []), sC[kk].push(Xk[kk])
          }))
        }
        kk.provides && kk.provides(IC)
      }))
    }([XC, bX, rX, MX, jX, mX, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              AX(), OX = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            RX(WC("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            UX && UX.disconnect()
          },
          watch: function(kk) {
            var ek = kk.observeMutationsRoot;
            OX ? yX() : RX(WC("mutationObserverCallbacks", {
              observeMutationsRoot: ek
            }))
          }
        }
      }
    }, NX, kS, eS, {
      hooks: function() {
        return {
          parseNodeAttributes: function(kk, ek) {
            var Ck = ek.getAttribute("data-fa-symbol"),
              Xk = null !== Ck && ("" === Ck || Ck);
            return kk.symbol = Xk, kk
          }
        }
      }
    }], {
      mixoutsTo: NC
    });
    var CS = NC.noAuto,
      XS = NC.config,
      SS = NC.library,
      oS = NC.dom,
      TS = NC.parse,
      wS = NC.findIconDefinition,
      iS = NC.toHtml,
      GS = NC.icon,
      VS = NC.layer,
      YS = NC.text,
      dS = NC.counter
  },
  11369: kk => {
    kk.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);