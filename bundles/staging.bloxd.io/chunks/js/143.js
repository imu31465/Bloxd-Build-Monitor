/*! For license information please see 0b7cto.143.7795c5a2.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8506: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Graph: () => Ox,
      debug: () => eg,
      default: () => yg,
      graphlib: () => Ux,
      layout: () => Ng,
      util: () => Xg,
      version: () => Up
    });
    var Zx = Object.defineProperty,
      Px = (xx, px, gx) => ((xx, px, gx) => px in xx ? Zx(xx, px, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gx
      }) : xx[px] = gx)(xx, "symbol" != typeof px ? px + "" : px, gx),
      Ux = {};
    ((xx, px) => {
      for (var gx in px) Zx(xx, gx, {
        get: px[gx],
        enumerable: !0
      })
    })(Ux, {
      Graph: () => Ox,
      alg: () => cx
    });
    var bx = Object.defineProperty,
      Fx = (xx, px) => {
        for (var gx in px) bx(xx, gx, {
          get: px[gx],
          enumerable: !0
        })
      },
      fx = class {
        constructor(xx) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, xx && (this._isDirected = !("directed" in xx) || xx.directed, this._isMultigraph = "multigraph" in xx && xx.multigraph, this._isCompound = "compound" in xx && xx.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(xx) {
          return this._label = xx, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(xx) {
          return this._defaultNodeLabelFn = "function" != typeof xx ? () => xx : xx, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((xx => 0 === Object.keys(this._in[xx]).length))
        }
        sinks() {
          return this.nodes().filter((xx => 0 === Object.keys(this._out[xx]).length))
        }
        setNodes(xx, px) {
          return xx.forEach((xx => {
            void 0 !== px ? this.setNode(xx, px) : this.setNode(xx)
          })), this
        }
        setNode(xx, px) {
          return xx in this._nodes ? (arguments.length > 1 && (this._nodes[xx] = px), this) : (this._nodes[xx] = arguments.length > 1 ? px : this._defaultNodeLabelFn(xx), this._isCompound && (this._parent[xx] = "\0", this._children[xx] = {}, this._children["\0"][xx] = !0), this._in[xx] = {}, this._preds[xx] = {}, this._out[xx] = {}, this._sucs[xx] = {}, ++this._nodeCount, this)
        }
        node(xx) {
          return this._nodes[xx]
        }
        hasNode(xx) {
          return xx in this._nodes
        }
        removeNode(xx) {
          if (xx in this._nodes) {
            let px = xx => this.removeEdge(this._edgeObjs[xx]);
            delete this._nodes[xx], this._isCompound && (this._removeFromParentsChildList(xx), delete this._parent[xx], this.children(xx).forEach((xx => {
              this.setParent(xx)
            })), delete this._children[xx]), Object.keys(this._in[xx]).forEach(px), delete this._in[xx], delete this._preds[xx], Object.keys(this._out[xx]).forEach(px), delete this._out[xx], delete this._sucs[xx], --this._nodeCount
          }
          return this
        }
        setParent(xx, px) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === px) px = "\0";
          else {
            for (let gx = px += ""; void 0 !== gx; gx = this.parent(gx))
              if (gx === xx) throw new Error("Setting " + px + " as parent of " + xx + " would create a cycle");
            this.setNode(px)
          }
          return this.setNode(xx), this._removeFromParentsChildList(xx), this._parent[xx] = px, this._children[px][xx] = !0, this
        }
        parent(xx) {
          if (this._isCompound) {
            let px = this._parent[xx];
            if ("\0" !== px) return px
          }
        }
        children() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let px = this._children[xx];
            if (px) return Object.keys(px)
          } else {
            if ("\0" === xx) return this.nodes();
            if (this.hasNode(xx)) return []
          }
          return []
        }
        predecessors(xx) {
          let px = this._preds[xx];
          if (px) return Object.keys(px)
        }
        successors(xx) {
          let px = this._sucs[xx];
          if (px) return Object.keys(px)
        }
        neighbors(xx) {
          let px = this.predecessors(xx);
          if (px) {
            let gx = new Set(px),
              Zx = this.successors(xx);
            if (Zx)
              for (let xx of Zx) gx.add(xx);
            return Array.from(gx.values())
          }
        }
        isLeaf(xx) {
          var px;
          let gx;
          return gx = this.isDirected() ? this.successors(xx) : this.neighbors(xx), 0 === (null != (px = null == gx ? void 0 : gx.length) ? px : 0)
        }
        filterNodes(xx) {
          let px = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          px.setGraph(this.graph()), Object.entries(this._nodes).forEach((gx => {
            let [Zx, Px] = gx;
            xx(Zx) && px.setNode(Zx, Px)
          })), Object.values(this._edgeObjs).forEach((xx => {
            px.hasNode(xx.v) && px.hasNode(xx.w) && px.setEdge(xx, this.edge(xx))
          }));
          let gx = {},
            Zx = xx => {
              let Px = this.parent(xx);
              return !Px || px.hasNode(Px) ? (gx[xx] = Px, Px) : Px in gx ? gx[Px] : Zx(Px)
            };
          return this._isCompound && px.nodes().forEach((xx => px.setParent(xx, Zx(xx)))), px
        }
        setDefaultEdgeLabel(xx) {
          return this._defaultEdgeLabelFn = "function" != typeof xx ? () => xx : xx, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(xx, px) {
          return xx.reduce(((xx, gx) => (void 0 !== px ? this.setEdge(xx, gx, px) : this.setEdge(xx, gx), gx))), this
        }
        setEdge(xx, px, gx, Zx) {
          let Px, Ux, bx, Fx, fx = !1;
          "object" == typeof xx && null !== xx && "v" in xx ? (Px = xx.v, Ux = xx.w, bx = xx.name, 2 === arguments.length && (Fx = px, fx = !0)) : (Px = xx, Ux = px, bx = Zx, arguments.length > 2 && (Fx = gx, fx = !0)), Px = "" + Px, Ux = "" + Ux, void 0 !== bx && (bx = "" + bx);
          let kx = sx(this._isDirected, Px, Ux, bx);
          if (kx in this._edgeLabels) return fx && (this._edgeLabels[kx] = Fx), this;
          if (void 0 !== bx && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Px), this.setNode(Ux), this._edgeLabels[kx] = fx ? Fx : this._defaultEdgeLabelFn(Px, Ux, bx);
          let ax = function(xx, px, gx, Zx) {
            let Px = "" + px,
              Ux = "" + gx;
            if (!xx && Px > Ux) {
              let xx = Px;
              Px = Ux, Ux = xx
            }
            let bx = {
              v: Px,
              w: Ux
            };
            return Zx && (bx.name = Zx), bx
          }(this._isDirected, Px, Ux, bx);
          return Px = ax.v, Ux = ax.w, Object.freeze(ax), this._edgeObjs[kx] = ax, zx(this._preds[Ux], Px), zx(this._sucs[Px], Ux), this._in[Ux][kx] = ax, this._out[Px][kx] = ax, this._edgeCount++, this
        }
        edge(xx, px, gx) {
          let Zx = 1 === arguments.length ? ax(this._isDirected, xx) : sx(this._isDirected, xx, px, gx);
          return this._edgeLabels[Zx]
        }
        edgeAsObj(xx, px, gx) {
          let Zx = 1 === arguments.length ? this.edge(xx) : this.edge(xx, px, gx);
          return "object" != typeof Zx || null === Zx ? {
            label: Zx
          } : Zx
        }
        hasEdge(xx, px, gx) {
          return (1 === arguments.length ? ax(this._isDirected, xx) : sx(this._isDirected, xx, px, gx)) in this._edgeLabels
        }
        removeEdge(xx, px, gx) {
          let Zx = 1 === arguments.length ? ax(this._isDirected, xx) : sx(this._isDirected, xx, px, gx),
            Px = this._edgeObjs[Zx];
          if (Px) {
            let xx = Px.v,
              px = Px.w;
            delete this._edgeLabels[Zx], delete this._edgeObjs[Zx], kx(this._preds[px], xx), kx(this._sucs[xx], px), delete this._in[px][Zx], delete this._out[xx][Zx], this._edgeCount--
          }
          return this
        }
        inEdges(xx, px) {
          return this.isDirected() ? this.filterEdges(this._in[xx], xx, px) : this.nodeEdges(xx, px)
        }
        outEdges(xx, px) {
          return this.isDirected() ? this.filterEdges(this._out[xx], xx, px) : this.nodeEdges(xx, px)
        }
        nodeEdges(xx, px) {
          if (xx in this._nodes) return this.filterEdges({
            ...this._in[xx],
            ...this._out[xx]
          }, xx, px)
        }
        _removeFromParentsChildList(xx) {
          delete this._children[this._parent[xx]][xx]
        }
        filterEdges(xx, px, gx) {
          if (!xx) return;
          let Zx = Object.values(xx);
          return gx ? Zx.filter((xx => xx.v === px && xx.w === gx || xx.v === gx && xx.w === px)) : Zx
        }
      };

    function zx(xx, px) {
      xx[px] ? xx[px]++ : xx[px] = 1
    }

    function kx(xx, px) {
      void 0 !== xx[px] && !--xx[px] && delete xx[px]
    }

    function sx(xx, px, gx, Zx) {
      let Px = "" + px,
        Ux = "" + gx;
      if (!xx && Px > Ux) {
        let xx = Px;
        Px = Ux, Ux = xx
      }
      return Px + "\x01" + Ux + "\x01" + (void 0 === Zx ? "\0" : Zx)
    }

    function ax(xx, px) {
      return sx(xx, px.v, px.w, px.name)
    }

    function wx(xx) {
      let px = {
          options: {
            directed: xx.isDirected(),
            multigraph: xx.isMultigraph(),
            compound: xx.isCompound()
          },
          nodes: Nx(xx),
          edges: lx(xx)
        },
        gx = xx.graph();
      return void 0 !== gx && (px.value = structuredClone(gx)), px
    }

    function Nx(xx) {
      return xx.nodes().map((px => {
        let gx = xx.node(px),
          Zx = xx.parent(px),
          Px = {
            v: px
          };
        return void 0 !== gx && (Px.value = gx), void 0 !== Zx && (Px.parent = Zx), Px
      }))
    }

    function lx(xx) {
      return xx.edges().map((px => {
        let gx = xx.edge(px),
          Zx = {
            v: px.v,
            w: px.w
          };
        return void 0 !== px.name && (Zx.name = px.name), void 0 !== gx && (Zx.value = gx), Zx
      }))
    }

    function Ix(xx) {
      let px = new fx(xx.options);
      return void 0 !== xx.value && px.setGraph(xx.value), xx.nodes.forEach((xx => {
        px.setNode(xx.v, xx.value), xx.parent && px.setParent(xx.v, xx.parent)
      })), xx.edges.forEach((xx => {
        px.setEdge({
          v: xx.v,
          w: xx.w,
          name: xx.name
        }, xx.value)
      })), px
    }
    Fx({}, {
      read: () => Ix,
      write: () => wx
    });
    var cx = {};
    Fx(cx, {
      CycleException: () => Bx,
      bellmanFord: () => dx,
      components: () => Yx,
      dijkstra: () => nx,
      dijkstraAll: () => ox,
      findCycles: () => Tx,
      floydWarshall: () => Hx,
      isAcyclic: () => Xx,
      postorder: () => Qx,
      preorder: () => Kx,
      prim: () => Wx,
      shortestPaths: () => tx,
      tarjan: () => Lx,
      topsort: () => ex
    });
    var vx = () => 1;

    function dx(xx, px, gx, Zx) {
      return function(xx, px, gx, Zx) {
        let Px, Ux = {},
          bx = 0,
          Fx = xx.nodes(),
          fx = function(xx) {
            let px = Ux[xx.v],
              Zx = Ux[xx.w];
            if (!px || !Zx) return;
            let bx = gx(xx);
            px.distance + bx < Zx.distance && (Ux[xx.w] = {
              distance: px.distance + bx,
              predecessor: xx.v
            }, Px = !0)
          },
          zx = function() {
            Fx.forEach((function(xx) {
              Zx(xx).forEach((function(px) {
                let gx = px.v === xx ? px.v : px.w,
                  Zx = gx === px.v ? px.w : px.v;
                fx({
                  v: gx,
                  w: Zx
                })
              }))
            }))
          };
        Fx.forEach((function(xx) {
          let gx = xx === px ? 0 : Number.POSITIVE_INFINITY;
          Ux[xx] = {
            distance: gx,
            predecessor: ""
          }
        }));
        let kx = Fx.length;
        for (let sx = 1; sx < kx && (Px = !1, bx++, zx(), Px); sx++);
        if (bx === kx - 1 && (Px = !1, zx(), Px)) throw new Error("The graph contains a negative weight cycle");
        return Ux
      }(xx, String(px), gx || vx, Zx || function(px) {
        var gx;
        return null != (gx = xx.outEdges(px)) ? gx : []
      })
    }

    function Yx(xx) {
      let px, gx = {},
        Zx = [];

      function Px(Zx) {
        var Ux, bx;
        Zx in gx || (gx[Zx] = !0, px.push(Zx), null == (Ux = xx.successors(Zx)) || Ux.forEach(Px), null == (bx = xx.predecessors(Zx)) || bx.forEach(Px))
      }
      return xx.nodes().forEach((function(xx) {
        px = [], Px(xx), px.length && Zx.push(px)
      })), Zx
    }
    var qx = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((xx => xx.key))
        }
        has(xx) {
          return xx in this._keyIndices
        }
        priority(xx) {
          let px = this._keyIndices[xx];
          if (void 0 !== px) return this._arr[px].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(xx, px) {
          let gx = this._keyIndices,
            Zx = String(xx);
          if (!(Zx in gx)) {
            let xx = this._arr,
              Px = xx.length;
            return gx[Zx] = Px, xx.push({
              key: Zx,
              priority: px
            }), this._decrease(Px), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let xx = this._arr.pop();
          return delete this._keyIndices[xx.key], this._heapify(0), xx.key
        }
        decrease(xx, px) {
          let gx = this._keyIndices[xx];
          if (void 0 === gx) throw new Error(`Key not found: ${xx}`);
          let Zx = this._arr[gx].priority;
          if (px > Zx) throw new Error(`New priority is greater than current priority. Key: ${xx} Old: ${Zx} New: ${px}`);
          this._arr[gx].priority = px, this._decrease(gx)
        }
        _heapify(xx) {
          let px = this._arr,
            gx = 2 * xx,
            Zx = gx + 1,
            Px = xx;
          gx < px.length && (Px = px[gx].priority < px[Px].priority ? gx : Px, Zx < px.length && (Px = px[Zx].priority < px[Px].priority ? Zx : Px), Px !== xx && (this._swap(xx, Px), this._heapify(Px)))
        }
        _decrease(xx) {
          let px, gx = this._arr,
            Zx = gx[xx].priority;
          for (; 0 !== xx && (px = xx >> 1, !(gx[px].priority < Zx));) this._swap(xx, px), xx = px
        }
        _swap(xx, px) {
          let gx = this._arr,
            Zx = this._keyIndices,
            Px = gx[xx],
            Ux = gx[px];
          gx[xx] = Ux, gx[px] = Px, Zx[Ux.key] = xx, Zx[Px.key] = px
        }
      },
      hx = () => 1;

    function nx(xx, px, gx, Zx) {
      return function(xx, px, gx, Zx) {
        let Px, Ux, bx = {},
          Fx = new qx,
          fx = function(xx) {
            let px = xx.v !== Px ? xx.v : xx.w,
              Zx = bx[px];
            if (!Zx) return;
            let fx = gx(xx),
              zx = Ux.distance + fx;
            if (fx < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + xx + " Weight: " + fx);
            zx < Zx.distance && (Zx.distance = zx, Zx.predecessor = Px, Fx.decrease(px, zx))
          };
        for (xx.nodes().forEach((function(xx) {
            let gx = xx === px ? 0 : Number.POSITIVE_INFINITY;
            bx[xx] = {
              distance: gx,
              predecessor: ""
            }, Fx.add(xx, gx)
          })); Fx.size() > 0;) {
          Px = Fx.removeMin();
          let xx = bx[Px];
          if (!xx || xx.distance === Number.POSITIVE_INFINITY) break;
          Ux = xx, Zx(Px).forEach(fx)
        }
        return bx
      }(xx, String(px), gx || hx, Zx || function(px) {
        var gx;
        return null != (gx = xx.outEdges(px)) ? gx : []
      })
    }

    function ox(xx, px, gx) {
      return xx.nodes().reduce((function(Zx, Px) {
        return Zx[Px] = nx(xx, Px, px, gx), Zx
      }), {})
    }

    function Lx(xx) {
      let px = 0,
        gx = [],
        Zx = {},
        Px = [];

      function Ux(bx) {
        var Fx;
        let fx = Zx[bx] = {
          onStack: !0,
          lowlink: px,
          index: px++
        };
        if (gx.push(bx), null == (Fx = xx.successors(bx)) || Fx.forEach((function(xx) {
            if (xx in Zx) {
              let px = Zx[xx];
              null != px && px.onStack && (fx.lowlink = Math.min(fx.lowlink, px.index))
            } else {
              Ux(xx);
              let px = Zx[xx];
              px && (fx.lowlink = Math.min(fx.lowlink, px.lowlink))
            }
          })), fx.lowlink === fx.index) {
          let xx, px = [];
          do {
            xx = gx.pop();
            let Px = Zx[xx];
            Px && (Px.onStack = !1), px.push(xx)
          } while (bx !== xx);
          Px.push(px)
        }
      }
      return xx.nodes().forEach((function(xx) {
        xx in Zx || Ux(xx)
      })), Px
    }

    function Tx(xx) {
      return Lx(xx).filter((function(px) {
        var gx;
        let Zx = px[0];
        return !!Zx && (px.length > 1 || 1 === px.length && (null != (gx = xx.outEdges(Zx, Zx)) ? gx : []).length > 0)
      }))
    }
    var Cx = () => 1;

    function Hx(xx, px, gx) {
      return function(xx, px, gx) {
        let Zx = {},
          Px = xx.nodes();
        return Px.forEach((function(xx) {
          let Ux = {};
          Zx[xx] = Ux, Ux[xx] = {
            distance: 0,
            predecessor: ""
          }, Px.forEach((function(px) {
            xx !== px && (Ux[px] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), gx(xx).forEach((function(gx) {
            let Zx = gx.v === xx ? gx.w : gx.v,
              Px = px(gx);
            Ux[Zx] = {
              distance: Px,
              predecessor: xx
            }
          }))
        })), Px.forEach((function(xx) {
          let px = Zx[xx];
          px && Px.forEach((function(gx) {
            let Ux = Zx[gx];
            Ux && Px.forEach((function(gx) {
              let Zx = Ux[xx],
                Px = px[gx],
                bx = Ux[gx];
              if (Zx && Px && bx) {
                let xx = Zx.distance + Px.distance;
                xx < bx.distance && (bx.distance = xx, bx.predecessor = Px.predecessor)
              }
            }))
          }))
        })), Zx
      }(xx, px || Cx, gx || function(px) {
        var gx;
        return null != (gx = xx.outEdges(px)) ? gx : []
      })
    }
    var Bx = class extends Error {
      constructor(xx) {
        super(xx), this.name = "CycleException"
      }
    };

    function ex(xx) {
      let px = {},
        gx = {},
        Zx = [];
      if (xx.sinks().forEach((function Px(Ux) {
          var bx;
          if (Ux in gx) throw new Bx;
          Ux in px || (gx[Ux] = !0, px[Ux] = !0, null == (bx = xx.predecessors(Ux)) || bx.forEach(Px), delete gx[Ux], Zx.push(Ux))
        })), Object.keys(px).length !== xx.nodeCount()) throw new Bx;
      return Zx
    }

    function Xx(xx) {
      try {
        ex(xx)
      } catch (px) {
        if (px instanceof Bx) return !1;
        throw px
      }
      return !0
    }

    function yx(xx, px, gx, Zx, Px) {
      Array.isArray(px) || (px = [px]);
      let Ux = px => {
          var gx;
          return null != (gx = xx.isDirected() ? xx.successors(px) : xx.neighbors(px)) ? gx : []
        },
        bx = {};
      return px.forEach((function(px) {
        if (!xx.hasNode(px)) throw new Error("Graph does not have node: " + px);
        Px = Dx(xx, px, "post" === gx, bx, Ux, Zx, Px)
      })), Px
    }

    function Dx(xx, px, gx, Zx, Px, Ux, bx) {
      return px in Zx || (Zx[px] = !0, gx || (bx = Ux(bx, px)), Px(px).forEach((function(px) {
        bx = Dx(xx, px, gx, Zx, Px, Ux, bx)
      })), gx && (bx = Ux(bx, px))), bx
    }

    function Jx(xx, px, gx) {
      return yx(xx, px, gx, (function(xx, px) {
        return xx.push(px), xx
      }), [])
    }

    function Qx(xx, px) {
      return Jx(xx, px, "post")
    }

    function Kx(xx, px) {
      return Jx(xx, px, "pre")
    }

    function Wx(xx, px) {
      var gx;
      let Zx, Px = new fx,
        Ux = {},
        bx = new qx;

      function Fx(xx) {
        let gx = xx.v === Zx ? xx.w : xx.v,
          Px = bx.priority(gx);
        if (void 0 !== Px) {
          let Fx = px(xx);
          Fx < Px && (Ux[gx] = Zx, bx.decrease(gx, Fx))
        }
      }
      if (0 === xx.nodeCount()) return Px;
      xx.nodes().forEach((function(xx) {
        bx.add(xx, Number.POSITIVE_INFINITY), Px.setNode(xx)
      }));
      let zx = xx.nodes()[0];
      void 0 !== zx && bx.decrease(zx, 0);
      let kx = !1;
      for (; bx.size() > 0;) {
        if (Zx = bx.removeMin(), Zx in Ux) Px.setEdge(Zx, Ux[Zx]);
        else {
          if (kx) throw new Error("Input graph is not connected: " + xx);
          kx = !0
        }
        null == (gx = xx.nodeEdges(Zx)) || gx.forEach(Fx)
      }
      return Px
    }

    function tx(xx, px, gx, Zx) {
      return function(xx, px, gx, Zx) {
        if (void 0 === gx) return nx(xx, px, gx, Zx);
        let Px = !1,
          Ux = xx.nodes();
        for (let bx = 0; bx < Ux.length; bx++) {
          let Fx = Ux[bx];
          if (void 0 === Fx) continue;
          let fx = Zx(Fx);
          for (let xx = 0; xx < fx.length; xx++) {
            let px = fx[xx];
            if (!px) continue;
            let Zx = px.v === Fx ? px.v : px.w;
            gx({
              v: Zx,
              w: Zx === px.v ? px.w : px.v
            }) < 0 && (Px = !0)
          }
          if (Px) return dx(xx, px, gx, Zx)
        }
        return nx(xx, px, gx, Zx)
      }(xx, px, gx, null != Zx ? Zx : px => {
        var gx;
        return null != (gx = xx.outEdges(px)) ? gx : []
      })
    }
    var Ox = fx;

    function Vx(xx, px, gx, Zx) {
      let Px = Zx;
      for (; xx.hasNode(Px);) Px = Ax(Zx);
      return gx.dummy = px, xx.setNode(Px, gx), Px
    }

    function Mx(xx) {
      let px = new Ox({
        multigraph: xx.isMultigraph()
      }).setGraph(xx.graph());
      return xx.nodes().forEach((gx => {
        xx.children(gx).length || px.setNode(gx, xx.node(gx))
      })), xx.edges().forEach((gx => {
        px.setEdge(gx, xx.edge(gx))
      })), px
    }

    function Gx(xx, px) {
      let gx, Zx, Px = xx.x,
        Ux = xx.y,
        bx = px.x - Px,
        Fx = px.y - Ux,
        fx = xx.width / 2,
        zx = xx.height / 2;
      if (!bx && !Fx) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Fx) * fx > Math.abs(bx) * zx ? (Fx < 0 && (zx = -zx), gx = zx * bx / Fx, Zx = zx) : (bx < 0 && (fx = -fx), gx = fx, Zx = fx * Fx / bx), {
        x: Px + gx,
        y: Ux + Zx
      }
    }

    function Sx(xx) {
      let px = xp(mx(xx) + 1).map((() => []));
      return xx.nodes().forEach((gx => {
        let Zx = xx.node(gx),
          Px = Zx.rank;
        void 0 !== Px && (px[Px] || (px[Px] = []), px[Px][Zx.order] = gx)
      })), px
    }

    function ux(xx, px, gx, Zx) {
      let Px = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Px.rank = gx, Px.order = Zx), Vx(xx, "border", Px, px)
    }
    var ix = 65535;

    function rx(xx, px) {
      if (px.length > ix) {
        let gx = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ix,
            gx = [];
          for (let Zx = 0; Zx < xx.length; Zx += px) {
            let Px = xx.slice(Zx, Zx + px);
            gx.push(Px)
          }
          return gx
        }(px);
        return xx(...gx.map((px => xx(...px))))
      }
      return xx(...px)
    }

    function mx(xx) {
      let px = xx.nodes().map((px => {
        let gx = xx.node(px).rank;
        return void 0 === gx ? Number.MIN_VALUE : gx
      }));
      return rx(Math.max, px)
    }

    function Ex(xx, px) {
      let gx = Date.now();
      try {
        return px()
      } finally {
        console.log(xx + " time: " + (Date.now() - gx) + "ms")
      }
    }

    function jx(xx, px) {
      return px()
    }
    var Rx = 0;

    function Ax(xx) {
      return xx + "" + ++Rx
    }

    function xp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == px && (px = xx, xx = 0);
      let Zx = xx => xx < px;
      gx < 0 && (Zx = xx => px < xx);
      let Px = [];
      for (let Ux = xx; Zx(Ux); Ux += gx) Px.push(Ux);
      return Px
    }

    function pp(xx, px) {
      let gx = {};
      for (let Zx of px) void 0 !== xx[Zx] && (gx[Zx] = xx[Zx]);
      return gx
    }

    function gp(xx, px) {
      let gx;
      return gx = "string" == typeof px ? xx => xx[px] : px, Object.entries(xx).reduce(((xx, px) => {
        let [Zx, Px] = px;
        return xx[Zx] = gx(Px, Zx), xx
      }), {})
    }
    var Zp = "\0";

    function Pp(xx, px, gx) {
      var Zx, Px, Ux, bx, Fx, fx;
      if (!(xx && px && gx && "edge" === px.dummy && "edge" === gx.dummy && px.edgeObj && gx.edgeObj && xx[px.edgeObj.v] && xx[gx.edgeObj.v] && xx[px.edgeObj.w] && xx[gx.edgeObj.w])) return 0;
      let zx = !0;
      px.edgeObj.w === gx.edgeObj.w && (zx = !1);
      let kx = zx ? null != (Px = null == (Zx = xx[px.edgeObj.v]) ? void 0 : Zx.rank) ? Px : NaN : null != (bx = null == (Ux = xx[px.edgeObj.w]) ? void 0 : Ux.rank) ? bx : NaN,
        sx = Object.entries(xx).find((xx => {
          var gx, Zx;
          return (null == (gx = xx[1].edgeObj) ? void 0 : gx.v) === px.edgeObj.v && (null == (Zx = xx[1].edgeObj) ? void 0 : Zx.w) === px.edgeObj.w && xx[1].rank === kx
        })),
        ax = Object.entries(xx).find((xx => {
          var px, Zx;
          return (null == (px = xx[1].edgeObj) ? void 0 : px.v) === gx.edgeObj.v && (null == (Zx = xx[1].edgeObj) ? void 0 : Zx.w) === gx.edgeObj.w && xx[1].rank === kx
        }));
      if (!sx || !ax) return 0;
      let wx = null != (Fx = sx[1].order) ? Fx : NaN,
        Nx = null != (fx = ax[1].order) ? fx : NaN;
      return isNaN(wx - Nx) ? 0 : wx - Nx
    }
    var Up = "3.1.1";

    function bp(xx) {
      xx._prev._next = xx._next, xx._next._prev = xx._prev, delete xx._next, delete xx._prev
    }

    function Fp(xx, px) {
      if ("_next" !== xx && "_prev" !== xx) return px
    }
    var fp = class {
        constructor() {
          Px(this, "_sentinel");
          let xx = {};
          xx._next = xx._prev = xx, this._sentinel = xx
        }
        dequeue() {
          let xx = this._sentinel,
            px = xx._prev;
          if (px !== xx) return bp(px), px
        }
        enqueue(xx) {
          let px = this._sentinel;
          xx._prev && xx._next && bp(xx), xx._next = px._next, px._next._prev = xx, px._next = xx, xx._prev = px
        }
        toString() {
          let xx = [],
            px = this._sentinel,
            gx = px._prev;
          for (; gx !== px;) xx.push(JSON.stringify(gx, Fp)), gx = gx._prev;
          return "[" + xx.join(", ") + "]"
        }
      },
      zp = () => 1;

    function kp(xx, px) {
      if (xx.nodeCount() <= 1) return [];
      let gx = function(xx, px) {
        let gx = new Ox,
          Zx = 0,
          Px = 0;
        xx.nodes().forEach((xx => {
          gx.setNode(xx, {
            v: xx,
            in: 0,
            out: 0
          })
        })), xx.edges().forEach((xx => {
          let Ux = gx.edge(xx.v, xx.w) || 0,
            bx = px(xx),
            Fx = Ux + bx;
          gx.setEdge(xx.v, xx.w, Fx);
          let fx = gx.node(xx.v),
            zx = gx.node(xx.w);
          Px = Math.max(Px, fx.out += bx), Zx = Math.max(Zx, zx.in += bx)
        }));
        let Ux = function(xx) {
            let px = [];
            for (let gx = 0; gx < xx; gx++) px.push(gx);
            return px
          }(Px + Zx + 3).map((() => new fp)),
          bx = Zx + 1;
        return gx.nodes().forEach((xx => {
          ap(Ux, bx, gx.node(xx))
        })), {
          graph: gx,
          buckets: Ux,
          zeroIdx: bx
        }
      }(xx, px || zp);
      return function(xx, px, gx) {
        var Zx;
        let Px, Ux = [],
          bx = px[px.length - 1],
          Fx = px[0];
        for (; xx.nodeCount();) {
          for (; Px = Fx.dequeue();) sp(xx, px, gx, Px);
          for (; Px = bx.dequeue();) sp(xx, px, gx, Px);
          if (xx.nodeCount())
            for (let bx = px.length - 2; bx > 0; --bx)
              if (Px = null == (Zx = px[bx]) ? void 0 : Zx.dequeue(), Px) {
                Ux = Ux.concat(sp(xx, px, gx, Px, !0) || []);
                break
              }
        }
        return Ux
      }(gx.graph, gx.buckets, gx.zeroIdx).flatMap((px => xx.outEdges(px.v, px.w) || []))
    }

    function sp(xx, px, gx, Zx, Px) {
      let Ux = [],
        bx = Px ? Ux : void 0;
      return (xx.inEdges(Zx.v) || []).forEach((Zx => {
        let bx = xx.edge(Zx),
          Fx = xx.node(Zx.v);
        Px && Ux.push({
          v: Zx.v,
          w: Zx.w
        }), Fx.out -= bx, ap(px, gx, Fx)
      })), (xx.outEdges(Zx.v) || []).forEach((Zx => {
        let Px = xx.edge(Zx),
          Ux = Zx.w,
          bx = xx.node(Ux);
        bx.in -= Px, ap(px, gx, bx)
      })), xx.removeNode(Zx.v), bx
    }

    function ap(xx, px, gx) {
      var Zx, Px, Ux;
      gx.out ? gx.in ? null == (Ux = xx[gx.out - gx.in + px]) || Ux.enqueue(gx) : null == (Px = xx[xx.length - 1]) || Px.enqueue(gx) : null == (Zx = xx[0]) || Zx.enqueue(gx)
    }

    function wp(xx, px) {
      var gx;
      ("greedy" === xx.graph().acyclicer ? kp(xx, (gx = xx, xx => gx.edge(xx).weight)) : function(xx, px) {
        let gx = [],
          Zx = {},
          Px = {};

        function Ux(px) {
          Object.hasOwn(Px, px) || (Px[px] = !0, Zx[px] = !0, xx.outEdges(px).forEach((xx => {
            Object.hasOwn(Zx, xx.w) ? gx.push(xx) : Ux(xx.w)
          })), delete Zx[px])
        }

        function bx(Ux) {
          var Fx;
          Object.hasOwn(Px, Ux) || (Px[Ux] = !0, Zx[Ux] = !0, null == (Fx = xx.outEdges(Ux)) || Fx.forEach((Px => {
            var Fx, fx;
            Object.hasOwn(Zx, Px.w) || (null == (Fx = px.node(Ux)) ? void 0 : Fx.rank) > (null == (fx = px.node(Px.w)) ? void 0 : fx.rank) && function(xx, px, gx) {
              let Zx = new Set;

              function Px(px) {
                var Ux;
                if (xx.sources().includes(px)) return !0;
                Zx.add(px);
                for (let bx of null != (Ux = xx.inEdges(px)) ? Ux : [])
                  if ((bx.v !== gx.v || bx.w !== gx.w) && !Zx.has(bx.v) && Px(bx.v)) return !0;
                return !1
              }
              return Px(px)
            }(xx, Px.w, Px) ? gx.push(Px) : bx(Px.w)
          })), delete Zx[Ux])
        }
        let Fx = Ux;
        return px && "function" == typeof px.node && (Fx = bx), xx.sources().forEach(Fx), xx.nodes().forEach(Fx), gx
      }(xx, null != px ? px : null)).forEach((px => {
        let gx = xx.edge(px);
        xx.removeEdge(px), gx.forwardName = px.name, gx.reversed = !0, xx.setEdge(px.w, px.v, gx, Ax("rev"))
      }))
    }

    function Np(xx) {
      xx.graph().dummyChains = [], xx.edges().forEach((px => function(xx, px) {
        let gx, Zx, Px, Ux = px.v,
          bx = xx.node(Ux).rank,
          Fx = px.w,
          fx = xx.node(Fx).rank,
          zx = px.name,
          kx = xx.edge(px),
          sx = kx.labelRank;
        if (fx === bx + 1) return;
        for (xx.removeEdge(px), Px = 0, ++bx; bx < fx; ++Px, ++bx) kx.points = [], Zx = {
          width: 0,
          height: 0,
          edgeLabel: kx,
          edgeObj: px,
          rank: bx
        }, gx = Vx(xx, "edge", Zx, "_d"), bx === sx && (Zx.width = kx.width, Zx.height = kx.height, Zx.dummy = "edge-label", Zx.labelpos = kx.labelpos), xx.setEdge(Ux, gx, {
          weight: kx.weight
        }, zx), 0 === Px && xx.graph().dummyChains.push(gx), Ux = gx;
        xx.setEdge(Ux, Fx, {
          weight: kx.weight
        }, zx)
      }(xx, px)))
    }

    function lp(xx) {
      let px = {};
      xx.sources().forEach((function gx(Zx) {
        let Px = xx.node(Zx);
        if (Object.hasOwn(px, Zx)) return Px.rank;
        px[Zx] = !0;
        let Ux = xx.outEdges(Zx),
          bx = Ux ? Ux.map((px => null == px ? Number.POSITIVE_INFINITY : gx(px.w) - xx.edge(px).minlen)) : [],
          Fx = rx(Math.min, bx);
        return Fx === Number.POSITIVE_INFINITY && (Fx = 0), Px.rank = Fx
      }))
    }

    function Ip(xx, px) {
      return xx.node(px.w).rank - xx.node(px.v).rank - xx.edge(px).minlen
    }
    var cp = function(xx) {
      let px = new Ox({
          directed: !1
        }),
        gx = xx.nodes();
      if (0 === gx.length) throw new Error("Graph must have at least one node");
      let Zx, Px, Ux = gx[0],
        bx = xx.nodeCount();
      for (px.setNode(Ux, {}); vp(px, xx) < bx && (Zx = dp(px, xx), Zx);) Px = px.hasNode(Zx.v) ? Ip(xx, Zx) : -Ip(xx, Zx), Yp(px, xx, Px);
      return px
    };

    function vp(xx, px) {
      return xx.nodes().forEach((function gx(Zx) {
        let Px = px.nodeEdges(Zx);
        Px && Px.forEach((Px => {
          let Ux = Px.v,
            bx = Zx === Ux ? Px.w : Ux;
          !xx.hasNode(bx) && !Ip(px, Px) && (xx.setNode(bx, {}), xx.setEdge(Zx, bx, {}), gx(bx))
        }))
      })), xx.nodeCount()
    }

    function dp(xx, px) {
      return px.edges().reduce(((gx, Zx) => {
        let Px = Number.POSITIVE_INFINITY;
        return xx.hasNode(Zx.v) !== xx.hasNode(Zx.w) && (Px = Ip(px, Zx)), Px < gx[0] ? [Px, Zx] : gx
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Yp(xx, px, gx) {
      xx.nodes().forEach((xx => px.node(xx).rank += gx))
    }
    var {
      preorder: qp,
      postorder: hp
    } = cx, np = op;

    function op(xx) {
      xx = function(xx) {
        let px = (new Ox).setGraph(xx.graph());
        return xx.nodes().forEach((gx => px.setNode(gx, xx.node(gx)))), xx.edges().forEach((gx => {
          let Zx = px.edge(gx.v, gx.w) || {
              weight: 0,
              minlen: 1
            },
            Px = xx.edge(gx);
          px.setEdge(gx.v, gx.w, {
            weight: Zx.weight + Px.weight,
            minlen: Math.max(Zx.minlen, Px.minlen)
          })
        })), px
      }(xx), lp(xx);
      let px, gx, Zx = cp(xx);
      for (Cp(Zx), Lp(Zx, xx); px = Bp(Zx);) gx = ep(Zx, xx, px), Xp(Zx, xx, px, gx)
    }

    function Lp(xx, px) {
      let gx = hp(xx, xx.nodes());
      gx = gx.slice(0, gx.length - 1), gx.forEach((gx => function(xx, px, gx) {
        let Zx = xx.node(gx).parent,
          Px = xx.edge(gx, Zx);
        Px.cutvalue = Tp(xx, px, gx)
      }(xx, px, gx)))
    }

    function Tp(xx, px, gx) {
      let Zx = xx.node(gx).parent,
        Px = !0,
        Ux = px.edge(gx, Zx),
        bx = 0;
      Ux || (Px = !1, Ux = px.edge(Zx, gx)), bx = Ux.weight;
      let Fx = px.nodeEdges(gx);
      return Fx && Fx.forEach((Ux => {
        let Fx = Ux.v === gx,
          fx = Fx ? Ux.w : Ux.v;
        if (fx !== Zx) {
          let Zx = Fx === Px,
            zx = px.edge(Ux).weight;
          if (bx += Zx ? zx : -zx, function(xx, px, gx) {
              return xx.hasEdge(px, gx)
            }(xx, gx, fx)) {
            let px = xx.edge(gx, fx).cutvalue;
            bx += Zx ? -px : px
          }
        }
      })), bx
    }

    function Cp(xx, px) {
      arguments.length < 2 && (px = xx.nodes()[0]), Hp(xx, {}, 1, px)
    }

    function Hp(xx, px, gx, Zx, Px) {
      let Ux = gx,
        bx = xx.node(Zx);
      px[Zx] = !0;
      let Fx = xx.neighbors(Zx);
      return Fx && Fx.forEach((Px => {
        Object.hasOwn(px, Px) || (gx = Hp(xx, px, gx, Px, Zx))
      })), bx.low = Ux, bx.lim = gx++, Px ? bx.parent = Px : delete bx.parent, gx
    }

    function Bp(xx) {
      return xx.edges().find((px => xx.edge(px).cutvalue < 0))
    }

    function ep(xx, px, gx) {
      let Zx = gx.v,
        Px = gx.w;
      px.hasEdge(Zx, Px) || (Zx = gx.w, Px = gx.v);
      let Ux = xx.node(Zx),
        bx = xx.node(Px),
        Fx = Ux,
        fx = !1;
      return Ux.lim > bx.lim && (Fx = bx, fx = !0), px.edges().filter((px => fx === yp(xx, xx.node(px.v), Fx) && fx !== yp(xx, xx.node(px.w), Fx))).reduce(((xx, gx) => Ip(px, gx) < Ip(px, xx) ? gx : xx))
    }

    function Xp(xx, px, gx, Zx) {
      let Px = gx.v,
        Ux = gx.w;
      xx.removeEdge(Px, Ux), xx.setEdge(Zx.v, Zx.w, {}), Cp(xx), Lp(xx, px),
        function(xx, px) {
          let gx = xx.nodes().find((px => !xx.node(px).parent));
          if (!gx) return;
          let Zx = qp(xx, [gx]);
          Zx = Zx.slice(1), Zx.forEach((gx => {
            let Zx = xx.node(gx).parent,
              Px = px.edge(gx, Zx),
              Ux = !1;
            Px || (Px = px.edge(Zx, gx), Ux = !0), px.node(gx).rank = px.node(Zx).rank + (Ux ? Px.minlen : -Px.minlen)
          }))
        }(xx, px)
    }

    function yp(xx, px, gx) {
      return gx.low <= px.lim && px.lim <= gx.lim
    }
    op.initLowLimValues = Cp, op.initCutValues = Lp, op.calcCutValue = Tp, op.leaveEdge = Bp, op.enterEdge = ep, op.exchangeEdges = Xp;
    var Dp = function(xx) {
      let px = xx.graph().ranker;
      if ("function" == typeof px) return px(xx);
      switch (px) {
        case "network-simplex":
        default:
          Qp(xx);
          break;
        case "tight-tree":
          ! function(xx) {
            lp(xx), cp(xx)
          }(xx);
          break;
        case "longest-path":
          Jp(xx);
        case "none":
      }
    };
    var Jp = lp;

    function Qp(xx) {
      np(xx)
    }
    var Kp = function(xx) {
      let px = function(xx) {
          let px = {},
            gx = 0;

          function Zx(Px) {
            let Ux = gx;
            xx.children(Px).forEach(Zx), px[Px] = {
              low: Ux,
              lim: gx++
            }
          }
          return xx.children(Zp).forEach(Zx), px
        }(xx),
        gx = xx.graph();
      if (!Array.isArray(gx.dummyChains)) return;
      gx.dummyChains.forEach((gx => {
        let Zx = xx.node(gx),
          Px = Zx.edgeObj,
          Ux = function(xx, px, gx, Zx) {
            let Px, Ux = [],
              bx = [],
              Fx = Math.min(px[gx].low, px[Zx].low),
              fx = Math.max(px[gx].lim, px[Zx].lim);
            Px = gx;
            do {
              Px = xx.parent(Px), Ux.push(Px)
            } while (Px && (px[Px].low > Fx || fx > px[Px].lim));
            let zx = Px,
              kx = Zx;
            for (;
              (kx = xx.parent(kx)) !== zx;) bx.push(kx);
            return {
              path: Ux.concat(bx.reverse()),
              lca: zx
            }
          }(xx, px, Px.v, Px.w),
          bx = Ux.path,
          Fx = Ux.lca,
          fx = 0,
          zx = bx[fx],
          kx = !0;
        for (; gx !== Px.w;) {
          if (Zx = xx.node(gx), kx) {
            for (;
              (zx = bx[fx]) !== Fx && xx.node(zx).maxRank < Zx.rank;) fx++;
            zx === Fx && (kx = !1)
          }
          if (!kx) {
            for (; fx < bx.length - 1 && xx.node(bx[fx + 1]).minRank <= Zx.rank;) fx++;
            zx = bx[fx]
          }
          void 0 !== zx && xx.setParent(gx, zx), gx = xx.successors(gx)[0]
        }
      }))
    };

    function Wp(xx) {
      let px = Vx(xx, "root", {}, "_root"),
        gx = function(xx) {
          let px = {};

          function gx(Zx, Px) {
            let Ux = xx.children(Zx);
            Ux && Ux.length && Ux.forEach((xx => gx(xx, Px + 1))), px[Zx] = Px
          }
          return xx.children(Zp).forEach((xx => gx(xx, 1))), px
        }(xx),
        Zx = Object.values(gx),
        Px = rx(Math.max, Zx) - 1,
        Ux = 2 * Px + 1;
      xx.graph().nestingRoot = px, xx.edges().forEach((px => xx.edge(px).minlen *= Ux));
      let bx = function(xx) {
        return xx.edges().reduce(((px, gx) => px + xx.edge(gx).weight), 0)
      }(xx) + 1;
      xx.children(Zp).forEach((Zx => {
        tp(xx, px, Ux, bx, Px, gx, Zx)
      })), xx.graph().nodeRankFactor = Ux
    }

    function tp(xx, px, gx, Zx, Px, Ux, bx) {
      var Fx;
      let fx = xx.children(bx);
      if (!fx.length) return void(bx !== px && xx.setEdge(px, bx, {
        weight: 0,
        minlen: gx
      }));
      let zx = ux(xx, "_bt"),
        kx = ux(xx, "_bb"),
        sx = xx.node(bx);
      xx.setParent(zx, bx), sx.borderTop = zx, xx.setParent(kx, bx), sx.borderBottom = kx, fx.forEach((Fx => {
        var fx;
        tp(xx, px, gx, Zx, Px, Ux, Fx);
        let sx = xx.node(Fx),
          ax = sx.borderTop ? sx.borderTop : Fx,
          wx = sx.borderBottom ? sx.borderBottom : Fx,
          Nx = sx.borderTop ? Zx : 2 * Zx,
          lx = ax !== wx ? 1 : Px - (null != (fx = Ux[bx]) ? fx : 0) + 1;
        xx.setEdge(zx, ax, {
          weight: Nx,
          minlen: lx,
          nestingEdge: !0
        }), xx.setEdge(wx, kx, {
          weight: Nx,
          minlen: lx,
          nestingEdge: !0
        })
      })), xx.parent(bx) || xx.setEdge(px, zx, {
        weight: 0,
        minlen: Px + (null != (Fx = Ux[bx]) ? Fx : 0)
      })
    }
    var Op = function(xx) {
      xx.children(Zp).forEach((function px(gx) {
        let Zx = xx.children(gx),
          Px = xx.node(gx);
        if (Zx.length && Zx.forEach(px), Px && Object.hasOwn(Px, "minRank")) {
          Px.borderLeft = [], Px.borderRight = [];
          for (let px = Px.minRank, Zx = Px.maxRank + 1; px < Zx; ++px) Vp(xx, "borderLeft", "_bl", gx, Px, px), Vp(xx, "borderRight", "_br", gx, Px, px)
        }
      }))
    };

    function Vp(xx, px, gx, Zx, Px, Ux) {
      let bx = {
          width: 0,
          height: 0,
          rank: Ux,
          borderType: px
        },
        Fx = Px[px][Ux - 1],
        fx = Vx(xx, "border", bx, gx);
      Px[px][Ux] = fx, xx.setParent(fx, Zx), Fx && xx.setEdge(Fx, fx, {
        weight: 1
      })
    }

    function Mp(xx) {
      var px;
      let gx = null == (px = xx.graph().rankdir) ? void 0 : px.toLowerCase();
      ("bt" === gx || "rl" === gx) && function(xx) {
        xx.nodes().forEach((px => ip(xx.node(px)))), xx.edges().forEach((px => {
          var gx;
          let Zx = xx.edge(px);
          null == (gx = Zx.points) || gx.forEach(ip), Object.hasOwn(Zx, "y") && ip(Zx)
        }))
      }(xx), ("lr" === gx || "rl" === gx) && (function(xx) {
        xx.nodes().forEach((px => rp(xx.node(px)))), xx.edges().forEach((px => {
          var gx;
          let Zx = xx.edge(px);
          null == (gx = Zx.points) || gx.forEach(rp), Object.hasOwn(Zx, "x") && rp(Zx)
        }))
      }(xx), Gp(xx))
    }

    function Gp(xx) {
      xx.nodes().forEach((px => Sp(xx.node(px)))), xx.edges().forEach((px => Sp(xx.edge(px))))
    }

    function Sp(xx) {
      let px = xx.width;
      xx.width = xx.height, xx.height = px
    }

    function ip(xx) {
      xx.y = -xx.y
    }

    function rp(xx) {
      let px = xx.x;
      xx.x = xx.y, xx.y = px
    }

    function mp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gx = {},
        Zx = xx.nodes().filter((px => !xx.children(px).length)),
        Px = Zx.map((px => xx.node(px).rank)),
        Ux = xp(rx(Math.max, Px) + 1).map((() => []));
      return Zx.sort(((px, gx) => xx.node(px).rank - xx.node(gx).rank)).forEach((function Zx(Px) {
        if (gx[Px]) return;
        gx[Px] = !0;
        let bx = xx.node(Px);
        Ux[bx.rank].push(Px);
        let Fx = xx.successors(Px);
        Fx && [...Fx].sort(((gx, Zx) => function(gx, Zx) {
          let Px = xx.node(gx),
            Ux = xx.node(Zx);
          return Pp(px, Px, Ux)
        }(gx, Zx))).forEach(Zx)
      })), Ux
    }

    function Ep(xx, px) {
      let gx = 0;
      for (let Zx = 1; Zx < px.length; ++Zx) gx += jp(xx, px[Zx - 1], px[Zx]);
      return gx
    }

    function jp(xx, px, gx) {
      let Zx = function(xx, px) {
          return xx.reduce(((xx, gx, Zx) => (xx[gx] = px[Zx], xx)), {})
        }(gx, gx.map(((xx, px) => px))),
        Px = px.flatMap((px => {
          let gx = xx.outEdges(px);
          return gx ? gx.map((px => ({
            pos: Zx[px.w],
            weight: xx.edge(px).weight
          }))).sort(((xx, px) => xx.pos - px.pos)) : []
        })),
        Ux = 1;
      for (; Ux < gx.length;) Ux <<= 1;
      let bx = 2 * Ux - 1;
      Ux -= 1;
      let Fx = new Array(bx).fill(0),
        fx = 0;
      return Px.forEach((xx => {
        let px = xx.pos + Ux;
        Fx[px] += xx.weight;
        let gx = 0;
        for (; px > 0;) px % 2 && (gx += Fx[px + 1]), px = px - 1 >> 1, Fx[px] += xx.weight;
        fx += xx.weight * gx
      })), fx
    }

    function Rp(xx, px) {
      let gx = {};
      return xx.forEach(((xx, px) => {
          let Zx = {
            indegree: 0,
            in: [],
            out: [],
            vs: [xx.v],
            i: px
          };
          void 0 !== xx.barycenter && (Zx.barycenter = xx.barycenter, Zx.weight = xx.weight), gx[xx.v] = Zx
        })), px.edges().forEach((xx => {
          let px = gx[xx.v],
            Zx = gx[xx.w];
          void 0 !== px && void 0 !== Zx && (Zx.indegree++, px.out.push(Zx))
        })),
        function(xx) {
          let px = [];

          function gx(xx) {
            return px => {
              px.merged || (void 0 === px.barycenter || void 0 === xx.barycenter || px.barycenter >= xx.barycenter) && function(xx, px) {
                let gx = 0,
                  Zx = 0;
                xx.weight && (gx += xx.barycenter * xx.weight, Zx += xx.weight), px.weight && (gx += px.barycenter * px.weight, Zx += px.weight), xx.vs = px.vs.concat(xx.vs), xx.barycenter = gx / Zx, xx.weight = Zx, xx.i = Math.min(px.i, xx.i), px.merged = !0
              }(xx, px)
            }
          }

          function Zx(px) {
            return gx => {
              gx.in.push(px), 0 === --gx.indegree && xx.push(gx)
            }
          }
          for (; xx.length;) {
            let Px = xx.pop();
            px.push(Px), Px.in.reverse().forEach(gx(Px)), Px.out.forEach(Zx(Px))
          }
          return px.filter((xx => !xx.merged)).map((xx => pp(xx, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(gx).filter((xx => !xx.indegree)))
    }

    function Ap(xx, px, gx, Zx, Px) {
      let Ux = {},
        bx = null,
        Fx = null,
        fx = Px;
      "boolean" == typeof px ? (fx = px, Ux = {}) : px && (Ux = px, bx = null != gx ? gx : null, Fx = null != Zx ? Zx : null);
      let zx = function(xx, px) {
          let gx = {
            lhs: [],
            rhs: []
          };
          return xx.forEach((xx => {
            px(xx) ? gx.lhs.push(xx) : gx.rhs.push(xx)
          })), gx
        }(xx, (xx => Object.hasOwn(xx, "barycenter"))),
        kx = zx.lhs,
        sx = zx.rhs.sort(((xx, px) => px.i - xx.i)),
        ax = [],
        wx = 0,
        Nx = 0,
        lx = 0;
      kx.sort(function(xx, px, gx) {
        return (Zx, Px) => {
          if (Zx.barycenter < Px.barycenter) return -1;
          if (Zx.barycenter > Px.barycenter) return 1;
          if (xx && ("string" == typeof Zx.vs[0] || "string" == typeof Px.vs[0])) {
            let gx = xx.node(Zx.vs[0]),
              Ux = xx.node(Px.vs[0]),
              bx = Pp(px, gx, Ux);
            if (0 !== bx) return bx
          }
          return gx ? Px.i - Zx.i : Zx.i - Px.i
        }
      }(Fx, bx, !!fx));
      for (let [cx, vx] of Object.entries(Ux)) {
        let xx = kx.findIndex((xx => xx.vs[0] === cx));
        kx.splice(xx + 1, 0, vx)
      }
      lx = xg(ax, sx, lx), kx.forEach((xx => {
        lx += xx.vs.length, ax.push(xx.vs), wx += xx.barycenter * xx.weight, Nx += xx.weight, lx = xg(ax, sx, lx)
      }));
      let Ix = {
        vs: ax.flat(1)
      };
      return Nx && (Ix.barycenter = wx / Nx, Ix.weight = Nx), Ix
    }

    function xg(xx, px, gx) {
      let Zx;
      for (; px.length && (Zx = px[px.length - 1]).i <= gx;) px.pop(), xx.push(Zx.vs), gx++;
      return gx
    }

    function pg(xx, px, gx, Zx, Px) {
      var Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx;
      let Ix = null,
        cx = Px;
      "boolean" == typeof Zx ? (cx = Zx, Ix = null) : void 0 !== Zx && (Ix = Zx);
      let vx = xx.children(px),
        dx = xx.node(px),
        Yx = dx ? dx.borderLeft : void 0,
        qx = dx ? dx.borderRight : void 0,
        hx = {};
      Yx && (vx = vx.filter((xx => xx !== Yx && xx !== qx)));
      let nx = function(xx) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((px => {
          let gx = xx.inEdges(px);
          if (!gx || !gx.length) return {
            v: px
          };
          {
            let Zx = gx.reduce(((px, gx) => {
              let Zx = xx.edge(gx),
                Px = xx.node(gx.v);
              return {
                sum: px.sum + Zx.weight * Px.order,
                weight: px.weight + Zx.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: px,
              barycenter: Zx.sum / Zx.weight,
              weight: Zx.weight
            }
          }
        }))
      }(xx, vx);
      nx.forEach((px => {
        if (xx.children(px.v).length) {
          let {
            result: Zx
          } = pg(xx, px.v, gx, Ix, cx);
          hx[px.v] = Zx, Object.hasOwn(Zx, "barycenter") && function(xx, px) {
            void 0 !== xx.barycenter ? (xx.barycenter = (xx.barycenter * xx.weight + px.barycenter * px.weight) / (xx.weight + px.weight), xx.weight += px.weight) : (xx.barycenter = px.barycenter, xx.weight = px.weight)
          }(px, Zx)
        }
      }));
      let ox = Rp(nx, gx);
      ! function(xx, px) {
        xx.forEach((xx => {
          xx.vs = xx.vs.flatMap((xx => px[xx] ? px[xx].vs : xx))
        }))
      }(ox, hx);
      let Lx = {},
        Tx = !1;
      for (let Hx = 0; Hx < ox.length; Hx++)
        for (let px = Hx + 1; px < ox.length; px++)
          if (ox[Hx] && ox[px] && null != (Ux = ox[Hx]) && Ux.barycenter && null != (bx = ox[px]) && bx.barycenter && (null == (Fx = ox[Hx]) ? void 0 : Fx.barycenter) === ox[px].barycenter) {
            let gx = null != (zx = null == (fx = ox[Hx]) ? void 0 : fx.vs[0]) ? zx : "",
              Zx = null != (sx = null == (kx = ox[px]) ? void 0 : kx.vs[0]) ? sx : "",
              Px = xx.node(gx),
              Ux = xx.node(Zx);
            if ("edge" === Px.dummy && "edge" === Ux.dummy && (null == (ax = Px.edgeObj) ? void 0 : ax.v) === (null == (wx = Ux.edgeObj) ? void 0 : wx.v) && (null == (Nx = Px.edgeObj) ? void 0 : Nx.w) === (null == (lx = Ux.edgeObj) ? void 0 : lx.w)) {
              if (Px.edgeLabel.reversed) {
                Lx[Zx] = ox[Hx], ox.splice(Hx, 1), Hx--;
                break
              }
              Lx[gx] = ox[px], ox.splice(px, 1), px--
            } else Tx = !0
          } let Cx = Ap(ox, Lx, Ix, xx, cx);
      if (Yx && qx) {
        Cx.vs = [Yx, Cx.vs, qx].flat(1);
        let px = xx.predecessors(Yx);
        if (px && px.length) {
          let gx = xx.node(px[0]),
            Zx = xx.predecessors(qx),
            Px = xx.node(Zx[0]);
          Object.hasOwn(Cx, "barycenter") || (Cx.barycenter = 0, Cx.weight = 0), Cx.barycenter = (Cx.barycenter * Cx.weight + gx.order + Px.order) / (Cx.weight + 2), Cx.weight += 2
        }
      }
      return Object.defineProperty(Cx, "result", {
        value: Cx,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Cx, "usedBias", {
        value: Tx,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Cx
    }

    function gg(xx, px, gx, Zx) {
      Zx || (Zx = xx.nodes());
      let Px = function(xx) {
          let px;
          for (; xx.hasNode(px = Ax("_root")););
          return px
        }(xx),
        Ux = new Ox({
          compound: !0
        }).setGraph({
          root: Px
        }).setDefaultNodeLabel((px => xx.node(px)));
      return Zx.forEach((Zx => {
        let bx = xx.node(Zx),
          Fx = xx.parent(Zx);
        if (bx.rank === px || bx.minRank <= px && px <= bx.maxRank) {
          Ux.setNode(Zx), Ux.setParent(Zx, Fx || Px);
          let fx = xx[gx](Zx);
          fx && fx.forEach((px => {
            let gx = px.v === Zx ? px.w : px.v,
              Px = Ux.edge(gx, Zx),
              bx = void 0 !== Px ? Px.weight : 0;
            Ux.setEdge(gx, Zx, {
              weight: xx.edge(px).weight + bx
            })
          })), Object.hasOwn(bx, "minRank") && Ux.setNode(Zx, {
            borderLeft: bx.borderLeft[px],
            borderRight: bx.borderRight[px]
          })
        }
      })), Ux
    }

    function Zg(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof px.customOrder) return void px.customOrder(xx, Zg);
      let Zx = mx(xx),
        Px = Pg(xx, xp(1, Zx + 1), "inEdges"),
        Ux = Pg(xx, xp(Zx - 1, -1, -1), "outEdges"),
        bx = mp(xx, gx);
      if (bg(xx, bx), px.disableOptimalOrderHeuristic) return;
      let Fx, fx = Number.POSITIVE_INFINITY,
        zx = px.constraints || [];
      for (let kx = 0, sx = 0; sx < 4; ++kx, ++sx) {
        Ug(kx % 2 ? Px : Ux, kx % 4 >= 2, zx, gx), bx = Sx(xx);
        let px = Ep(xx, bx);
        px < fx ? (sx = 0, Fx = Object.assign({}, bx), fx = px) : px === fx && (Fx = structuredClone(bx))
      }
      bg(xx, Fx)
    }

    function Pg(xx, px, gx) {
      let Zx = new Map,
        Px = (xx, px) => {
          Zx.has(xx) || Zx.set(xx, []), Zx.get(xx).push(px)
        };
      for (let Ux of xx.nodes()) {
        let px = xx.node(Ux);
        if ("number" == typeof px.rank && Px(px.rank, Ux), "number" == typeof px.minRank && "number" == typeof px.maxRank)
          for (let xx = px.minRank; xx <= px.maxRank; xx++) xx !== px.rank && Px(xx, Ux)
      }
      return px.map((function(px) {
        return gg(xx, px, gx, Zx.get(px) || [])
      }))
    }

    function Ug(xx, px, gx, Zx) {
      let Px = !0,
        Ux = new Ox;
      xx.forEach((function(xx) {
        gx.forEach((xx => Ux.setEdge(xx.left, xx.right)));
        let bx = xx.graph().root,
          {
            result: Fx,
            usedBias: fx
          } = pg(xx, bx, Ux, Zx, Px);
        px && fx && (Px = !Px), Fx.vs.forEach(((px, gx) => xx.node(px).order = gx)),
          function(xx, px, gx) {
            let Zx, Px = {};
            gx.forEach((gx => {
              let Ux, bx, Fx = xx.parent(gx);
              for (; Fx;) {
                if (Ux = xx.parent(Fx), Ux ? (bx = Px[Ux], Px[Ux] = Fx) : (bx = Zx, Zx = Fx), bx && bx !== Fx) return void px.setEdge(bx, Fx);
                Fx = Ux
              }
            }))
          }(xx, Ux, Fx.vs)
      }))
    }

    function bg(xx, px) {
      Object.values(px).forEach((px => px.forEach(((px, gx) => xx.node(px).order = gx))))
    }

    function Fg(xx, px, gx) {
      if (px > gx) {
        let xx = px;
        px = gx, gx = xx
      }
      let Zx = xx[px];
      Zx || (xx[px] = Zx = {}), Zx[gx] = !0
    }

    function fg(xx, px, gx) {
      if (px > gx) {
        let xx = px;
        px = gx, gx = xx
      }
      let Zx = xx[px];
      return void 0 !== Zx && Object.hasOwn(Zx, gx)
    }

    function zg(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ux = {},
        bx = function(xx, px, gx, Zx) {
          let Px = new Ox,
            Ux = xx.graph(),
            bx = function(xx, px, gx) {
              return (Zx, Px, Ux) => {
                let bx, Fx = Zx.node(Px),
                  fx = Zx.node(Ux),
                  zx = 0;
                if (zx += Fx.width / 2, Object.hasOwn(Fx, "labelpos")) switch (Fx.labelpos.toLowerCase()) {
                  case "l":
                    bx = -Fx.width / 2;
                    break;
                  case "r":
                    bx = Fx.width / 2
                }
                if (bx && (zx += gx ? bx : -bx), bx = void 0, zx += (Fx.dummy ? px : xx) / 2, zx += (fx.dummy ? px : xx) / 2, zx += fx.width / 2, Object.hasOwn(fx, "labelpos")) switch (fx.labelpos.toLowerCase()) {
                  case "l":
                    bx = fx.width / 2;
                    break;
                  case "r":
                    bx = -fx.width / 2
                }
                return bx && (zx += gx ? bx : -bx), zx
              }
            }(Ux.nodesep, Ux.edgesep, Zx);
          return px.forEach((px => {
            let Zx;
            px.forEach((px => {
              let Ux = gx[px];
              if (void 0 !== Ux) {
                if (Px.setNode(Ux), void 0 !== Zx) {
                  let Fx = gx[Zx];
                  if (void 0 !== Fx) {
                    let gx = Px.edge(Fx, Ux);
                    Px.setEdge(Fx, Ux, Math.max(bx(xx, px, Zx), gx || 0))
                  }
                }
                Zx = px
              }
            }))
          })), Px
        }(xx, px, gx, Px),
        Fx = Px ? "borderLeft" : "borderRight";

      function fx(xx, px) {
        let gx = bx.nodes().slice(),
          Zx = {},
          Px = gx.pop();
        for (; Px;) {
          if (Zx[Px]) xx(Px);
          else {
            Zx[Px] = !0, gx.push(Px);
            for (let xx of px(Px)) gx.push(xx)
          }
          Px = gx.pop()
        }
      }
      return fx((function(xx) {
        let px = bx.inEdges(xx);
        Ux[xx] = px ? px.reduce(((xx, px) => {
          var gx;
          let Zx = null != (gx = Ux[px.v]) ? gx : 0,
            Px = bx.edge(px);
          return Math.max(xx, Zx + (void 0 !== Px ? Px : 0))
        }), 0) : 0
      }), (function(xx) {
        return bx.predecessors(xx) || []
      })), fx((function(px) {
        let gx = bx.outEdges(px),
          Zx = Number.POSITIVE_INFINITY;
        gx && (Zx = gx.reduce(((xx, px) => {
          let gx = Ux[px.w],
            Zx = bx.edge(px);
          return Math.min(xx, (void 0 !== gx ? gx : 0) - (void 0 !== Zx ? Zx : 0))
        }), Number.POSITIVE_INFINITY));
        let Px = xx.node(px);
        Zx !== Number.POSITIVE_INFINITY && Px.borderType !== Fx && (Ux[px] = Math.max(void 0 !== Ux[px] ? Ux[px] : 0, Zx))
      }), (function(xx) {
        return bx.successors(xx) || []
      })), Object.keys(Zx).forEach((xx => {
        var px;
        let Zx = gx[xx];
        void 0 !== Zx && (Ux[xx] = null != (px = Ux[Zx]) ? px : 0)
      })), Ux
    }

    function kg(xx, px) {
      let gx, Zx = Sx(xx),
        Px = Object.assign(function(xx, px) {
          let gx = {};
          return px.length && px.reduce((function(px, Zx) {
            let Px = 0,
              Ux = 0,
              bx = px.length,
              Fx = Zx[Zx.length - 1];
            return Zx.forEach(((px, fx) => {
              let zx = function(xx, px) {
                  if (xx.node(px).dummy) {
                    let gx = xx.predecessors(px);
                    if (gx) return gx.find((px => xx.node(px).dummy))
                  }
                }(xx, px),
                kx = zx ? xx.node(zx).order : bx;
              (zx || px === Fx) && (Zx.slice(Ux, fx + 1).forEach((px => {
                let Zx = xx.predecessors(px);
                Zx && Zx.forEach((Zx => {
                  let Ux = xx.node(Zx),
                    bx = Ux.order;
                  (bx < Px || kx < bx) && (!Ux.dummy || !xx.node(px).dummy) && Fg(gx, Zx, px)
                }))
              })), Ux = fx + 1, Px = kx)
            })), Zx
          })), gx
        }(xx, Zx), function(xx, px) {
          let gx = {};

          function Zx(px, Zx, Px, Ux, bx) {
            xp(Zx, Px).forEach((Zx => {
              let Px = px[Zx];
              if (void 0 !== Px && xx.node(Px).dummy) {
                let px = xx.predecessors(Px);
                px && px.forEach((px => {
                  if (void 0 === px) return;
                  let Zx = xx.node(px);
                  Zx.dummy && (Zx.order < Ux || Zx.order > bx) && Fg(gx, px, Px)
                }))
              }
            }))
          }
          return px.length && px.reduce((function(px, gx) {
            let Px = -1,
              Ux = -1,
              bx = 0;
            return gx.forEach(((Fx, fx) => {
              if ("border" === xx.node(Fx).dummy) {
                let px = xx.predecessors(Fx);
                if (px && px.length) {
                  let Fx = px[0];
                  if (void 0 === Fx) return;
                  Ux = xx.node(Fx).order, Zx(gx, bx, fx, Px, Ux), bx = fx, Px = Ux
                }
              }
              Zx(gx, bx, gx.length, Ux, px.length)
            })), gx
          })), gx
        }(xx, Zx)),
        Ux = {};
      ["u", "d"].forEach((bx => {
        gx = "u" === bx ? Zx : Object.values(Zx).reverse(), ["l", "r"].forEach((Zx => {
          "r" === Zx && (gx = gx.map((xx => Object.values(xx).reverse())));
          let Fx = function(xx, px, gx, Zx, Px) {
              let Ux = {},
                bx = {},
                Fx = {};
              return px.forEach((xx => {
                xx.forEach(((xx, px) => {
                  Ux[xx] = xx, bx[xx] = xx, Fx[xx] = px
                }))
              })), px.forEach((px => {
                let fx = -1,
                  zx = -1,
                  kx = !1,
                  sx = px,
                  ax = px.findIndex((px => (null == Px ? void 0 : Px.includes(px)) || sg(px, xx, Px)));
                ax > 0 && (sx = [px[ax], ...px.slice(0, ax), ...px.slice(ax + 1)], kx = !0), sx.forEach((px => {
                  var sx;
                  let ax = Zx(px);
                  if (ax && ax.length) {
                    null != Px && Px.includes(px) && (ax = ax.filter((px => sg(px, xx, Px))));
                    let Zx = ax.sort(((xx, px) => {
                        let gx = Fx[xx],
                          Zx = Fx[px];
                        return (void 0 !== gx ? gx : 0) - (void 0 !== Zx ? Zx : 0)
                      })),
                      wx = (Zx.length - 1) / 2;
                    for (let xx = Math.floor(wx), Px = Math.ceil(wx); xx <= Px; ++xx) {
                      let Px = Zx[xx];
                      if (void 0 === Px) continue;
                      let ax = Fx[Px];
                      if (void 0 !== ax && bx[px] === px && fx < ax && Fx[Px] !== zx && !fg(gx, px, Px)) {
                        let xx = Ux[Px];
                        void 0 !== xx && (bx[Px] = px, bx[px] = Ux[px] = xx, fx = ax, kx && (fx = -1, zx = null != (sx = Fx[Px]) ? sx : -1, kx = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Ux,
                align: bx
              }
            }(xx, gx, Px, (px => ("u" === bx ? xx.predecessors(px) : xx.successors(px)) || []), px),
            fx = zg(xx, gx, Fx.root, Fx.align, "r" === Zx);
          "r" === Zx && (fx = gp(fx, (xx => -xx))), Ux[bx + Zx] = fx
        }))
      }));
      let bx = function(xx, px) {
        return Object.values(px).reduce(((px, gx) => {
          let Zx = Number.NEGATIVE_INFINITY,
            Px = Number.POSITIVE_INFINITY;
          Object.entries(gx).forEach((px => {
            let [gx, Ux] = px, bx = function(xx, px) {
              return xx.node(px).width
            }(xx, gx) / 2;
            Zx = Math.max(Ux + bx, Zx), Px = Math.min(Ux - bx, Px)
          }));
          let Ux = Zx - Px;
          return Ux < px[0] && (px = [Ux, gx]), px
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(xx, Ux);
      return function(xx, px) {
          let gx = Object.values(px),
            Zx = rx(Math.min, gx),
            Px = rx(Math.max, gx);
          ["u", "d"].forEach((gx => {
            ["l", "r"].forEach((Ux => {
              let bx = gx + Ux,
                Fx = xx[bx];
              if (!Fx || Fx === px) return;
              let fx = Object.values(Fx),
                zx = Zx - rx(Math.min, fx);
              "l" !== Ux && (zx = Px - rx(Math.max, fx)), zx && (xx[bx] = gp(Fx, (xx => xx + zx)))
            }))
          }))
        }(Ux, bx),
        function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            gx = xx.ul;
          return gx ? gp(gx, ((gx, Zx) => {
            var Px, Ux;
            if (px) {
              let gx = px.toLowerCase(),
                Px = xx[gx];
              if (Px && void 0 !== Px[Zx]) return Px[Zx]
            }
            let bx = Object.values(xx).map((xx => {
              let px = xx[Zx];
              return void 0 !== px ? px : 0
            })).sort(((xx, px) => xx - px));
            return ((null != (Px = bx[1]) ? Px : 0) + (null != (Ux = bx[2]) ? Ux : 0)) / 2
          })) : {}
        }(Ux, xx.graph().align)
    }

    function sg(xx, px, gx) {
      var Zx;
      if (!gx) return !1;
      let Px = null == (Zx = px.node(xx)) ? void 0 : Zx.edgeObj;
      if (!Px || px.node(xx).edgeLabel.reversed) return !1;
      let Ux = gx.indexOf(null == Px ? void 0 : Px.v),
        bx = gx.indexOf(null == Px ? void 0 : Px.w);
      return -1 !== Ux && -1 !== bx && Ux === (bx + 1) % gx.length || Ux === (bx - 1) % gx.length
    }

    function ag(xx, px) {
      (function(xx) {
        let px = Sx(xx),
          gx = xx.graph(),
          Zx = gx.ranksep,
          Px = gx.rankalign,
          Ux = 0;
        px.forEach((px => {
          let gx = px.reduce(((px, gx) => {
            var Zx;
            let Px = null != (Zx = xx.node(gx).height) ? Zx : 0;
            return px > Px ? px : Px
          }), 0);
          px.forEach((px => {
            let Zx = xx.node(px);
            Zx.y = "top" === Px ? Ux + Zx.height / 2 : "bottom" === Px ? Ux + gx - Zx.height / 2 : Ux + gx / 2
          })), Ux += gx + Zx
        }))
      })(xx = Mx(xx)), Object.entries(kg(xx, px)).forEach((px => {
        let [gx, Zx] = px;
        return xx.node(gx).x = Zx
      }))
    }
    var wg = new WeakMap;

    function Ng(xx) {
      return Ig(xx, jx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), xx
    }

    function lg(xx, px, gx) {
      let Zx = px;
      for (; void 0 !== Zx;) {
        let px = xx.parent(Zx);
        if (px === gx) return Zx;
        Zx = px
      }
    }

    function Ig(xx, px, gx) {
      var Zx;
      let Px = xx.nodes().filter((px => xx.children(px).length)),
        Ux = {};
      Px.forEach((Zx => {
        let Px = xx.node(Zx);
        if (Px && Px.rankdir) {
          let bx = new Ox({
            multigraph: !0,
            compound: !0
          });
          bx.setGraph({
            rankdir: Px.rankdir
          });
          let Fx = xx.children(Zx);
          Fx.forEach((px => {
            let gx = {
              ...xx.node(px)
            };
            bx.setNode(px, gx);
            let Px = xx.parent(px);
            Px && Px !== Zx && Fx.includes(Px) && bx.setParent(px, Px)
          }));
          let fx = new Set;
          xx.edges().forEach((px => {
            let gx = lg(xx, px.v, Zx),
              Px = lg(xx, px.w, Zx);
            if (gx && Px && gx !== Px) {
              let Zx = `${gx}\0${Px}`;
              fx.has(Zx) || (fx.add(Zx), bx.setEdge(gx, Px, {
                ...xx.edge(px)
              }))
            }
          })), Ig(bx, px, gx);
          let zx = Cg(bx);
          cg(zx, px, gx, null), vg(bx, zx);
          let kx = 1 / 0,
            sx = 1 / 0,
            ax = -1 / 0,
            wx = -1 / 0;
          bx.nodes().forEach((xx => {
            if (xx === Zx) return;
            let px = bx.node(xx);
            px && "number" == typeof px.x && "number" == typeof px.y && "number" == typeof px.width && "number" == typeof px.height && (kx = Math.min(kx, px.x - px.width / 2), ax = Math.max(ax, px.x + px.width / 2), sx = Math.min(sx, px.y - px.height / 2), wx = Math.max(wx, px.y + px.height / 2))
          })), (!isFinite(kx) || !isFinite(sx) || !isFinite(ax) || !isFinite(wx)) && (kx = sx = 0, ax = wx = 0);
          let Nx = ax - kx,
            lx = wx - sx;
          Ux[Zx] = {
            minX: kx,
            Rg: sx,
            maxX: ax,
            Ag: wx,
            width: Nx,
            height: lx,
            offsetX: kx,
            offsetY: sx
          }, Px._dagreClusterSubgraph = bx
        }
      }));
      let bx = [],
        Fx = new Map;
      Px.forEach((px => {
        let gx = xx.node(px);
        gx && gx.rankdir && Ux[px] && Fx.set(px, (xx.children(px) || []).filter((xx => xx !== px)))
      }));
      let fx = new Set([...Fx.values()].flat()),
        zx = new Map;
      Fx.forEach(((px, gx) => {
        fx.has(gx) || zx.set(gx, (px => {
          let gx = [],
            Zx = (xx.children(px) || []).filter((xx => xx !== px));
          for (; Zx.length > 0;) {
            let px = Zx.shift();
            gx.push(px), (xx.children(px) || []).filter((xx => xx !== px)).forEach((xx => Zx.push(xx)))
          }
          return gx
        })(gx))
      }));
      let kx = new Set([...zx.values()].flat()),
        sx = xx => {
          for (let [px, gx] of zx)
            if (gx.includes(xx)) return px;
          return xx
        },
        ax = [];
      xx.edges().forEach((px => {
        (kx.has(px.v) || kx.has(px.w)) && ax.push({
          edge: px,
          label: xx.edge(px)
        })
      }));
      let wx = new Map;
      kx.forEach((px => {
        let gx = xx.parent(px);
        wx.set(px, "string" == typeof gx ? gx : void 0)
      })), zx.forEach(((px, gx) => {
        let Zx = xx.node(gx),
          Px = [];
        px.forEach((px => {
          let gx = xx.node(px);
          gx && (Px.push({
            id: px,
            node: gx,
            parent: wx.get(px)
          }), xx.removeNode(px))
        }));
        let Fx = ax.filter((xx => {
            let {
              edge: gx
            } = xx;
            return px.includes(gx.v) || px.includes(gx.w)
          })),
          fx = Ux[gx];
        Zx && (bx.push({
          clusterId: gx,
          subgraph: Zx._dagreClusterSubgraph,
          bounds: fx,
          children: px,
          removedNodes: Px,
          removedEdges: Fx
        }), Zx.width = fx.width, Zx.height = fx.height)
      }));
      let Nx = new Set;
      ax.forEach((px => {
        let {
          edge: gx,
          label: Zx
        } = px, Px = sx(gx.v), Ux = sx(gx.w);
        if (Px !== Ux && xx.hasNode(Px) && xx.hasNode(Ux)) {
          let px = `${Px}\0${Ux}`;
          Nx.has(px) || (Nx.add(px), xx.setEdge(Px, Ux, {
            ...Zx,
            width: 0,
            height: 0
          }))
        }
      }));
      let lx = Cg(xx),
        Ix = cg(lx, px, gx, null != (Zx = wg.get(xx)) ? Zx : null);
      wg.set(xx, Ix), vg(xx, lx), Nx.forEach((px => {
        let gx = px.indexOf("\0"),
          Zx = px.slice(0, gx),
          Px = px.slice(gx + 1);
        xx.hasEdge(Zx, Px) && xx.removeEdge(Zx, Px)
      })), bx.forEach((px => {
        let {
          clusterId: gx,
          subgraph: Zx,
          bounds: Px,
          removedNodes: Ux,
          removedEdges: bx
        } = px;
        var Fx, fx;
        let zx = xx.node(gx),
          kx = null != (Fx = null == zx ? void 0 : zx.x) ? Fx : 0,
          sx = null != (fx = null == zx ? void 0 : zx.y) ? fx : 0,
          ax = (Px.minX + Px.maxX) / 2,
          wx = (Px.Rg + Px.Ag) / 2;
        Ux.forEach((px => {
          let {
            id: gx,
            node: Zx,
            parent: Px
          } = px;
          xx.setNode(gx, Zx), void 0 !== Px && xx.setParent(gx, Px)
        })), bx.forEach((px => {
          let {
            edge: gx,
            label: Zx
          } = px;
          xx.setEdge(gx, Zx)
        })), Zx.nodes().forEach((px => {
          if (px === gx) return;
          let Px = Zx.node(px),
            Ux = xx.node(px);
          Ux && Px && "number" == typeof Px.x && "number" == typeof Px.y && (Ux.x = kx + (Px.x - ax), Ux.y = sx + (Px.y - wx))
        })), delete zx._dagreClusterSubgraph
      })), Px.forEach((px => {
        var gx, Zx;
        let Px = xx.node(px),
          bx = Ux[px];
        if (Px && Px.rankdir && Px._dagreClusterSubgraph && bx) {
          let Ux = Px._dagreClusterSubgraph,
            Fx = null != (gx = Px.x) ? gx : 0,
            fx = null != (Zx = Px.y) ? Zx : 0,
            zx = (bx.minX + bx.maxX) / 2,
            kx = (bx.Rg + bx.Ag) / 2;
          Ux.nodes().forEach((gx => {
            if (gx === px) return;
            let Zx = Ux.node(gx),
              Px = xx.node(gx);
            if (Px && Zx && "number" == typeof Zx.x && "number" == typeof Zx.y) {
              let xx = Zx.x - zx,
                px = Zx.y - kx;
              Px.x = Fx + xx, Px.y = fx + px
            }
          })), delete Px._dagreClusterSubgraph
        }
      }))
    }

    function cg(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Px, Ux;
      let bx = !1 !== (null == gx ? void 0 : gx.useDynamic),
        Fx = bx && null != (Px = null == Zx ? void 0 : Zx.graph) ? Px : null,
        fx = bx && null != (Ux = null == Zx ? void 0 : Zx.rawNodes) ? Ux : null;
      px("    makeSpaceForEdgeLabels", (() => function(xx) {
        let px = xx.graph();
        px.ranksep /= 2, xx.edges().forEach((gx => {
          var Zx;
          let Px = xx.edge(gx);
          Px.minlen *= 2, "c" !== (null != (Zx = Px.labelpos) ? Zx : "r").toLowerCase() && ("TB" === px.rankdir || "BT" === px.rankdir ? Px.width += Px.labeloffset : Px.height += Px.labeloffset)
        }))
      }(xx))), px("    removeSelfEdges", (() => function(xx) {
        xx.edges().forEach((px => {
          if (px.v === px.w) {
            let gx = xx.node(px.v);
            gx.selfEdges || (gx.selfEdges = []), gx.selfEdges.push({
              e: px,
              label: xx.edge(px)
            }), xx.removeEdge(px)
          }
        }))
      }(xx))), px("    acyclic", (() => wp(xx, Fx))), px("    nestingGraph.run", (() => Wp(xx))), px("    rank", (() => Dp(Mx(xx)))), px("    injectEdgeLabelProxies", (() => function(xx) {
        xx.edges().forEach((px => {
          let gx = xx.edge(px);
          if (gx.width && gx.height) {
            let gx = xx.node(px.v),
              Zx = {
                rank: (xx.node(px.w).rank - gx.rank) / 2 + gx.rank,
                e: px
              };
            Vx(xx, "edge-proxy", Zx, "_ep")
          }
        }))
      }(xx))), px("    removeEmptyRanks", (() => function(xx) {
        let px = xx.nodes().map((px => xx.node(px).rank)).filter((xx => void 0 !== xx)),
          gx = rx(Math.min, px),
          Zx = [];
        xx.nodes().forEach((px => {
          let Px = xx.node(px).rank - gx;
          Zx[Px] || (Zx[Px] = []), Zx[Px].push(px)
        }));
        let Px = 0,
          Ux = xx.graph().nodeRankFactor;
        Array.from(Zx).forEach(((px, gx) => {
          void 0 === px && gx % Ux !== 0 ? --Px : void 0 !== px && Px && px.forEach((px => xx.node(px).rank += Px))
        }))
      }(xx))), px("    nestingGraph.cleanup", (() => function(xx) {
        let px = xx.graph();
        xx.removeNode(px.nestingRoot), delete px.nestingRoot, xx.edges().forEach((px => {
          xx.edge(px).nestingEdge && xx.removeEdge(px)
        }))
      }(xx))), px("    normalizeRanks", (() => function(xx) {
        let px = xx.nodes().map((px => {
            let gx = xx.node(px).rank;
            return void 0 === gx ? Number.MAX_VALUE : gx
          })),
          gx = rx(Math.min, px);
        xx.nodes().forEach((px => {
          let Zx = xx.node(px);
          Object.hasOwn(Zx, "rank") && (Zx.rank -= gx)
        }))
      }(xx))), px("    assignRankMinMax", (() => function(xx) {
        let px = 0;
        xx.nodes().forEach((gx => {
          let Zx = xx.node(gx);
          Zx.borderTop && (Zx.minRank = xx.node(Zx.borderTop).rank, Zx.maxRank = xx.node(Zx.borderBottom).rank, px = Math.max(px, Zx.maxRank))
        })), xx.graph().maxRank = px
      }(xx))), px("    removeEdgeLabelProxies", (() => function(xx) {
        xx.nodes().forEach((px => {
          let gx = xx.node(px);
          if ("edge-proxy" === gx.dummy) {
            let Zx = gx;
            xx.edge(Zx.e).labelRank = gx.rank, xx.removeNode(px)
          }
        }))
      }(xx))), px("    normalize.run", (() => Np(xx))), px("    parentDummyChains", (() => Kp(xx))), px("    addBorderSegments", (() => Op(xx))), px("    order", (() => Zg(xx, gx, fx))), px("    insertSelfEdges", (() => function(xx) {
        Sx(xx).forEach((px => {
          let gx = 0;
          px.forEach(((px, Zx) => {
            let Px = xx.node(px);
            "number" != typeof Px.rank && (Px.rank = 0), Px.order = Zx + gx, (Px.selfEdges || []).forEach((px => {
              Vx(xx, "selfedge", {
                width: px.label.width,
                height: px.label.height,
                rank: Px.rank,
                order: Zx + ++gx,
                e: px.e,
                edgeLabel: px.label
              }, "_se"), (!Array.isArray(px.label.points) || 7 !== px.label.points.length) && (px.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete Px.selfEdges
          }))
        }))
      }(xx))), px("    adjustCoordinateSystem", (() => function(xx) {
        var px;
        let gx = null == (px = xx.graph().rankdir) ? void 0 : px.toLowerCase();
        ("lr" === gx || "rl" === gx) && Gp(xx)
      }(xx))), px("    position", (() => ag(xx, gx.corePath))), px("    positionSelfEdges", (() => function(xx) {
        xx.nodes().forEach((px => {
          let gx = xx.node(px),
            Zx = xx => "number" == typeof xx && isFinite(xx);
          if ("selfedge" === gx.dummy) {
            let Px = gx,
              Ux = xx.node(Px.e.v),
              bx = Zx(null == Ux ? void 0 : Ux.x) ? Ux.x : 0,
              Fx = Zx(null == Ux ? void 0 : Ux.y) ? Ux.y : 0,
              fx = Zx(null == Ux ? void 0 : Ux.width) ? Ux.width : 0,
              zx = Zx(null == Ux ? void 0 : Ux.height) ? Ux.height : 0,
              kx = Zx(gx.x) ? gx.x : bx,
              sx = Zx(gx.y) ? gx.y : Fx,
              ax = fx / 2,
              wx = zx / 2;
            Px.edgeLabel.points = [{
              x: kx + ax,
              y: sx - wx
            }, {
              x: kx + ax,
              y: sx - wx
            }, {
              x: kx,
              y: sx
            }, {
              x: kx - ax,
              y: sx + wx
            }, {
              x: kx - ax,
              y: sx + wx
            }, {
              x: kx,
              y: sx
            }, {
              x: kx,
              y: sx
            }], Px.edgeLabel.x = kx, Px.edgeLabel.y = sx, xx.setEdge(Px.e, Px.edgeLabel), xx.removeNode(px)
          } else gx && Array.isArray(gx.selfEdges) && gx.selfEdges.forEach((xx => {
            if (!Array.isArray(xx.label.points) || 7 !== xx.label.points.length) {
              let px = Zx(gx.x) ? gx.x : 0,
                Px = Zx(gx.y) ? gx.y : 0,
                Ux = (Zx(gx.width) ? gx.width : 0) / 2,
                bx = (Zx(gx.height) ? gx.height : 0) / 2;
              xx.label.points = [{
                x: px + Ux,
                y: Px - bx
              }, {
                x: px + Ux,
                y: Px - bx
              }, {
                x: px,
                y: Px
              }, {
                x: px - Ux,
                y: Px + bx
              }, {
                x: px - Ux,
                y: Px + bx
              }, {
                x: px,
                y: Px
              }, {
                x: px,
                y: Px
              }]
            }
          }))
        }))
      }(xx)));
      let zx = JSON.parse(JSON.stringify(xx._nodes));
      return px("    removeBorderNodes", (() => function(xx) {
        xx.nodes().forEach((px => {
          if (xx.children(px).length) {
            let gx = xx.node(px),
              Zx = xx.node(gx.borderTop),
              Px = xx.node(gx.borderBottom),
              Ux = xx.node(gx.borderLeft[gx.borderLeft.length - 1]),
              bx = xx.node(gx.borderRight[gx.borderRight.length - 1]);
            gx.width = Math.abs(bx.x - Ux.x), gx.height = Math.abs(Px.y - Zx.y), gx.x = Ux.x + gx.width / 2, gx.y = Zx.y + gx.height / 2
          }
        })), xx.nodes().forEach((px => {
          "border" === xx.node(px).dummy && xx.removeNode(px)
        }))
      }(xx))), px("    normalize.undo", (() => function(xx) {
        xx.graph().dummyChains.forEach((px => {
          let gx, Zx = xx.node(px),
            Px = Zx.edgeLabel;
          for (xx.setEdge(Zx.edgeObj, Px); Zx.dummy;) gx = xx.successors(px)[0], xx.removeNode(px), Px.points.push({
            x: Zx.x,
            y: Zx.y
          }), "edge-label" === Zx.dummy && (Px.x = Zx.x, Px.y = Zx.y, Px.width = Zx.width, Px.height = Zx.height), px = gx, Zx = xx.node(px)
        }))
      }(xx))), px("    fixupEdgeLabelCoords", (() => function(xx) {
        xx.edges().forEach((px => {
          let gx = xx.edge(px);
          if (Object.hasOwn(gx, "x")) switch (("l" === gx.labelpos || "r" === gx.labelpos) && (gx.width -= gx.labeloffset), gx.labelpos) {
            case "l":
              gx.x -= gx.width / 2 + gx.labeloffset;
              break;
            case "r":
              gx.x += gx.width / 2 + gx.labeloffset
          }
        }))
      }(xx))), px("    undoCoordinateSystem", (() => Mp(xx))), px("    translateGraph", (() => function(xx) {
        let px = Number.POSITIVE_INFINITY,
          gx = 0,
          Zx = Number.POSITIVE_INFINITY,
          Px = 0,
          Ux = xx.graph(),
          bx = Ux.marginx || 0,
          Fx = Ux.marginy || 0;

        function fx(xx) {
          let Ux = xx.x,
            bx = xx.y,
            Fx = xx.width,
            fx = xx.height;
          px = Math.min(px, Ux - Fx / 2), gx = Math.max(gx, Ux + Fx / 2), Zx = Math.min(Zx, bx - fx / 2), Px = Math.max(Px, bx + fx / 2)
        }
        xx.nodes().forEach((px => fx(xx.node(px)))), xx.edges().forEach((px => {
          let gx = xx.edge(px);
          Object.hasOwn(gx, "x") && fx(gx)
        })), px -= bx, Zx -= Fx, xx.nodes().forEach((gx => {
          let Px = xx.node(gx);
          Px.x -= px, Px.y -= Zx
        })), xx.edges().forEach((gx => {
          let Px = xx.edge(gx);
          Px.points.forEach((xx => {
            xx.x -= px, xx.y -= Zx
          })), Object.hasOwn(Px, "x") && (Px.x -= px), Object.hasOwn(Px, "y") && (Px.y -= Zx)
        })), Ux.width = gx - px + bx, Ux.height = Px - Zx + Fx
      }(xx))), px("    assignNodeIntersects", (() => function(xx) {
        xx.edges().forEach((px => {
          if (px.v === px.w) return;
          let gx, Zx, Px = xx.edge(px),
            Ux = xx.node(px.v),
            bx = xx.node(px.w);
          Px.points ? (gx = Px.points[0], Zx = Px.points[Px.points.length - 1]) : (Px.points = [], gx = bx, Zx = Ux), Px.points.unshift(Gx(Ux, gx)), Px.points.push(Gx(bx, Zx))
        }))
      }(xx))), px("    reversePoints", (() => function(xx) {
        xx.edges().forEach((px => {
          let gx = xx.edge(px);
          gx.reversed && gx.points.reverse()
        }))
      }(xx))), px("    acyclic.undo", (() => function(xx) {
        xx.edges().forEach((px => {
          let gx = xx.edge(px);
          if (gx.reversed) {
            xx.removeEdge(px);
            let Zx = gx.forwardName;
            delete gx.reversed, delete gx.forwardName, xx.setEdge(px.w, px.v, gx, Zx)
          }
        }))
      }(xx))), {
        graph: xx,
        rawNodes: zx
      }
    }

    function vg(xx, px) {
      xx.nodes().forEach((gx => {
        let Zx = xx.node(gx),
          Px = px.node(gx);
        Zx && (Zx.x = Px.x, Zx.y = Px.y, Zx.order = Px.order, Zx.rank = Px.rank, px.children(gx).length && (Zx.width = Px.width, Zx.height = Px.height))
      })), xx.edges().forEach((gx => {
        let Zx = xx.edge(gx),
          Px = px.edge(gx);
        Zx.points = Px.points, Object.hasOwn(Px, "x") && (Zx.x = Px.x, Zx.y = Px.y)
      })), xx.graph().width = px.graph().width, xx.graph().height = px.graph().height
    }
    var dg = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Yg = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      qg = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      hg = ["width", "height", "rank"],
      ng = {
        width: 0,
        height: 0
      },
      og = ["minlen", "weight", "width", "height", "labeloffset"],
      Lg = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Tg = ["labelpos"];

    function Cg(xx) {
      let px = new Ox({
          multigraph: !0,
          compound: !0
        }),
        gx = Bg(xx.graph());
      return px.setGraph(Object.assign({}, Yg, Hg(gx, dg), pp(gx, qg))), xx.nodes().forEach((gx => {
        let Zx = Hg(Bg(xx.node(gx)), hg);
        Object.keys(ng).forEach((xx => {
          void 0 === Zx[xx] && (Zx[xx] = ng[xx])
        })), px.setNode(gx, Zx);
        let Px = xx.parent(gx);
        void 0 !== Px && px.setParent(gx, Px)
      })), xx.edges().forEach((gx => {
        let Zx = Bg(xx.edge(gx));
        px.setEdge(gx, Object.assign({}, Lg, Hg(Zx, og), pp(Zx, Tg)))
      })), px
    }

    function Hg(xx, px) {
      return gp(pp(xx, px), Number)
    }

    function Bg(xx) {
      let px = {};
      return xx && Object.entries(xx).forEach((xx => {
        let [gx, Zx] = xx;
        "string" == typeof gx && (gx = gx.toLowerCase()), px[gx] = Zx
      })), px
    }

    function eg(xx) {
      let px = Sx(xx),
        gx = new Ox({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return xx.nodes().forEach((px => {
        gx.setNode(px, {
          label: px
        }), gx.setParent(px, "layer" + xx.node(px).rank)
      })), xx.edges().forEach((xx => gx.setEdge(xx.v, xx.w, {}, xx.name))), px.forEach(((xx, px) => {
        let Zx = "layer" + px;
        gx.setNode(Zx, {
          rank: "same"
        }), xx.reduce(((xx, px) => (gx.setEdge(xx, px, {
          style: "invis"
        }), px)))
      })), gx
    }
    var Xg = {
        time: Ex,
        notime: jx
      },
      yg = {
        graphlib: Ux,
        version: Up,
        layout: Ng,
        debug: eg,
        util: {
          time: Ex,
          notime: jx
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);