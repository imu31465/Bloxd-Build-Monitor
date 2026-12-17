export const id = 161;
export const ids = [161];
export const modules = {
  10133: (OO, DO, MO) => {
    function TO(OO) {
      return TO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, TO(OO)
    }
    Object.defineProperty(DO, "__esModule", {
      value: !0
    }), DO.default = void 0;
    var SO = LO(MO(1348)),
      HO = function(OO, DO) {
        if (!DO && OO && OO.__esModule) return OO;
        if (null === OO || "object" !== TO(OO) && "function" !== typeof OO) return {
          default: OO
        };
        var MO = QO(DO);
        if (MO && MO.has(OO)) return MO.get(OO);
        var SO = {},
          HO = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var IO in OO)
          if ("default" !== IO && Object.prototype.hasOwnProperty.call(OO, IO)) {
            var uO = HO ? Object.getOwnPropertyDescriptor(OO, IO) : null;
            uO && (uO.get || uO.set) ? Object.defineProperty(SO, IO, uO) : SO[IO] = OO[IO]
          } SO.default = OO, MO && MO.set(OO, SO);
        return SO
      }(MO(63)),
      IO = LO(MO(7908)),
      uO = LO(MO(10142)),
      kO = MO(10145),
      aO = MO(1386);

    function QO(OO) {
      if ("function" !== typeof WeakMap) return null;
      var DO = new WeakMap,
        MO = new WeakMap;
      return (QO = function(OO) {
        return OO ? MO : DO
      })(OO)
    }

    function LO(OO) {
      return OO && OO.__esModule ? OO : {
        default: OO
      }
    }

    function gO(OO, DO) {
      var MO = "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
      if (!MO) {
        if (Array.isArray(OO) || (MO = function(OO, DO) {
            if (!OO) return;
            if ("string" === typeof OO) return zO(OO, DO);
            var MO = Object.prototype.toString.call(OO).slice(8, -1);
            "Object" === MO && OO.constructor && (MO = OO.constructor.name);
            if ("Map" === MO || "Set" === MO) return Array.from(OO);
            if ("Arguments" === MO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(MO)) return zO(OO, DO)
          }(OO)) || DO && OO && "number" === typeof OO.length) {
          MO && (OO = MO);
          var TO = 0,
            SO = function() {};
          return {
            s: SO,
            n: function() {
              return TO >= OO.length ? {
                done: !0
              } : {
                done: !1,
                value: OO[TO++]
              }
            },
            e: function(OO) {
              throw OO
            },
            f: SO
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var HO, IO = !0,
        uO = !1;
      return {
        s: function() {
          MO = MO.call(OO)
        },
        n: function() {
          var OO = MO.next();
          return IO = OO.done, OO
        },
        e: function(OO) {
          uO = !0, HO = OO
        },
        f: function() {
          try {
            IO || null == MO.return || MO.return()
          } finally {
            if (uO) throw HO
          }
        }
      }
    }

    function zO(OO, DO) {
      (null == DO || DO > OO.length) && (DO = OO.length);
      for (var MO = 0, TO = new Array(DO); MO < DO; MO++) TO[MO] = OO[MO];
      return TO
    }

    function EO(OO, DO) {
      for (var MO = 0; MO < DO.length; MO++) {
        var TO = DO[MO];
        TO.enumerable = TO.enumerable || !1, TO.configurable = !0, "value" in TO && (TO.writable = !0), Object.defineProperty(OO, TO.key, TO)
      }
    }

    function PO(OO, DO) {
      return PO = Object.setPrototypeOf || function(OO, DO) {
        return OO.__proto__ = DO, OO
      }, PO(OO, DO)
    }

    function xO(OO) {
      var DO = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (OO) {
          return !1
        }
      }();
      return function() {
        var MO, SO = pO(OO);
        if (DO) {
          var HO = pO(this).constructor;
          MO = Reflect.construct(SO, arguments, HO)
        } else MO = SO.apply(this, arguments);
        return function(OO, DO) {
          if (DO && ("object" === TO(DO) || "function" === typeof DO)) return DO;
          if (void 0 !== DO) throw new TypeError("Derived constructors may only return object or undefined");
          return XO(OO)
        }(this, MO)
      }
    }

    function XO(OO) {
      if (void 0 === OO) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return OO
    }

    function pO(OO) {
      return pO = Object.setPrototypeOf ? Object.getPrototypeOf : function(OO) {
        return OO.__proto__ || Object.getPrototypeOf(OO)
      }, pO(OO)
    }

    function wO(OO, DO, MO) {
      return DO in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }
    var CO = {
        orientation: {
          horizontal: {
            dimension: "width",
            direction: "left",
            reverseDirection: "right",
            coordinate: "x"
          },
          vertical: {
            dimension: "height",
            direction: "top",
            reverseDirection: "bottom",
            coordinate: "y"
          }
        }
      },
      ZO = function(OO) {
        ! function(OO, DO) {
          if ("function" !== typeof DO && null !== DO) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(OO, "prototype", {
            value: Object.create(DO && DO.prototype, {
              constructor: {
                value: OO,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), DO && PO(OO, DO)
        }(IO, OO);
        var DO, MO, TO, HO = xO(IO);

        function IO(OO, DO) {
          var MO;
          return function(OO, DO) {
            if (!(OO instanceof DO)) throw new TypeError("Cannot call a class as a function")
          }(this, IO), wO(XO(MO = HO.call(this, OO, DO)), "handleFormat", (function(OO) {
            var DO = MO.props.format;
            return DO ? DO(OO) : OO
          })), wO(XO(MO), "handleUpdate", (function() {
            if (MO.slider) {
              var OO = MO.props.orientation,
                DO = (0, kO.capitalize)(CO.orientation[OO].dimension),
                TO = MO.slider["offset".concat(DO)],
                SO = MO.handle["offset".concat(DO)];
              MO.setState({
                limit: TO - SO,
                grab: SO / 2
              })
            }
          })), wO(XO(MO), "handleStart", (function(OO) {
            var DO = MO.props.onChangeStart;
            document.addEventListener("mousemove", MO.handleDrag), document.addEventListener("mouseup", MO.handleEnd), MO.setState({
              active: !0
            }, (function() {
              DO && DO(OO)
            }))
          })), wO(XO(MO), "handleDrag", (function(OO) {
            OO.stopPropagation();
            var DO = MO.props.onChange,
              TO = OO.target,
              SO = TO.className,
              HO = TO.classList,
              IO = TO.dataset;
            if (DO && "rangeslider__labels" !== SO) {
              var uO = MO.position(OO);
              HO && HO.contains("rangeslider__label-item") && IO.value && (uO = parseFloat(IO.value)), DO && DO(uO, OO)
            }
          })), wO(XO(MO), "handleEnd", (function(OO) {
            var DO = MO.props.onChangeComplete;
            MO.setState({
              active: !1
            }, (function() {
              DO && DO(OO)
            })), document.removeEventListener("mousemove", MO.handleDrag), document.removeEventListener("mouseup", MO.handleEnd)
          })), wO(XO(MO), "handleKeyDown", (function(OO) {
            OO.preventDefault();
            var DO, TO = OO.keyCode,
              SO = MO.props,
              HO = SO.value,
              IO = SO.min,
              uO = SO.max,
              kO = SO.step,
              aO = SO.onChange;
            switch (TO) {
              case 38:
              case 39:
                DO = HO + kO > uO ? uO : HO + kO, aO && aO(DO, OO);
                break;
              case 37:
              case 40:
                DO = HO - kO < IO ? IO : HO - kO, aO && aO(DO, OO)
            }
          })), wO(XO(MO), "getPositionFromValue", (function(OO) {
            var DO = MO.state.limit,
              TO = MO.props,
              SO = TO.min,
              HO = (OO - SO) / (TO.max - SO);
            return Math.round(HO * DO)
          })), wO(XO(MO), "getValueFromPosition", (function(OO) {
            var DO = MO.state.limit,
              TO = MO.props,
              SO = TO.orientation,
              HO = TO.min,
              IO = TO.max,
              uO = TO.step,
              aO = (0, kO.clamp)(OO, 0, DO) / (DO || 1),
              QO = uO * Math.round(aO * (IO - HO) / uO),
              LO = "horizontal" === SO ? QO + HO : IO - QO;
            return (0, kO.clamp)(LO, HO, IO)
          })), wO(XO(MO), "position", (function(OO) {
            var DO = MO.state.grab,
              TO = MO.props,
              SO = TO.orientation,
              HO = TO.reverse,
              IO = MO.slider,
              uO = CO.orientation[SO].coordinate,
              aO = HO ? CO.orientation[SO].reverseDirection : CO.orientation[SO].direction,
              QO = "client".concat((0, kO.capitalize)(uO)),
              LO = OO.touches ? OO.touches[0][QO] : OO[QO],
              gO = IO.getBoundingClientRect()[aO],
              zO = HO ? gO - LO - DO : LO - gO - DO;
            return MO.getValueFromPosition(zO)
          })), wO(XO(MO), "coordinates", (function(OO) {
            var DO = MO.state,
              TO = DO.limit,
              SO = DO.grab,
              HO = MO.props.orientation,
              IO = MO.getValueFromPosition(OO),
              uO = MO.getPositionFromValue(IO),
              kO = "horizontal" === HO ? uO + SO : uO;
            return {
              fill: "horizontal" === HO ? kO : TO - kO,
              handle: kO,
              label: kO
            }
          })), wO(XO(MO), "renderLabels", (function(OO) {
            return (0, aO.jsx)("ul", {
              ref: function(OO) {
                MO.labels = OO
              },
              className: (0, SO.default)("rangeslider__labels"),
              children: OO
            })
          })), MO.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, MO
        }
        return DO = IO, (MO = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new uO.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var OO = this,
              DO = this.props,
              MO = DO.value,
              TO = DO.orientation,
              HO = DO.className,
              IO = DO.tooltip,
              uO = DO.reverse,
              kO = DO.labels,
              QO = DO.min,
              LO = DO.max,
              zO = DO.handleLabel,
              EO = this.state.active,
              PO = CO.orientation[TO].dimension,
              xO = uO ? CO.orientation[TO].reverseDirection : CO.orientation[TO].direction,
              XO = this.getPositionFromValue(MO),
              pO = this.coordinates(XO),
              ZO = wO({}, PO, "".concat(pO.fill, "px")),
              KO = wO({}, xO, "".concat(pO.handle, "px")),
              UO = IO && EO,
              sO = [],
              AO = Object.keys(kO);
            if (AO.length > 0) {
              var RO, jO = gO(AO = AO.sort((function(OO, DO) {
                return uO ? OO - DO : DO - OO
              })));
              try {
                for (jO.s(); !(RO = jO.n()).done;) {
                  var eO = RO.value,
                    yO = this.getPositionFromValue(eO),
                    iO = this.coordinates(yO),
                    YO = wO({}, xO, "".concat(iO.label, "px"));
                  sO.push((0, aO.jsx)("li", {
                    className: (0, SO.default)("rangeslider__label-item"),
                    "data-value": eO,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: YO,
                    children: this.props.labels[eO]
                  }, eO))
                }
              } catch (WO) {
                jO.e(WO)
              } finally {
                jO.f()
              }
            }
            return (0, aO.jsxs)("div", {
              ref: function(DO) {
                OO.slider = DO
              },
              className: (0, SO.default)("rangeslider", "rangeslider-".concat(TO), {
                "rangeslider-reverse": uO
              }, HO),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": QO,
              "aria-valuemax": LO,
              "aria-valuenow": MO,
              "aria-orientation": TO,
              children: [(0, aO.jsx)("div", {
                className: "rangeslider__fill",
                style: ZO
              }), (0, aO.jsxs)("div", {
                ref: function(DO) {
                  OO.handle = DO
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: KO,
                tabIndex: 0,
                children: [UO && (0, aO.jsx)("div", {
                  ref: function(DO) {
                    OO.tooltip = DO
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, aO.jsx)("span", {
                    children: this.handleFormat(MO)
                  })
                }), (0, aO.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: zO
                })]
              }), kO && this.renderLabels(sO)]
            })
          }
        }]) && EO(DO.prototype, MO), TO && EO(DO, TO), Object.defineProperty(DO, "prototype", {
          writable: !1
        }), IO
      }(HO.Component);
    wO(ZO, "propTypes", {
      min: IO.default.number,
      max: IO.default.number,
      step: IO.default.number,
      value: IO.default.number,
      orientation: IO.default.string,
      tooltip: IO.default.bool,
      reverse: IO.default.bool,
      labels: IO.default.object,
      handleLabel: IO.default.string,
      format: IO.default.func,
      onChangeStart: IO.default.func,
      onChange: IO.default.func,
      onChangeComplete: IO.default.func
    }), wO(ZO, "defaultProps", {
      min: 0,
      max: 100,
      step: 1,
      value: 0,
      orientation: "horizontal",
      tooltip: !0,
      reverse: !1,
      labels: {},
      handleLabel: ""
    });
    var KO = ZO;
    DO.default = KO
  },
  10128: (OO, DO, MO) => {
    var TO;
    DO.e = void 0;
    var SO = ((TO = MO(10133)) && TO.__esModule ? TO : {
      default: TO
    }).default;
    DO.e = SO
  },
  10145: (OO, DO) => {
    Object.defineProperty(DO, "__esModule", {
      value: !0
    }), DO.capitalize = function(OO) {
      return OO.charAt(0).toUpperCase() + OO.substr(1)
    }, DO.clamp = function(OO, DO, MO) {
      return Math.min(Math.max(OO, DO), MO)
    }
  },
  7911: (OO, DO, MO) => {
    var TO = MO(7919);

    function SO() {}

    function HO() {}
    HO.resetWarningCache = SO, OO.exports = function() {
      function OO(OO, DO, MO, SO, HO, IO) {
        if (IO !== TO) {
          var uO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw uO.name = "Invariant Violation", uO
        }
      }

      function DO() {
        return OO
      }
      OO.isRequired = OO;
      var MO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: DO,
        element: OO,
        elementType: OO,
        instanceOf: DO,
        node: OO,
        objectOf: DO,
        oneOf: DO,
        oneOfType: DO,
        shape: DO,
        exact: DO,
        checkPropTypes: HO,
        resetWarningCache: SO
      };
      return MO.PropTypes = MO, MO
    }
  },
  7908: (OO, DO, MO) => {
    OO.exports = MO(7911)()
  },
  7919: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10142: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => sO
    });
    var TO = function() {
        if ("undefined" !== typeof Map) return Map;

        function OO(OO, DO) {
          var MO = -1;
          return OO.some((function(OO, TO) {
            return OO[0] === DO && (MO = TO, !0)
          })), MO
        }
        return function() {
          function DO() {
            this.__entries__ = []
          }
          return Object.defineProperty(DO.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), DO.prototype.get = function(DO) {
            var MO = OO(this.__entries__, DO),
              TO = this.__entries__[MO];
            return TO && TO[1]
          }, DO.prototype.set = function(DO, MO) {
            var TO = OO(this.__entries__, DO);
            ~TO ? this.__entries__[TO][1] = MO : this.__entries__.push([DO, MO])
          }, DO.prototype.delete = function(DO) {
            var MO = this.__entries__,
              TO = OO(MO, DO);
            ~TO && MO.splice(TO, 1)
          }, DO.prototype.has = function(DO) {
            return !!~OO(this.__entries__, DO)
          }, DO.prototype.clear = function() {
            this.__entries__.splice(0)
          }, DO.prototype.forEach = function(OO, DO) {
            void 0 === DO && (DO = null);
            for (var MO = 0, TO = this.__entries__; MO < TO.length; MO++) {
              var SO = TO[MO];
              OO.call(DO, SO[1], SO[0])
            }
          }, DO
        }()
      }(),
      SO = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      HO = "undefined" !== typeof MO.g && MO.g.Math === Math ? MO.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      IO = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(HO) : function(OO) {
        return setTimeout((function() {
          return OO(Date.now())
        }), 1e3 / 60)
      };
    var uO = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      kO = "undefined" !== typeof MutationObserver,
      aO = function() {
        function OO() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(OO, DO) {
            var MO = !1,
              TO = !1,
              SO = 0;

            function HO() {
              MO && (MO = !1, OO()), TO && kO()
            }

            function uO() {
              IO(HO)
            }

            function kO() {
              var OO = Date.now();
              if (MO) {
                if (OO - SO < 2) return;
                TO = !0
              } else MO = !0, TO = !1, setTimeout(uO, DO);
              SO = OO
            }
            return kO
          }(this.refresh.bind(this), 20)
        }
        return OO.prototype.addObserver = function(OO) {
          ~this.observers_.indexOf(OO) || this.observers_.push(OO), this.connected_ || this.connect_()
        }, OO.prototype.removeObserver = function(OO) {
          var DO = this.observers_,
            MO = DO.indexOf(OO);
          ~MO && DO.splice(MO, 1), !DO.length && this.connected_ && this.disconnect_()
        }, OO.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, OO.prototype.updateObservers_ = function() {
          var OO = this.observers_.filter((function(OO) {
            return OO.gatherActive(), OO.hasActive()
          }));
          return OO.forEach((function(OO) {
            return OO.broadcastActive()
          })), OO.length > 0
        }, OO.prototype.connect_ = function() {
          SO && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), kO ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, OO.prototype.disconnect_ = function() {
          SO && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, OO.prototype.onTransitionEnd_ = function(OO) {
          var DO = OO.propertyName,
            MO = void 0 === DO ? "" : DO;
          uO.some((function(OO) {
            return !!~MO.indexOf(OO)
          })) && this.refresh()
        }, OO.getInstance = function() {
          return this.instance_ || (this.instance_ = new OO), this.instance_
        }, OO.instance_ = null, OO
      }(),
      QO = function(OO, DO) {
        for (var MO = 0, TO = Object.keys(DO); MO < TO.length; MO++) {
          var SO = TO[MO];
          Object.defineProperty(OO, SO, {
            value: DO[SO],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return OO
      },
      LO = function(OO) {
        return OO && OO.ownerDocument && OO.ownerDocument.defaultView || HO
      },
      gO = pO(0, 0, 0, 0);

    function zO(OO) {
      return parseFloat(OO) || 0
    }

    function EO(OO) {
      for (var DO = [], MO = 1; MO < arguments.length; MO++) DO[MO - 1] = arguments[MO];
      return DO.reduce((function(DO, MO) {
        return DO + zO(OO["border-" + MO + "-width"])
      }), 0)
    }

    function PO(OO) {
      var DO = OO.clientWidth,
        MO = OO.clientHeight;
      if (!DO && !MO) return gO;
      var TO = LO(OO).getComputedStyle(OO),
        SO = function(OO) {
          for (var DO = {}, MO = 0, TO = ["top", "right", "bottom", "left"]; MO < TO.length; MO++) {
            var SO = TO[MO],
              HO = OO["padding-" + SO];
            DO[SO] = zO(HO)
          }
          return DO
        }(TO),
        HO = SO.left + SO.right,
        IO = SO.top + SO.bottom,
        uO = zO(TO.width),
        kO = zO(TO.height);
      if ("border-box" === TO.boxSizing && (Math.round(uO + HO) !== DO && (uO -= EO(TO, "left", "right") + HO), Math.round(kO + IO) !== MO && (kO -= EO(TO, "top", "bottom") + IO)), ! function(OO) {
          return OO === LO(OO).document.documentElement
        }(OO)) {
        var aO = Math.round(uO + HO) - DO,
          QO = Math.round(kO + IO) - MO;
        1 !== Math.abs(aO) && (uO -= aO), 1 !== Math.abs(QO) && (kO -= QO)
      }
      return pO(SO.left, SO.top, uO, kO)
    }
    var xO = "undefined" !== typeof SVGGraphicsElement ? function(OO) {
      return OO instanceof LO(OO).SVGGraphicsElement
    } : function(OO) {
      return OO instanceof LO(OO).SVGElement && "function" === typeof OO.getBBox
    };

    function XO(OO) {
      return SO ? xO(OO) ? function(OO) {
        var DO = OO.getBBox();
        return pO(0, 0, DO.width, DO.height)
      }(OO) : PO(OO) : gO
    }

    function pO(OO, DO, MO, TO) {
      return {
        x: OO,
        y: DO,
        width: MO,
        height: TO
      }
    }
    var wO = function() {
        function OO(OO) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = pO(0, 0, 0, 0), this.target = OO
        }
        return OO.prototype.isActive = function() {
          var OO = XO(this.target);
          return this.contentRect_ = OO, OO.width !== this.broadcastWidth || OO.height !== this.broadcastHeight
        }, OO.prototype.broadcastRect = function() {
          var OO = this.contentRect_;
          return this.broadcastWidth = OO.width, this.broadcastHeight = OO.height, OO
        }, OO
      }(),
      CO = function(OO, DO) {
        var MO = function(OO) {
          var DO = OO.x,
            MO = OO.y,
            TO = OO.width,
            SO = OO.height,
            HO = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            IO = Object.create(HO.prototype);
          return QO(IO, {
            x: DO,
            y: MO,
            width: TO,
            height: SO,
            top: MO,
            right: DO + TO,
            bottom: SO + MO,
            left: DO
          }), IO
        }(DO);
        QO(this, {
          target: OO,
          contentRect: MO
        })
      },
      ZO = function() {
        function OO(OO, DO, MO) {
          if (this.activeObservations_ = [], this.observations_ = new TO, "function" !== typeof OO) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = OO, this.controller_ = DO, this.callbackCtx_ = MO
        }
        return OO.prototype.observe = function(OO) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(OO instanceof LO(OO).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var DO = this.observations_;
            DO.has(OO) || (DO.set(OO, new wO(OO)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, OO.prototype.unobserve = function(OO) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(OO instanceof LO(OO).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var DO = this.observations_;
            DO.has(OO) && (DO.delete(OO), DO.size || this.controller_.removeObserver(this))
          }
        }, OO.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, OO.prototype.gatherActive = function() {
          var OO = this;
          this.clearActive(), this.observations_.forEach((function(DO) {
            DO.isActive() && OO.activeObservations_.push(DO)
          }))
        }, OO.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var OO = this.callbackCtx_,
              DO = this.activeObservations_.map((function(OO) {
                return new CO(OO.target, OO.broadcastRect())
              }));
            this.callback_.call(OO, DO, OO), this.clearActive()
          }
        }, OO.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, OO.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, OO
      }(),
      KO = "undefined" !== typeof WeakMap ? new WeakMap : new TO,
      UO = function OO(DO) {
        if (!(this instanceof OO)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var MO = aO.getInstance(),
          TO = new ZO(DO, MO, this);
        KO.set(this, TO)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(OO) {
      UO.prototype[OO] = function() {
        var DO;
        return (DO = KO.get(this))[OO].apply(DO, arguments)
      }
    }));
    const sO = "undefined" !== typeof HO.ResizeObserver ? HO.ResizeObserver : UO
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);