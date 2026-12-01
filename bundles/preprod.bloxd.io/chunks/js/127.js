export const id = 127;
export const ids = [127];
export const modules = {
  6284: (FF, jF, pF) => {
    function HF(FF) {
      return HF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, HF(FF)
    }
    Object.defineProperty(jF, "__esModule", {
      value: !0
    }), jF.default = void 0;
    var oF = qF(pF(1233)),
      vF = function(FF, jF) {
        if (!jF && FF && FF.__esModule) return FF;
        if (null === FF || "object" !== HF(FF) && "function" !== typeof FF) return {
          default: FF
        };
        var pF = CF(jF);
        if (pF && pF.has(FF)) return pF.get(FF);
        var oF = {},
          vF = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var WF in FF)
          if ("default" !== WF && Object.prototype.hasOwnProperty.call(FF, WF)) {
            var tF = vF ? Object.getOwnPropertyDescriptor(FF, WF) : null;
            tF && (tF.get || tF.set) ? Object.defineProperty(oF, WF, tF) : oF[WF] = FF[WF]
          } oF.default = FF, pF && pF.set(FF, oF);
        return oF
      }(pF(51)),
      WF = qF(pF(6242)),
      tF = qF(pF(6288)),
      KF = pF(6295),
      zF = pF(1429);

    function CF(FF) {
      if ("function" !== typeof WeakMap) return null;
      var jF = new WeakMap,
        pF = new WeakMap;
      return (CF = function(FF) {
        return FF ? pF : jF
      })(FF)
    }

    function qF(FF) {
      return FF && FF.__esModule ? FF : {
        default: FF
      }
    }

    function gF(FF, jF) {
      var pF = "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
      if (!pF) {
        if (Array.isArray(FF) || (pF = function(FF, jF) {
            if (!FF) return;
            if ("string" === typeof FF) return iF(FF, jF);
            var pF = Object.prototype.toString.call(FF).slice(8, -1);
            "Object" === pF && FF.constructor && (pF = FF.constructor.name);
            if ("Map" === pF || "Set" === pF) return Array.from(FF);
            if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return iF(FF, jF)
          }(FF)) || jF && FF && "number" === typeof FF.length) {
          pF && (FF = pF);
          var HF = 0,
            oF = function() {};
          return {
            s: oF,
            n: function() {
              return HF >= FF.length ? {
                done: !0
              } : {
                done: !1,
                value: FF[HF++]
              }
            },
            e: function(FF) {
              throw FF
            },
            f: oF
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var vF, WF = !0,
        tF = !1;
      return {
        s: function() {
          pF = pF.call(FF)
        },
        n: function() {
          var FF = pF.next();
          return WF = FF.done, FF
        },
        e: function(FF) {
          tF = !0, vF = FF
        },
        f: function() {
          try {
            WF || null == pF.return || pF.return()
          } finally {
            if (tF) throw vF
          }
        }
      }
    }

    function iF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function lF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, HF.key, HF)
      }
    }

    function sF(FF, jF) {
      return sF = Object.setPrototypeOf || function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, sF(FF, jF)
    }

    function ZF(FF) {
      var jF = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (FF) {
          return !1
        }
      }();
      return function() {
        var pF, oF = JF(FF);
        if (jF) {
          var vF = JF(this).constructor;
          pF = Reflect.construct(oF, arguments, vF)
        } else pF = oF.apply(this, arguments);
        return function(FF, jF) {
          if (jF && ("object" === HF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return yF(FF)
        }(this, pF)
      }
    }

    function yF(FF) {
      if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return FF
    }

    function JF(FF) {
      return JF = Object.setPrototypeOf ? Object.getPrototypeOf : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, JF(FF)
    }

    function RF(FF, jF, pF) {
      return jF in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var DF = {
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
      hF = function(FF) {
        ! function(FF, jF) {
          if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(FF, "prototype", {
            value: Object.create(jF && jF.prototype, {
              constructor: {
                value: FF,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), jF && sF(FF, jF)
        }(WF, FF);
        var jF, pF, HF, vF = ZF(WF);

        function WF(FF, jF) {
          var pF;
          return function(FF, jF) {
            if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
          }(this, WF), RF(yF(pF = vF.call(this, FF, jF)), "handleFormat", (function(FF) {
            var jF = pF.props.format;
            return jF ? jF(FF) : FF
          })), RF(yF(pF), "handleUpdate", (function() {
            if (pF.slider) {
              var FF = pF.props.orientation,
                jF = (0, KF.capitalize)(DF.orientation[FF].dimension),
                HF = pF.slider["offset".concat(jF)],
                oF = pF.handle["offset".concat(jF)];
              pF.setState({
                limit: HF - oF,
                grab: oF / 2
              })
            }
          })), RF(yF(pF), "handleStart", (function(FF) {
            var jF = pF.props.onChangeStart;
            document.addEventListener("mousemove", pF.handleDrag), document.addEventListener("mouseup", pF.handleEnd), pF.setState({
              active: !0
            }, (function() {
              jF && jF(FF)
            }))
          })), RF(yF(pF), "handleDrag", (function(FF) {
            FF.stopPropagation();
            var jF = pF.props.onChange,
              HF = FF.target,
              oF = HF.className,
              vF = HF.classList,
              WF = HF.dataset;
            if (jF && "rangeslider__labels" !== oF) {
              var tF = pF.position(FF);
              vF && vF.contains("rangeslider__label-item") && WF.value && (tF = parseFloat(WF.value)), jF && jF(tF, FF)
            }
          })), RF(yF(pF), "handleEnd", (function(FF) {
            var jF = pF.props.onChangeComplete;
            pF.setState({
              active: !1
            }, (function() {
              jF && jF(FF)
            })), document.removeEventListener("mousemove", pF.handleDrag), document.removeEventListener("mouseup", pF.handleEnd)
          })), RF(yF(pF), "handleKeyDown", (function(FF) {
            FF.preventDefault();
            var jF, HF = FF.keyCode,
              oF = pF.props,
              vF = oF.value,
              WF = oF.min,
              tF = oF.max,
              KF = oF.step,
              zF = oF.onChange;
            switch (HF) {
              case 38:
              case 39:
                jF = vF + KF > tF ? tF : vF + KF, zF && zF(jF, FF);
                break;
              case 37:
              case 40:
                jF = vF - KF < WF ? WF : vF - KF, zF && zF(jF, FF)
            }
          })), RF(yF(pF), "getPositionFromValue", (function(FF) {
            var jF = pF.state.limit,
              HF = pF.props,
              oF = HF.min,
              vF = (FF - oF) / (HF.max - oF);
            return Math.round(vF * jF)
          })), RF(yF(pF), "getValueFromPosition", (function(FF) {
            var jF = pF.state.limit,
              HF = pF.props,
              oF = HF.orientation,
              vF = HF.min,
              WF = HF.max,
              tF = HF.step,
              zF = (0, KF.clamp)(FF, 0, jF) / (jF || 1),
              CF = tF * Math.round(zF * (WF - vF) / tF),
              qF = "horizontal" === oF ? CF + vF : WF - CF;
            return (0, KF.clamp)(qF, vF, WF)
          })), RF(yF(pF), "position", (function(FF) {
            var jF = pF.state.grab,
              HF = pF.props,
              oF = HF.orientation,
              vF = HF.reverse,
              WF = pF.slider,
              tF = DF.orientation[oF].coordinate,
              zF = vF ? DF.orientation[oF].reverseDirection : DF.orientation[oF].direction,
              CF = "client".concat((0, KF.capitalize)(tF)),
              qF = FF.touches ? FF.touches[0][CF] : FF[CF],
              gF = WF.getBoundingClientRect()[zF],
              iF = vF ? gF - qF - jF : qF - gF - jF;
            return pF.getValueFromPosition(iF)
          })), RF(yF(pF), "coordinates", (function(FF) {
            var jF = pF.state,
              HF = jF.limit,
              oF = jF.grab,
              vF = pF.props.orientation,
              WF = pF.getValueFromPosition(FF),
              tF = pF.getPositionFromValue(WF),
              KF = "horizontal" === vF ? tF + oF : tF;
            return {
              fill: "horizontal" === vF ? KF : HF - KF,
              handle: KF,
              label: KF
            }
          })), RF(yF(pF), "renderLabels", (function(FF) {
            return (0, zF.jsx)("ul", {
              ref: function(FF) {
                pF.labels = FF
              },
              className: (0, oF.default)("rangeslider__labels"),
              children: FF
            })
          })), pF.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, pF
        }
        return jF = WF, (pF = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new tF.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var FF = this,
              jF = this.props,
              pF = jF.value,
              HF = jF.orientation,
              vF = jF.className,
              WF = jF.tooltip,
              tF = jF.reverse,
              KF = jF.labels,
              CF = jF.min,
              qF = jF.max,
              iF = jF.handleLabel,
              lF = this.state.active,
              sF = DF.orientation[HF].dimension,
              ZF = tF ? DF.orientation[HF].reverseDirection : DF.orientation[HF].direction,
              yF = this.getPositionFromValue(pF),
              JF = this.coordinates(yF),
              hF = RF({}, sF, "".concat(JF.fill, "px")),
              bF = RF({}, ZF, "".concat(JF.handle, "px")),
              OF = WF && lF,
              YF = [],
              XF = Object.keys(KF);
            if (XF.length > 0) {
              var QF, mF = gF(XF = XF.sort((function(FF, jF) {
                return tF ? FF - jF : jF - FF
              })));
              try {
                for (mF.s(); !(QF = mF.n()).done;) {
                  var IF = QF.value,
                    MF = this.getPositionFromValue(IF),
                    TF = this.coordinates(MF),
                    LF = RF({}, ZF, "".concat(TF.label, "px"));
                  YF.push((0, zF.jsx)("li", {
                    className: (0, oF.default)("rangeslider__label-item"),
                    "data-value": IF,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: LF,
                    children: this.props.labels[IF]
                  }, IF))
                }
              } catch (xF) {
                mF.e(xF)
              } finally {
                mF.f()
              }
            }
            return (0, zF.jsxs)("div", {
              ref: function(jF) {
                FF.slider = jF
              },
              className: (0, oF.default)("rangeslider", "rangeslider-".concat(HF), {
                "rangeslider-reverse": tF
              }, vF),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": CF,
              "aria-valuemax": qF,
              "aria-valuenow": pF,
              "aria-orientation": HF,
              children: [(0, zF.jsx)("div", {
                className: "rangeslider__fill",
                style: hF
              }), (0, zF.jsxs)("div", {
                ref: function(jF) {
                  FF.handle = jF
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: bF,
                tabIndex: 0,
                children: [OF && (0, zF.jsx)("div", {
                  ref: function(jF) {
                    FF.tooltip = jF
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, zF.jsx)("span", {
                    children: this.handleFormat(pF)
                  })
                }), (0, zF.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: iF
                })]
              }), KF && this.renderLabels(YF)]
            })
          }
        }]) && lF(jF.prototype, pF), HF && lF(jF, HF), Object.defineProperty(jF, "prototype", {
          writable: !1
        }), WF
      }(vF.Component);
    RF(hF, "propTypes", {
      min: WF.default.number,
      max: WF.default.number,
      step: WF.default.number,
      value: WF.default.number,
      orientation: WF.default.string,
      tooltip: WF.default.bool,
      reverse: WF.default.bool,
      labels: WF.default.object,
      handleLabel: WF.default.string,
      format: WF.default.func,
      onChangeStart: WF.default.func,
      onChange: WF.default.func,
      onChangeComplete: WF.default.func
    }), RF(hF, "defaultProps", {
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
    var bF = hF;
    jF.default = bF
  },
  6277: (FF, jF, pF) => {
    var HF;
    jF.b = void 0;
    var oF = ((HF = pF(6284)) && HF.__esModule ? HF : {
      default: HF
    }).default;
    jF.b = oF
  },
  6295: (FF, jF) => {
    Object.defineProperty(jF, "__esModule", {
      value: !0
    }), jF.capitalize = function(FF) {
      return FF.charAt(0).toUpperCase() + FF.substr(1)
    }, jF.clamp = function(FF, jF, pF) {
      return Math.min(Math.max(FF, jF), pF)
    }
  },
  6249: (FF, jF, pF) => {
    var HF = pF(6254);

    function oF() {}

    function vF() {}
    vF.resetWarningCache = oF, FF.exports = function() {
      function FF(FF, jF, pF, oF, vF, WF) {
        if (WF !== HF) {
          var tF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw tF.name = "Invariant Violation", tF
        }
      }

      function jF() {
        return FF
      }
      FF.isRequired = FF;
      var pF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: jF,
        element: FF,
        elementType: FF,
        instanceOf: jF,
        node: FF,
        objectOf: jF,
        oneOf: jF,
        oneOfType: jF,
        shape: jF,
        exact: jF,
        checkPropTypes: vF,
        resetWarningCache: oF
      };
      return pF.PropTypes = pF, pF
    }
  },
  6242: (FF, jF, pF) => {
    FF.exports = pF(6249)()
  },
  6254: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6288: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => YF
    });
    var HF = function() {
        if ("undefined" !== typeof Map) return Map;

        function FF(FF, jF) {
          var pF = -1;
          return FF.some((function(FF, HF) {
            return FF[0] === jF && (pF = HF, !0)
          })), pF
        }
        return function() {
          function jF() {
            this.__entries__ = []
          }
          return Object.defineProperty(jF.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), jF.prototype.get = function(jF) {
            var pF = FF(this.__entries__, jF),
              HF = this.__entries__[pF];
            return HF && HF[1]
          }, jF.prototype.set = function(jF, pF) {
            var HF = FF(this.__entries__, jF);
            ~HF ? this.__entries__[HF][1] = pF : this.__entries__.push([jF, pF])
          }, jF.prototype.delete = function(jF) {
            var pF = this.__entries__,
              HF = FF(pF, jF);
            ~HF && pF.splice(HF, 1)
          }, jF.prototype.has = function(jF) {
            return !!~FF(this.__entries__, jF)
          }, jF.prototype.clear = function() {
            this.__entries__.splice(0)
          }, jF.prototype.forEach = function(FF, jF) {
            void 0 === jF && (jF = null);
            for (var pF = 0, HF = this.__entries__; pF < HF.length; pF++) {
              var oF = HF[pF];
              FF.call(jF, oF[1], oF[0])
            }
          }, jF
        }()
      }(),
      oF = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      vF = "undefined" !== typeof pF.g && pF.g.Math === Math ? pF.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      WF = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(vF) : function(FF) {
        return setTimeout((function() {
          return FF(Date.now())
        }), 1e3 / 60)
      };
    var tF = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      KF = "undefined" !== typeof MutationObserver,
      zF = function() {
        function FF() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(FF, jF) {
            var pF = !1,
              HF = !1,
              oF = 0;

            function vF() {
              pF && (pF = !1, FF()), HF && KF()
            }

            function tF() {
              WF(vF)
            }

            function KF() {
              var FF = Date.now();
              if (pF) {
                if (FF - oF < 2) return;
                HF = !0
              } else pF = !0, HF = !1, setTimeout(tF, jF);
              oF = FF
            }
            return KF
          }(this.refresh.bind(this), 20)
        }
        return FF.prototype.addObserver = function(FF) {
          ~this.observers_.indexOf(FF) || this.observers_.push(FF), this.connected_ || this.connect_()
        }, FF.prototype.removeObserver = function(FF) {
          var jF = this.observers_,
            pF = jF.indexOf(FF);
          ~pF && jF.splice(pF, 1), !jF.length && this.connected_ && this.disconnect_()
        }, FF.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, FF.prototype.updateObservers_ = function() {
          var FF = this.observers_.filter((function(FF) {
            return FF.gatherActive(), FF.hasActive()
          }));
          return FF.forEach((function(FF) {
            return FF.broadcastActive()
          })), FF.length > 0
        }, FF.prototype.connect_ = function() {
          oF && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), KF ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, FF.prototype.disconnect_ = function() {
          oF && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, FF.prototype.onTransitionEnd_ = function(FF) {
          var jF = FF.propertyName,
            pF = void 0 === jF ? "" : jF;
          tF.some((function(FF) {
            return !!~pF.indexOf(FF)
          })) && this.refresh()
        }, FF.getInstance = function() {
          return this.instance_ || (this.instance_ = new FF), this.instance_
        }, FF.instance_ = null, FF
      }(),
      CF = function(FF, jF) {
        for (var pF = 0, HF = Object.keys(jF); pF < HF.length; pF++) {
          var oF = HF[pF];
          Object.defineProperty(FF, oF, {
            value: jF[oF],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return FF
      },
      qF = function(FF) {
        return FF && FF.ownerDocument && FF.ownerDocument.defaultView || vF
      },
      gF = JF(0, 0, 0, 0);

    function iF(FF) {
      return parseFloat(FF) || 0
    }

    function lF(FF) {
      for (var jF = [], pF = 1; pF < arguments.length; pF++) jF[pF - 1] = arguments[pF];
      return jF.reduce((function(jF, pF) {
        return jF + iF(FF["border-" + pF + "-width"])
      }), 0)
    }

    function sF(FF) {
      var jF = FF.clientWidth,
        pF = FF.clientHeight;
      if (!jF && !pF) return gF;
      var HF = qF(FF).getComputedStyle(FF),
        oF = function(FF) {
          for (var jF = {}, pF = 0, HF = ["top", "right", "bottom", "left"]; pF < HF.length; pF++) {
            var oF = HF[pF],
              vF = FF["padding-" + oF];
            jF[oF] = iF(vF)
          }
          return jF
        }(HF),
        vF = oF.left + oF.right,
        WF = oF.top + oF.bottom,
        tF = iF(HF.width),
        KF = iF(HF.height);
      if ("border-box" === HF.boxSizing && (Math.round(tF + vF) !== jF && (tF -= lF(HF, "left", "right") + vF), Math.round(KF + WF) !== pF && (KF -= lF(HF, "top", "bottom") + WF)), ! function(FF) {
          return FF === qF(FF).document.documentElement
        }(FF)) {
        var zF = Math.round(tF + vF) - jF,
          CF = Math.round(KF + WF) - pF;
        1 !== Math.abs(zF) && (tF -= zF), 1 !== Math.abs(CF) && (KF -= CF)
      }
      return JF(oF.left, oF.top, tF, KF)
    }
    var ZF = "undefined" !== typeof SVGGraphicsElement ? function(FF) {
      return FF instanceof qF(FF).SVGGraphicsElement
    } : function(FF) {
      return FF instanceof qF(FF).SVGElement && "function" === typeof FF.getBBox
    };

    function yF(FF) {
      return oF ? ZF(FF) ? function(FF) {
        var jF = FF.getBBox();
        return JF(0, 0, jF.width, jF.height)
      }(FF) : sF(FF) : gF
    }

    function JF(FF, jF, pF, HF) {
      return {
        x: FF,
        y: jF,
        width: pF,
        height: HF
      }
    }
    var RF = function() {
        function FF(FF) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = JF(0, 0, 0, 0), this.target = FF
        }
        return FF.prototype.isActive = function() {
          var FF = yF(this.target);
          return this.contentRect_ = FF, FF.width !== this.broadcastWidth || FF.height !== this.broadcastHeight
        }, FF.prototype.broadcastRect = function() {
          var FF = this.contentRect_;
          return this.broadcastWidth = FF.width, this.broadcastHeight = FF.height, FF
        }, FF
      }(),
      DF = function(FF, jF) {
        var pF = function(FF) {
          var jF = FF.x,
            pF = FF.y,
            HF = FF.width,
            oF = FF.height,
            vF = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            WF = Object.create(vF.prototype);
          return CF(WF, {
            x: jF,
            y: pF,
            width: HF,
            height: oF,
            top: pF,
            right: jF + HF,
            bottom: oF + pF,
            left: jF
          }), WF
        }(jF);
        CF(this, {
          target: FF,
          contentRect: pF
        })
      },
      hF = function() {
        function FF(FF, jF, pF) {
          if (this.activeObservations_ = [], this.observations_ = new HF, "function" !== typeof FF) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = FF, this.controller_ = jF, this.callbackCtx_ = pF
        }
        return FF.prototype.observe = function(FF) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(FF instanceof qF(FF).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var jF = this.observations_;
            jF.has(FF) || (jF.set(FF, new RF(FF)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, FF.prototype.unobserve = function(FF) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(FF instanceof qF(FF).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var jF = this.observations_;
            jF.has(FF) && (jF.delete(FF), jF.size || this.controller_.removeObserver(this))
          }
        }, FF.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, FF.prototype.gatherActive = function() {
          var FF = this;
          this.clearActive(), this.observations_.forEach((function(jF) {
            jF.isActive() && FF.activeObservations_.push(jF)
          }))
        }, FF.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var FF = this.callbackCtx_,
              jF = this.activeObservations_.map((function(FF) {
                return new DF(FF.target, FF.broadcastRect())
              }));
            this.callback_.call(FF, jF, FF), this.clearActive()
          }
        }, FF.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, FF.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, FF
      }(),
      bF = "undefined" !== typeof WeakMap ? new WeakMap : new HF,
      OF = function FF(jF) {
        if (!(this instanceof FF)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var pF = zF.getInstance(),
          HF = new hF(jF, pF, this);
        bF.set(this, HF)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(FF) {
      OF.prototype[FF] = function() {
        var jF;
        return (jF = bF.get(this))[FF].apply(jF, arguments)
      }
    }));
    const YF = "undefined" !== typeof vF.ResizeObserver ? vF.ResizeObserver : OF
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);