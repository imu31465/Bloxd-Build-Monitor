export const id = 124;
export const ids = [124];
export const modules = {
  6162: (CC, DC, lC) => {
    function oC(CC) {
      return oC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, oC(CC)
    }
    Object.defineProperty(DC, "__esModule", {
      value: !0
    }), DC.default = void 0;
    var aC = cC(lC(1214)),
      PC = function(CC, DC) {
        if (!DC && CC && CC.__esModule) return CC;
        if (null === CC || "object" !== oC(CC) && "function" !== typeof CC) return {
          default: CC
        };
        var lC = bC(DC);
        if (lC && lC.has(CC)) return lC.get(CC);
        var aC = {},
          PC = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var AC in CC)
          if ("default" !== AC && Object.prototype.hasOwnProperty.call(CC, AC)) {
            var KC = PC ? Object.getOwnPropertyDescriptor(CC, AC) : null;
            KC && (KC.get || KC.set) ? Object.defineProperty(aC, AC, KC) : aC[AC] = CC[AC]
          } aC.default = CC, lC && lC.set(CC, aC);
        return aC
      }(lC(81)),
      AC = cC(lC(6128)),
      KC = cC(lC(6164)),
      LC = lC(6170),
      vC = lC(1431);

    function bC(CC) {
      if ("function" !== typeof WeakMap) return null;
      var DC = new WeakMap,
        lC = new WeakMap;
      return (bC = function(CC) {
        return CC ? lC : DC
      })(CC)
    }

    function cC(CC) {
      return CC && CC.__esModule ? CC : {
        default: CC
      }
    }

    function hC(CC, DC) {
      var lC = "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
      if (!lC) {
        if (Array.isArray(CC) || (lC = function(CC, DC) {
            if (!CC) return;
            if ("string" === typeof CC) return kC(CC, DC);
            var lC = Object.prototype.toString.call(CC).slice(8, -1);
            "Object" === lC && CC.constructor && (lC = CC.constructor.name);
            if ("Map" === lC || "Set" === lC) return Array.from(CC);
            if ("Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC)) return kC(CC, DC)
          }(CC)) || DC && CC && "number" === typeof CC.length) {
          lC && (CC = lC);
          var oC = 0,
            aC = function() {};
          return {
            s: aC,
            n: function() {
              return oC >= CC.length ? {
                done: !0
              } : {
                done: !1,
                value: CC[oC++]
              }
            },
            e: function(CC) {
              throw CC
            },
            f: aC
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var PC, AC = !0,
        KC = !1;
      return {
        s: function() {
          lC = lC.call(CC)
        },
        n: function() {
          var CC = lC.next();
          return AC = CC.done, CC
        },
        e: function(CC) {
          KC = !0, PC = CC
        },
        f: function() {
          try {
            AC || null == lC.return || lC.return()
          } finally {
            if (KC) throw PC
          }
        }
      }
    }

    function kC(CC, DC) {
      (null == DC || DC > CC.length) && (DC = CC.length);
      for (var lC = 0, oC = new Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
      return oC
    }

    function QC(CC, DC) {
      for (var lC = 0; lC < DC.length; lC++) {
        var oC = DC[lC];
        oC.enumerable = oC.enumerable || !1, oC.configurable = !0, "value" in oC && (oC.writable = !0), Object.defineProperty(CC, oC.key, oC)
      }
    }

    function rC(CC, DC) {
      return rC = Object.setPrototypeOf || function(CC, DC) {
        return CC.__proto__ = DC, CC
      }, rC(CC, DC)
    }

    function yC(CC) {
      var DC = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (CC) {
          return !1
        }
      }();
      return function() {
        var lC, aC = XC(CC);
        if (DC) {
          var PC = XC(this).constructor;
          lC = Reflect.construct(aC, arguments, PC)
        } else lC = aC.apply(this, arguments);
        return function(CC, DC) {
          if (DC && ("object" === oC(DC) || "function" === typeof DC)) return DC;
          if (void 0 !== DC) throw new TypeError("Derived constructors may only return object or undefined");
          return iC(CC)
        }(this, lC)
      }
    }

    function iC(CC) {
      if (void 0 === CC) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return CC
    }

    function XC(CC) {
      return XC = Object.setPrototypeOf ? Object.getPrototypeOf : function(CC) {
        return CC.__proto__ || Object.getPrototypeOf(CC)
      }, XC(CC)
    }

    function RC(CC, DC, lC) {
      return DC in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }
    var EC = {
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
      xC = function(CC) {
        ! function(CC, DC) {
          if ("function" !== typeof DC && null !== DC) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(CC, "prototype", {
            value: Object.create(DC && DC.prototype, {
              constructor: {
                value: CC,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), DC && rC(CC, DC)
        }(AC, CC);
        var DC, lC, oC, PC = yC(AC);

        function AC(CC, DC) {
          var lC;
          return function(CC, DC) {
            if (!(CC instanceof DC)) throw new TypeError("Cannot call a class as a function")
          }(this, AC), RC(iC(lC = PC.call(this, CC, DC)), "handleFormat", (function(CC) {
            var DC = lC.props.format;
            return DC ? DC(CC) : CC
          })), RC(iC(lC), "handleUpdate", (function() {
            if (lC.slider) {
              var CC = lC.props.orientation,
                DC = (0, LC.capitalize)(EC.orientation[CC].dimension),
                oC = lC.slider["offset".concat(DC)],
                aC = lC.handle["offset".concat(DC)];
              lC.setState({
                limit: oC - aC,
                grab: aC / 2
              })
            }
          })), RC(iC(lC), "handleStart", (function(CC) {
            var DC = lC.props.onChangeStart;
            document.addEventListener("mousemove", lC.handleDrag), document.addEventListener("mouseup", lC.handleEnd), lC.setState({
              active: !0
            }, (function() {
              DC && DC(CC)
            }))
          })), RC(iC(lC), "handleDrag", (function(CC) {
            CC.stopPropagation();
            var DC = lC.props.onChange,
              oC = CC.target,
              aC = oC.className,
              PC = oC.classList,
              AC = oC.dataset;
            if (DC && "rangeslider__labels" !== aC) {
              var KC = lC.position(CC);
              PC && PC.contains("rangeslider__label-item") && AC.value && (KC = parseFloat(AC.value)), DC && DC(KC, CC)
            }
          })), RC(iC(lC), "handleEnd", (function(CC) {
            var DC = lC.props.onChangeComplete;
            lC.setState({
              active: !1
            }, (function() {
              DC && DC(CC)
            })), document.removeEventListener("mousemove", lC.handleDrag), document.removeEventListener("mouseup", lC.handleEnd)
          })), RC(iC(lC), "handleKeyDown", (function(CC) {
            CC.preventDefault();
            var DC, oC = CC.keyCode,
              aC = lC.props,
              PC = aC.value,
              AC = aC.min,
              KC = aC.max,
              LC = aC.step,
              vC = aC.onChange;
            switch (oC) {
              case 38:
              case 39:
                DC = PC + LC > KC ? KC : PC + LC, vC && vC(DC, CC);
                break;
              case 37:
              case 40:
                DC = PC - LC < AC ? AC : PC - LC, vC && vC(DC, CC)
            }
          })), RC(iC(lC), "getPositionFromValue", (function(CC) {
            var DC = lC.state.limit,
              oC = lC.props,
              aC = oC.min,
              PC = (CC - aC) / (oC.max - aC);
            return Math.round(PC * DC)
          })), RC(iC(lC), "getValueFromPosition", (function(CC) {
            var DC = lC.state.limit,
              oC = lC.props,
              aC = oC.orientation,
              PC = oC.min,
              AC = oC.max,
              KC = oC.step,
              vC = (0, LC.clamp)(CC, 0, DC) / (DC || 1),
              bC = KC * Math.round(vC * (AC - PC) / KC),
              cC = "horizontal" === aC ? bC + PC : AC - bC;
            return (0, LC.clamp)(cC, PC, AC)
          })), RC(iC(lC), "position", (function(CC) {
            var DC = lC.state.grab,
              oC = lC.props,
              aC = oC.orientation,
              PC = oC.reverse,
              AC = lC.slider,
              KC = EC.orientation[aC].coordinate,
              vC = PC ? EC.orientation[aC].reverseDirection : EC.orientation[aC].direction,
              bC = "client".concat((0, LC.capitalize)(KC)),
              cC = CC.touches ? CC.touches[0][bC] : CC[bC],
              hC = AC.getBoundingClientRect()[vC],
              kC = PC ? hC - cC - DC : cC - hC - DC;
            return lC.getValueFromPosition(kC)
          })), RC(iC(lC), "coordinates", (function(CC) {
            var DC = lC.state,
              oC = DC.limit,
              aC = DC.grab,
              PC = lC.props.orientation,
              AC = lC.getValueFromPosition(CC),
              KC = lC.getPositionFromValue(AC),
              LC = "horizontal" === PC ? KC + aC : KC;
            return {
              fill: "horizontal" === PC ? LC : oC - LC,
              handle: LC,
              label: LC
            }
          })), RC(iC(lC), "renderLabels", (function(CC) {
            return (0, vC.jsx)("ul", {
              ref: function(CC) {
                lC.labels = CC
              },
              className: (0, aC.default)("rangeslider__labels"),
              children: CC
            })
          })), lC.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, lC
        }
        return DC = AC, (lC = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new KC.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var CC = this,
              DC = this.props,
              lC = DC.value,
              oC = DC.orientation,
              PC = DC.className,
              AC = DC.tooltip,
              KC = DC.reverse,
              LC = DC.labels,
              bC = DC.min,
              cC = DC.max,
              kC = DC.handleLabel,
              QC = this.state.active,
              rC = EC.orientation[oC].dimension,
              yC = KC ? EC.orientation[oC].reverseDirection : EC.orientation[oC].direction,
              iC = this.getPositionFromValue(lC),
              XC = this.coordinates(iC),
              xC = RC({}, rC, "".concat(XC.fill, "px")),
              nC = RC({}, yC, "".concat(XC.handle, "px")),
              wC = AC && QC,
              uC = [],
              jC = Object.keys(LC);
            if (jC.length > 0) {
              var SC, BC = hC(jC = jC.sort((function(CC, DC) {
                return KC ? CC - DC : DC - CC
              })));
              try {
                for (BC.s(); !(SC = BC.n()).done;) {
                  var sC = SC.value,
                    ZC = this.getPositionFromValue(sC),
                    UC = this.coordinates(ZC),
                    TC = RC({}, yC, "".concat(UC.label, "px"));
                  uC.push((0, vC.jsx)("li", {
                    className: (0, aC.default)("rangeslider__label-item"),
                    "data-value": sC,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: TC,
                    children: this.props.labels[sC]
                  }, sC))
                }
              } catch (dC) {
                BC.e(dC)
              } finally {
                BC.f()
              }
            }
            return (0, vC.jsxs)("div", {
              ref: function(DC) {
                CC.slider = DC
              },
              className: (0, aC.default)("rangeslider", "rangeslider-".concat(oC), {
                "rangeslider-reverse": KC
              }, PC),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": bC,
              "aria-valuemax": cC,
              "aria-valuenow": lC,
              "aria-orientation": oC,
              children: [(0, vC.jsx)("div", {
                className: "rangeslider__fill",
                style: xC
              }), (0, vC.jsxs)("div", {
                ref: function(DC) {
                  CC.handle = DC
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: nC,
                tabIndex: 0,
                children: [wC && (0, vC.jsx)("div", {
                  ref: function(DC) {
                    CC.tooltip = DC
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, vC.jsx)("span", {
                    children: this.handleFormat(lC)
                  })
                }), (0, vC.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: kC
                })]
              }), LC && this.renderLabels(uC)]
            })
          }
        }]) && QC(DC.prototype, lC), oC && QC(DC, oC), Object.defineProperty(DC, "prototype", {
          writable: !1
        }), AC
      }(PC.Component);
    RC(xC, "propTypes", {
      min: AC.default.number,
      max: AC.default.number,
      step: AC.default.number,
      value: AC.default.number,
      orientation: AC.default.string,
      tooltip: AC.default.bool,
      reverse: AC.default.bool,
      labels: AC.default.object,
      handleLabel: AC.default.string,
      format: AC.default.func,
      onChangeStart: AC.default.func,
      onChange: AC.default.func,
      onChangeComplete: AC.default.func
    }), RC(xC, "defaultProps", {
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
    var nC = xC;
    DC.default = nC
  },
  6160: (CC, DC, lC) => {
    var oC;
    DC.b = void 0;
    var aC = ((oC = lC(6162)) && oC.__esModule ? oC : {
      default: oC
    }).default;
    DC.b = aC
  },
  6170: (CC, DC) => {
    Object.defineProperty(DC, "__esModule", {
      value: !0
    }), DC.capitalize = function(CC) {
      return CC.charAt(0).toUpperCase() + CC.substr(1)
    }, DC.clamp = function(CC, DC, lC) {
      return Math.min(Math.max(CC, DC), lC)
    }
  },
  6131: (CC, DC, lC) => {
    var oC = lC(6135);

    function aC() {}

    function PC() {}
    PC.resetWarningCache = aC, CC.exports = function() {
      function CC(CC, DC, lC, aC, PC, AC) {
        if (AC !== oC) {
          var KC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KC.name = "Invariant Violation", KC
        }
      }

      function DC() {
        return CC
      }
      CC.isRequired = CC;
      var lC = {
        array: CC,
        bigint: CC,
        bool: CC,
        func: CC,
        number: CC,
        object: CC,
        string: CC,
        symbol: CC,
        any: CC,
        arrayOf: DC,
        element: CC,
        elementType: CC,
        instanceOf: DC,
        node: CC,
        objectOf: DC,
        oneOf: DC,
        oneOfType: DC,
        shape: DC,
        exact: DC,
        checkPropTypes: PC,
        resetWarningCache: aC
      };
      return lC.PropTypes = lC, lC
    }
  },
  6128: (CC, DC, lC) => {
    CC.exports = lC(6131)()
  },
  6135: CC => {
    CC.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6164: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => uC
    });
    var oC = function() {
        if ("undefined" !== typeof Map) return Map;

        function CC(CC, DC) {
          var lC = -1;
          return CC.some((function(CC, oC) {
            return CC[0] === DC && (lC = oC, !0)
          })), lC
        }
        return function() {
          function DC() {
            this.__entries__ = []
          }
          return Object.defineProperty(DC.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), DC.prototype.get = function(DC) {
            var lC = CC(this.__entries__, DC),
              oC = this.__entries__[lC];
            return oC && oC[1]
          }, DC.prototype.set = function(DC, lC) {
            var oC = CC(this.__entries__, DC);
            ~oC ? this.__entries__[oC][1] = lC : this.__entries__.push([DC, lC])
          }, DC.prototype.delete = function(DC) {
            var lC = this.__entries__,
              oC = CC(lC, DC);
            ~oC && lC.splice(oC, 1)
          }, DC.prototype.has = function(DC) {
            return !!~CC(this.__entries__, DC)
          }, DC.prototype.clear = function() {
            this.__entries__.splice(0)
          }, DC.prototype.forEach = function(CC, DC) {
            void 0 === DC && (DC = null);
            for (var lC = 0, oC = this.__entries__; lC < oC.length; lC++) {
              var aC = oC[lC];
              CC.call(DC, aC[1], aC[0])
            }
          }, DC
        }()
      }(),
      aC = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      PC = "undefined" !== typeof lC.g && lC.g.Math === Math ? lC.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      AC = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(PC) : function(CC) {
        return setTimeout((function() {
          return CC(Date.now())
        }), 1e3 / 60)
      };
    var KC = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      LC = "undefined" !== typeof MutationObserver,
      vC = function() {
        function CC() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(CC, DC) {
            var lC = !1,
              oC = !1,
              aC = 0;

            function PC() {
              lC && (lC = !1, CC()), oC && LC()
            }

            function KC() {
              AC(PC)
            }

            function LC() {
              var CC = Date.now();
              if (lC) {
                if (CC - aC < 2) return;
                oC = !0
              } else lC = !0, oC = !1, setTimeout(KC, DC);
              aC = CC
            }
            return LC
          }(this.refresh.bind(this), 20)
        }
        return CC.prototype.addObserver = function(CC) {
          ~this.observers_.indexOf(CC) || this.observers_.push(CC), this.connected_ || this.connect_()
        }, CC.prototype.removeObserver = function(CC) {
          var DC = this.observers_,
            lC = DC.indexOf(CC);
          ~lC && DC.splice(lC, 1), !DC.length && this.connected_ && this.disconnect_()
        }, CC.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, CC.prototype.updateObservers_ = function() {
          var CC = this.observers_.filter((function(CC) {
            return CC.gatherActive(), CC.hasActive()
          }));
          return CC.forEach((function(CC) {
            return CC.broadcastActive()
          })), CC.length > 0
        }, CC.prototype.connect_ = function() {
          aC && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), LC ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, CC.prototype.disconnect_ = function() {
          aC && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, CC.prototype.onTransitionEnd_ = function(CC) {
          var DC = CC.propertyName,
            lC = void 0 === DC ? "" : DC;
          KC.some((function(CC) {
            return !!~lC.indexOf(CC)
          })) && this.refresh()
        }, CC.getInstance = function() {
          return this.instance_ || (this.instance_ = new CC), this.instance_
        }, CC.instance_ = null, CC
      }(),
      bC = function(CC, DC) {
        for (var lC = 0, oC = Object.keys(DC); lC < oC.length; lC++) {
          var aC = oC[lC];
          Object.defineProperty(CC, aC, {
            value: DC[aC],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return CC
      },
      cC = function(CC) {
        return CC && CC.ownerDocument && CC.ownerDocument.defaultView || PC
      },
      hC = XC(0, 0, 0, 0);

    function kC(CC) {
      return parseFloat(CC) || 0
    }

    function QC(CC) {
      for (var DC = [], lC = 1; lC < arguments.length; lC++) DC[lC - 1] = arguments[lC];
      return DC.reduce((function(DC, lC) {
        return DC + kC(CC["border-" + lC + "-width"])
      }), 0)
    }

    function rC(CC) {
      var DC = CC.clientWidth,
        lC = CC.clientHeight;
      if (!DC && !lC) return hC;
      var oC = cC(CC).getComputedStyle(CC),
        aC = function(CC) {
          for (var DC = {}, lC = 0, oC = ["top", "right", "bottom", "left"]; lC < oC.length; lC++) {
            var aC = oC[lC],
              PC = CC["padding-" + aC];
            DC[aC] = kC(PC)
          }
          return DC
        }(oC),
        PC = aC.left + aC.right,
        AC = aC.top + aC.bottom,
        KC = kC(oC.width),
        LC = kC(oC.height);
      if ("border-box" === oC.boxSizing && (Math.round(KC + PC) !== DC && (KC -= QC(oC, "left", "right") + PC), Math.round(LC + AC) !== lC && (LC -= QC(oC, "top", "bottom") + AC)), ! function(CC) {
          return CC === cC(CC).document.documentElement
        }(CC)) {
        var vC = Math.round(KC + PC) - DC,
          bC = Math.round(LC + AC) - lC;
        1 !== Math.abs(vC) && (KC -= vC), 1 !== Math.abs(bC) && (LC -= bC)
      }
      return XC(aC.left, aC.top, KC, LC)
    }
    var yC = "undefined" !== typeof SVGGraphicsElement ? function(CC) {
      return CC instanceof cC(CC).SVGGraphicsElement
    } : function(CC) {
      return CC instanceof cC(CC).SVGElement && "function" === typeof CC.getBBox
    };

    function iC(CC) {
      return aC ? yC(CC) ? function(CC) {
        var DC = CC.getBBox();
        return XC(0, 0, DC.width, DC.height)
      }(CC) : rC(CC) : hC
    }

    function XC(CC, DC, lC, oC) {
      return {
        x: CC,
        y: DC,
        width: lC,
        height: oC
      }
    }
    var RC = function() {
        function CC(CC) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = XC(0, 0, 0, 0), this.target = CC
        }
        return CC.prototype.isActive = function() {
          var CC = iC(this.target);
          return this.contentRect_ = CC, CC.width !== this.broadcastWidth || CC.height !== this.broadcastHeight
        }, CC.prototype.broadcastRect = function() {
          var CC = this.contentRect_;
          return this.broadcastWidth = CC.width, this.broadcastHeight = CC.height, CC
        }, CC
      }(),
      EC = function(CC, DC) {
        var lC = function(CC) {
          var DC = CC.x,
            lC = CC.y,
            oC = CC.width,
            aC = CC.height,
            PC = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            AC = Object.create(PC.prototype);
          return bC(AC, {
            x: DC,
            y: lC,
            width: oC,
            height: aC,
            top: lC,
            right: DC + oC,
            bottom: aC + lC,
            left: DC
          }), AC
        }(DC);
        bC(this, {
          target: CC,
          contentRect: lC
        })
      },
      xC = function() {
        function CC(CC, DC, lC) {
          if (this.activeObservations_ = [], this.observations_ = new oC, "function" !== typeof CC) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = CC, this.controller_ = DC, this.callbackCtx_ = lC
        }
        return CC.prototype.observe = function(CC) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(CC instanceof cC(CC).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var DC = this.observations_;
            DC.has(CC) || (DC.set(CC, new RC(CC)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, CC.prototype.unobserve = function(CC) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(CC instanceof cC(CC).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var DC = this.observations_;
            DC.has(CC) && (DC.delete(CC), DC.size || this.controller_.removeObserver(this))
          }
        }, CC.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, CC.prototype.gatherActive = function() {
          var CC = this;
          this.clearActive(), this.observations_.forEach((function(DC) {
            DC.isActive() && CC.activeObservations_.push(DC)
          }))
        }, CC.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var CC = this.callbackCtx_,
              DC = this.activeObservations_.map((function(CC) {
                return new EC(CC.target, CC.broadcastRect())
              }));
            this.callback_.call(CC, DC, CC), this.clearActive()
          }
        }, CC.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, CC.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, CC
      }(),
      nC = "undefined" !== typeof WeakMap ? new WeakMap : new oC,
      wC = function CC(DC) {
        if (!(this instanceof CC)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var lC = vC.getInstance(),
          oC = new xC(DC, lC, this);
        nC.set(this, oC)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(CC) {
      wC.prototype[CC] = function() {
        var DC;
        return (DC = nC.get(this))[CC].apply(DC, arguments)
      }
    }));
    const uC = "undefined" !== typeof PC.ResizeObserver ? PC.ResizeObserver : wC
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);