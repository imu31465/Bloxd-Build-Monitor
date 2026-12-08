export const id = 136;
export const ids = [136];
export const modules = {
  7088: (PP, JP, RP) => {
    function AP(PP) {
      return AP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, AP(PP)
    }
    Object.defineProperty(JP, "__esModule", {
      value: !0
    }), JP.default = void 0;
    var fP = gP(RP(1337)),
      sP = function(PP, JP) {
        if (!JP && PP && PP.__esModule) return PP;
        if (null === PP || "object" !== AP(PP) && "function" !== typeof PP) return {
          default: PP
        };
        var RP = IP(JP);
        if (RP && RP.has(PP)) return RP.get(PP);
        var fP = {},
          sP = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var SP in PP)
          if ("default" !== SP && Object.prototype.hasOwnProperty.call(PP, SP)) {
            var GP = sP ? Object.getOwnPropertyDescriptor(PP, SP) : null;
            GP && (GP.get || GP.set) ? Object.defineProperty(fP, SP, GP) : fP[SP] = PP[SP]
          } fP.default = PP, RP && RP.set(PP, fP);
        return fP
      }(RP(71)),
      SP = gP(RP(7046)),
      GP = gP(RP(7097)),
      lP = RP(7099),
      wP = RP(1536);

    function IP(PP) {
      if ("function" !== typeof WeakMap) return null;
      var JP = new WeakMap,
        RP = new WeakMap;
      return (IP = function(PP) {
        return PP ? RP : JP
      })(PP)
    }

    function gP(PP) {
      return PP && PP.__esModule ? PP : {
        default: PP
      }
    }

    function jP(PP, JP) {
      var RP = "undefined" !== typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
      if (!RP) {
        if (Array.isArray(PP) || (RP = function(PP, JP) {
            if (!PP) return;
            if ("string" === typeof PP) return vP(PP, JP);
            var RP = Object.prototype.toString.call(PP).slice(8, -1);
            "Object" === RP && PP.constructor && (RP = PP.constructor.name);
            if ("Map" === RP || "Set" === RP) return Array.from(PP);
            if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return vP(PP, JP)
          }(PP)) || JP && PP && "number" === typeof PP.length) {
          RP && (PP = RP);
          var AP = 0,
            fP = function() {};
          return {
            s: fP,
            n: function() {
              return AP >= PP.length ? {
                done: !0
              } : {
                done: !1,
                value: PP[AP++]
              }
            },
            e: function(PP) {
              throw PP
            },
            f: fP
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var sP, SP = !0,
        GP = !1;
      return {
        s: function() {
          RP = RP.call(PP)
        },
        n: function() {
          var PP = RP.next();
          return SP = PP.done, PP
        },
        e: function(PP) {
          GP = !0, sP = PP
        },
        f: function() {
          try {
            SP || null == RP.return || RP.return()
          } finally {
            if (GP) throw sP
          }
        }
      }
    }

    function vP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function yP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, AP.key, AP)
      }
    }

    function zP(PP, JP) {
      return zP = Object.setPrototypeOf || function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, zP(PP, JP)
    }

    function pP(PP) {
      var JP = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (PP) {
          return !1
        }
      }();
      return function() {
        var RP, fP = LP(PP);
        if (JP) {
          var sP = LP(this).constructor;
          RP = Reflect.construct(fP, arguments, sP)
        } else RP = fP.apply(this, arguments);
        return function(PP, JP) {
          if (JP && ("object" === AP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return xP(PP)
        }(this, RP)
      }
    }

    function xP(PP) {
      if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return PP
    }

    function LP(PP) {
      return LP = Object.setPrototypeOf ? Object.getPrototypeOf : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, LP(PP)
    }

    function HP(PP, JP, RP) {
      return JP in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var ZP = {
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
      nP = function(PP) {
        ! function(PP, JP) {
          if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(PP, "prototype", {
            value: Object.create(JP && JP.prototype, {
              constructor: {
                value: PP,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), JP && zP(PP, JP)
        }(SP, PP);
        var JP, RP, AP, sP = pP(SP);

        function SP(PP, JP) {
          var RP;
          return function(PP, JP) {
            if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
          }(this, SP), HP(xP(RP = sP.call(this, PP, JP)), "handleFormat", (function(PP) {
            var JP = RP.props.format;
            return JP ? JP(PP) : PP
          })), HP(xP(RP), "handleUpdate", (function() {
            if (RP.slider) {
              var PP = RP.props.orientation,
                JP = (0, lP.capitalize)(ZP.orientation[PP].dimension),
                AP = RP.slider["offset".concat(JP)],
                fP = RP.handle["offset".concat(JP)];
              RP.setState({
                limit: AP - fP,
                grab: fP / 2
              })
            }
          })), HP(xP(RP), "handleStart", (function(PP) {
            var JP = RP.props.onChangeStart;
            document.addEventListener("mousemove", RP.handleDrag), document.addEventListener("mouseup", RP.handleEnd), RP.setState({
              active: !0
            }, (function() {
              JP && JP(PP)
            }))
          })), HP(xP(RP), "handleDrag", (function(PP) {
            PP.stopPropagation();
            var JP = RP.props.onChange,
              AP = PP.target,
              fP = AP.className,
              sP = AP.classList,
              SP = AP.dataset;
            if (JP && "rangeslider__labels" !== fP) {
              var GP = RP.position(PP);
              sP && sP.contains("rangeslider__label-item") && SP.value && (GP = parseFloat(SP.value)), JP && JP(GP, PP)
            }
          })), HP(xP(RP), "handleEnd", (function(PP) {
            var JP = RP.props.onChangeComplete;
            RP.setState({
              active: !1
            }, (function() {
              JP && JP(PP)
            })), document.removeEventListener("mousemove", RP.handleDrag), document.removeEventListener("mouseup", RP.handleEnd)
          })), HP(xP(RP), "handleKeyDown", (function(PP) {
            PP.preventDefault();
            var JP, AP = PP.keyCode,
              fP = RP.props,
              sP = fP.value,
              SP = fP.min,
              GP = fP.max,
              lP = fP.step,
              wP = fP.onChange;
            switch (AP) {
              case 38:
              case 39:
                JP = sP + lP > GP ? GP : sP + lP, wP && wP(JP, PP);
                break;
              case 37:
              case 40:
                JP = sP - lP < SP ? SP : sP - lP, wP && wP(JP, PP)
            }
          })), HP(xP(RP), "getPositionFromValue", (function(PP) {
            var JP = RP.state.limit,
              AP = RP.props,
              fP = AP.min,
              sP = (PP - fP) / (AP.max - fP);
            return Math.round(sP * JP)
          })), HP(xP(RP), "getValueFromPosition", (function(PP) {
            var JP = RP.state.limit,
              AP = RP.props,
              fP = AP.orientation,
              sP = AP.min,
              SP = AP.max,
              GP = AP.step,
              wP = (0, lP.clamp)(PP, 0, JP) / (JP || 1),
              IP = GP * Math.round(wP * (SP - sP) / GP),
              gP = "horizontal" === fP ? IP + sP : SP - IP;
            return (0, lP.clamp)(gP, sP, SP)
          })), HP(xP(RP), "position", (function(PP) {
            var JP = RP.state.grab,
              AP = RP.props,
              fP = AP.orientation,
              sP = AP.reverse,
              SP = RP.slider,
              GP = ZP.orientation[fP].coordinate,
              wP = sP ? ZP.orientation[fP].reverseDirection : ZP.orientation[fP].direction,
              IP = "client".concat((0, lP.capitalize)(GP)),
              gP = PP.touches ? PP.touches[0][IP] : PP[IP],
              jP = SP.getBoundingClientRect()[wP],
              vP = sP ? jP - gP - JP : gP - jP - JP;
            return RP.getValueFromPosition(vP)
          })), HP(xP(RP), "coordinates", (function(PP) {
            var JP = RP.state,
              AP = JP.limit,
              fP = JP.grab,
              sP = RP.props.orientation,
              SP = RP.getValueFromPosition(PP),
              GP = RP.getPositionFromValue(SP),
              lP = "horizontal" === sP ? GP + fP : GP;
            return {
              fill: "horizontal" === sP ? lP : AP - lP,
              handle: lP,
              label: lP
            }
          })), HP(xP(RP), "renderLabels", (function(PP) {
            return (0, wP.jsx)("ul", {
              ref: function(PP) {
                RP.labels = PP
              },
              className: (0, fP.default)("rangeslider__labels"),
              children: PP
            })
          })), RP.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, RP
        }
        return JP = SP, (RP = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new GP.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var PP = this,
              JP = this.props,
              RP = JP.value,
              AP = JP.orientation,
              sP = JP.className,
              SP = JP.tooltip,
              GP = JP.reverse,
              lP = JP.labels,
              IP = JP.min,
              gP = JP.max,
              vP = JP.handleLabel,
              yP = this.state.active,
              zP = ZP.orientation[AP].dimension,
              pP = GP ? ZP.orientation[AP].reverseDirection : ZP.orientation[AP].direction,
              xP = this.getPositionFromValue(RP),
              LP = this.coordinates(xP),
              nP = HP({}, zP, "".concat(LP.fill, "px")),
              DP = HP({}, pP, "".concat(LP.handle, "px")),
              TP = SP && yP,
              hP = [],
              aP = Object.keys(lP);
            if (aP.length > 0) {
              var YP, iP = jP(aP = aP.sort((function(PP, JP) {
                return GP ? PP - JP : JP - PP
              })));
              try {
                for (iP.s(); !(YP = iP.n()).done;) {
                  var WP = YP.value,
                    mP = this.getPositionFromValue(WP),
                    OP = this.coordinates(mP),
                    rP = HP({}, pP, "".concat(OP.label, "px"));
                  hP.push((0, wP.jsx)("li", {
                    className: (0, fP.default)("rangeslider__label-item"),
                    "data-value": WP,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: rP,
                    children: this.props.labels[WP]
                  }, WP))
                }
              } catch (XP) {
                iP.e(XP)
              } finally {
                iP.f()
              }
            }
            return (0, wP.jsxs)("div", {
              ref: function(JP) {
                PP.slider = JP
              },
              className: (0, fP.default)("rangeslider", "rangeslider-".concat(AP), {
                "rangeslider-reverse": GP
              }, sP),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": IP,
              "aria-valuemax": gP,
              "aria-valuenow": RP,
              "aria-orientation": AP,
              children: [(0, wP.jsx)("div", {
                className: "rangeslider__fill",
                style: nP
              }), (0, wP.jsxs)("div", {
                ref: function(JP) {
                  PP.handle = JP
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: DP,
                tabIndex: 0,
                children: [TP && (0, wP.jsx)("div", {
                  ref: function(JP) {
                    PP.tooltip = JP
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, wP.jsx)("span", {
                    children: this.handleFormat(RP)
                  })
                }), (0, wP.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: vP
                })]
              }), lP && this.renderLabels(hP)]
            })
          }
        }]) && yP(JP.prototype, RP), AP && yP(JP, AP), Object.defineProperty(JP, "prototype", {
          writable: !1
        }), SP
      }(sP.Component);
    HP(nP, "propTypes", {
      min: SP.default.number,
      max: SP.default.number,
      step: SP.default.number,
      value: SP.default.number,
      orientation: SP.default.string,
      tooltip: SP.default.bool,
      reverse: SP.default.bool,
      labels: SP.default.object,
      handleLabel: SP.default.string,
      format: SP.default.func,
      onChangeStart: SP.default.func,
      onChange: SP.default.func,
      onChangeComplete: SP.default.func
    }), HP(nP, "defaultProps", {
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
    var DP = nP;
    JP.default = DP
  },
  7079: (PP, JP, RP) => {
    var AP;
    JP.d = void 0;
    var fP = ((AP = RP(7088)) && AP.__esModule ? AP : {
      default: AP
    }).default;
    JP.d = fP
  },
  7099: (PP, JP) => {
    Object.defineProperty(JP, "__esModule", {
      value: !0
    }), JP.capitalize = function(PP) {
      return PP.charAt(0).toUpperCase() + PP.substr(1)
    }, JP.clamp = function(PP, JP, RP) {
      return Math.min(Math.max(PP, JP), RP)
    }
  },
  7052: (PP, JP, RP) => {
    var AP = RP(7059);

    function fP() {}

    function sP() {}
    sP.resetWarningCache = fP, PP.exports = function() {
      function PP(PP, JP, RP, fP, sP, SP) {
        if (SP !== AP) {
          var GP = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw GP.name = "Invariant Violation", GP
        }
      }

      function JP() {
        return PP
      }
      PP.isRequired = PP;
      var RP = {
        array: PP,
        bigint: PP,
        bool: PP,
        func: PP,
        number: PP,
        object: PP,
        string: PP,
        symbol: PP,
        any: PP,
        arrayOf: JP,
        element: PP,
        elementType: PP,
        instanceOf: JP,
        node: PP,
        objectOf: JP,
        oneOf: JP,
        oneOfType: JP,
        shape: JP,
        exact: JP,
        checkPropTypes: sP,
        resetWarningCache: fP
      };
      return RP.PropTypes = RP, RP
    }
  },
  7046: (PP, JP, RP) => {
    PP.exports = RP(7052)()
  },
  7059: PP => {
    PP.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7097: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => hP
    });
    var AP = function() {
        if ("undefined" !== typeof Map) return Map;

        function PP(PP, JP) {
          var RP = -1;
          return PP.some((function(PP, AP) {
            return PP[0] === JP && (RP = AP, !0)
          })), RP
        }
        return function() {
          function JP() {
            this.__entries__ = []
          }
          return Object.defineProperty(JP.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), JP.prototype.get = function(JP) {
            var RP = PP(this.__entries__, JP),
              AP = this.__entries__[RP];
            return AP && AP[1]
          }, JP.prototype.set = function(JP, RP) {
            var AP = PP(this.__entries__, JP);
            ~AP ? this.__entries__[AP][1] = RP : this.__entries__.push([JP, RP])
          }, JP.prototype.delete = function(JP) {
            var RP = this.__entries__,
              AP = PP(RP, JP);
            ~AP && RP.splice(AP, 1)
          }, JP.prototype.has = function(JP) {
            return !!~PP(this.__entries__, JP)
          }, JP.prototype.clear = function() {
            this.__entries__.splice(0)
          }, JP.prototype.forEach = function(PP, JP) {
            void 0 === JP && (JP = null);
            for (var RP = 0, AP = this.__entries__; RP < AP.length; RP++) {
              var fP = AP[RP];
              PP.call(JP, fP[1], fP[0])
            }
          }, JP
        }()
      }(),
      fP = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      sP = "undefined" !== typeof RP.g && RP.g.Math === Math ? RP.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      SP = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(sP) : function(PP) {
        return setTimeout((function() {
          return PP(Date.now())
        }), 1e3 / 60)
      };
    var GP = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      lP = "undefined" !== typeof MutationObserver,
      wP = function() {
        function PP() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(PP, JP) {
            var RP = !1,
              AP = !1,
              fP = 0;

            function sP() {
              RP && (RP = !1, PP()), AP && lP()
            }

            function GP() {
              SP(sP)
            }

            function lP() {
              var PP = Date.now();
              if (RP) {
                if (PP - fP < 2) return;
                AP = !0
              } else RP = !0, AP = !1, setTimeout(GP, JP);
              fP = PP
            }
            return lP
          }(this.refresh.bind(this), 20)
        }
        return PP.prototype.addObserver = function(PP) {
          ~this.observers_.indexOf(PP) || this.observers_.push(PP), this.connected_ || this.connect_()
        }, PP.prototype.removeObserver = function(PP) {
          var JP = this.observers_,
            RP = JP.indexOf(PP);
          ~RP && JP.splice(RP, 1), !JP.length && this.connected_ && this.disconnect_()
        }, PP.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, PP.prototype.updateObservers_ = function() {
          var PP = this.observers_.filter((function(PP) {
            return PP.gatherActive(), PP.hasActive()
          }));
          return PP.forEach((function(PP) {
            return PP.broadcastActive()
          })), PP.length > 0
        }, PP.prototype.connect_ = function() {
          fP && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), lP ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, PP.prototype.disconnect_ = function() {
          fP && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, PP.prototype.onTransitionEnd_ = function(PP) {
          var JP = PP.propertyName,
            RP = void 0 === JP ? "" : JP;
          GP.some((function(PP) {
            return !!~RP.indexOf(PP)
          })) && this.refresh()
        }, PP.getInstance = function() {
          return this.instance_ || (this.instance_ = new PP), this.instance_
        }, PP.instance_ = null, PP
      }(),
      IP = function(PP, JP) {
        for (var RP = 0, AP = Object.keys(JP); RP < AP.length; RP++) {
          var fP = AP[RP];
          Object.defineProperty(PP, fP, {
            value: JP[fP],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return PP
      },
      gP = function(PP) {
        return PP && PP.ownerDocument && PP.ownerDocument.defaultView || sP
      },
      jP = LP(0, 0, 0, 0);

    function vP(PP) {
      return parseFloat(PP) || 0
    }

    function yP(PP) {
      for (var JP = [], RP = 1; RP < arguments.length; RP++) JP[RP - 1] = arguments[RP];
      return JP.reduce((function(JP, RP) {
        return JP + vP(PP["border-" + RP + "-width"])
      }), 0)
    }

    function zP(PP) {
      var JP = PP.clientWidth,
        RP = PP.clientHeight;
      if (!JP && !RP) return jP;
      var AP = gP(PP).getComputedStyle(PP),
        fP = function(PP) {
          for (var JP = {}, RP = 0, AP = ["top", "right", "bottom", "left"]; RP < AP.length; RP++) {
            var fP = AP[RP],
              sP = PP["padding-" + fP];
            JP[fP] = vP(sP)
          }
          return JP
        }(AP),
        sP = fP.left + fP.right,
        SP = fP.top + fP.bottom,
        GP = vP(AP.width),
        lP = vP(AP.height);
      if ("border-box" === AP.boxSizing && (Math.round(GP + sP) !== JP && (GP -= yP(AP, "left", "right") + sP), Math.round(lP + SP) !== RP && (lP -= yP(AP, "top", "bottom") + SP)), ! function(PP) {
          return PP === gP(PP).document.documentElement
        }(PP)) {
        var wP = Math.round(GP + sP) - JP,
          IP = Math.round(lP + SP) - RP;
        1 !== Math.abs(wP) && (GP -= wP), 1 !== Math.abs(IP) && (lP -= IP)
      }
      return LP(fP.left, fP.top, GP, lP)
    }
    var pP = "undefined" !== typeof SVGGraphicsElement ? function(PP) {
      return PP instanceof gP(PP).SVGGraphicsElement
    } : function(PP) {
      return PP instanceof gP(PP).SVGElement && "function" === typeof PP.getBBox
    };

    function xP(PP) {
      return fP ? pP(PP) ? function(PP) {
        var JP = PP.getBBox();
        return LP(0, 0, JP.width, JP.height)
      }(PP) : zP(PP) : jP
    }

    function LP(PP, JP, RP, AP) {
      return {
        x: PP,
        y: JP,
        width: RP,
        height: AP
      }
    }
    var HP = function() {
        function PP(PP) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = LP(0, 0, 0, 0), this.target = PP
        }
        return PP.prototype.isActive = function() {
          var PP = xP(this.target);
          return this.contentRect_ = PP, PP.width !== this.broadcastWidth || PP.height !== this.broadcastHeight
        }, PP.prototype.broadcastRect = function() {
          var PP = this.contentRect_;
          return this.broadcastWidth = PP.width, this.broadcastHeight = PP.height, PP
        }, PP
      }(),
      ZP = function(PP, JP) {
        var RP = function(PP) {
          var JP = PP.x,
            RP = PP.y,
            AP = PP.width,
            fP = PP.height,
            sP = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            SP = Object.create(sP.prototype);
          return IP(SP, {
            x: JP,
            y: RP,
            width: AP,
            height: fP,
            top: RP,
            right: JP + AP,
            bottom: fP + RP,
            left: JP
          }), SP
        }(JP);
        IP(this, {
          target: PP,
          contentRect: RP
        })
      },
      nP = function() {
        function PP(PP, JP, RP) {
          if (this.activeObservations_ = [], this.observations_ = new AP, "function" !== typeof PP) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = PP, this.controller_ = JP, this.callbackCtx_ = RP
        }
        return PP.prototype.observe = function(PP) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(PP instanceof gP(PP).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var JP = this.observations_;
            JP.has(PP) || (JP.set(PP, new HP(PP)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, PP.prototype.unobserve = function(PP) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(PP instanceof gP(PP).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var JP = this.observations_;
            JP.has(PP) && (JP.delete(PP), JP.size || this.controller_.removeObserver(this))
          }
        }, PP.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, PP.prototype.gatherActive = function() {
          var PP = this;
          this.clearActive(), this.observations_.forEach((function(JP) {
            JP.isActive() && PP.activeObservations_.push(JP)
          }))
        }, PP.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var PP = this.callbackCtx_,
              JP = this.activeObservations_.map((function(PP) {
                return new ZP(PP.target, PP.broadcastRect())
              }));
            this.callback_.call(PP, JP, PP), this.clearActive()
          }
        }, PP.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, PP.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, PP
      }(),
      DP = "undefined" !== typeof WeakMap ? new WeakMap : new AP,
      TP = function PP(JP) {
        if (!(this instanceof PP)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var RP = wP.getInstance(),
          AP = new nP(JP, RP, this);
        DP.set(this, AP)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(PP) {
      TP.prototype[PP] = function() {
        var JP;
        return (JP = DP.get(this))[PP].apply(JP, arguments)
      }
    }));
    const hP = "undefined" !== typeof sP.ResizeObserver ? sP.ResizeObserver : TP
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);