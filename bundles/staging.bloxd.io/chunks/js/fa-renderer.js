/*! For license information please see 31brog.fa-renderer.3f90068e.chunk.js.LICENSE.txt */
export const id = 41;
export const ids = [41];
export const modules = {
  8046: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      FontAwesomeIcon: () => lr
    });
    var pr = tr(8039),
      sr = tr(6228),
      Kr = tr.n(sr),
      Cr = tr(72);

    function br(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function kr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != typeof rr || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != typeof pr) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == typeof Lr ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Sr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Rr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Sr(Object(tr), !0).forEach((function(Lr) {
          kr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Sr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Nr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || Br(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return br(rr)
      }(rr) || function(rr) {
        if ("undefined" != typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || Br(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qr(rr) {
      return qr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, qr(rr)
    }

    function Br(rr, Lr) {
      if (rr) {
        if ("string" == typeof rr) return br(rr, Lr);
        var tr = {}.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? br(rr, Lr) : void 0
      }
    }
    var ar;
    try {
      var er = tr(8050);
      ar = er.version
    } catch (ur) {
      ar = "undefined" !== typeof process && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.FA_VERSION || "7.0.0"
    }

    function Zr(rr) {
      var Lr = rr.beat,
        tr = rr.fade,
        pr = rr.beatFade,
        sr = rr.bounce,
        Kr = rr.shake,
        Cr = rr.flash,
        br = rr.spin,
        Sr = rr.spinPulse,
        Rr = rr.spinReverse,
        yr = rr.pulse,
        qr = rr.fixedWidth,
        Br = rr.inverse,
        er = rr.border,
        Zr = rr.listItem,
        vr = rr.flip,
        wr = rr.size,
        xr = rr.rotation,
        jr = rr.pull,
        gr = rr.swapOpacity,
        cr = rr.rotateBy,
        lr = rr.widthAuto,
        fr = function(rr, Lr) {
          for (var tr = Nr(rr.split("-"), 2), pr = tr[0], sr = tr[1], Kr = Nr(Lr.split("-"), 2), Cr = Kr[0], br = Kr[1], kr = pr.split("."), Sr = Cr.split("."), Rr = 0; Rr < Math.max(kr.length, Sr.length); Rr++) {
            var yr = kr[Rr] || "0",
              qr = Sr[Rr] || "0",
              Br = parseInt(yr, 10),
              ar = parseInt(qr, 10);
            if (Br !== ar) return Br > ar
          }
          for (var er = 0; er < Math.max(kr.length, Sr.length); er++) {
            var Zr = kr[er] || "0",
              vr = Sr[er] || "0";
            if (Zr !== vr && Zr.length !== vr.length) return Zr.length < vr.length
          }
          return !(sr && !br)
        }(ar, "7.0.0"),
        ur = kr(kr(kr(kr(kr(kr({
          "fa-beat": Lr,
          "fa-fade": tr,
          "fa-beat-fade": pr,
          "fa-bounce": sr,
          "fa-shake": Kr,
          "fa-flash": Cr,
          "fa-spin": br,
          "fa-spin-reverse": Rr,
          "fa-spin-pulse": Sr,
          "fa-pulse": yr,
          "fa-fw": qr,
          "fa-inverse": Br,
          "fa-border": er,
          "fa-li": Zr,
          "fa-flip": !0 === vr,
          "fa-flip-horizontal": "horizontal" === vr || "both" === vr,
          "fa-flip-vertical": "vertical" === vr || "both" === vr
        }, "fa-".concat(wr), "undefined" !== typeof wr && null !== wr), "fa-rotate-".concat(xr), "undefined" !== typeof xr && null !== xr && 0 !== xr), "fa-pull-".concat(jr), "undefined" !== typeof jr && null !== jr), "fa-swap-opacity", gr), "fa-rotate-by", fr && cr), "fa-width-auto", fr && lr);
      return Object.keys(ur).map((function(rr) {
        return ur[rr] ? rr : null
      })).filter((function(rr) {
        return rr
      }))
    }

    function vr(rr) {
      return Lr = rr, (Lr -= 0) === Lr ? rr : (rr = rr.replace(/[\-_\s]+(.)?/g, (function(rr, Lr) {
        return Lr ? Lr.toUpperCase() : ""
      }))).substr(0, 1).toLowerCase() + rr.substr(1);
      var Lr
    }
    var wr = ["style"];
    var xr = !1;
    try {
      xr = !0
    } catch (ur) {}

    function jr(rr) {
      return rr && "object" === qr(rr) && rr.prefix && rr.iconName && rr.icon ? rr : pr.parse.icon ? pr.parse.icon(rr) : null === rr ? null : rr && "object" === qr(rr) && rr.prefix && rr.iconName ? rr : Array.isArray(rr) && 2 === rr.length ? {
        prefix: rr[0],
        iconName: rr[1]
      } : "string" === typeof rr ? {
        prefix: "fas",
        iconName: rr
      } : void 0
    }

    function gr(rr, Lr) {
      return Array.isArray(Lr) && Lr.length > 0 || !Array.isArray(Lr) && Lr ? kr({}, rr, Lr) : {}
    }
    var cr = {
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
      lr = Cr.forwardRef((function(rr, Lr) {
        var tr = Rr(Rr({}, cr), rr),
          sr = tr.icon,
          Kr = tr.mask,
          Cr = tr.symbol,
          br = tr.className,
          kr = tr.title,
          Sr = tr.titleId,
          Nr = tr.maskId,
          qr = jr(sr),
          Br = gr("classes", [].concat(yr(Zr(tr)), yr((br || "").split(" ")))),
          ar = gr("transform", "string" === typeof tr.transform ? pr.parse.transform(tr.transform) : tr.transform),
          er = gr("mask", jr(Kr)),
          vr = (0, pr.icon)(qr, Rr(Rr(Rr(Rr({}, Br), ar), er), {}, {
            symbol: Cr,
            title: kr,
            titleId: Sr,
            maskId: Nr
          }));
        if (!vr) return function() {
          var rr;
          !xr && console && "function" === typeof console.error && (rr = console).error.apply(rr, arguments)
        }("Could not find icon", qr), null;
        var wr = vr.abstract,
          lr = {
            ref: Lr
          };
        return Object.keys(tr).forEach((function(rr) {
          cr.hasOwnProperty(rr) || (lr[rr] = tr[rr])
        })), fr(wr[0], lr)
      }));
    lr.displayName = "FontAwesomeIcon", lr.propTypes = {
      beat: Kr().bool,
      border: Kr().bool,
      beatFade: Kr().bool,
      bounce: Kr().bool,
      className: Kr().string,
      fade: Kr().bool,
      flash: Kr().bool,
      mask: Kr().oneOfType([Kr().object, Kr().array, Kr().string]),
      maskId: Kr().string,
      fixedWidth: Kr().bool,
      inverse: Kr().bool,
      flip: Kr().oneOf([!0, !1, "horizontal", "vertical", "both"]),
      icon: Kr().oneOfType([Kr().object, Kr().array, Kr().string]),
      listItem: Kr().bool,
      pull: Kr().oneOf(["right", "left"]),
      pulse: Kr().bool,
      rotation: Kr().oneOf([0, 90, 180, 270]),
      rotateBy: Kr().bool,
      shake: Kr().bool,
      size: Kr().oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]),
      spin: Kr().bool,
      spinPulse: Kr().bool,
      spinReverse: Kr().bool,
      symbol: Kr().oneOfType([Kr().bool, Kr().string]),
      title: Kr().string,
      titleId: Kr().string,
      transform: Kr().oneOfType([Kr().string, Kr().object]),
      swapOpacity: Kr().bool,
      widthAuto: Kr().bool
    };
    var fr = function rr(Lr, tr) {
      var pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      if ("string" === typeof tr) return tr;
      var sr = (tr.children || []).map((function(tr) {
          return rr(Lr, tr)
        })),
        Kr = Object.keys(tr.attributes || {}).reduce((function(rr, Lr) {
          var pr = tr.attributes[Lr];
          switch (Lr) {
            case "class":
              rr.attrs.className = pr, delete tr.attributes.class;
              break;
            case "style":
              rr.attrs.style = pr.split(";").map((function(rr) {
                return rr.trim()
              })).filter((function(rr) {
                return rr
              })).reduce((function(rr, Lr) {
                var tr, pr = Lr.indexOf(":"),
                  sr = vr(Lr.slice(0, pr)),
                  Kr = Lr.slice(pr + 1).trim();
                return sr.startsWith("webkit") ? rr[(tr = sr, tr.charAt(0).toUpperCase() + tr.slice(1))] = Kr : rr[sr] = Kr, rr
              }), {});
              break;
            default:
              0 === Lr.indexOf("aria-") || 0 === Lr.indexOf("data-") ? rr.attrs[Lr.toLowerCase()] = pr : rr.attrs[vr(Lr)] = pr
          }
          return rr
        }), {
          attrs: {}
        }),
        Cr = pr.style,
        br = void 0 === Cr ? {} : Cr,
        kr = function(rr, Lr) {
          if (null == rr) return {};
          var tr, pr, sr = function(rr, Lr) {
            if (null == rr) return {};
            var tr = {};
            for (var pr in rr)
              if ({}.hasOwnProperty.call(rr, pr)) {
                if (-1 !== Lr.indexOf(pr)) continue;
                tr[pr] = rr[pr]
              } return tr
          }(rr, Lr);
          if (Object.getOwnPropertySymbols) {
            var Kr = Object.getOwnPropertySymbols(rr);
            for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], -1 === Lr.indexOf(tr) && {}.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
          }
          return sr
        }(pr, wr);
      return Kr.attrs.style = Rr(Rr({}, Kr.attrs.style), br), Lr.apply(void 0, [tr.tag, Rr(Rr({}, Kr.attrs), kr)].concat(yr(sr)))
    }.bind(null, Cr.createElement)
  },
  6234: (rr, Lr, tr) => {
    var pr = tr(6236);

    function sr() {}

    function Kr() {}
    Kr.resetWarningCache = sr, rr.exports = function() {
      function rr(rr, Lr, tr, sr, Kr, Cr) {
        if (Cr !== pr) {
          var br = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw br.name = "Invariant Violation", br
        }
      }

      function Lr() {
        return rr
      }
      rr.isRequired = rr;
      var tr = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Lr,
        element: rr,
        elementType: rr,
        instanceOf: Lr,
        node: rr,
        objectOf: Lr,
        oneOf: Lr,
        oneOfType: Lr,
        shape: Lr,
        exact: Lr,
        checkPropTypes: Kr,
        resetWarningCache: sr
      };
      return tr.PropTypes = tr, tr
    }
  },
  6228: (rr, Lr, tr) => {
    rr.exports = tr(6234)()
  },
  6236: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8039: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function sr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Nr(pr.key), pr)
      }
    }

    function Kr(rr, Lr) {
      var tr = "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
      if (!tr) {
        if (Array.isArray(rr) || (tr = qr(rr)) || Lr && rr && "number" == typeof rr.length) {
          tr && (rr = tr);
          var pr = 0,
            sr = function() {};
          return {
            s: sr,
            n: function() {
              return pr >= rr.length ? {
                done: !0
              } : {
                done: !1,
                value: rr[pr++]
              }
            },
            e: function(rr) {
              throw rr
            },
            f: sr
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Kr, Cr = !0,
        br = !1;
      return {
        s: function() {
          tr = tr.call(rr)
        },
        n: function() {
          var rr = tr.next();
          return Cr = rr.done, rr
        },
        e: function(rr) {
          br = !0, Kr = rr
        },
        f: function() {
          try {
            Cr || null == tr.return || tr.return()
          } finally {
            if (br) throw Kr
          }
        }
      }
    }

    function Cr(rr, Lr, tr) {
      return (Lr = Nr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function br(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function kr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? br(Object(tr), !0).forEach((function(Lr) {
          Cr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : br(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Sr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || qr(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Rr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return pr(rr)
      }(rr) || function(rr) {
        if ("undefined" != typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || qr(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Nr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != typeof rr || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != typeof pr) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == typeof Lr ? Lr : Lr + ""
    }

    function yr(rr) {
      return yr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, yr(rr)
    }

    function qr(rr, Lr) {
      if (rr) {
        if ("string" == typeof rr) return pr(rr, Lr);
        var tr = {}.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? pr(rr, Lr) : void 0
      }
    }
    tr.r(Lr), tr.d(Lr, {
      api: () => Vt,
      config: () => ss,
      counter: () => qs,
      dom: () => Cs,
      findIconDefinition: () => ks,
      icon: () => Rs,
      layer: () => Ns,
      library: () => Ks,
      noAuto: () => ps,
      parse: () => bs,
      text: () => ys,
      toHtml: () => Ss
    });
    var Br = function() {},
      ar = {},
      er = {},
      Zr = null,
      vr = {
        mark: Br,
        measure: Br
      };
    try {
      "undefined" !== typeof window && (ar = window), "undefined" !== typeof document && (er = document), "undefined" !== typeof MutationObserver && (Zr = MutationObserver), "undefined" !== typeof performance && (vr = performance)
    } catch (Ir) {}
    var wr, xr, jr = (ar.navigator || {}).userAgent,
      gr = void 0 === jr ? "" : jr,
      cr = ar,
      lr = er,
      fr = Zr,
      ur = vr,
      Hr = (cr.document, !!lr.documentElement && !!lr.head && "function" === typeof lr.addEventListener && "function" === typeof lr.createElement),
      Er = ~gr.indexOf("MSIE") || ~gr.indexOf("Trident/"),
      Yr = {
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
      Fr = ["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"],
      ir = "classic",
      nr = "duotone",
      Dr = "sharp",
      Tr = "sharp-duotone",
      Jr = "chisel",
      Wr = "etch",
      Pr = "graphite",
      or = "jelly",
      Or = "jelly-duo",
      Ar = "jelly-fill",
      dr = "notdog",
      Ir = "notdog-duo",
      Xr = "slab",
      Mr = "slab-press",
      hr = "thumbprint",
      mr = "utility",
      Gr = "utility-duo",
      Qr = "utility-fill",
      Vr = "whiteboard",
      zr = [ir, nr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr, hr, mr, Gr, Qr, Vr],
      Ur = (Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(wr = {}, ir, "Classic"), nr, "Duotone"), Dr, "Sharp"), Tr, "Sharp Duotone"), Jr, "Chisel"), Wr, "Etch"), Pr, "Graphite"), or, "Jelly"), Or, "Jelly Duo"), Ar, "Jelly Fill"), Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(wr, dr, "Notdog"), Ir, "Notdog Duo"), Xr, "Slab"), Mr, "Slab Press"), hr, "Thumbprint"), mr, "Utility"), Gr, "Utility Duo"), Qr, "Utility Fill"), Vr, "Whiteboard"), new Map([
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
      rL = ["fak", "fa-kit", "fakd", "fa-kit-duotone"],
      LL = {
        fak: "kit",
        "fa-kit": "kit"
      },
      tL = {
        fakd: "kit-duotone",
        "fa-kit-duotone": "kit-duotone"
      },
      pL = (Cr(Cr({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
        kit: "fak"
      }),
      sL = {
        "kit-duotone": "fakd"
      },
      KL = "duotone-group",
      CL = "swap-opacity",
      bL = "primary",
      kL = "secondary",
      SL = (Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(xr = {}, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(Cr(xr, "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "slab", "Slab"), "slab-press", "Slab Press"), "thumbprint", "Thumbprint"), "utility", "Utility"), "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "whiteboard", "Whiteboard"), Cr(Cr({}, "kit", "Kit"), "kit-duotone", "Kit Duotone"), {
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
      RL = ["fa", "fas", "far", "fal", "fat", "fad", "fadr", "fadl", "fadt", "fab", "fass", "fasr", "fasl", "fast", "fasds", "fasdr", "fasdl", "fasdt", "faslr", "faslpr", "fawsb", "fatl", "fans", "fands", "faes", "fagt", "fajr", "fajfr", "fajdr", "facr", "fausb", "faudsb", "faufsb"].concat(["fa-classic", "fa-duotone", "fa-sharp", "fa-sharp-duotone", "fa-thumbprint", "fa-whiteboard", "fa-notdog", "fa-notdog-duo", "fa-chisel", "fa-etch", "fa-graphite", "fa-jelly", "fa-jelly-fill", "fa-jelly-duo", "fa-slab", "fa-slab-press", "fa-utility", "fa-utility-duo", "fa-utility-fill"], ["fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", "fa-brands", "fa-semibold"]),
      NL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      yL = NL.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
      qL = [].concat(Rr(Object.keys({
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
      })), ["solid", "regular", "light", "thin", "duotone", "brands", "semibold"], ["aw", "fw", "pull-left", "pull-right"], ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "inverse", "layers", "layers-bottom-left", "layers-bottom-right", "layers-counter", "layers-text", "layers-top-left", "layers-top-right", "li", "pull-end", "pull-start", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", "width-auto", "width-fixed", KL, CL, bL, kL]).concat(NL.map((function(rr) {
        return "".concat(rr, "x")
      }))).concat(yL.map((function(rr) {
        return "w-".concat(rr)
      }))),
      BL = "___FONT_AWESOME___",
      aL = "svg-inline--fa",
      eL = "data-fa-i2svg",
      ZL = "data-fa-pseudo-element",
      vL = "data-prefix",
      wL = "data-icon",
      xL = "fontawesome-i2svg",
      jL = ["HTML", "HEAD", "STYLE", "SCRIPT"],
      gL = ["::before", "::after", ":before", ":after"],
      cL = function() {
        try {
          return !0
        } catch (rr) {
          return !1
        }
      }();

    function lL(rr) {
      return new Proxy(rr, {
        get: function(rr, Lr) {
          return Lr in rr ? rr[Lr] : rr[ir]
        }
      })
    }
    var fL = kr({}, Yr);
    fL[ir] = kr(kr(kr(kr({}, {
      "fa-duotone": "duotone"
    }), Yr[ir]), LL), tL);
    var uL = lL(fL),
      HL = kr({}, {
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
    HL[ir] = kr(kr(kr(kr({}, {
      duotone: "fad"
    }), HL[ir]), pL), sL);
    var EL = lL(HL),
      YL = kr({}, SL);
    YL[ir] = kr(kr({}, YL[ir]), {
      fak: "fa-kit"
    });
    var FL = lL(YL),
      iL = kr({}, {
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
    iL[ir] = kr(kr({}, iL[ir]), {
      "fa-kit": "fak"
    });
    lL(iL);
    var nL = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,
      DL = "fa-layers-text",
      TL = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Whiteboard)?.*/i,
      JL = (lL(kr({}, {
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
      WL = {
        GROUP: "duotone-group",
        SWAP_OPACITY: "swap-opacity",
        PRIMARY: "primary",
        SECONDARY: "secondary"
      },
      PL = [].concat(Rr(["kit"]), Rr(qL)),
      oL = cr.FontAwesomeConfig || {};
    if (lr && "function" === typeof lr.querySelector) {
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
      ].forEach((function(rr) {
        var Lr = Sr(rr, 2),
          tr = Lr[0],
          pr = Lr[1],
          sr = function(rr) {
            return "" === rr || "false" !== rr && ("true" === rr || rr)
          }(function(rr) {
            var Lr = lr.querySelector("script[" + rr + "]");
            if (Lr) return Lr.getAttribute(rr)
          }(tr));
        void 0 !== sr && null !== sr && (oL[pr] = sr)
      }))
    }
    var OL = {
      styleDefault: "solid",
      familyDefault: ir,
      cssPrefix: "fa",
      replacementClass: aL,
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
    oL.familyPrefix && (oL.cssPrefix = oL.familyPrefix);
    var AL = kr(kr({}, OL), oL);
    AL.autoReplaceSvg || (AL.observeMutations = !1);
    var dL = {};
    Object.keys(OL).forEach((function(rr) {
      Object.defineProperty(dL, rr, {
        enumerable: !0,
        set: function(Lr) {
          AL[rr] = Lr, IL.forEach((function(rr) {
            return rr(dL)
          }))
        },
        get: function() {
          return AL[rr]
        }
      })
    })), Object.defineProperty(dL, "familyPrefix", {
      enumerable: !0,
      set: function(rr) {
        AL.cssPrefix = rr, IL.forEach((function(rr) {
          return rr(dL)
        }))
      },
      get: function() {
        return AL.cssPrefix
      }
    }), cr.FontAwesomeConfig = dL;
    var IL = [];
    var XL = 16,
      ML = {
        size: 16,
        x: 0,
        y: 0,
        rotate: 0,
        flipX: !1,
        flipY: !1
      };

    function hL() {
      for (var rr = 12, Lr = ""; rr-- > 0;) Lr += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" [62 * Math.random() | 0];
      return Lr
    }

    function mL(rr) {
      for (var Lr = [], tr = (rr || []).length >>> 0; tr--;) Lr[tr] = rr[tr];
      return Lr
    }

    function GL(rr) {
      return rr.classList ? mL(rr.classList) : (rr.getAttribute("class") || "").split(" ").filter((function(rr) {
        return rr
      }))
    }

    function QL(rr) {
      return "".concat(rr).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function VL(rr) {
      return Object.keys(rr || {}).reduce((function(Lr, tr) {
        return Lr + "".concat(tr, ": ").concat(rr[tr].trim(), ";")
      }), "")
    }

    function zL(rr) {
      return rr.size !== ML.size || rr.x !== ML.x || rr.y !== ML.y || rr.rotate !== ML.rotate || rr.flipX || rr.flipY
    }

    function UL() {
      var rr = "fa",
        Lr = aL,
        tr = dL.cssPrefix,
        pr = dL.replacementClass,
        sr = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
      if (tr !== rr || pr !== Lr) {
        var Kr = new RegExp("\\.".concat(rr, "\\-"), "g"),
          Cr = new RegExp("\\--".concat(rr, "\\-"), "g"),
          br = new RegExp("\\.".concat(Lr), "g");
        sr = sr.replace(Kr, ".".concat(tr, "-")).replace(Cr, "--".concat(tr, "-")).replace(br, ".".concat(pr))
      }
      return sr
    }
    var rt = !1;

    function Lt() {
      dL.autoAddCss && !rt && (! function(rr) {
        if (rr && Hr) {
          var Lr = lr.createElement("style");
          Lr.setAttribute("type", "text/css"), Lr.innerHTML = rr;
          for (var tr = lr.head.childNodes, pr = null, sr = tr.length - 1; sr > -1; sr--) {
            var Kr = tr[sr],
              Cr = (Kr.tagName || "").toUpperCase();
            ["STYLE", "LINK"].indexOf(Cr) > -1 && (pr = Kr)
          }
          lr.head.insertBefore(Lr, pr)
        }
      }(UL()), rt = !0)
    }
    var tt = {
        mixout: function() {
          return {
            dom: {
              css: UL,
              insertCss: Lt
            }
          }
        },
        hooks: function() {
          return {
            beforeDOMElementCreation: function() {
              Lt()
            },
            beforeI2svg: function() {
              Lt()
            }
          }
        }
      },
      pt = cr || {};
    pt[BL] || (pt[BL] = {}), pt[BL].styles || (pt[BL].styles = {}), pt[BL].hooks || (pt[BL].hooks = {}), pt[BL].shims || (pt[BL].shims = []);
    var st = pt[BL],
      Kt = [],
      Ct = function() {
        lr.removeEventListener("DOMContentLoaded", Ct), bt = 1, Kt.map((function(rr) {
          return rr()
        }))
      },
      bt = !1;

    function kt(rr) {
      var Lr = rr.tag,
        tr = rr.attributes,
        pr = void 0 === tr ? {} : tr,
        sr = rr.children,
        Kr = void 0 === sr ? [] : sr;
      return "string" === typeof rr ? QL(rr) : "<".concat(Lr, " ").concat(function(rr) {
        return Object.keys(rr || {}).reduce((function(Lr, tr) {
          return Lr + "".concat(tr, '="').concat(QL(rr[tr]), '" ')
        }), "").trim()
      }(pr), ">").concat(Kr.map(kt).join(""), "</").concat(Lr, ">")
    }

    function St(rr, Lr, tr) {
      if (rr && rr[Lr] && rr[Lr][tr]) return {
        prefix: Lr,
        iconName: tr,
        icon: rr[Lr][tr]
      }
    }
    Hr && ((bt = (lr.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(lr.readyState)) || lr.addEventListener("DOMContentLoaded", Ct));
    var Rt = function(rr, Lr, tr, pr) {
      var sr, Kr, Cr, br = Object.keys(rr),
        kr = br.length,
        Sr = void 0 !== pr ? function(rr, Lr) {
          return function(tr, pr, sr, Kr) {
            return rr.call(Lr, tr, pr, sr, Kr)
          }
        }(Lr, pr) : Lr;
      for (void 0 === tr ? (sr = 1, Cr = rr[br[0]]) : (sr = 0, Cr = tr); sr < kr; sr++) Cr = Sr(Cr, rr[Kr = br[sr]], Kr, rr);
      return Cr
    };

    function Nt(rr) {
      return 1 !== Rr(rr).length ? null : rr.codePointAt(0).toString(16)
    }

    function yt(rr) {
      return Object.keys(rr).reduce((function(Lr, tr) {
        var pr = rr[tr];
        return !!pr.icon ? Lr[pr.iconName] = pr.icon : Lr[tr] = pr, Lr
      }), {})
    }

    function qt(rr, Lr) {
      var tr = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).skipHooks,
        pr = void 0 !== tr && tr,
        sr = yt(Lr);
      "function" !== typeof st.hooks.addPack || pr ? st.styles[rr] = kr(kr({}, st.styles[rr] || {}), sr) : st.hooks.addPack(rr, yt(Lr)), "fas" === rr && qt("fa", Lr)
    }
    var Bt = st.styles,
      et = st.shims,
      Zt = Object.keys(FL),
      vt = Zt.reduce((function(rr, Lr) {
        return rr[Lr] = Object.keys(FL[Lr]), rr
      }), {}),
      wt = null,
      xt = {},
      jt = {},
      gt = {},
      ct = {},
      lt = {};

    function ft(rr, Lr) {
      var tr, pr = Lr.split("-"),
        sr = pr[0],
        Kr = pr.slice(1).join("-");
      return sr !== rr || "" === Kr || (tr = Kr, ~PL.indexOf(tr)) ? null : Kr
    }
    var ut, Ht = function() {
      var rr = function(rr) {
        return Rt(Bt, (function(Lr, tr, pr) {
          return Lr[pr] = Rt(tr, rr, {}), Lr
        }), {})
      };
      xt = rr((function(rr, Lr, tr) {
        (Lr[3] && (rr[Lr[3]] = tr), Lr[2]) && Lr[2].filter((function(rr) {
          return "number" === typeof rr
        })).forEach((function(Lr) {
          rr[Lr.toString(16)] = tr
        }));
        return rr
      })), jt = rr((function(rr, Lr, tr) {
        (rr[tr] = tr, Lr[2]) && Lr[2].filter((function(rr) {
          return "string" === typeof rr
        })).forEach((function(Lr) {
          rr[Lr] = tr
        }));
        return rr
      })), lt = rr((function(rr, Lr, tr) {
        var pr = Lr[2];
        return rr[tr] = tr, pr.forEach((function(Lr) {
          rr[Lr] = tr
        })), rr
      }));
      var Lr = "far" in Bt || dL.autoFetchSvg,
        tr = Rt(et, (function(rr, tr) {
          var pr = tr[0],
            sr = tr[1],
            Kr = tr[2];
          return "far" !== sr || Lr || (sr = "fas"), "string" === typeof pr && (rr.names[pr] = {
            prefix: sr,
            iconName: Kr
          }), "number" === typeof pr && (rr.unicodes[pr.toString(16)] = {
            prefix: sr,
            iconName: Kr
          }), rr
        }), {
          names: {},
          unicodes: {}
        });
      gt = tr.names, ct = tr.unicodes, wt = nt(dL.styleDefault, {
        family: dL.familyDefault
      })
    };

    function Et(rr, Lr) {
      return (xt[rr] || {})[Lr]
    }

    function Yt(rr, Lr) {
      return (lt[rr] || {})[Lr]
    }

    function Ft(rr) {
      return gt[rr] || {
        prefix: null,
        iconName: null
      }
    }

    function it() {
      return wt
    }
    ut = function(rr) {
      wt = nt(rr.styleDefault, {
        family: dL.familyDefault
      })
    }, IL.push(ut), Ht();

    function nt(rr) {
      var Lr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).family,
        tr = void 0 === Lr ? ir : Lr,
        pr = uL[tr][rr];
      if (tr === nr && !rr) return "fad";
      var sr = EL[tr][rr] || EL[tr][pr],
        Kr = rr in st.styles ? rr : null;
      return sr || Kr || null
    }

    function Dt(rr) {
      return rr.sort().filter((function(rr, Lr, tr) {
        return tr.indexOf(rr) === Lr
      }))
    }
    var Tt = RL.concat(rL);

    function Jt(rr) {
      var Lr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).skipLookups,
        tr = void 0 !== Lr && Lr,
        pr = null,
        sr = Dt(rr.filter((function(rr) {
          return Tt.includes(rr)
        }))),
        Kr = Dt(rr.filter((function(rr) {
          return !Tt.includes(rr)
        }))),
        Cr = Sr(sr.filter((function(rr) {
          return pr = rr, !Fr.includes(rr)
        })), 1)[0],
        br = void 0 === Cr ? null : Cr,
        Rr = function(rr) {
          var Lr = ir,
            tr = Zt.reduce((function(rr, Lr) {
              return rr[Lr] = "".concat(dL.cssPrefix, "-").concat(Lr), rr
            }), {});
          return zr.forEach((function(pr) {
            (rr.includes(tr[pr]) || rr.some((function(rr) {
              return vt[pr].includes(rr)
            }))) && (Lr = pr)
          })), Lr
        }(sr),
        Nr = kr(kr({}, function(rr) {
          var Lr = [],
            tr = null;
          return rr.forEach((function(rr) {
            var pr = ft(dL.cssPrefix, rr);
            pr ? tr = pr : rr && Lr.push(rr)
          })), {
            iconName: tr,
            rest: Lr
          }
        }(Kr)), {}, {
          prefix: nt(br, {
            family: Rr
          })
        });
      return kr(kr(kr({}, Nr), function(rr) {
        var Lr = rr.values,
          tr = rr.family,
          pr = rr.canonical,
          sr = rr.givenPrefix,
          Kr = void 0 === sr ? "" : sr,
          Cr = rr.styles,
          br = void 0 === Cr ? {} : Cr,
          kr = rr.config,
          Sr = void 0 === kr ? {} : kr,
          Rr = tr === nr,
          Nr = Lr.includes("fa-duotone") || Lr.includes("fad"),
          yr = "duotone" === Sr.familyDefault,
          qr = "fad" === pr.prefix || "fa-duotone" === pr.prefix;
        !Rr && (Nr || yr || qr) && (pr.prefix = "fad");
        (Lr.includes("fa-brands") || Lr.includes("fab")) && (pr.prefix = "fab");
        if (!pr.prefix && Wt.includes(tr)) {
          if (Object.keys(br).find((function(rr) {
              return Pt.includes(rr)
            })) || Sr.autoFetchSvg) {
            var Br = Ur.get(tr).defaultShortPrefixId;
            pr.prefix = Br, pr.iconName = Yt(pr.prefix, pr.iconName) || pr.iconName
          }
        }
        "fa" !== pr.prefix && "fa" !== Kr || (pr.prefix = it() || "fas");
        return pr
      }({
        values: rr,
        family: Rr,
        styles: Bt,
        config: dL,
        canonical: Nr,
        givenPrefix: pr
      })), function(rr, Lr, tr) {
        var pr = tr.prefix,
          sr = tr.iconName;
        if (rr || !pr || !sr) return {
          prefix: pr,
          iconName: sr
        };
        var Kr = "fa" === Lr ? Ft(sr) : {},
          Cr = Yt(pr, sr);
        sr = Kr.iconName || Cr || sr, "far" !== (pr = Kr.prefix || pr) || Bt.far || !Bt.fas || dL.autoFetchSvg || (pr = "fas");
        return {
          prefix: pr,
          iconName: sr
        }
      }(tr, pr, Nr))
    }
    var Wt = zr.filter((function(rr) {
        return rr !== ir || rr !== nr
      })),
      Pt = Object.keys(SL).filter((function(rr) {
        return rr !== ir
      })).map((function(rr) {
        return Object.keys(SL[rr])
      })).flat();
    var ot = function() {
        return function(rr, Lr, tr) {
          return Lr && sr(rr.prototype, Lr), tr && sr(rr, tr), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), rr
        }((function rr() {
          ! function(rr, Lr) {
            if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
          }(this, rr), this.definitions = {}
        }), [{
          key: "add",
          value: function() {
            for (var rr = this, Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
            var sr = tr.reduce(this._pullDefinitions, {});
            Object.keys(sr).forEach((function(Lr) {
              rr.definitions[Lr] = kr(kr({}, rr.definitions[Lr] || {}), sr[Lr]), qt(Lr, sr[Lr]);
              var tr = FL[ir][Lr];
              tr && qt(tr, sr[Lr]), Ht()
            }))
          }
        }, {
          key: "reset",
          value: function() {
            this.definitions = {}
          }
        }, {
          key: "_pullDefinitions",
          value: function(rr, Lr) {
            var tr = Lr.prefix && Lr.iconName && Lr.icon ? {
              0: Lr
            } : Lr;
            return Object.keys(tr).map((function(Lr) {
              var pr = tr[Lr],
                sr = pr.prefix,
                Kr = pr.iconName,
                Cr = pr.icon,
                br = Cr[2];
              rr[sr] || (rr[sr] = {}), br.length > 0 && br.forEach((function(Lr) {
                "string" === typeof Lr && (rr[sr][Lr] = Cr)
              })), rr[sr][Kr] = Cr
            })), rr
          }
        }])
      }(),
      Ot = [],
      At = {},
      dt = {},
      It = Object.keys(dt);

    function Xt(rr, Lr) {
      for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr];
      return (At[rr] || []).forEach((function(rr) {
        Lr = rr.apply(null, [Lr].concat(pr))
      })), Lr
    }

    function Mt(rr) {
      for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
      (At[rr] || []).forEach((function(rr) {
        rr.apply(null, tr)
      }))
    }

    function ht() {
      var rr = arguments[0],
        Lr = Array.prototype.slice.call(arguments, 1);
      return dt[rr] ? dt[rr].apply(null, Lr) : void 0
    }

    function mt(rr) {
      "fa" === rr.prefix && (rr.prefix = "fas");
      var Lr = rr.iconName,
        tr = rr.prefix || it();
      if (Lr) return Lr = Yt(tr, Lr) || Lr, St(Gt.definitions, tr, Lr) || St(st.styles, tr, Lr)
    }
    var Gt = new ot,
      Qt = {
        i2svg: function() {
          var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Hr ? (Mt("beforeI2svg", rr), ht("pseudoElements2svg", rr), ht("i2svg", rr)) : Promise.reject(new Error("Operation requires a DOM of some kind."))
        },
        watch: function() {
          var rr, Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            tr = Lr.autoReplaceSvgRoot;
          !1 === dL.autoReplaceSvg && (dL.autoReplaceSvg = !0), dL.observeMutations = !0, rr = function() {
            zt({
              autoReplaceSvgRoot: tr
            }), Mt("watch", Lr)
          }, Hr && (bt ? setTimeout(rr, 0) : Kt.push(rr))
        }
      },
      Vt = {
        noAuto: function() {
          dL.autoReplaceSvg = !1, dL.observeMutations = !1, Mt("noAuto")
        },
        config: dL,
        dom: Qt,
        parse: {
          icon: function(rr) {
            if (null === rr) return null;
            if ("object" === yr(rr) && rr.prefix && rr.iconName) return {
              prefix: rr.prefix,
              iconName: Yt(rr.prefix, rr.iconName) || rr.iconName
            };
            if (Array.isArray(rr) && 2 === rr.length) {
              var Lr = 0 === rr[1].indexOf("fa-") ? rr[1].slice(3) : rr[1],
                tr = nt(rr[0]);
              return {
                prefix: tr,
                iconName: Yt(tr, Lr) || Lr
              }
            }
            if ("string" === typeof rr && (rr.indexOf("".concat(dL.cssPrefix, "-")) > -1 || rr.match(nL))) {
              var pr = Jt(rr.split(" "), {
                skipLookups: !0
              });
              return {
                prefix: pr.prefix || it(),
                iconName: Yt(pr.prefix, pr.iconName) || pr.iconName
              }
            }
            if ("string" === typeof rr) {
              var sr = it();
              return {
                prefix: sr,
                iconName: Yt(sr, rr) || rr
              }
            }
          }
        },
        library: Gt,
        findIconDefinition: mt,
        toHtml: kt
      },
      zt = function() {
        var rr = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).autoReplaceSvgRoot,
          Lr = void 0 === rr ? lr : rr;
        (Object.keys(st.styles).length > 0 || dL.autoFetchSvg) && Hr && dL.autoReplaceSvg && Vt.dom.i2svg({
          node: Lr
        })
      };

    function Ut(rr, Lr) {
      return Object.defineProperty(rr, "abstract", {
        get: Lr
      }), Object.defineProperty(rr, "html", {
        get: function() {
          return rr.abstract.map((function(rr) {
            return kt(rr)
          }))
        }
      }), Object.defineProperty(rr, "node", {
        get: function() {
          if (Hr) {
            var Lr = lr.createElement("div");
            return Lr.innerHTML = rr.html, Lr.children
          }
        }
      }), rr
    }

    function rp(rr) {
      var Lr = rr.icons,
        tr = Lr.main,
        pr = Lr.mask,
        sr = rr.prefix,
        Kr = rr.iconName,
        Cr = rr.transform,
        br = rr.symbol,
        Sr = rr.maskId,
        Rr = rr.extra,
        Nr = rr.watchable,
        yr = void 0 !== Nr && Nr,
        qr = pr.found ? pr : tr,
        Br = qr.width,
        ar = qr.height,
        er = [dL.replacementClass, Kr ? "".concat(dL.cssPrefix, "-").concat(Kr) : ""].filter((function(rr) {
          return -1 === Rr.classes.indexOf(rr)
        })).filter((function(rr) {
          return "" !== rr || !!rr
        })).concat(Rr.classes).join(" "),
        Zr = {
          children: [],
          attributes: kr(kr({}, Rr.attributes), {}, {
            "data-prefix": sr,
            "data-icon": Kr,
            class: er,
            role: Rr.attributes.role || "img",
            viewBox: "0 0 ".concat(Br, " ").concat(ar)
          })
        };
      (function(rr) {
        return ["aria-label", "aria-labelledby", "title", "role"].some((function(Lr) {
          return Lr in rr
        }))
      })(Rr.attributes) || Rr.attributes["aria-hidden"] || (Zr.attributes["aria-hidden"] = "true"), yr && (Zr.attributes[eL] = "");
      var vr = kr(kr({}, Zr), {}, {
          prefix: sr,
          iconName: Kr,
          main: tr,
          mask: pr,
          maskId: Sr,
          transform: Cr,
          symbol: br,
          styles: kr({}, Rr.styles)
        }),
        wr = pr.found && tr.found ? ht("generateAbstractMask", vr) || {
          children: [],
          attributes: {}
        } : ht("generateAbstractIcon", vr) || {
          children: [],
          attributes: {}
        },
        xr = wr.children,
        jr = wr.attributes;
      return vr.children = xr, vr.attributes = jr, br ? function(rr) {
        var Lr = rr.prefix,
          tr = rr.iconName,
          pr = rr.children,
          sr = rr.attributes,
          Kr = rr.symbol,
          Cr = !0 === Kr ? "".concat(Lr, "-").concat(dL.cssPrefix, "-").concat(tr) : Kr;
        return [{
          tag: "svg",
          attributes: {
            style: "display: none;"
          },
          children: [{
            tag: "symbol",
            attributes: kr(kr({}, sr), {}, {
              id: Cr
            }),
            children: pr
          }]
        }]
      }(vr) : function(rr) {
        var Lr = rr.children,
          tr = rr.main,
          pr = rr.mask,
          sr = rr.attributes,
          Kr = rr.styles,
          Cr = rr.transform;
        if (zL(Cr) && tr.found && !pr.found) {
          var br = {
            x: tr.width / tr.height / 2,
            y: .5
          };
          sr.style = VL(kr(kr({}, Kr), {}, {
            "transform-origin": "".concat(br.x + Cr.x / 16, "em ").concat(br.y + Cr.y / 16, "em")
          }))
        }
        return [{
          tag: "svg",
          attributes: sr,
          children: Lr
        }]
      }(vr)
    }

    function Lp(rr) {
      var Lr = rr.content,
        tr = rr.width,
        pr = rr.height,
        sr = rr.transform,
        Kr = rr.extra,
        Cr = rr.watchable,
        br = void 0 !== Cr && Cr,
        Sr = kr(kr({}, Kr.attributes), {}, {
          class: Kr.classes.join(" ")
        });
      br && (Sr[eL] = "");
      var Rr = kr({}, Kr.styles);
      zL(sr) && (Rr.transform = function(rr) {
        var Lr = rr.transform,
          tr = rr.width,
          pr = void 0 === tr ? 16 : tr,
          sr = rr.height,
          Kr = void 0 === sr ? 16 : sr,
          Cr = rr.startCentered,
          br = void 0 !== Cr && Cr,
          kr = "";
        return kr += br && Er ? "translate(".concat(Lr.x / XL - pr / 2, "em, ").concat(Lr.y / XL - Kr / 2, "em) ") : br ? "translate(calc(-50% + ".concat(Lr.x / XL, "em), calc(-50% + ").concat(Lr.y / XL, "em)) ") : "translate(".concat(Lr.x / XL, "em, ").concat(Lr.y / XL, "em) "), kr += "scale(".concat(Lr.size / XL * (Lr.flipX ? -1 : 1), ", ").concat(Lr.size / XL * (Lr.flipY ? -1 : 1), ") "), kr + "rotate(".concat(Lr.rotate, "deg) ")
      }({
        transform: sr,
        startCentered: !0,
        width: tr,
        height: pr
      }), Rr["-webkit-transform"] = Rr.transform);
      var Nr = VL(Rr);
      Nr.length > 0 && (Sr.style = Nr);
      var yr = [];
      return yr.push({
        tag: "span",
        attributes: Sr,
        children: [Lr]
      }), yr
    }
    var tp = st.styles;

    function pp(rr) {
      var Lr = rr[0],
        tr = rr[1],
        pr = Sr(rr.slice(4), 1)[0];
      return {
        found: !0,
        width: Lr,
        height: tr,
        icon: Array.isArray(pr) ? {
          tag: "g",
          attributes: {
            class: "".concat(dL.cssPrefix, "-").concat(WL.GROUP)
          },
          children: [{
            tag: "path",
            attributes: {
              class: "".concat(dL.cssPrefix, "-").concat(WL.SECONDARY),
              fill: "currentColor",
              d: pr[0]
            }
          }, {
            tag: "path",
            attributes: {
              class: "".concat(dL.cssPrefix, "-").concat(WL.PRIMARY),
              fill: "currentColor",
              d: pr[1]
            }
          }]
        } : {
          tag: "path",
          attributes: {
            fill: "currentColor",
            d: pr
          }
        }
      }
    }
    var sp = {
      found: !1,
      width: 512,
      height: 512
    };

    function Kp(rr, Lr) {
      var tr = Lr;
      return "fa" === Lr && null !== dL.styleDefault && (Lr = it()), new Promise((function(pr, sr) {
        if ("fa" === tr) {
          var Kr = Ft(rr) || {};
          rr = Kr.iconName || rr, Lr = Kr.prefix || Lr
        }
        if (rr && Lr && tp[Lr] && tp[Lr][rr]) return pr(pp(tp[Lr][rr]));
        ! function(rr, Lr) {
          cL || dL.showMissingIcons || !rr || console.error('Icon with name "'.concat(rr, '" and prefix "').concat(Lr, '" is missing.'))
        }(rr, Lr), pr(kr(kr({}, sp), {}, {
          icon: dL.showMissingIcons && rr && ht("missingIconAbstract") || {}
        }))
      }))
    }
    var Cp = function() {},
      bp = dL.measurePerformance && ur && ur.mark && ur.measure ? ur : {
        mark: Cp,
        measure: Cp
      },
      kp = 'FA "7.2.0"',
      Sp = function(rr) {
        bp.mark("".concat(kp, " ").concat(rr, " ends")), bp.measure("".concat(kp, " ").concat(rr), "".concat(kp, " ").concat(rr, " begins"), "".concat(kp, " ").concat(rr, " ends"))
      },
      Rp = function(rr) {
        return bp.mark("".concat(kp, " ").concat(rr, " begins")),
          function() {
            return Sp(rr)
          }
      },
      Np = function() {};

    function yp(rr) {
      return "string" === typeof(rr.getAttribute ? rr.getAttribute(eL) : null)
    }

    function qp(rr) {
      return lr.createElementNS("http://www.w3.org/2000/svg", rr)
    }

    function Bp(rr) {
      return lr.createElement(rr)
    }

    function ap(rr) {
      var Lr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).ceFn,
        tr = void 0 === Lr ? "svg" === rr.tag ? qp : Bp : Lr;
      if ("string" === typeof rr) return lr.createTextNode(rr);
      var pr = tr(rr.tag);
      return Object.keys(rr.attributes || []).forEach((function(Lr) {
        pr.setAttribute(Lr, rr.attributes[Lr])
      })), (rr.children || []).forEach((function(rr) {
        pr.appendChild(ap(rr, {
          ceFn: tr
        }))
      })), pr
    }
    var ep = {
      replace: function(rr) {
        var Lr = rr[0];
        if (Lr.parentNode)
          if (rr[1].forEach((function(rr) {
              Lr.parentNode.insertBefore(ap(rr), Lr)
            })), null === Lr.getAttribute(eL) && dL.keepOriginalSource) {
            var tr = lr.createComment(function(rr) {
              var Lr = " ".concat(rr.outerHTML, " ");
              return "".concat(Lr, "Font Awesome fontawesome.com ")
            }(Lr));
            Lr.parentNode.replaceChild(tr, Lr)
          } else Lr.remove()
      },
      nest: function(rr) {
        var Lr = rr[0],
          tr = rr[1];
        if (~GL(Lr).indexOf(dL.replacementClass)) return ep.replace(rr);
        var pr = new RegExp("".concat(dL.cssPrefix, "-.*"));
        if (delete tr[0].attributes.id, tr[0].attributes.class) {
          var sr = tr[0].attributes.class.split(" ").reduce((function(rr, Lr) {
            return Lr === dL.replacementClass || Lr.match(pr) ? rr.toSvg.push(Lr) : rr.toNode.push(Lr), rr
          }), {
            toNode: [],
            toSvg: []
          });
          tr[0].attributes.class = sr.toSvg.join(" "), 0 === sr.toNode.length ? Lr.removeAttribute("class") : Lr.setAttribute("class", sr.toNode.join(" "))
        }
        var Kr = tr.map((function(rr) {
          return kt(rr)
        })).join("\n");
        Lr.setAttribute(eL, ""), Lr.innerHTML = Kr
      }
    };

    function Zp(rr) {
      rr()
    }

    function vp(rr, Lr) {
      var tr = "function" === typeof Lr ? Lr : Np;
      if (0 === rr.length) tr();
      else {
        var pr = Zp;
        "async" === dL.mutateApproach && (pr = cr.requestAnimationFrame || Zp), pr((function() {
          var Lr = !0 === dL.autoReplaceSvg ? ep.replace : ep[dL.autoReplaceSvg] || ep.replace,
            pr = Rp("mutate");
          rr.map(Lr), pr(), tr()
        }))
      }
    }
    var wp = !1;

    function xp() {
      wp = !0
    }

    function jp() {
      wp = !1
    }
    var gp = null;

    function cp(rr) {
      if (fr && dL.observeMutations) {
        var Lr = rr.treeCallback,
          tr = void 0 === Lr ? Np : Lr,
          pr = rr.nodeCallback,
          sr = void 0 === pr ? Np : pr,
          Kr = rr.pseudoElementsCallback,
          Cr = void 0 === Kr ? Np : Kr,
          br = rr.observeMutationsRoot,
          kr = void 0 === br ? lr : br;
        gp = new fr((function(rr) {
          if (!wp) {
            var Lr = it();
            mL(rr).forEach((function(rr) {
              if ("childList" === rr.type && rr.addedNodes.length > 0 && !yp(rr.addedNodes[0]) && (dL.searchPseudoElements && Cr(rr.target), tr(rr.target)), "attributes" === rr.type && rr.target.parentNode && dL.searchPseudoElements && Cr([rr.target], !0), "attributes" === rr.type && yp(rr.target) && ~JL.indexOf(rr.attributeName))
                if ("class" === rr.attributeName && function(rr) {
                    var Lr = rr.getAttribute ? rr.getAttribute(vL) : null,
                      tr = rr.getAttribute ? rr.getAttribute(wL) : null;
                    return Lr && tr
                  }(rr.target)) {
                  var pr = Jt(GL(rr.target)),
                    Kr = pr.prefix,
                    br = pr.iconName;
                  rr.target.setAttribute(vL, Kr || Lr), br && rr.target.setAttribute(wL, br)
                } else(kr = rr.target) && kr.classList && kr.classList.contains && kr.classList.contains(dL.replacementClass) && sr(rr.target);
              var kr
            }))
          }
        })), Hr && gp.observe(kr, {
          childList: !0,
          attributes: !0,
          characterData: !0,
          subtree: !0
        })
      }
    }

    function lp(rr) {
      var Lr, tr, pr = rr.getAttribute("data-prefix"),
        sr = rr.getAttribute("data-icon"),
        Kr = void 0 !== rr.innerText ? rr.innerText.trim() : "",
        Cr = Jt(GL(rr));
      return Cr.prefix || (Cr.prefix = it()), pr && sr && (Cr.prefix = pr, Cr.iconName = sr), Cr.iconName && Cr.prefix || (Cr.prefix && Kr.length > 0 && (Cr.iconName = (Lr = Cr.prefix, tr = rr.innerText, (jt[Lr] || {})[tr] || Et(Cr.prefix, Nt(rr.innerText)))), !Cr.iconName && dL.autoFetchSvg && rr.firstChild && rr.firstChild.nodeType === Node.TEXT_NODE && (Cr.iconName = rr.firstChild.data)), Cr
    }

    function fp(rr) {
      var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          styleParser: !0
        },
        tr = lp(rr),
        pr = tr.iconName,
        sr = tr.prefix,
        Kr = tr.rest,
        Cr = function(rr) {
          return mL(rr.attributes).reduce((function(rr, Lr) {
            return "class" !== rr.name && "style" !== rr.name && (rr[Lr.name] = Lr.value), rr
          }), {})
        }(rr),
        br = Xt("parseNodeAttributes", {}, rr),
        Sr = Lr.styleParser ? function(rr) {
          var Lr = rr.getAttribute("style"),
            tr = [];
          return Lr && (tr = Lr.split(";").reduce((function(rr, Lr) {
            var tr = Lr.split(":"),
              pr = tr[0],
              sr = tr.slice(1);
            return pr && sr.length > 0 && (rr[pr] = sr.join(":").trim()), rr
          }), {})), tr
        }(rr) : [];
      return kr({
        iconName: pr,
        prefix: sr,
        transform: ML,
        mask: {
          iconName: null,
          prefix: null,
          rest: []
        },
        maskId: null,
        symbol: !1,
        extra: {
          classes: Kr,
          styles: Sr,
          attributes: Cr
        }
      }, br)
    }
    var Hp = st.styles;

    function Ep(rr) {
      var Lr = "nest" === dL.autoReplaceSvg ? fp(rr, {
        styleParser: !1
      }) : fp(rr);
      return ~Lr.extra.classes.indexOf(DL) ? ht("generateLayersText", rr, Lr) : ht("generateSvgReplacementMutation", rr, Lr)
    }

    function Yp(rr) {
      var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!Hr) return Promise.resolve();
      var tr = lr.documentElement.classList,
        pr = function(rr) {
          return tr.add("".concat(xL, "-").concat(rr))
        },
        sr = function(rr) {
          return tr.remove("".concat(xL, "-").concat(rr))
        },
        Kr = dL.autoFetchSvg ? [].concat(Rr(rL), Rr(RL)) : Fr.concat(Object.keys(Hp));
      Kr.includes("fa") || Kr.push("fa");
      var Cr = [".".concat(DL, ":not([").concat(eL, "])")].concat(Kr.map((function(rr) {
        return ".".concat(rr, ":not([").concat(eL, "])")
      }))).join(", ");
      if (0 === Cr.length) return Promise.resolve();
      var br = [];
      try {
        br = mL(rr.querySelectorAll(Cr))
      } catch (Nr) {}
      if (!(br.length > 0)) return Promise.resolve();
      pr("pending"), sr("complete");
      var kr = Rp("onTree"),
        Sr = br.reduce((function(rr, Lr) {
          try {
            var tr = Ep(Lr);
            tr && rr.push(tr)
          } catch (Nr) {
            cL || "MissingIcon" === Nr.name && console.error(Nr)
          }
          return rr
        }), []);
      return new Promise((function(rr, tr) {
        Promise.all(Sr).then((function(tr) {
          vp(tr, (function() {
            pr("active"), pr("complete"), sr("pending"), "function" === typeof Lr && Lr(), kr(), rr()
          }))
        })).catch((function(rr) {
          kr(), tr(rr)
        }))
      }))
    }

    function Fp(rr) {
      var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      Ep(rr).then((function(rr) {
        rr && vp([rr], Lr)
      }))
    }
    var ip = function(rr) {
        var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = Lr.transform,
          pr = void 0 === tr ? ML : tr,
          sr = Lr.symbol,
          Kr = void 0 !== sr && sr,
          Cr = Lr.mask,
          br = void 0 === Cr ? null : Cr,
          Sr = Lr.maskId,
          Rr = void 0 === Sr ? null : Sr,
          Nr = Lr.classes,
          yr = void 0 === Nr ? [] : Nr,
          qr = Lr.attributes,
          Br = void 0 === qr ? {} : qr,
          ar = Lr.styles,
          er = void 0 === ar ? {} : ar;
        if (rr) {
          var Zr = rr.prefix,
            vr = rr.iconName,
            wr = rr.icon;
          return Ut(kr({
            type: "icon"
          }, rr), (function() {
            return Mt("beforeDOMElementCreation", {
              iconDefinition: rr,
              params: Lr
            }), rp({
              icons: {
                main: pp(wr),
                mask: br ? pp(br.icon) : {
                  found: !1,
                  width: null,
                  height: null,
                  icon: {}
                }
              },
              prefix: Zr,
              iconName: vr,
              transform: kr(kr({}, ML), pr),
              symbol: Kr,
              maskId: Rr,
              extra: {
                attributes: Br,
                styles: er,
                classes: yr
              }
            })
          }))
        }
      },
      np = {
        mixout: function() {
          return {
            icon: (rr = ip, function(Lr) {
              var tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                pr = (Lr || {}).icon ? Lr : mt(Lr || {}),
                sr = tr.mask;
              return sr && (sr = (sr || {}).icon ? sr : mt(sr || {})), rr(pr, kr(kr({}, tr), {}, {
                mask: sr
              }))
            })
          };
          var rr
        },
        hooks: function() {
          return {
            mutationObserverCallbacks: function(rr) {
              return rr.treeCallback = Yp, rr.nodeCallback = Fp, rr
            }
          }
        },
        provides: function(rr) {
          rr.i2svg = function(rr) {
            var Lr = rr.node,
              tr = void 0 === Lr ? lr : Lr,
              pr = rr.callback;
            return Yp(tr, void 0 === pr ? function() {} : pr)
          }, rr.generateSvgReplacementMutation = function(rr, Lr) {
            var tr = Lr.iconName,
              pr = Lr.prefix,
              sr = Lr.transform,
              Kr = Lr.symbol,
              Cr = Lr.mask,
              br = Lr.maskId,
              kr = Lr.extra;
            return new Promise((function(Lr, Rr) {
              Promise.all([Kp(tr, pr), Cr.iconName ? Kp(Cr.iconName, Cr.prefix) : Promise.resolve({
                found: !1,
                width: 512,
                height: 512,
                icon: {}
              })]).then((function(Cr) {
                var Rr = Sr(Cr, 2),
                  Nr = Rr[0],
                  yr = Rr[1];
                Lr([rr, rp({
                  icons: {
                    main: Nr,
                    mask: yr
                  },
                  prefix: pr,
                  iconName: tr,
                  transform: sr,
                  symbol: Kr,
                  maskId: br,
                  extra: kr,
                  watchable: !0
                })])
              })).catch(Rr)
            }))
          }, rr.generateAbstractIcon = function(rr) {
            var Lr, tr = rr.children,
              pr = rr.attributes,
              sr = rr.main,
              Kr = rr.transform,
              Cr = VL(rr.styles);
            return Cr.length > 0 && (pr.style = Cr), zL(Kr) && (Lr = ht("generateAbstractTransformGrouping", {
              main: sr,
              transform: Kr,
              containerWidth: sr.width,
              iconWidth: sr.width
            })), tr.push(Lr || sr.icon), {
              children: tr,
              attributes: pr
            }
          }
        }
      },
      Dp = {
        mixout: function() {
          return {
            layer: function(rr) {
              var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                tr = Lr.classes,
                pr = void 0 === tr ? [] : tr;
              return Ut({
                type: "layer"
              }, (function() {
                Mt("beforeDOMElementCreation", {
                  assembler: rr,
                  params: Lr
                });
                var tr = [];
                return rr((function(rr) {
                  Array.isArray(rr) ? rr.map((function(rr) {
                    tr = tr.concat(rr.abstract)
                  })) : tr = tr.concat(rr.abstract)
                })), [{
                  tag: "span",
                  attributes: {
                    class: ["".concat(dL.cssPrefix, "-layers")].concat(Rr(pr)).join(" ")
                  },
                  children: tr
                }]
              }))
            }
          }
        }
      },
      Tp = {
        mixout: function() {
          return {
            counter: function(rr) {
              var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                tr = Lr.title,
                pr = void 0 === tr ? null : tr,
                sr = Lr.classes,
                Kr = void 0 === sr ? [] : sr,
                Cr = Lr.attributes,
                br = void 0 === Cr ? {} : Cr,
                Sr = Lr.styles,
                Nr = void 0 === Sr ? {} : Sr;
              return Ut({
                type: "counter",
                content: rr
              }, (function() {
                return Mt("beforeDOMElementCreation", {
                    content: rr,
                    params: Lr
                  }),
                  function(rr) {
                    var Lr = rr.content,
                      tr = rr.extra,
                      pr = kr(kr({}, tr.attributes), {}, {
                        class: tr.classes.join(" ")
                      }),
                      sr = VL(tr.styles);
                    sr.length > 0 && (pr.style = sr);
                    var Kr = [];
                    return Kr.push({
                      tag: "span",
                      attributes: pr,
                      children: [Lr]
                    }), Kr
                  }({
                    content: rr.toString(),
                    title: pr,
                    extra: {
                      attributes: br,
                      styles: Nr,
                      classes: ["".concat(dL.cssPrefix, "-layers-counter")].concat(Rr(Kr))
                    }
                  })
              }))
            }
          }
        }
      },
      Jp = {
        mixout: function() {
          return {
            text: function(rr) {
              var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                tr = Lr.transform,
                pr = void 0 === tr ? ML : tr,
                sr = Lr.classes,
                Kr = void 0 === sr ? [] : sr,
                Cr = Lr.attributes,
                br = void 0 === Cr ? {} : Cr,
                Sr = Lr.styles,
                Nr = void 0 === Sr ? {} : Sr;
              return Ut({
                type: "text",
                content: rr
              }, (function() {
                return Mt("beforeDOMElementCreation", {
                  content: rr,
                  params: Lr
                }), Lp({
                  content: rr,
                  transform: kr(kr({}, ML), pr),
                  extra: {
                    attributes: br,
                    styles: Nr,
                    classes: ["".concat(dL.cssPrefix, "-layers-text")].concat(Rr(Kr))
                  }
                })
              }))
            }
          }
        },
        provides: function(rr) {
          rr.generateLayersText = function(rr, Lr) {
            var tr = Lr.transform,
              pr = Lr.extra,
              sr = null,
              Kr = null;
            if (Er) {
              var Cr = parseInt(getComputedStyle(rr).fontSize, 10),
                br = rr.getBoundingClientRect();
              sr = br.width / Cr, Kr = br.height / Cr
            }
            return Promise.resolve([rr, Lp({
              content: rr.innerHTML,
              width: sr,
              height: Kr,
              transform: tr,
              extra: pr,
              watchable: !0
            })])
          }
        }
      },
      Wp = new RegExp('"', "ug"),
      Pp = [1105920, 1112319],
      op = kr(kr(kr(kr({}, {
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
      Op = Object.keys(op).reduce((function(rr, Lr) {
        return rr[Lr.toLowerCase()] = op[Lr], rr
      }), {}),
      Ap = Object.keys(Op).reduce((function(rr, Lr) {
        var tr = Op[Lr];
        return rr[Lr] = tr[900] || Rr(Object.entries(tr))[0][1], rr
      }), {});

    function dp(rr, Lr) {
      var tr = "".concat("data-fa-pseudo-element-pending").concat(Lr.replace(":", "-"));
      return new Promise((function(pr, sr) {
        if (null !== rr.getAttribute(tr)) return pr();
        var Kr = mL(rr.children).filter((function(rr) {
            return rr.getAttribute(ZL) === Lr
          }))[0],
          Cr = cr.getComputedStyle(rr, Lr),
          br = Cr.getPropertyValue("font-family"),
          Sr = br.match(TL),
          Nr = Cr.getPropertyValue("font-weight"),
          yr = Cr.getPropertyValue("content");
        if (Kr && !Sr) return rr.removeChild(Kr), pr();
        if (Sr && "none" !== yr && "" !== yr) {
          var qr = Cr.getPropertyValue("content"),
            Br = function(rr, Lr) {
              var tr = rr.replace(/^['"]|['"]$/g, "").toLowerCase(),
                pr = parseInt(Lr),
                sr = isNaN(pr) ? "normal" : pr;
              return (Op[tr] || {})[sr] || Ap[tr]
            }(br, Nr),
            ar = function(rr) {
              return Nt(Rr(rr.replace(Wp, ""))[0] || "")
            }(qr),
            er = Sr[0].startsWith("FontAwesome"),
            Zr = function(rr) {
              var Lr = rr.getPropertyValue("font-feature-settings").includes("ss01"),
                tr = rr.getPropertyValue("content").replace(Wp, ""),
                pr = tr.codePointAt(0),
                sr = pr >= Pp[0] && pr <= Pp[1],
                Kr = 2 === tr.length && tr[0] === tr[1];
              return sr || Kr || Lr
            }(Cr),
            vr = Et(Br, ar),
            wr = vr;
          if (er) {
            var xr = function(rr) {
              var Lr = ct[rr],
                tr = Et("fas", rr);
              return Lr || (tr ? {
                prefix: "fas",
                iconName: tr
              } : null) || {
                prefix: null,
                iconName: null
              }
            }(ar);
            xr.iconName && xr.prefix && (vr = xr.iconName, Br = xr.prefix)
          }
          if (!vr || Zr || Kr && Kr.getAttribute(vL) === Br && Kr.getAttribute(wL) === wr) pr();
          else {
            rr.setAttribute(tr, wr), Kr && rr.removeChild(Kr);
            var jr = {
                iconName: null,
                prefix: null,
                transform: ML,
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
              gr = jr.extra;
            gr.attributes[ZL] = Lr, Kp(vr, Br).then((function(sr) {
              var Kr = rp(kr(kr({}, jr), {}, {
                  icons: {
                    main: sr,
                    mask: {
                      prefix: null,
                      iconName: null,
                      rest: []
                    }
                  },
                  prefix: Br,
                  iconName: wr,
                  extra: gr,
                  watchable: !0
                })),
                Cr = lr.createElementNS("http://www.w3.org/2000/svg", "svg");
              "::before" === Lr ? rr.insertBefore(Cr, rr.firstChild) : rr.appendChild(Cr), Cr.outerHTML = Kr.map((function(rr) {
                return kt(rr)
              })).join("\n"), rr.removeAttribute(tr), pr()
            })).catch(sr)
          }
        } else pr()
      }))
    }

    function Ip(rr) {
      return Promise.all([dp(rr, "::before"), dp(rr, "::after")])
    }

    function Xp(rr) {
      return rr.parentNode !== document.head && !~jL.indexOf(rr.tagName.toUpperCase()) && !rr.getAttribute(ZL) && (!rr.parentNode || "svg" !== rr.parentNode.tagName)
    }
    var Mp = function(rr) {
        return !!rr && gL.some((function(Lr) {
          return rr.includes(Lr)
        }))
      },
      hp = function(rr) {
        if (!rr) return [];
        var Lr = new Set,
          tr = rr.split(/,(?![^()]*\))/).map((function(rr) {
            return rr.trim()
          }));
        tr = tr.flatMap((function(rr) {
          return rr.includes("(") ? rr : rr.split(",").map((function(rr) {
            return rr.trim()
          }))
        }));
        var pr, sr = Kr(tr);
        try {
          for (sr.s(); !(pr = sr.n()).done;) {
            var Cr = pr.value;
            if (Mp(Cr)) {
              var br = gL.reduce((function(rr, Lr) {
                return rr.replace(Lr, "")
              }), Cr);
              "" !== br && "*" !== br && Lr.add(br)
            }
          }
        } catch (kr) {
          sr.e(kr)
        } finally {
          sr.f()
        }
        return Lr
      };

    function mp(rr) {
      if (Hr) {
        var Lr;
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) Lr = rr;
        else if (dL.searchPseudoElementsFullScan) Lr = rr.querySelectorAll("*");
        else {
          var tr, pr = new Set,
            sr = Kr(document.styleSheets);
          try {
            for (sr.s(); !(tr = sr.n()).done;) {
              var Cr = tr.value;
              try {
                var br, kr = Kr(Cr.cssRules);
                try {
                  for (kr.s(); !(br = kr.n()).done;) {
                    var Sr, Rr = br.value,
                      Nr = Kr(hp(Rr.selectorText));
                    try {
                      for (Nr.s(); !(Sr = Nr.n()).done;) {
                        var yr = Sr.value;
                        pr.add(yr)
                      }
                    } catch (Br) {
                      Nr.e(Br)
                    } finally {
                      Nr.f()
                    }
                  }
                } catch (Br) {
                  kr.e(Br)
                } finally {
                  kr.f()
                }
              } catch (ar) {
                dL.searchPseudoElementsWarnings && console.warn("Font Awesome: cannot parse stylesheet: ".concat(Cr.href, " (").concat(ar.message, ')\nIf it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.'))
              }
            }
          } catch (Br) {
            sr.e(Br)
          } finally {
            sr.f()
          }
          if (!pr.size) return;
          var qr = Array.from(pr).join(", ");
          try {
            Lr = rr.querySelectorAll(qr)
          } catch (er) {}
        }
        return new Promise((function(rr, tr) {
          var pr = mL(Lr).filter(Xp).map(Ip),
            sr = Rp("searchPseudoElements");
          xp(), Promise.all(pr).then((function() {
            sr(), jp(), rr()
          })).catch((function() {
            sr(), jp(), tr()
          }))
        }))
      }
    }
    var Gp = {
        hooks: function() {
          return {
            mutationObserverCallbacks: function(rr) {
              return rr.pseudoElementsCallback = mp, rr
            }
          }
        },
        provides: function(rr) {
          rr.pseudoElements2svg = function(rr) {
            var Lr = rr.node,
              tr = void 0 === Lr ? lr : Lr;
            dL.searchPseudoElements && mp(tr)
          }
        }
      },
      Qp = !1,
      Vp = function(rr) {
        return rr.toLowerCase().split(" ").reduce((function(rr, Lr) {
          var tr = Lr.toLowerCase().split("-"),
            pr = tr[0],
            sr = tr.slice(1).join("-");
          if (pr && "h" === sr) return rr.flipX = !0, rr;
          if (pr && "v" === sr) return rr.flipY = !0, rr;
          if (sr = parseFloat(sr), isNaN(sr)) return rr;
          switch (pr) {
            case "grow":
              rr.size = rr.size + sr;
              break;
            case "shrink":
              rr.size = rr.size - sr;
              break;
            case "left":
              rr.x = rr.x - sr;
              break;
            case "right":
              rr.x = rr.x + sr;
              break;
            case "up":
              rr.y = rr.y - sr;
              break;
            case "down":
              rr.y = rr.y + sr;
              break;
            case "rotate":
              rr.rotate = rr.rotate + sr
          }
          return rr
        }), {
          size: 16,
          x: 0,
          y: 0,
          flipX: !1,
          flipY: !1,
          rotate: 0
        })
      },
      zp = {
        mixout: function() {
          return {
            parse: {
              transform: function(rr) {
                return Vp(rr)
              }
            }
          }
        },
        hooks: function() {
          return {
            parseNodeAttributes: function(rr, Lr) {
              var tr = Lr.getAttribute("data-fa-transform");
              return tr && (rr.transform = Vp(tr)), rr
            }
          }
        },
        provides: function(rr) {
          rr.generateAbstractTransformGrouping = function(rr) {
            var Lr = rr.main,
              tr = rr.transform,
              pr = rr.containerWidth,
              sr = rr.iconWidth,
              Kr = {
                transform: "translate(".concat(pr / 2, " 256)")
              },
              Cr = "translate(".concat(32 * tr.x, ", ").concat(32 * tr.y, ") "),
              br = "scale(".concat(tr.size / 16 * (tr.flipX ? -1 : 1), ", ").concat(tr.size / 16 * (tr.flipY ? -1 : 1), ") "),
              Sr = "rotate(".concat(tr.rotate, " 0 0)"),
              Rr = {
                outer: Kr,
                inner: {
                  transform: "".concat(Cr, " ").concat(br, " ").concat(Sr)
                },
                path: {
                  transform: "translate(".concat(sr / 2 * -1, " -256)")
                }
              };
            return {
              tag: "g",
              attributes: kr({}, Rr.outer),
              children: [{
                tag: "g",
                attributes: kr({}, Rr.inner),
                children: [{
                  tag: Lr.icon.tag,
                  children: Lr.icon.children,
                  attributes: kr(kr({}, Lr.icon.attributes), Rr.path)
                }]
              }]
            }
          }
        }
      },
      Up = {
        x: 0,
        y: 0,
        width: "100%",
        height: "100%"
      };

    function rs(rr) {
      var Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return rr.attributes && (rr.attributes.fill || Lr) && (rr.attributes.fill = "black"), rr
    }
    var Ls = {
        hooks: function() {
          return {
            parseNodeAttributes: function(rr, Lr) {
              var tr = Lr.getAttribute("data-fa-mask"),
                pr = tr ? Jt(tr.split(" ").map((function(rr) {
                  return rr.trim()
                }))) : {
                  prefix: null,
                  iconName: null,
                  rest: []
                };
              return pr.prefix || (pr.prefix = it()), rr.mask = pr, rr.maskId = Lr.getAttribute("data-fa-mask-id"), rr
            }
          }
        },
        provides: function(rr) {
          rr.generateAbstractMask = function(rr) {
            var Lr, tr = rr.children,
              pr = rr.attributes,
              sr = rr.main,
              Kr = rr.mask,
              Cr = rr.maskId,
              br = rr.transform,
              Sr = sr.width,
              Rr = sr.icon,
              Nr = Kr.width,
              yr = Kr.icon,
              qr = function(rr) {
                var Lr = rr.transform,
                  tr = rr.containerWidth,
                  pr = rr.iconWidth,
                  sr = {
                    transform: "translate(".concat(tr / 2, " 256)")
                  },
                  Kr = "translate(".concat(32 * Lr.x, ", ").concat(32 * Lr.y, ") "),
                  Cr = "scale(".concat(Lr.size / 16 * (Lr.flipX ? -1 : 1), ", ").concat(Lr.size / 16 * (Lr.flipY ? -1 : 1), ") "),
                  br = "rotate(".concat(Lr.rotate, " 0 0)");
                return {
                  outer: sr,
                  inner: {
                    transform: "".concat(Kr, " ").concat(Cr, " ").concat(br)
                  },
                  path: {
                    transform: "translate(".concat(pr / 2 * -1, " -256)")
                  }
                }
              }({
                transform: br,
                containerWidth: Nr,
                iconWidth: Sr
              }),
              Br = {
                tag: "rect",
                attributes: kr(kr({}, Up), {}, {
                  fill: "white"
                })
              },
              ar = Rr.children ? {
                children: Rr.children.map(rs)
              } : {},
              er = {
                tag: "g",
                attributes: kr({}, qr.inner),
                children: [rs(kr({
                  tag: Rr.tag,
                  attributes: kr(kr({}, Rr.attributes), qr.path)
                }, ar))]
              },
              Zr = {
                tag: "g",
                attributes: kr({}, qr.outer),
                children: [er]
              },
              vr = "mask-".concat(Cr || hL()),
              wr = "clip-".concat(Cr || hL()),
              xr = {
                tag: "mask",
                attributes: kr(kr({}, Up), {}, {
                  id: vr,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse"
                }),
                children: [Br, Zr]
              },
              jr = {
                tag: "defs",
                children: [{
                  tag: "clipPath",
                  attributes: {
                    id: wr
                  },
                  children: (Lr = yr, "g" === Lr.tag ? Lr.children : [Lr])
                }, xr]
              };
            return tr.push(jr, {
              tag: "rect",
              attributes: kr({
                fill: "currentColor",
                "clip-path": "url(#".concat(wr, ")"),
                mask: "url(#".concat(vr, ")")
              }, Up)
            }), {
              children: tr,
              attributes: pr
            }
          }
        }
      },
      ts = {
        provides: function(rr) {
          var Lr = !1;
          cr.matchMedia && (Lr = cr.matchMedia("(prefers-reduced-motion: reduce)").matches), rr.missingIconAbstract = function() {
            var rr = [],
              tr = {
                fill: "currentColor"
              },
              pr = {
                attributeType: "XML",
                repeatCount: "indefinite",
                dur: "2s"
              };
            rr.push({
              tag: "path",
              attributes: kr(kr({}, tr), {}, {
                d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
              })
            });
            var sr = kr(kr({}, pr), {}, {
                attributeName: "opacity"
              }),
              Kr = {
                tag: "circle",
                attributes: kr(kr({}, tr), {}, {
                  cx: "256",
                  cy: "364",
                  r: "28"
                }),
                children: []
              };
            return Lr || Kr.children.push({
              tag: "animate",
              attributes: kr(kr({}, pr), {}, {
                attributeName: "r",
                values: "28;14;28;28;14;28;"
              })
            }, {
              tag: "animate",
              attributes: kr(kr({}, sr), {}, {
                values: "1;0;1;1;0;1;"
              })
            }), rr.push(Kr), rr.push({
              tag: "path",
              attributes: kr(kr({}, tr), {}, {
                opacity: "1",
                d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
              }),
              children: Lr ? [] : [{
                tag: "animate",
                attributes: kr(kr({}, sr), {}, {
                  values: "1;0;0;0;0;1;"
                })
              }]
            }), Lr || rr.push({
              tag: "path",
              attributes: kr(kr({}, tr), {}, {
                opacity: "0",
                d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
              }),
              children: [{
                tag: "animate",
                attributes: kr(kr({}, sr), {}, {
                  values: "0;0;1;1;0;0;"
                })
              }]
            }), {
              tag: "g",
              attributes: {
                class: "missing"
              },
              children: rr
            }
          }
        }
      };
    ! function(rr, Lr) {
      var tr = Lr.mixoutsTo;
      Ot = rr, At = {}, Object.keys(dt).forEach((function(rr) {
        -1 === It.indexOf(rr) && delete dt[rr]
      })), Ot.forEach((function(rr) {
        var Lr = rr.mixout ? rr.mixout() : {};
        if (Object.keys(Lr).forEach((function(rr) {
            "function" === typeof Lr[rr] && (tr[rr] = Lr[rr]), "object" === yr(Lr[rr]) && Object.keys(Lr[rr]).forEach((function(pr) {
              tr[rr] || (tr[rr] = {}), tr[rr][pr] = Lr[rr][pr]
            }))
          })), rr.hooks) {
          var pr = rr.hooks();
          Object.keys(pr).forEach((function(rr) {
            At[rr] || (At[rr] = []), At[rr].push(pr[rr])
          }))
        }
        rr.provides && rr.provides(dt)
      }))
    }([tt, np, Dp, Tp, Jp, Gp, {
      mixout: function() {
        return {
          dom: {
            unwatch: function() {
              xp(), Qp = !0
            }
          }
        }
      },
      hooks: function() {
        return {
          bootstrap: function() {
            cp(Xt("mutationObserverCallbacks", {}))
          },
          noAuto: function() {
            gp && gp.disconnect()
          },
          watch: function(rr) {
            var Lr = rr.observeMutationsRoot;
            Qp ? jp() : cp(Xt("mutationObserverCallbacks", {
              observeMutationsRoot: Lr
            }))
          }
        }
      }
    }, zp, Ls, ts, {
      hooks: function() {
        return {
          parseNodeAttributes: function(rr, Lr) {
            var tr = Lr.getAttribute("data-fa-symbol"),
              pr = null !== tr && ("" === tr || tr);
            return rr.symbol = pr, rr
          }
        }
      }
    }], {
      mixoutsTo: Vt
    });
    var ps = Vt.noAuto,
      ss = Vt.config,
      Ks = Vt.library,
      Cs = Vt.dom,
      bs = Vt.parse,
      ks = Vt.findIconDefinition,
      Ss = Vt.toHtml,
      Rs = Vt.icon,
      Ns = Vt.layer,
      ys = Vt.text,
      qs = Vt.counter
  },
  8050: rr => {
    rr.exports = JSON.parse('{"description":"The iconic font, CSS, and SVG framework","keywords":["font","awesome","fontawesome","icon","svg","bootstrap"],"homepage":"https://fontawesome.com","bugs":{"url":"https://github.com/FortAwesome/Font-Awesome/issues"},"author":"The Font Awesome Team (https://github.com/orgs/FortAwesome/people)","repository":{"type":"git","url":"https://github.com/FortAwesome/Font-Awesome"},"engines":{"node":">=6"},"dependencies":{"@fortawesome/fontawesome-common-types":"7.2.0"},"version":"7.2.0","name":"@fortawesome/fontawesome-svg-core","main":"index.js","module":"index.mjs","jsnext:main":"index.mjs","style":"styles.css","license":"MIT","types":"./index.d.ts","exports":{".":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","style":"./styles.css","default":"./index.js"},"./index":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./index.js":{"types":"./index.d.ts","module":"./index.mjs","import":"./index.mjs","require":"./index.js","default":"./index.js"},"./plugins":{"types":"./index.d.ts","module":"./plugins.mjs","import":"./plugins.mjs","default":"./plugins.mjs"},"./import.macro":"./import.macro.js","./import.macro.js":"./import.macro.js","./styles":"./styles.css","./styles.css":"./styles.css","./package.json":"./package.json"},"sideEffects":["./index.js","./index.mjs","./styles.css"]}')
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);