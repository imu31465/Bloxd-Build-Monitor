/*! For license information please see v5qzeo.153.e3470df2.chunk.js.LICENSE.txt */
export const id = 153;
export const ids = [153];
export const modules = {
  9195: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      Graph: () => UY,
      debug: () => wb,
      default: () => gb,
      graphlib: () => vY,
      layout: () => Cb,
      util: () => db,
      version: () => vQ
    });
    var lY = Object.defineProperty,
      HY = (YY, QY, bY) => ((YY, QY, bY) => QY in YY ? lY(YY, QY, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bY
      }) : YY[QY] = bY)(YY, "symbol" != typeof QY ? QY + "" : QY, bY),
      vY = {};
    ((YY, QY) => {
      for (var bY in QY) lY(YY, bY, {
        get: QY[bY],
        enumerable: !0
      })
    })(vY, {
      Graph: () => UY,
      alg: () => KY
    });
    var qY = Object.defineProperty,
      BY = (YY, QY) => {
        for (var bY in QY) qY(YY, bY, {
          get: QY[bY],
          enumerable: !0
        })
      },
      VY = class {
        constructor(YY) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, YY && (this._isDirected = !("directed" in YY) || YY.directed, this._isMultigraph = "multigraph" in YY && YY.multigraph, this._isCompound = "compound" in YY && YY.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(YY) {
          return this._label = YY, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(YY) {
          return this._defaultNodeLabelFn = "function" != typeof YY ? () => YY : YY, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((YY => 0 === Object.keys(this._in[YY]).length))
        }
        sinks() {
          return this.nodes().filter((YY => 0 === Object.keys(this._out[YY]).length))
        }
        setNodes(YY, QY) {
          return YY.forEach((YY => {
            void 0 !== QY ? this.setNode(YY, QY) : this.setNode(YY)
          })), this
        }
        setNode(YY, QY) {
          return YY in this._nodes ? (arguments.length > 1 && (this._nodes[YY] = QY), this) : (this._nodes[YY] = arguments.length > 1 ? QY : this._defaultNodeLabelFn(YY), this._isCompound && (this._parent[YY] = "\0", this._children[YY] = {}, this._children["\0"][YY] = !0), this._in[YY] = {}, this._preds[YY] = {}, this._out[YY] = {}, this._sucs[YY] = {}, ++this._nodeCount, this)
        }
        node(YY) {
          return this._nodes[YY]
        }
        hasNode(YY) {
          return YY in this._nodes
        }
        removeNode(YY) {
          if (YY in this._nodes) {
            let QY = YY => this.removeEdge(this._edgeObjs[YY]);
            delete this._nodes[YY], this._isCompound && (this._removeFromParentsChildList(YY), delete this._parent[YY], this.children(YY).forEach((YY => {
              this.setParent(YY)
            })), delete this._children[YY]), Object.keys(this._in[YY]).forEach(QY), delete this._in[YY], delete this._preds[YY], Object.keys(this._out[YY]).forEach(QY), delete this._out[YY], delete this._sucs[YY], --this._nodeCount
          }
          return this
        }
        setParent(YY, QY) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === QY) QY = "\0";
          else {
            for (let bY = QY += ""; void 0 !== bY; bY = this.parent(bY))
              if (bY === YY) throw new Error("Setting " + QY + " as parent of " + YY + " would create a cycle");
            this.setNode(QY)
          }
          return this.setNode(YY), this._removeFromParentsChildList(YY), this._parent[YY] = QY, this._children[QY][YY] = !0, this
        }
        parent(YY) {
          if (this._isCompound) {
            let QY = this._parent[YY];
            if ("\0" !== QY) return QY
          }
        }
        children() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let QY = this._children[YY];
            if (QY) return Object.keys(QY)
          } else {
            if ("\0" === YY) return this.nodes();
            if (this.hasNode(YY)) return []
          }
          return []
        }
        predecessors(YY) {
          let QY = this._preds[YY];
          if (QY) return Object.keys(QY)
        }
        successors(YY) {
          let QY = this._sucs[YY];
          if (QY) return Object.keys(QY)
        }
        neighbors(YY) {
          let QY = this.predecessors(YY);
          if (QY) {
            let bY = new Set(QY),
              lY = this.successors(YY);
            if (lY)
              for (let YY of lY) bY.add(YY);
            return Array.from(bY.values())
          }
        }
        isLeaf(YY) {
          var QY;
          let bY;
          return bY = this.isDirected() ? this.successors(YY) : this.neighbors(YY), 0 === (null != (QY = null == bY ? void 0 : bY.length) ? QY : 0)
        }
        filterNodes(YY) {
          let QY = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          QY.setGraph(this.graph()), Object.entries(this._nodes).forEach((bY => {
            let [lY, HY] = bY;
            YY(lY) && QY.setNode(lY, HY)
          })), Object.values(this._edgeObjs).forEach((YY => {
            QY.hasNode(YY.v) && QY.hasNode(YY.w) && QY.setEdge(YY, this.edge(YY))
          }));
          let bY = {},
            lY = YY => {
              let HY = this.parent(YY);
              return !HY || QY.hasNode(HY) ? (bY[YY] = HY, HY) : HY in bY ? bY[HY] : lY(HY)
            };
          return this._isCompound && QY.nodes().forEach((YY => QY.setParent(YY, lY(YY)))), QY
        }
        setDefaultEdgeLabel(YY) {
          return this._defaultEdgeLabelFn = "function" != typeof YY ? () => YY : YY, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(YY, QY) {
          return YY.reduce(((YY, bY) => (void 0 !== QY ? this.setEdge(YY, bY, QY) : this.setEdge(YY, bY), bY))), this
        }
        setEdge(YY, QY, bY, lY) {
          let HY, vY, qY, BY, VY = !1;
          "object" == typeof YY && null !== YY && "v" in YY ? (HY = YY.v, vY = YY.w, qY = YY.name, 2 === arguments.length && (BY = QY, VY = !0)) : (HY = YY, vY = QY, qY = lY, arguments.length > 2 && (BY = bY, VY = !0)), HY = "" + HY, vY = "" + vY, void 0 !== qY && (qY = "" + qY);
          let pY = ZY(this._isDirected, HY, vY, qY);
          if (pY in this._edgeLabels) return VY && (this._edgeLabels[pY] = BY), this;
          if (void 0 !== qY && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(HY), this.setNode(vY), this._edgeLabels[pY] = VY ? BY : this._defaultEdgeLabelFn(HY, vY, qY);
          let fY = function(YY, QY, bY, lY) {
            let HY = "" + QY,
              vY = "" + bY;
            if (!YY && HY > vY) {
              let YY = HY;
              HY = vY, vY = YY
            }
            let qY = {
              v: HY,
              w: vY
            };
            return lY && (qY.name = lY), qY
          }(this._isDirected, HY, vY, qY);
          return HY = fY.v, vY = fY.w, Object.freeze(fY), this._edgeObjs[pY] = fY, yY(this._preds[vY], HY), yY(this._sucs[HY], vY), this._in[vY][pY] = fY, this._out[HY][pY] = fY, this._edgeCount++, this
        }
        edge(YY, QY, bY) {
          let lY = 1 === arguments.length ? fY(this._isDirected, YY) : ZY(this._isDirected, YY, QY, bY);
          return this._edgeLabels[lY]
        }
        edgeAsObj(YY, QY, bY) {
          let lY = 1 === arguments.length ? this.edge(YY) : this.edge(YY, QY, bY);
          return "object" != typeof lY || null === lY ? {
            label: lY
          } : lY
        }
        hasEdge(YY, QY, bY) {
          return (1 === arguments.length ? fY(this._isDirected, YY) : ZY(this._isDirected, YY, QY, bY)) in this._edgeLabels
        }
        removeEdge(YY, QY, bY) {
          let lY = 1 === arguments.length ? fY(this._isDirected, YY) : ZY(this._isDirected, YY, QY, bY),
            HY = this._edgeObjs[lY];
          if (HY) {
            let YY = HY.v,
              QY = HY.w;
            delete this._edgeLabels[lY], delete this._edgeObjs[lY], pY(this._preds[QY], YY), pY(this._sucs[YY], QY), delete this._in[QY][lY], delete this._out[YY][lY], this._edgeCount--
          }
          return this
        }
        inEdges(YY, QY) {
          return this.isDirected() ? this.filterEdges(this._in[YY], YY, QY) : this.nodeEdges(YY, QY)
        }
        outEdges(YY, QY) {
          return this.isDirected() ? this.filterEdges(this._out[YY], YY, QY) : this.nodeEdges(YY, QY)
        }
        nodeEdges(YY, QY) {
          if (YY in this._nodes) return this.filterEdges({
            ...this._in[YY],
            ...this._out[YY]
          }, YY, QY)
        }
        _removeFromParentsChildList(YY) {
          delete this._children[this._parent[YY]][YY]
        }
        filterEdges(YY, QY, bY) {
          if (!YY) return;
          let lY = Object.values(YY);
          return bY ? lY.filter((YY => YY.v === QY && YY.w === bY || YY.v === bY && YY.w === QY)) : lY
        }
      };

    function yY(YY, QY) {
      YY[QY] ? YY[QY]++ : YY[QY] = 1
    }

    function pY(YY, QY) {
      void 0 !== YY[QY] && !--YY[QY] && delete YY[QY]
    }

    function ZY(YY, QY, bY, lY) {
      let HY = "" + QY,
        vY = "" + bY;
      if (!YY && HY > vY) {
        let YY = HY;
        HY = vY, vY = YY
      }
      return HY + "\x01" + vY + "\x01" + (void 0 === lY ? "\0" : lY)
    }

    function fY(YY, QY) {
      return ZY(YY, QY.v, QY.w, QY.name)
    }

    function CY(YY) {
      let QY = {
          options: {
            directed: YY.isDirected(),
            multigraph: YY.isMultigraph(),
            compound: YY.isCompound()
          },
          nodes: oY(YY),
          edges: FY(YY)
        },
        bY = YY.graph();
      return void 0 !== bY && (QY.value = structuredClone(bY)), QY
    }

    function oY(YY) {
      return YY.nodes().map((QY => {
        let bY = YY.node(QY),
          lY = YY.parent(QY),
          HY = {
            v: QY
          };
        return void 0 !== bY && (HY.value = bY), void 0 !== lY && (HY.parent = lY), HY
      }))
    }

    function FY(YY) {
      return YY.edges().map((QY => {
        let bY = YY.edge(QY),
          lY = {
            v: QY.v,
            w: QY.w
          };
        return void 0 !== QY.name && (lY.name = QY.name), void 0 !== bY && (lY.value = bY), lY
      }))
    }

    function xY(YY) {
      let QY = new VY(YY.options);
      return void 0 !== YY.value && QY.setGraph(YY.value), YY.nodes.forEach((YY => {
        QY.setNode(YY.v, YY.value), YY.parent && QY.setParent(YY.v, YY.parent)
      })), YY.edges.forEach((YY => {
        QY.setEdge({
          v: YY.v,
          w: YY.w,
          name: YY.name
        }, YY.value)
      })), QY
    }
    BY({}, {
      read: () => xY,
      write: () => CY
    });
    var KY = {};
    BY(KY, {
      CycleException: () => wY,
      bellmanFord: () => DY,
      components: () => GY,
      dijkstra: () => mY,
      dijkstraAll: () => PY,
      findCycles: () => jY,
      floydWarshall: () => hY,
      isAcyclic: () => gY,
      postorder: () => OY,
      preorder: () => WY,
      prim: () => tY,
      shortestPaths: () => EY,
      tarjan: () => rY,
      topsort: () => dY
    });
    var eY = () => 1;

    function DY(YY, QY, bY, lY) {
      return function(YY, QY, bY, lY) {
        let HY, vY = {},
          qY = 0,
          BY = YY.nodes(),
          VY = function(YY) {
            let QY = vY[YY.v],
              lY = vY[YY.w];
            if (!QY || !lY) return;
            let qY = bY(YY);
            QY.distance + qY < lY.distance && (vY[YY.w] = {
              distance: QY.distance + qY,
              predecessor: YY.v
            }, HY = !0)
          },
          yY = function() {
            BY.forEach((function(YY) {
              lY(YY).forEach((function(QY) {
                let bY = QY.v === YY ? QY.v : QY.w,
                  lY = bY === QY.v ? QY.w : QY.v;
                VY({
                  v: bY,
                  w: lY
                })
              }))
            }))
          };
        BY.forEach((function(YY) {
          let bY = YY === QY ? 0 : Number.POSITIVE_INFINITY;
          vY[YY] = {
            distance: bY,
            predecessor: ""
          }
        }));
        let pY = BY.length;
        for (let ZY = 1; ZY < pY && (HY = !1, qY++, yY(), HY); ZY++);
        if (qY === pY - 1 && (HY = !1, yY(), HY)) throw new Error("The graph contains a negative weight cycle");
        return vY
      }(YY, String(QY), bY || eY, lY || function(QY) {
        var bY;
        return null != (bY = YY.outEdges(QY)) ? bY : []
      })
    }

    function GY(YY) {
      let QY, bY = {},
        lY = [];

      function HY(lY) {
        var vY, qY;
        lY in bY || (bY[lY] = !0, QY.push(lY), null == (vY = YY.successors(lY)) || vY.forEach(HY), null == (qY = YY.predecessors(lY)) || qY.forEach(HY))
      }
      return YY.nodes().forEach((function(YY) {
        QY = [], HY(YY), QY.length && lY.push(QY)
      })), lY
    }
    var AY = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((YY => YY.key))
        }
        has(YY) {
          return YY in this._keyIndices
        }
        priority(YY) {
          let QY = this._keyIndices[YY];
          if (void 0 !== QY) return this._arr[QY].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(YY, QY) {
          let bY = this._keyIndices,
            lY = String(YY);
          if (!(lY in bY)) {
            let YY = this._arr,
              HY = YY.length;
            return bY[lY] = HY, YY.push({
              key: lY,
              priority: QY
            }), this._decrease(HY), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let YY = this._arr.pop();
          return delete this._keyIndices[YY.key], this._heapify(0), YY.key
        }
        decrease(YY, QY) {
          let bY = this._keyIndices[YY];
          if (void 0 === bY) throw new Error(`Key not found: ${YY}`);
          let lY = this._arr[bY].priority;
          if (QY > lY) throw new Error(`New priority is greater than current priority. Key: ${YY} Old: ${lY} New: ${QY}`);
          this._arr[bY].priority = QY, this._decrease(bY)
        }
        _heapify(YY) {
          let QY = this._arr,
            bY = 2 * YY,
            lY = bY + 1,
            HY = YY;
          bY < QY.length && (HY = QY[bY].priority < QY[HY].priority ? bY : HY, lY < QY.length && (HY = QY[lY].priority < QY[HY].priority ? lY : HY), HY !== YY && (this._swap(YY, HY), this._heapify(HY)))
        }
        _decrease(YY) {
          let QY, bY = this._arr,
            lY = bY[YY].priority;
          for (; 0 !== YY && (QY = YY >> 1, !(bY[QY].priority < lY));) this._swap(YY, QY), YY = QY
        }
        _swap(YY, QY) {
          let bY = this._arr,
            lY = this._keyIndices,
            HY = bY[YY],
            vY = bY[QY];
          bY[YY] = vY, bY[QY] = HY, lY[vY.key] = YY, lY[HY.key] = QY
        }
      },
      LY = () => 1;

    function mY(YY, QY, bY, lY) {
      return function(YY, QY, bY, lY) {
        let HY, vY, qY = {},
          BY = new AY,
          VY = function(YY) {
            let QY = YY.v !== HY ? YY.v : YY.w,
              lY = qY[QY];
            if (!lY) return;
            let VY = bY(YY),
              yY = vY.distance + VY;
            if (VY < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + YY + " Weight: " + VY);
            yY < lY.distance && (lY.distance = yY, lY.predecessor = HY, BY.decrease(QY, yY))
          };
        for (YY.nodes().forEach((function(YY) {
            let bY = YY === QY ? 0 : Number.POSITIVE_INFINITY;
            qY[YY] = {
              distance: bY,
              predecessor: ""
            }, BY.add(YY, bY)
          })); BY.size() > 0;) {
          HY = BY.removeMin();
          let YY = qY[HY];
          if (!YY || YY.distance === Number.POSITIVE_INFINITY) break;
          vY = YY, lY(HY).forEach(VY)
        }
        return qY
      }(YY, String(QY), bY || LY, lY || function(QY) {
        var bY;
        return null != (bY = YY.outEdges(QY)) ? bY : []
      })
    }

    function PY(YY, QY, bY) {
      return YY.nodes().reduce((function(lY, HY) {
        return lY[HY] = mY(YY, HY, QY, bY), lY
      }), {})
    }

    function rY(YY) {
      let QY = 0,
        bY = [],
        lY = {},
        HY = [];

      function vY(qY) {
        var BY;
        let VY = lY[qY] = {
          onStack: !0,
          lowlink: QY,
          index: QY++
        };
        if (bY.push(qY), null == (BY = YY.successors(qY)) || BY.forEach((function(YY) {
            if (YY in lY) {
              let QY = lY[YY];
              null != QY && QY.onStack && (VY.lowlink = Math.min(VY.lowlink, QY.index))
            } else {
              vY(YY);
              let QY = lY[YY];
              QY && (VY.lowlink = Math.min(VY.lowlink, QY.lowlink))
            }
          })), VY.lowlink === VY.index) {
          let YY, QY = [];
          do {
            YY = bY.pop();
            let HY = lY[YY];
            HY && (HY.onStack = !1), QY.push(YY)
          } while (qY !== YY);
          HY.push(QY)
        }
      }
      return YY.nodes().forEach((function(YY) {
        YY in lY || vY(YY)
      })), HY
    }

    function jY(YY) {
      return rY(YY).filter((function(QY) {
        var bY;
        let lY = QY[0];
        return !!lY && (QY.length > 1 || 1 === QY.length && (null != (bY = YY.outEdges(lY, lY)) ? bY : []).length > 0)
      }))
    }
    var cY = () => 1;

    function hY(YY, QY, bY) {
      return function(YY, QY, bY) {
        let lY = {},
          HY = YY.nodes();
        return HY.forEach((function(YY) {
          let vY = {};
          lY[YY] = vY, vY[YY] = {
            distance: 0,
            predecessor: ""
          }, HY.forEach((function(QY) {
            YY !== QY && (vY[QY] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), bY(YY).forEach((function(bY) {
            let lY = bY.v === YY ? bY.w : bY.v,
              HY = QY(bY);
            vY[lY] = {
              distance: HY,
              predecessor: YY
            }
          }))
        })), HY.forEach((function(YY) {
          let QY = lY[YY];
          QY && HY.forEach((function(bY) {
            let vY = lY[bY];
            vY && HY.forEach((function(bY) {
              let lY = vY[YY],
                HY = QY[bY],
                qY = vY[bY];
              if (lY && HY && qY) {
                let YY = lY.distance + HY.distance;
                YY < qY.distance && (qY.distance = YY, qY.predecessor = HY.predecessor)
              }
            }))
          }))
        })), lY
      }(YY, QY || cY, bY || function(QY) {
        var bY;
        return null != (bY = YY.outEdges(QY)) ? bY : []
      })
    }
    var wY = class extends Error {
      constructor(YY) {
        super(YY), this.name = "CycleException"
      }
    };

    function dY(YY) {
      let QY = {},
        bY = {},
        lY = [];
      if (YY.sinks().forEach((function HY(vY) {
          var qY;
          if (vY in bY) throw new wY;
          vY in QY || (bY[vY] = !0, QY[vY] = !0, null == (qY = YY.predecessors(vY)) || qY.forEach(HY), delete bY[vY], lY.push(vY))
        })), Object.keys(QY).length !== YY.nodeCount()) throw new wY;
      return lY
    }

    function gY(YY) {
      try {
        dY(YY)
      } catch (QY) {
        if (QY instanceof wY) return !1;
        throw QY
      }
      return !0
    }

    function zY(YY, QY, bY, lY, HY) {
      Array.isArray(QY) || (QY = [QY]);
      let vY = QY => {
          var bY;
          return null != (bY = YY.isDirected() ? YY.successors(QY) : YY.neighbors(QY)) ? bY : []
        },
        qY = {};
      return QY.forEach((function(QY) {
        if (!YY.hasNode(QY)) throw new Error("Graph does not have node: " + QY);
        HY = iY(YY, QY, "post" === bY, qY, vY, lY, HY)
      })), HY
    }

    function iY(YY, QY, bY, lY, HY, vY, qY) {
      return QY in lY || (lY[QY] = !0, bY || (qY = vY(qY, QY)), HY(QY).forEach((function(QY) {
        qY = iY(YY, QY, bY, lY, HY, vY, qY)
      })), bY && (qY = vY(qY, QY))), qY
    }

    function uY(YY, QY, bY) {
      return zY(YY, QY, bY, (function(YY, QY) {
        return YY.push(QY), YY
      }), [])
    }

    function OY(YY, QY) {
      return uY(YY, QY, "post")
    }

    function WY(YY, QY) {
      return uY(YY, QY, "pre")
    }

    function tY(YY, QY) {
      var bY;
      let lY, HY = new VY,
        vY = {},
        qY = new AY;

      function BY(YY) {
        let bY = YY.v === lY ? YY.w : YY.v,
          HY = qY.priority(bY);
        if (void 0 !== HY) {
          let BY = QY(YY);
          BY < HY && (vY[bY] = lY, qY.decrease(bY, BY))
        }
      }
      if (0 === YY.nodeCount()) return HY;
      YY.nodes().forEach((function(YY) {
        qY.add(YY, Number.POSITIVE_INFINITY), HY.setNode(YY)
      }));
      let yY = YY.nodes()[0];
      void 0 !== yY && qY.decrease(yY, 0);
      let pY = !1;
      for (; qY.size() > 0;) {
        if (lY = qY.removeMin(), lY in vY) HY.setEdge(lY, vY[lY]);
        else {
          if (pY) throw new Error("Input graph is not connected: " + YY);
          pY = !0
        }
        null == (bY = YY.nodeEdges(lY)) || bY.forEach(BY)
      }
      return HY
    }

    function EY(YY, QY, bY, lY) {
      return function(YY, QY, bY, lY) {
        if (void 0 === bY) return mY(YY, QY, bY, lY);
        let HY = !1,
          vY = YY.nodes();
        for (let qY = 0; qY < vY.length; qY++) {
          let BY = vY[qY];
          if (void 0 === BY) continue;
          let VY = lY(BY);
          for (let YY = 0; YY < VY.length; YY++) {
            let QY = VY[YY];
            if (!QY) continue;
            let lY = QY.v === BY ? QY.v : QY.w;
            bY({
              v: lY,
              w: lY === QY.v ? QY.w : QY.v
            }) < 0 && (HY = !0)
          }
          if (HY) return DY(YY, QY, bY, lY)
        }
        return mY(YY, QY, bY, lY)
      }(YY, QY, bY, null != lY ? lY : QY => {
        var bY;
        return null != (bY = YY.outEdges(QY)) ? bY : []
      })
    }
    var UY = VY;

    function NY(YY, QY, bY, lY) {
      let HY = lY;
      for (; YY.hasNode(HY);) HY = kY(lY);
      return bY.dummy = QY, YY.setNode(HY, bY), HY
    }

    function IY(YY) {
      let QY = new UY({
        multigraph: YY.isMultigraph()
      }).setGraph(YY.graph());
      return YY.nodes().forEach((bY => {
        YY.children(bY).length || QY.setNode(bY, YY.node(bY))
      })), YY.edges().forEach((bY => {
        QY.setEdge(bY, YY.edge(bY))
      })), QY
    }

    function sY(YY, QY) {
      let bY, lY, HY = YY.x,
        vY = YY.y,
        qY = QY.x - HY,
        BY = QY.y - vY,
        VY = YY.width / 2,
        yY = YY.height / 2;
      if (!qY && !BY) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(BY) * VY > Math.abs(qY) * yY ? (BY < 0 && (yY = -yY), bY = yY * qY / BY, lY = yY) : (qY < 0 && (VY = -VY), bY = VY, lY = VY * BY / qY), {
        x: HY + bY,
        y: vY + lY
      }
    }

    function nY(YY) {
      let QY = YQ(TY(YY) + 1).map((() => []));
      return YY.nodes().forEach((bY => {
        let lY = YY.node(bY),
          HY = lY.rank;
        void 0 !== HY && (QY[HY] || (QY[HY] = []), QY[HY][lY.order] = bY)
      })), QY
    }

    function MY(YY, QY, bY, lY) {
      let HY = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (HY.rank = bY, HY.order = lY), NY(YY, "border", HY, QY)
    }
    var aY = 65535;

    function XY(YY, QY) {
      if (QY.length > aY) {
        let bY = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aY,
            bY = [];
          for (let lY = 0; lY < YY.length; lY += QY) {
            let HY = YY.slice(lY, lY + QY);
            bY.push(HY)
          }
          return bY
        }(QY);
        return YY(...bY.map((QY => YY(...QY))))
      }
      return YY(...QY)
    }

    function TY(YY) {
      let QY = YY.nodes().map((QY => {
        let bY = YY.node(QY).rank;
        return void 0 === bY ? Number.MIN_VALUE : bY
      }));
      return XY(Math.max, QY)
    }

    function RY(YY, QY) {
      let bY = Date.now();
      try {
        return QY()
      } finally {
        console.log(YY + " time: " + (Date.now() - bY) + "ms")
      }
    }

    function SY(YY, QY) {
      return QY()
    }
    var JY = 0;

    function kY(YY) {
      return YY + "" + ++JY
    }

    function YQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == QY && (QY = YY, YY = 0);
      let lY = YY => YY < QY;
      bY < 0 && (lY = YY => QY < YY);
      let HY = [];
      for (let vY = YY; lY(vY); vY += bY) HY.push(vY);
      return HY
    }

    function QQ(YY, QY) {
      let bY = {};
      for (let lY of QY) void 0 !== YY[lY] && (bY[lY] = YY[lY]);
      return bY
    }

    function bQ(YY, QY) {
      let bY;
      return bY = "string" == typeof QY ? YY => YY[QY] : QY, Object.entries(YY).reduce(((YY, QY) => {
        let [lY, HY] = QY;
        return YY[lY] = bY(HY, lY), YY
      }), {})
    }
    var lQ = "\0";

    function HQ(YY, QY, bY) {
      var lY, HY, vY, qY, BY, VY;
      if (!(YY && QY && bY && "edge" === QY.dummy && "edge" === bY.dummy && QY.edgeObj && bY.edgeObj && YY[QY.edgeObj.v] && YY[bY.edgeObj.v] && YY[QY.edgeObj.w] && YY[bY.edgeObj.w])) return 0;
      let yY = !0;
      QY.edgeObj.w === bY.edgeObj.w && (yY = !1);
      let pY = yY ? null != (HY = null == (lY = YY[QY.edgeObj.v]) ? void 0 : lY.rank) ? HY : NaN : null != (qY = null == (vY = YY[QY.edgeObj.w]) ? void 0 : vY.rank) ? qY : NaN,
        ZY = Object.entries(YY).find((YY => {
          var bY, lY;
          return (null == (bY = YY[1].edgeObj) ? void 0 : bY.v) === QY.edgeObj.v && (null == (lY = YY[1].edgeObj) ? void 0 : lY.w) === QY.edgeObj.w && YY[1].rank === pY
        })),
        fY = Object.entries(YY).find((YY => {
          var QY, lY;
          return (null == (QY = YY[1].edgeObj) ? void 0 : QY.v) === bY.edgeObj.v && (null == (lY = YY[1].edgeObj) ? void 0 : lY.w) === bY.edgeObj.w && YY[1].rank === pY
        }));
      if (!ZY || !fY) return 0;
      let CY = null != (BY = ZY[1].order) ? BY : NaN,
        oY = null != (VY = fY[1].order) ? VY : NaN;
      return isNaN(CY - oY) ? 0 : CY - oY
    }
    var vQ = "3.1.1";

    function qQ(YY) {
      YY._prev._next = YY._next, YY._next._prev = YY._prev, delete YY._next, delete YY._prev
    }

    function BQ(YY, QY) {
      if ("_next" !== YY && "_prev" !== YY) return QY
    }
    var VQ = class {
        constructor() {
          HY(this, "_sentinel");
          let YY = {};
          YY._next = YY._prev = YY, this._sentinel = YY
        }
        dequeue() {
          let YY = this._sentinel,
            QY = YY._prev;
          if (QY !== YY) return qQ(QY), QY
        }
        enqueue(YY) {
          let QY = this._sentinel;
          YY._prev && YY._next && qQ(YY), YY._next = QY._next, QY._next._prev = YY, QY._next = YY, YY._prev = QY
        }
        toString() {
          let YY = [],
            QY = this._sentinel,
            bY = QY._prev;
          for (; bY !== QY;) YY.push(JSON.stringify(bY, BQ)), bY = bY._prev;
          return "[" + YY.join(", ") + "]"
        }
      },
      yQ = () => 1;

    function pQ(YY, QY) {
      if (YY.nodeCount() <= 1) return [];
      let bY = function(YY, QY) {
        let bY = new UY,
          lY = 0,
          HY = 0;
        YY.nodes().forEach((YY => {
          bY.setNode(YY, {
            v: YY,
            in: 0,
            out: 0
          })
        })), YY.edges().forEach((YY => {
          let vY = bY.edge(YY.v, YY.w) || 0,
            qY = QY(YY),
            BY = vY + qY;
          bY.setEdge(YY.v, YY.w, BY);
          let VY = bY.node(YY.v),
            yY = bY.node(YY.w);
          HY = Math.max(HY, VY.out += qY), lY = Math.max(lY, yY.in += qY)
        }));
        let vY = function(YY) {
            let QY = [];
            for (let bY = 0; bY < YY; bY++) QY.push(bY);
            return QY
          }(HY + lY + 3).map((() => new VQ)),
          qY = lY + 1;
        return bY.nodes().forEach((YY => {
          fQ(vY, qY, bY.node(YY))
        })), {
          graph: bY,
          buckets: vY,
          zeroIdx: qY
        }
      }(YY, QY || yQ);
      return function(YY, QY, bY) {
        var lY;
        let HY, vY = [],
          qY = QY[QY.length - 1],
          BY = QY[0];
        for (; YY.nodeCount();) {
          for (; HY = BY.dequeue();) ZQ(YY, QY, bY, HY);
          for (; HY = qY.dequeue();) ZQ(YY, QY, bY, HY);
          if (YY.nodeCount())
            for (let qY = QY.length - 2; qY > 0; --qY)
              if (HY = null == (lY = QY[qY]) ? void 0 : lY.dequeue(), HY) {
                vY = vY.concat(ZQ(YY, QY, bY, HY, !0) || []);
                break
              }
        }
        return vY
      }(bY.graph, bY.buckets, bY.zeroIdx).flatMap((QY => YY.outEdges(QY.v, QY.w) || []))
    }

    function ZQ(YY, QY, bY, lY, HY) {
      let vY = [],
        qY = HY ? vY : void 0;
      return (YY.inEdges(lY.v) || []).forEach((lY => {
        let qY = YY.edge(lY),
          BY = YY.node(lY.v);
        HY && vY.push({
          v: lY.v,
          w: lY.w
        }), BY.out -= qY, fQ(QY, bY, BY)
      })), (YY.outEdges(lY.v) || []).forEach((lY => {
        let HY = YY.edge(lY),
          vY = lY.w,
          qY = YY.node(vY);
        qY.in -= HY, fQ(QY, bY, qY)
      })), YY.removeNode(lY.v), qY
    }

    function fQ(YY, QY, bY) {
      var lY, HY, vY;
      bY.out ? bY.in ? null == (vY = YY[bY.out - bY.in + QY]) || vY.enqueue(bY) : null == (HY = YY[YY.length - 1]) || HY.enqueue(bY) : null == (lY = YY[0]) || lY.enqueue(bY)
    }

    function CQ(YY, QY) {
      var bY;
      ("greedy" === YY.graph().acyclicer ? pQ(YY, (bY = YY, YY => bY.edge(YY).weight)) : function(YY, QY) {
        let bY = [],
          lY = {},
          HY = {};

        function vY(QY) {
          Object.hasOwn(HY, QY) || (HY[QY] = !0, lY[QY] = !0, YY.outEdges(QY).forEach((YY => {
            Object.hasOwn(lY, YY.w) ? bY.push(YY) : vY(YY.w)
          })), delete lY[QY])
        }

        function qY(vY) {
          var BY;
          Object.hasOwn(HY, vY) || (HY[vY] = !0, lY[vY] = !0, null == (BY = YY.outEdges(vY)) || BY.forEach((HY => {
            var BY, VY;
            Object.hasOwn(lY, HY.w) || (null == (BY = QY.node(vY)) ? void 0 : BY.rank) > (null == (VY = QY.node(HY.w)) ? void 0 : VY.rank) && function(YY, QY, bY) {
              let lY = new Set;

              function HY(QY) {
                var vY;
                if (YY.sources().includes(QY)) return !0;
                lY.add(QY);
                for (let qY of null != (vY = YY.inEdges(QY)) ? vY : [])
                  if ((qY.v !== bY.v || qY.w !== bY.w) && !lY.has(qY.v) && HY(qY.v)) return !0;
                return !1
              }
              return HY(QY)
            }(YY, HY.w, HY) ? bY.push(HY) : qY(HY.w)
          })), delete lY[vY])
        }
        let BY = vY;
        return QY && "function" == typeof QY.node && (BY = qY), YY.sources().forEach(BY), YY.nodes().forEach(BY), bY
      }(YY, null != QY ? QY : null)).forEach((QY => {
        let bY = YY.edge(QY);
        YY.removeEdge(QY), bY.forwardName = QY.name, bY.reversed = !0, YY.setEdge(QY.w, QY.v, bY, kY("rev"))
      }))
    }

    function oQ(YY) {
      YY.graph().dummyChains = [], YY.edges().forEach((QY => function(YY, QY) {
        let bY, lY, HY, vY = QY.v,
          qY = YY.node(vY).rank,
          BY = QY.w,
          VY = YY.node(BY).rank,
          yY = QY.name,
          pY = YY.edge(QY),
          ZY = pY.labelRank;
        if (VY === qY + 1) return;
        for (YY.removeEdge(QY), HY = 0, ++qY; qY < VY; ++HY, ++qY) pY.points = [], lY = {
          width: 0,
          height: 0,
          edgeLabel: pY,
          edgeObj: QY,
          rank: qY
        }, bY = NY(YY, "edge", lY, "_d"), qY === ZY && (lY.width = pY.width, lY.height = pY.height, lY.dummy = "edge-label", lY.labelpos = pY.labelpos), YY.setEdge(vY, bY, {
          weight: pY.weight
        }, yY), 0 === HY && YY.graph().dummyChains.push(bY), vY = bY;
        YY.setEdge(vY, BY, {
          weight: pY.weight
        }, yY)
      }(YY, QY)))
    }

    function FQ(YY) {
      let QY = {};
      YY.sources().forEach((function bY(lY) {
        let HY = YY.node(lY);
        if (Object.hasOwn(QY, lY)) return HY.rank;
        QY[lY] = !0;
        let vY = YY.outEdges(lY),
          qY = vY ? vY.map((QY => null == QY ? Number.POSITIVE_INFINITY : bY(QY.w) - YY.edge(QY).minlen)) : [],
          BY = XY(Math.min, qY);
        return BY === Number.POSITIVE_INFINITY && (BY = 0), HY.rank = BY
      }))
    }

    function xQ(YY, QY) {
      return YY.node(QY.w).rank - YY.node(QY.v).rank - YY.edge(QY).minlen
    }
    var KQ = function(YY) {
      let QY = new UY({
          directed: !1
        }),
        bY = YY.nodes();
      if (0 === bY.length) throw new Error("Graph must have at least one node");
      let lY, HY, vY = bY[0],
        qY = YY.nodeCount();
      for (QY.setNode(vY, {}); eQ(QY, YY) < qY && (lY = DQ(QY, YY), lY);) HY = QY.hasNode(lY.v) ? xQ(YY, lY) : -xQ(YY, lY), GQ(QY, YY, HY);
      return QY
    };

    function eQ(YY, QY) {
      return YY.nodes().forEach((function bY(lY) {
        let HY = QY.nodeEdges(lY);
        HY && HY.forEach((HY => {
          let vY = HY.v,
            qY = lY === vY ? HY.w : vY;
          !YY.hasNode(qY) && !xQ(QY, HY) && (YY.setNode(qY, {}), YY.setEdge(lY, qY, {}), bY(qY))
        }))
      })), YY.nodeCount()
    }

    function DQ(YY, QY) {
      return QY.edges().reduce(((bY, lY) => {
        let HY = Number.POSITIVE_INFINITY;
        return YY.hasNode(lY.v) !== YY.hasNode(lY.w) && (HY = xQ(QY, lY)), HY < bY[0] ? [HY, lY] : bY
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function GQ(YY, QY, bY) {
      YY.nodes().forEach((YY => QY.node(YY).rank += bY))
    }
    var {
      preorder: AQ,
      postorder: LQ
    } = KY, mQ = PQ;

    function PQ(YY) {
      YY = function(YY) {
        let QY = (new UY).setGraph(YY.graph());
        return YY.nodes().forEach((bY => QY.setNode(bY, YY.node(bY)))), YY.edges().forEach((bY => {
          let lY = QY.edge(bY.v, bY.w) || {
              weight: 0,
              minlen: 1
            },
            HY = YY.edge(bY);
          QY.setEdge(bY.v, bY.w, {
            weight: lY.weight + HY.weight,
            minlen: Math.max(lY.minlen, HY.minlen)
          })
        })), QY
      }(YY), FQ(YY);
      let QY, bY, lY = KQ(YY);
      for (cQ(lY), rQ(lY, YY); QY = wQ(lY);) bY = dQ(lY, YY, QY), gQ(lY, YY, QY, bY)
    }

    function rQ(YY, QY) {
      let bY = LQ(YY, YY.nodes());
      bY = bY.slice(0, bY.length - 1), bY.forEach((bY => function(YY, QY, bY) {
        let lY = YY.node(bY).parent,
          HY = YY.edge(bY, lY);
        HY.cutvalue = jQ(YY, QY, bY)
      }(YY, QY, bY)))
    }

    function jQ(YY, QY, bY) {
      let lY = YY.node(bY).parent,
        HY = !0,
        vY = QY.edge(bY, lY),
        qY = 0;
      vY || (HY = !1, vY = QY.edge(lY, bY)), qY = vY.weight;
      let BY = QY.nodeEdges(bY);
      return BY && BY.forEach((vY => {
        let BY = vY.v === bY,
          VY = BY ? vY.w : vY.v;
        if (VY !== lY) {
          let lY = BY === HY,
            yY = QY.edge(vY).weight;
          if (qY += lY ? yY : -yY, function(YY, QY, bY) {
              return YY.hasEdge(QY, bY)
            }(YY, bY, VY)) {
            let QY = YY.edge(bY, VY).cutvalue;
            qY += lY ? -QY : QY
          }
        }
      })), qY
    }

    function cQ(YY, QY) {
      arguments.length < 2 && (QY = YY.nodes()[0]), hQ(YY, {}, 1, QY)
    }

    function hQ(YY, QY, bY, lY, HY) {
      let vY = bY,
        qY = YY.node(lY);
      QY[lY] = !0;
      let BY = YY.neighbors(lY);
      return BY && BY.forEach((HY => {
        Object.hasOwn(QY, HY) || (bY = hQ(YY, QY, bY, HY, lY))
      })), qY.low = vY, qY.lim = bY++, HY ? qY.parent = HY : delete qY.parent, bY
    }

    function wQ(YY) {
      return YY.edges().find((QY => YY.edge(QY).cutvalue < 0))
    }

    function dQ(YY, QY, bY) {
      let lY = bY.v,
        HY = bY.w;
      QY.hasEdge(lY, HY) || (lY = bY.w, HY = bY.v);
      let vY = YY.node(lY),
        qY = YY.node(HY),
        BY = vY,
        VY = !1;
      return vY.lim > qY.lim && (BY = qY, VY = !0), QY.edges().filter((QY => VY === zQ(YY, YY.node(QY.v), BY) && VY !== zQ(YY, YY.node(QY.w), BY))).reduce(((YY, bY) => xQ(QY, bY) < xQ(QY, YY) ? bY : YY))
    }

    function gQ(YY, QY, bY, lY) {
      let HY = bY.v,
        vY = bY.w;
      YY.removeEdge(HY, vY), YY.setEdge(lY.v, lY.w, {}), cQ(YY), rQ(YY, QY),
        function(YY, QY) {
          let bY = YY.nodes().find((QY => !YY.node(QY).parent));
          if (!bY) return;
          let lY = AQ(YY, [bY]);
          lY = lY.slice(1), lY.forEach((bY => {
            let lY = YY.node(bY).parent,
              HY = QY.edge(bY, lY),
              vY = !1;
            HY || (HY = QY.edge(lY, bY), vY = !0), QY.node(bY).rank = QY.node(lY).rank + (vY ? HY.minlen : -HY.minlen)
          }))
        }(YY, QY)
    }

    function zQ(YY, QY, bY) {
      return bY.low <= QY.lim && QY.lim <= bY.lim
    }
    PQ.initLowLimValues = cQ, PQ.initCutValues = rQ, PQ.calcCutValue = jQ, PQ.leaveEdge = wQ, PQ.enterEdge = dQ, PQ.exchangeEdges = gQ;
    var iQ = function(YY) {
      let QY = YY.graph().ranker;
      if ("function" == typeof QY) return QY(YY);
      switch (QY) {
        case "network-simplex":
        default:
          OQ(YY);
          break;
        case "tight-tree":
          ! function(YY) {
            FQ(YY), KQ(YY)
          }(YY);
          break;
        case "longest-path":
          uQ(YY);
        case "none":
      }
    };
    var uQ = FQ;

    function OQ(YY) {
      mQ(YY)
    }
    var WQ = function(YY) {
      let QY = function(YY) {
          let QY = {},
            bY = 0;

          function lY(HY) {
            let vY = bY;
            YY.children(HY).forEach(lY), QY[HY] = {
              low: vY,
              lim: bY++
            }
          }
          return YY.children(lQ).forEach(lY), QY
        }(YY),
        bY = YY.graph();
      if (!Array.isArray(bY.dummyChains)) return;
      bY.dummyChains.forEach((bY => {
        let lY = YY.node(bY),
          HY = lY.edgeObj,
          vY = function(YY, QY, bY, lY) {
            let HY, vY = [],
              qY = [],
              BY = Math.min(QY[bY].low, QY[lY].low),
              VY = Math.max(QY[bY].lim, QY[lY].lim);
            HY = bY;
            do {
              HY = YY.parent(HY), vY.push(HY)
            } while (HY && (QY[HY].low > BY || VY > QY[HY].lim));
            let yY = HY,
              pY = lY;
            for (;
              (pY = YY.parent(pY)) !== yY;) qY.push(pY);
            return {
              path: vY.concat(qY.reverse()),
              lca: yY
            }
          }(YY, QY, HY.v, HY.w),
          qY = vY.path,
          BY = vY.lca,
          VY = 0,
          yY = qY[VY],
          pY = !0;
        for (; bY !== HY.w;) {
          if (lY = YY.node(bY), pY) {
            for (;
              (yY = qY[VY]) !== BY && YY.node(yY).maxRank < lY.rank;) VY++;
            yY === BY && (pY = !1)
          }
          if (!pY) {
            for (; VY < qY.length - 1 && YY.node(qY[VY + 1]).minRank <= lY.rank;) VY++;
            yY = qY[VY]
          }
          void 0 !== yY && YY.setParent(bY, yY), bY = YY.successors(bY)[0]
        }
      }))
    };

    function tQ(YY) {
      let QY = NY(YY, "root", {}, "_root"),
        bY = function(YY) {
          let QY = {};

          function bY(lY, HY) {
            let vY = YY.children(lY);
            vY && vY.length && vY.forEach((YY => bY(YY, HY + 1))), QY[lY] = HY
          }
          return YY.children(lQ).forEach((YY => bY(YY, 1))), QY
        }(YY),
        lY = Object.values(bY),
        HY = XY(Math.max, lY) - 1,
        vY = 2 * HY + 1;
      YY.graph().nestingRoot = QY, YY.edges().forEach((QY => YY.edge(QY).minlen *= vY));
      let qY = function(YY) {
        return YY.edges().reduce(((QY, bY) => QY + YY.edge(bY).weight), 0)
      }(YY) + 1;
      YY.children(lQ).forEach((lY => {
        EQ(YY, QY, vY, qY, HY, bY, lY)
      })), YY.graph().nodeRankFactor = vY
    }

    function EQ(YY, QY, bY, lY, HY, vY, qY) {
      var BY;
      let VY = YY.children(qY);
      if (!VY.length) return void(qY !== QY && YY.setEdge(QY, qY, {
        weight: 0,
        minlen: bY
      }));
      let yY = MY(YY, "_bt"),
        pY = MY(YY, "_bb"),
        ZY = YY.node(qY);
      YY.setParent(yY, qY), ZY.borderTop = yY, YY.setParent(pY, qY), ZY.borderBottom = pY, VY.forEach((BY => {
        var VY;
        EQ(YY, QY, bY, lY, HY, vY, BY);
        let ZY = YY.node(BY),
          fY = ZY.borderTop ? ZY.borderTop : BY,
          CY = ZY.borderBottom ? ZY.borderBottom : BY,
          oY = ZY.borderTop ? lY : 2 * lY,
          FY = fY !== CY ? 1 : HY - (null != (VY = vY[qY]) ? VY : 0) + 1;
        YY.setEdge(yY, fY, {
          weight: oY,
          minlen: FY,
          nestingEdge: !0
        }), YY.setEdge(CY, pY, {
          weight: oY,
          minlen: FY,
          nestingEdge: !0
        })
      })), YY.parent(qY) || YY.setEdge(QY, yY, {
        weight: 0,
        minlen: HY + (null != (BY = vY[qY]) ? BY : 0)
      })
    }
    var UQ = function(YY) {
      YY.children(lQ).forEach((function QY(bY) {
        let lY = YY.children(bY),
          HY = YY.node(bY);
        if (lY.length && lY.forEach(QY), HY && Object.hasOwn(HY, "minRank")) {
          HY.borderLeft = [], HY.borderRight = [];
          for (let QY = HY.minRank, lY = HY.maxRank + 1; QY < lY; ++QY) NQ(YY, "borderLeft", "_bl", bY, HY, QY), NQ(YY, "borderRight", "_br", bY, HY, QY)
        }
      }))
    };

    function NQ(YY, QY, bY, lY, HY, vY) {
      let qY = {
          width: 0,
          height: 0,
          rank: vY,
          borderType: QY
        },
        BY = HY[QY][vY - 1],
        VY = NY(YY, "border", qY, bY);
      HY[QY][vY] = VY, YY.setParent(VY, lY), BY && YY.setEdge(BY, VY, {
        weight: 1
      })
    }

    function IQ(YY) {
      var QY;
      let bY = null == (QY = YY.graph().rankdir) ? void 0 : QY.toLowerCase();
      ("bt" === bY || "rl" === bY) && function(YY) {
        YY.nodes().forEach((QY => MQ(YY.node(QY)))), YY.edges().forEach((QY => {
          var bY;
          let lY = YY.edge(QY);
          null == (bY = lY.points) || bY.forEach(MQ), Object.hasOwn(lY, "y") && MQ(lY)
        }))
      }(YY), ("lr" === bY || "rl" === bY) && (function(YY) {
        YY.nodes().forEach((QY => aQ(YY.node(QY)))), YY.edges().forEach((QY => {
          var bY;
          let lY = YY.edge(QY);
          null == (bY = lY.points) || bY.forEach(aQ), Object.hasOwn(lY, "x") && aQ(lY)
        }))
      }(YY), sQ(YY))
    }

    function sQ(YY) {
      YY.nodes().forEach((QY => nQ(YY.node(QY)))), YY.edges().forEach((QY => nQ(YY.edge(QY))))
    }

    function nQ(YY) {
      let QY = YY.width;
      YY.width = YY.height, YY.height = QY
    }

    function MQ(YY) {
      YY.y = -YY.y
    }

    function aQ(YY) {
      let QY = YY.x;
      YY.x = YY.y, YY.y = QY
    }

    function XQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bY = {},
        lY = YY.nodes().filter((QY => !YY.children(QY).length)),
        HY = lY.map((QY => YY.node(QY).rank)),
        vY = YQ(XY(Math.max, HY) + 1).map((() => []));
      return lY.sort(((QY, bY) => YY.node(QY).rank - YY.node(bY).rank)).forEach((function lY(HY) {
        if (bY[HY]) return;
        bY[HY] = !0;
        let qY = YY.node(HY);
        vY[qY.rank].push(HY);
        let BY = YY.successors(HY);
        BY && [...BY].sort(((bY, lY) => function(bY, lY) {
          let HY = YY.node(bY),
            vY = YY.node(lY);
          return HQ(QY, HY, vY)
        }(bY, lY))).forEach(lY)
      })), vY
    }

    function TQ(YY, QY) {
      let bY = 0;
      for (let lY = 1; lY < QY.length; ++lY) bY += RQ(YY, QY[lY - 1], QY[lY]);
      return bY
    }

    function RQ(YY, QY, bY) {
      let lY = function(YY, QY) {
          return YY.reduce(((YY, bY, lY) => (YY[bY] = QY[lY], YY)), {})
        }(bY, bY.map(((YY, QY) => QY))),
        HY = QY.flatMap((QY => {
          let bY = YY.outEdges(QY);
          return bY ? bY.map((QY => ({
            pos: lY[QY.w],
            weight: YY.edge(QY).weight
          }))).sort(((YY, QY) => YY.pos - QY.pos)) : []
        })),
        vY = 1;
      for (; vY < bY.length;) vY <<= 1;
      let qY = 2 * vY - 1;
      vY -= 1;
      let BY = new Array(qY).fill(0),
        VY = 0;
      return HY.forEach((YY => {
        let QY = YY.pos + vY;
        BY[QY] += YY.weight;
        let bY = 0;
        for (; QY > 0;) QY % 2 && (bY += BY[QY + 1]), QY = QY - 1 >> 1, BY[QY] += YY.weight;
        VY += YY.weight * bY
      })), VY
    }

    function SQ(YY, QY) {
      let bY = {};
      return YY.forEach(((YY, QY) => {
          let lY = {
            indegree: 0,
            in: [],
            out: [],
            vs: [YY.v],
            i: QY
          };
          void 0 !== YY.barycenter && (lY.barycenter = YY.barycenter, lY.weight = YY.weight), bY[YY.v] = lY
        })), QY.edges().forEach((YY => {
          let QY = bY[YY.v],
            lY = bY[YY.w];
          void 0 !== QY && void 0 !== lY && (lY.indegree++, QY.out.push(lY))
        })),
        function(YY) {
          let QY = [];

          function bY(YY) {
            return QY => {
              QY.merged || (void 0 === QY.barycenter || void 0 === YY.barycenter || QY.barycenter >= YY.barycenter) && function(YY, QY) {
                let bY = 0,
                  lY = 0;
                YY.weight && (bY += YY.barycenter * YY.weight, lY += YY.weight), QY.weight && (bY += QY.barycenter * QY.weight, lY += QY.weight), YY.vs = QY.vs.concat(YY.vs), YY.barycenter = bY / lY, YY.weight = lY, YY.i = Math.min(QY.i, YY.i), QY.merged = !0
              }(YY, QY)
            }
          }

          function lY(QY) {
            return bY => {
              bY.in.push(QY), 0 === --bY.indegree && YY.push(bY)
            }
          }
          for (; YY.length;) {
            let HY = YY.pop();
            QY.push(HY), HY.in.reverse().forEach(bY(HY)), HY.out.forEach(lY(HY))
          }
          return QY.filter((YY => !YY.merged)).map((YY => QQ(YY, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(bY).filter((YY => !YY.indegree)))
    }

    function JQ(YY, QY, bY, lY, HY) {
      let vY = {},
        qY = null,
        BY = null,
        VY = HY;
      "boolean" == typeof QY ? (VY = QY, vY = {}) : QY && (vY = QY, qY = null != bY ? bY : null, BY = null != lY ? lY : null);
      let yY = function(YY, QY) {
          let bY = {
            lhs: [],
            rhs: []
          };
          return YY.forEach((YY => {
            QY(YY) ? bY.lhs.push(YY) : bY.rhs.push(YY)
          })), bY
        }(YY, (YY => Object.hasOwn(YY, "barycenter"))),
        pY = yY.lhs,
        ZY = yY.rhs.sort(((YY, QY) => QY.i - YY.i)),
        fY = [],
        CY = 0,
        oY = 0,
        FY = 0;
      pY.sort(function(YY, QY, bY) {
        return (lY, HY) => {
          if (lY.barycenter < HY.barycenter) return -1;
          if (lY.barycenter > HY.barycenter) return 1;
          if (YY && ("string" == typeof lY.vs[0] || "string" == typeof HY.vs[0])) {
            let bY = YY.node(lY.vs[0]),
              vY = YY.node(HY.vs[0]),
              qY = HQ(QY, bY, vY);
            if (0 !== qY) return qY
          }
          return bY ? HY.i - lY.i : lY.i - HY.i
        }
      }(BY, qY, !!VY));
      for (let [KY, eY] of Object.entries(vY)) {
        let YY = pY.findIndex((YY => YY.vs[0] === KY));
        pY.splice(YY + 1, 0, eY)
      }
      FY = kQ(fY, ZY, FY), pY.forEach((YY => {
        FY += YY.vs.length, fY.push(YY.vs), CY += YY.barycenter * YY.weight, oY += YY.weight, FY = kQ(fY, ZY, FY)
      }));
      let xY = {
        vs: fY.flat(1)
      };
      return oY && (xY.barycenter = CY / oY, xY.weight = oY), xY
    }

    function kQ(YY, QY, bY) {
      let lY;
      for (; QY.length && (lY = QY[QY.length - 1]).i <= bY;) QY.pop(), YY.push(lY.vs), bY++;
      return bY
    }

    function Yb(YY, QY, bY, lY, HY) {
      var vY, qY, BY, VY, yY, pY, ZY, fY, CY, oY, FY;
      let xY = null,
        KY = HY;
      "boolean" == typeof lY ? (KY = lY, xY = null) : void 0 !== lY && (xY = lY);
      let eY = YY.children(QY),
        DY = YY.node(QY),
        GY = DY ? DY.borderLeft : void 0,
        AY = DY ? DY.borderRight : void 0,
        LY = {};
      GY && (eY = eY.filter((YY => YY !== GY && YY !== AY)));
      let mY = function(YY) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((QY => {
          let bY = YY.inEdges(QY);
          if (!bY || !bY.length) return {
            v: QY
          };
          {
            let lY = bY.reduce(((QY, bY) => {
              let lY = YY.edge(bY),
                HY = YY.node(bY.v);
              return {
                sum: QY.sum + lY.weight * HY.order,
                weight: QY.weight + lY.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: QY,
              barycenter: lY.sum / lY.weight,
              weight: lY.weight
            }
          }
        }))
      }(YY, eY);
      mY.forEach((QY => {
        if (YY.children(QY.v).length) {
          let {
            result: lY
          } = Yb(YY, QY.v, bY, xY, KY);
          LY[QY.v] = lY, Object.hasOwn(lY, "barycenter") && function(YY, QY) {
            void 0 !== YY.barycenter ? (YY.barycenter = (YY.barycenter * YY.weight + QY.barycenter * QY.weight) / (YY.weight + QY.weight), YY.weight += QY.weight) : (YY.barycenter = QY.barycenter, YY.weight = QY.weight)
          }(QY, lY)
        }
      }));
      let PY = SQ(mY, bY);
      ! function(YY, QY) {
        YY.forEach((YY => {
          YY.vs = YY.vs.flatMap((YY => QY[YY] ? QY[YY].vs : YY))
        }))
      }(PY, LY);
      let rY = {},
        jY = !1;
      for (let hY = 0; hY < PY.length; hY++)
        for (let QY = hY + 1; QY < PY.length; QY++)
          if (PY[hY] && PY[QY] && null != (vY = PY[hY]) && vY.barycenter && null != (qY = PY[QY]) && qY.barycenter && (null == (BY = PY[hY]) ? void 0 : BY.barycenter) === PY[QY].barycenter) {
            let bY = null != (yY = null == (VY = PY[hY]) ? void 0 : VY.vs[0]) ? yY : "",
              lY = null != (ZY = null == (pY = PY[QY]) ? void 0 : pY.vs[0]) ? ZY : "",
              HY = YY.node(bY),
              vY = YY.node(lY);
            if ("edge" === HY.dummy && "edge" === vY.dummy && (null == (fY = HY.edgeObj) ? void 0 : fY.v) === (null == (CY = vY.edgeObj) ? void 0 : CY.v) && (null == (oY = HY.edgeObj) ? void 0 : oY.w) === (null == (FY = vY.edgeObj) ? void 0 : FY.w)) {
              if (HY.edgeLabel.reversed) {
                rY[lY] = PY[hY], PY.splice(hY, 1), hY--;
                break
              }
              rY[bY] = PY[QY], PY.splice(QY, 1), QY--
            } else jY = !0
          } let cY = JQ(PY, rY, xY, YY, KY);
      if (GY && AY) {
        cY.vs = [GY, cY.vs, AY].flat(1);
        let QY = YY.predecessors(GY);
        if (QY && QY.length) {
          let bY = YY.node(QY[0]),
            lY = YY.predecessors(AY),
            HY = YY.node(lY[0]);
          Object.hasOwn(cY, "barycenter") || (cY.barycenter = 0, cY.weight = 0), cY.barycenter = (cY.barycenter * cY.weight + bY.order + HY.order) / (cY.weight + 2), cY.weight += 2
        }
      }
      return Object.defineProperty(cY, "result", {
        value: cY,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(cY, "usedBias", {
        value: jY,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), cY
    }

    function Qb(YY, QY, bY, lY) {
      lY || (lY = YY.nodes());
      let HY = function(YY) {
          let QY;
          for (; YY.hasNode(QY = kY("_root")););
          return QY
        }(YY),
        vY = new UY({
          compound: !0
        }).setGraph({
          root: HY
        }).setDefaultNodeLabel((QY => YY.node(QY)));
      return lY.forEach((lY => {
        let qY = YY.node(lY),
          BY = YY.parent(lY);
        if (qY.rank === QY || qY.minRank <= QY && QY <= qY.maxRank) {
          vY.setNode(lY), vY.setParent(lY, BY || HY);
          let VY = YY[bY](lY);
          VY && VY.forEach((QY => {
            let bY = QY.v === lY ? QY.w : QY.v,
              HY = vY.edge(bY, lY),
              qY = void 0 !== HY ? HY.weight : 0;
            vY.setEdge(bY, lY, {
              weight: YY.edge(QY).weight + qY
            })
          })), Object.hasOwn(qY, "minRank") && vY.setNode(lY, {
            borderLeft: qY.borderLeft[QY],
            borderRight: qY.borderRight[QY]
          })
        }
      })), vY
    }

    function bb(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof QY.customOrder) return void QY.customOrder(YY, bb);
      let lY = TY(YY),
        HY = lb(YY, YQ(1, lY + 1), "inEdges"),
        vY = lb(YY, YQ(lY - 1, -1, -1), "outEdges"),
        qY = XQ(YY, bY);
      if (vb(YY, qY), QY.disableOptimalOrderHeuristic) return;
      let BY, VY = Number.POSITIVE_INFINITY,
        yY = QY.constraints || [];
      for (let pY = 0, ZY = 0; ZY < 4; ++pY, ++ZY) {
        Hb(pY % 2 ? HY : vY, pY % 4 >= 2, yY, bY), qY = nY(YY);
        let QY = TQ(YY, qY);
        QY < VY ? (ZY = 0, BY = Object.assign({}, qY), VY = QY) : QY === VY && (BY = structuredClone(qY))
      }
      vb(YY, BY)
    }

    function lb(YY, QY, bY) {
      let lY = new Map,
        HY = (YY, QY) => {
          lY.has(YY) || lY.set(YY, []), lY.get(YY).push(QY)
        };
      for (let vY of YY.nodes()) {
        let QY = YY.node(vY);
        if ("number" == typeof QY.rank && HY(QY.rank, vY), "number" == typeof QY.minRank && "number" == typeof QY.maxRank)
          for (let YY = QY.minRank; YY <= QY.maxRank; YY++) YY !== QY.rank && HY(YY, vY)
      }
      return QY.map((function(QY) {
        return Qb(YY, QY, bY, lY.get(QY) || [])
      }))
    }

    function Hb(YY, QY, bY, lY) {
      let HY = !0,
        vY = new UY;
      YY.forEach((function(YY) {
        bY.forEach((YY => vY.setEdge(YY.left, YY.right)));
        let qY = YY.graph().root,
          {
            result: BY,
            usedBias: VY
          } = Yb(YY, qY, vY, lY, HY);
        QY && VY && (HY = !HY), BY.vs.forEach(((QY, bY) => YY.node(QY).order = bY)),
          function(YY, QY, bY) {
            let lY, HY = {};
            bY.forEach((bY => {
              let vY, qY, BY = YY.parent(bY);
              for (; BY;) {
                if (vY = YY.parent(BY), vY ? (qY = HY[vY], HY[vY] = BY) : (qY = lY, lY = BY), qY && qY !== BY) return void QY.setEdge(qY, BY);
                BY = vY
              }
            }))
          }(YY, vY, BY.vs)
      }))
    }

    function vb(YY, QY) {
      Object.values(QY).forEach((QY => QY.forEach(((QY, bY) => YY.node(QY).order = bY))))
    }

    function qb(YY, QY, bY) {
      if (QY > bY) {
        let YY = QY;
        QY = bY, bY = YY
      }
      let lY = YY[QY];
      lY || (YY[QY] = lY = {}), lY[bY] = !0
    }

    function Bb(YY, QY, bY) {
      if (QY > bY) {
        let YY = QY;
        QY = bY, bY = YY
      }
      let lY = YY[QY];
      return void 0 !== lY && Object.hasOwn(lY, bY)
    }

    function Vb(YY, QY, bY, lY) {
      let HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        vY = {},
        qY = function(YY, QY, bY, lY) {
          let HY = new UY,
            vY = YY.graph(),
            qY = function(YY, QY, bY) {
              return (lY, HY, vY) => {
                let qY, BY = lY.node(HY),
                  VY = lY.node(vY),
                  yY = 0;
                if (yY += BY.width / 2, Object.hasOwn(BY, "labelpos")) switch (BY.labelpos.toLowerCase()) {
                  case "l":
                    qY = -BY.width / 2;
                    break;
                  case "r":
                    qY = BY.width / 2
                }
                if (qY && (yY += bY ? qY : -qY), qY = void 0, yY += (BY.dummy ? QY : YY) / 2, yY += (VY.dummy ? QY : YY) / 2, yY += VY.width / 2, Object.hasOwn(VY, "labelpos")) switch (VY.labelpos.toLowerCase()) {
                  case "l":
                    qY = VY.width / 2;
                    break;
                  case "r":
                    qY = -VY.width / 2
                }
                return qY && (yY += bY ? qY : -qY), yY
              }
            }(vY.nodesep, vY.edgesep, lY);
          return QY.forEach((QY => {
            let lY;
            QY.forEach((QY => {
              let vY = bY[QY];
              if (void 0 !== vY) {
                if (HY.setNode(vY), void 0 !== lY) {
                  let BY = bY[lY];
                  if (void 0 !== BY) {
                    let bY = HY.edge(BY, vY);
                    HY.setEdge(BY, vY, Math.max(qY(YY, QY, lY), bY || 0))
                  }
                }
                lY = QY
              }
            }))
          })), HY
        }(YY, QY, bY, HY),
        BY = HY ? "borderLeft" : "borderRight";

      function VY(YY, QY) {
        let bY = qY.nodes().slice(),
          lY = {},
          HY = bY.pop();
        for (; HY;) {
          if (lY[HY]) YY(HY);
          else {
            lY[HY] = !0, bY.push(HY);
            for (let YY of QY(HY)) bY.push(YY)
          }
          HY = bY.pop()
        }
      }
      return VY((function(YY) {
        let QY = qY.inEdges(YY);
        vY[YY] = QY ? QY.reduce(((YY, QY) => {
          var bY;
          let lY = null != (bY = vY[QY.v]) ? bY : 0,
            HY = qY.edge(QY);
          return Math.max(YY, lY + (void 0 !== HY ? HY : 0))
        }), 0) : 0
      }), (function(YY) {
        return qY.predecessors(YY) || []
      })), VY((function(QY) {
        let bY = qY.outEdges(QY),
          lY = Number.POSITIVE_INFINITY;
        bY && (lY = bY.reduce(((YY, QY) => {
          let bY = vY[QY.w],
            lY = qY.edge(QY);
          return Math.min(YY, (void 0 !== bY ? bY : 0) - (void 0 !== lY ? lY : 0))
        }), Number.POSITIVE_INFINITY));
        let HY = YY.node(QY);
        lY !== Number.POSITIVE_INFINITY && HY.borderType !== BY && (vY[QY] = Math.max(void 0 !== vY[QY] ? vY[QY] : 0, lY))
      }), (function(YY) {
        return qY.successors(YY) || []
      })), Object.keys(lY).forEach((YY => {
        var QY;
        let lY = bY[YY];
        void 0 !== lY && (vY[YY] = null != (QY = vY[lY]) ? QY : 0)
      })), vY
    }

    function yb(YY, QY) {
      let bY, lY = nY(YY),
        HY = Object.assign(function(YY, QY) {
          let bY = {};
          return QY.length && QY.reduce((function(QY, lY) {
            let HY = 0,
              vY = 0,
              qY = QY.length,
              BY = lY[lY.length - 1];
            return lY.forEach(((QY, VY) => {
              let yY = function(YY, QY) {
                  if (YY.node(QY).dummy) {
                    let bY = YY.predecessors(QY);
                    if (bY) return bY.find((QY => YY.node(QY).dummy))
                  }
                }(YY, QY),
                pY = yY ? YY.node(yY).order : qY;
              (yY || QY === BY) && (lY.slice(vY, VY + 1).forEach((QY => {
                let lY = YY.predecessors(QY);
                lY && lY.forEach((lY => {
                  let vY = YY.node(lY),
                    qY = vY.order;
                  (qY < HY || pY < qY) && (!vY.dummy || !YY.node(QY).dummy) && qb(bY, lY, QY)
                }))
              })), vY = VY + 1, HY = pY)
            })), lY
          })), bY
        }(YY, lY), function(YY, QY) {
          let bY = {};

          function lY(QY, lY, HY, vY, qY) {
            YQ(lY, HY).forEach((lY => {
              let HY = QY[lY];
              if (void 0 !== HY && YY.node(HY).dummy) {
                let QY = YY.predecessors(HY);
                QY && QY.forEach((QY => {
                  if (void 0 === QY) return;
                  let lY = YY.node(QY);
                  lY.dummy && (lY.order < vY || lY.order > qY) && qb(bY, QY, HY)
                }))
              }
            }))
          }
          return QY.length && QY.reduce((function(QY, bY) {
            let HY = -1,
              vY = -1,
              qY = 0;
            return bY.forEach(((BY, VY) => {
              if ("border" === YY.node(BY).dummy) {
                let QY = YY.predecessors(BY);
                if (QY && QY.length) {
                  let BY = QY[0];
                  if (void 0 === BY) return;
                  vY = YY.node(BY).order, lY(bY, qY, VY, HY, vY), qY = VY, HY = vY
                }
              }
              lY(bY, qY, bY.length, vY, QY.length)
            })), bY
          })), bY
        }(YY, lY)),
        vY = {};
      ["u", "d"].forEach((qY => {
        bY = "u" === qY ? lY : Object.values(lY).reverse(), ["l", "r"].forEach((lY => {
          "r" === lY && (bY = bY.map((YY => Object.values(YY).reverse())));
          let BY = function(YY, QY, bY, lY, HY) {
              let vY = {},
                qY = {},
                BY = {};
              return QY.forEach((YY => {
                YY.forEach(((YY, QY) => {
                  vY[YY] = YY, qY[YY] = YY, BY[YY] = QY
                }))
              })), QY.forEach((QY => {
                let VY = -1,
                  yY = -1,
                  pY = !1,
                  ZY = QY,
                  fY = QY.findIndex((QY => (null == HY ? void 0 : HY.includes(QY)) || pb(QY, YY, HY)));
                fY > 0 && (ZY = [QY[fY], ...QY.slice(0, fY), ...QY.slice(fY + 1)], pY = !0), ZY.forEach((QY => {
                  var ZY;
                  let fY = lY(QY);
                  if (fY && fY.length) {
                    null != HY && HY.includes(QY) && (fY = fY.filter((QY => pb(QY, YY, HY))));
                    let lY = fY.sort(((YY, QY) => {
                        let bY = BY[YY],
                          lY = BY[QY];
                        return (void 0 !== bY ? bY : 0) - (void 0 !== lY ? lY : 0)
                      })),
                      CY = (lY.length - 1) / 2;
                    for (let YY = Math.floor(CY), HY = Math.ceil(CY); YY <= HY; ++YY) {
                      let HY = lY[YY];
                      if (void 0 === HY) continue;
                      let fY = BY[HY];
                      if (void 0 !== fY && qY[QY] === QY && VY < fY && BY[HY] !== yY && !Bb(bY, QY, HY)) {
                        let YY = vY[HY];
                        void 0 !== YY && (qY[HY] = QY, qY[QY] = vY[QY] = YY, VY = fY, pY && (VY = -1, yY = null != (ZY = BY[HY]) ? ZY : -1, pY = !1))
                      }
                    }
                  }
                }))
              })), {
                root: vY,
                align: qY
              }
            }(YY, bY, HY, (QY => ("u" === qY ? YY.predecessors(QY) : YY.successors(QY)) || []), QY),
            VY = Vb(YY, bY, BY.root, BY.align, "r" === lY);
          "r" === lY && (VY = bQ(VY, (YY => -YY))), vY[qY + lY] = VY
        }))
      }));
      let qY = function(YY, QY) {
        return Object.values(QY).reduce(((QY, bY) => {
          let lY = Number.NEGATIVE_INFINITY,
            HY = Number.POSITIVE_INFINITY;
          Object.entries(bY).forEach((QY => {
            let [bY, vY] = QY, qY = function(YY, QY) {
              return YY.node(QY).width
            }(YY, bY) / 2;
            lY = Math.max(vY + qY, lY), HY = Math.min(vY - qY, HY)
          }));
          let vY = lY - HY;
          return vY < QY[0] && (QY = [vY, bY]), QY
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(YY, vY);
      return function(YY, QY) {
          let bY = Object.values(QY),
            lY = XY(Math.min, bY),
            HY = XY(Math.max, bY);
          ["u", "d"].forEach((bY => {
            ["l", "r"].forEach((vY => {
              let qY = bY + vY,
                BY = YY[qY];
              if (!BY || BY === QY) return;
              let VY = Object.values(BY),
                yY = lY - XY(Math.min, VY);
              "l" !== vY && (yY = HY - XY(Math.max, VY)), yY && (YY[qY] = bQ(BY, (YY => YY + yY)))
            }))
          }))
        }(vY, qY),
        function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            bY = YY.ul;
          return bY ? bQ(bY, ((bY, lY) => {
            var HY, vY;
            if (QY) {
              let bY = QY.toLowerCase(),
                HY = YY[bY];
              if (HY && void 0 !== HY[lY]) return HY[lY]
            }
            let qY = Object.values(YY).map((YY => {
              let QY = YY[lY];
              return void 0 !== QY ? QY : 0
            })).sort(((YY, QY) => YY - QY));
            return ((null != (HY = qY[1]) ? HY : 0) + (null != (vY = qY[2]) ? vY : 0)) / 2
          })) : {}
        }(vY, YY.graph().align)
    }

    function pb(YY, QY, bY) {
      var lY;
      if (!bY) return !1;
      let HY = null == (lY = QY.node(YY)) ? void 0 : lY.edgeObj;
      if (!HY || QY.node(YY).edgeLabel.reversed) return !1;
      let vY = bY.indexOf(null == HY ? void 0 : HY.v),
        qY = bY.indexOf(null == HY ? void 0 : HY.w);
      return -1 !== vY && -1 !== qY && vY === (qY + 1) % bY.length || vY === (qY - 1) % bY.length
    }

    function Zb(YY, QY) {
      (function(YY) {
        let QY = nY(YY),
          bY = YY.graph(),
          lY = bY.ranksep,
          HY = bY.rankalign,
          vY = 0;
        QY.forEach((QY => {
          let bY = QY.reduce(((QY, bY) => {
            var lY;
            let HY = null != (lY = YY.node(bY).height) ? lY : 0;
            return QY > HY ? QY : HY
          }), 0);
          QY.forEach((QY => {
            let lY = YY.node(QY);
            lY.y = "top" === HY ? vY + lY.height / 2 : "bottom" === HY ? vY + bY - lY.height / 2 : vY + bY / 2
          })), vY += bY + lY
        }))
      })(YY = IY(YY)), Object.entries(yb(YY, QY)).forEach((QY => {
        let [bY, lY] = QY;
        return YY.node(bY).x = lY
      }))
    }
    var fb = new WeakMap;

    function Cb(YY) {
      return Fb(YY, SY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), YY
    }

    function ob(YY, QY, bY) {
      let lY = QY;
      for (; void 0 !== lY;) {
        let QY = YY.parent(lY);
        if (QY === bY) return lY;
        lY = QY
      }
    }

    function Fb(YY, QY, bY) {
      var lY;
      let HY = YY.nodes().filter((QY => YY.children(QY).length)),
        vY = {};
      HY.forEach((lY => {
        let HY = YY.node(lY);
        if (HY && HY.rankdir) {
          let qY = new UY({
            multigraph: !0,
            compound: !0
          });
          qY.setGraph({
            rankdir: HY.rankdir
          });
          let BY = YY.children(lY);
          BY.forEach((QY => {
            let bY = {
              ...YY.node(QY)
            };
            qY.setNode(QY, bY);
            let HY = YY.parent(QY);
            HY && HY !== lY && BY.includes(HY) && qY.setParent(QY, HY)
          }));
          let VY = new Set;
          YY.edges().forEach((QY => {
            let bY = ob(YY, QY.v, lY),
              HY = ob(YY, QY.w, lY);
            if (bY && HY && bY !== HY) {
              let lY = `${bY}\0${HY}`;
              VY.has(lY) || (VY.add(lY), qY.setEdge(bY, HY, {
                ...YY.edge(QY)
              }))
            }
          })), Fb(qY, QY, bY);
          let yY = jb(qY);
          xb(yY, QY, bY, null), Kb(qY, yY);
          let pY = 1 / 0,
            ZY = 1 / 0,
            fY = -1 / 0,
            CY = -1 / 0;
          qY.nodes().forEach((YY => {
            if (YY === lY) return;
            let QY = qY.node(YY);
            QY && "number" == typeof QY.x && "number" == typeof QY.y && "number" == typeof QY.width && "number" == typeof QY.height && (pY = Math.min(pY, QY.x - QY.width / 2), fY = Math.max(fY, QY.x + QY.width / 2), ZY = Math.min(ZY, QY.y - QY.height / 2), CY = Math.max(CY, QY.y + QY.height / 2))
          })), (!isFinite(pY) || !isFinite(ZY) || !isFinite(fY) || !isFinite(CY)) && (pY = ZY = 0, fY = CY = 0);
          let oY = fY - pY,
            FY = CY - ZY;
          vY[lY] = {
            minX: pY,
            Gl: ZY,
            maxX: fY,
            Al: CY,
            width: oY,
            height: FY,
            offsetX: pY,
            offsetY: ZY
          }, HY._dagreClusterSubgraph = qY
        }
      }));
      let qY = [],
        BY = new Map;
      HY.forEach((QY => {
        let bY = YY.node(QY);
        bY && bY.rankdir && vY[QY] && BY.set(QY, (YY.children(QY) || []).filter((YY => YY !== QY)))
      }));
      let VY = new Set([...BY.values()].flat()),
        yY = new Map;
      BY.forEach(((QY, bY) => {
        VY.has(bY) || yY.set(bY, (QY => {
          let bY = [],
            lY = (YY.children(QY) || []).filter((YY => YY !== QY));
          for (; lY.length > 0;) {
            let QY = lY.shift();
            bY.push(QY), (YY.children(QY) || []).filter((YY => YY !== QY)).forEach((YY => lY.push(YY)))
          }
          return bY
        })(bY))
      }));
      let pY = new Set([...yY.values()].flat()),
        ZY = YY => {
          for (let [QY, bY] of yY)
            if (bY.includes(YY)) return QY;
          return YY
        },
        fY = [];
      YY.edges().forEach((QY => {
        (pY.has(QY.v) || pY.has(QY.w)) && fY.push({
          edge: QY,
          label: YY.edge(QY)
        })
      }));
      let CY = new Map;
      pY.forEach((QY => {
        let bY = YY.parent(QY);
        CY.set(QY, "string" == typeof bY ? bY : void 0)
      })), yY.forEach(((QY, bY) => {
        let lY = YY.node(bY),
          HY = [];
        QY.forEach((QY => {
          let bY = YY.node(QY);
          bY && (HY.push({
            id: QY,
            node: bY,
            parent: CY.get(QY)
          }), YY.removeNode(QY))
        }));
        let BY = fY.filter((YY => {
            let {
              edge: bY
            } = YY;
            return QY.includes(bY.v) || QY.includes(bY.w)
          })),
          VY = vY[bY];
        lY && (qY.push({
          clusterId: bY,
          subgraph: lY._dagreClusterSubgraph,
          bounds: VY,
          children: QY,
          removedNodes: HY,
          removedEdges: BY
        }), lY.width = VY.width, lY.height = VY.height)
      }));
      let oY = new Set;
      fY.forEach((QY => {
        let {
          edge: bY,
          label: lY
        } = QY, HY = ZY(bY.v), vY = ZY(bY.w);
        if (HY !== vY && YY.hasNode(HY) && YY.hasNode(vY)) {
          let QY = `${HY}\0${vY}`;
          oY.has(QY) || (oY.add(QY), YY.setEdge(HY, vY, {
            ...lY,
            width: 0,
            height: 0
          }))
        }
      }));
      let FY = jb(YY),
        xY = xb(FY, QY, bY, null != (lY = fb.get(YY)) ? lY : null);
      fb.set(YY, xY), Kb(YY, FY), oY.forEach((QY => {
        let bY = QY.indexOf("\0"),
          lY = QY.slice(0, bY),
          HY = QY.slice(bY + 1);
        YY.hasEdge(lY, HY) && YY.removeEdge(lY, HY)
      })), qY.forEach((QY => {
        let {
          clusterId: bY,
          subgraph: lY,
          bounds: HY,
          removedNodes: vY,
          removedEdges: qY
        } = QY;
        var BY, VY;
        let yY = YY.node(bY),
          pY = null != (BY = null == yY ? void 0 : yY.x) ? BY : 0,
          ZY = null != (VY = null == yY ? void 0 : yY.y) ? VY : 0,
          fY = (HY.minX + HY.maxX) / 2,
          CY = (HY.Gl + HY.Al) / 2;
        vY.forEach((QY => {
          let {
            id: bY,
            node: lY,
            parent: HY
          } = QY;
          YY.setNode(bY, lY), void 0 !== HY && YY.setParent(bY, HY)
        })), qY.forEach((QY => {
          let {
            edge: bY,
            label: lY
          } = QY;
          YY.setEdge(bY, lY)
        })), lY.nodes().forEach((QY => {
          if (QY === bY) return;
          let HY = lY.node(QY),
            vY = YY.node(QY);
          vY && HY && "number" == typeof HY.x && "number" == typeof HY.y && (vY.x = pY + (HY.x - fY), vY.y = ZY + (HY.y - CY))
        })), delete yY._dagreClusterSubgraph
      })), HY.forEach((QY => {
        var bY, lY;
        let HY = YY.node(QY),
          qY = vY[QY];
        if (HY && HY.rankdir && HY._dagreClusterSubgraph && qY) {
          let vY = HY._dagreClusterSubgraph,
            BY = null != (bY = HY.x) ? bY : 0,
            VY = null != (lY = HY.y) ? lY : 0,
            yY = (qY.minX + qY.maxX) / 2,
            pY = (qY.Gl + qY.Al) / 2;
          vY.nodes().forEach((bY => {
            if (bY === QY) return;
            let lY = vY.node(bY),
              HY = YY.node(bY);
            if (HY && lY && "number" == typeof lY.x && "number" == typeof lY.y) {
              let YY = lY.x - yY,
                QY = lY.y - pY;
              HY.x = BY + YY, HY.y = VY + QY
            }
          })), delete HY._dagreClusterSubgraph
        }
      }))
    }

    function xb(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var HY, vY;
      let qY = !1 !== (null == bY ? void 0 : bY.useDynamic),
        BY = qY && null != (HY = null == lY ? void 0 : lY.graph) ? HY : null,
        VY = qY && null != (vY = null == lY ? void 0 : lY.rawNodes) ? vY : null;
      QY("    makeSpaceForEdgeLabels", (() => function(YY) {
        let QY = YY.graph();
        QY.ranksep /= 2, YY.edges().forEach((bY => {
          var lY;
          let HY = YY.edge(bY);
          HY.minlen *= 2, "c" !== (null != (lY = HY.labelpos) ? lY : "r").toLowerCase() && ("TB" === QY.rankdir || "BT" === QY.rankdir ? HY.width += HY.labeloffset : HY.height += HY.labeloffset)
        }))
      }(YY))), QY("    removeSelfEdges", (() => function(YY) {
        YY.edges().forEach((QY => {
          if (QY.v === QY.w) {
            let bY = YY.node(QY.v);
            bY.selfEdges || (bY.selfEdges = []), bY.selfEdges.push({
              e: QY,
              label: YY.edge(QY)
            }), YY.removeEdge(QY)
          }
        }))
      }(YY))), QY("    acyclic", (() => CQ(YY, BY))), QY("    nestingGraph.run", (() => tQ(YY))), QY("    rank", (() => iQ(IY(YY)))), QY("    injectEdgeLabelProxies", (() => function(YY) {
        YY.edges().forEach((QY => {
          let bY = YY.edge(QY);
          if (bY.width && bY.height) {
            let bY = YY.node(QY.v),
              lY = {
                rank: (YY.node(QY.w).rank - bY.rank) / 2 + bY.rank,
                e: QY
              };
            NY(YY, "edge-proxy", lY, "_ep")
          }
        }))
      }(YY))), QY("    removeEmptyRanks", (() => function(YY) {
        let QY = YY.nodes().map((QY => YY.node(QY).rank)).filter((YY => void 0 !== YY)),
          bY = XY(Math.min, QY),
          lY = [];
        YY.nodes().forEach((QY => {
          let HY = YY.node(QY).rank - bY;
          lY[HY] || (lY[HY] = []), lY[HY].push(QY)
        }));
        let HY = 0,
          vY = YY.graph().nodeRankFactor;
        Array.from(lY).forEach(((QY, bY) => {
          void 0 === QY && bY % vY !== 0 ? --HY : void 0 !== QY && HY && QY.forEach((QY => YY.node(QY).rank += HY))
        }))
      }(YY))), QY("    nestingGraph.cleanup", (() => function(YY) {
        let QY = YY.graph();
        YY.removeNode(QY.nestingRoot), delete QY.nestingRoot, YY.edges().forEach((QY => {
          YY.edge(QY).nestingEdge && YY.removeEdge(QY)
        }))
      }(YY))), QY("    normalizeRanks", (() => function(YY) {
        let QY = YY.nodes().map((QY => {
            let bY = YY.node(QY).rank;
            return void 0 === bY ? Number.MAX_VALUE : bY
          })),
          bY = XY(Math.min, QY);
        YY.nodes().forEach((QY => {
          let lY = YY.node(QY);
          Object.hasOwn(lY, "rank") && (lY.rank -= bY)
        }))
      }(YY))), QY("    assignRankMinMax", (() => function(YY) {
        let QY = 0;
        YY.nodes().forEach((bY => {
          let lY = YY.node(bY);
          lY.borderTop && (lY.minRank = YY.node(lY.borderTop).rank, lY.maxRank = YY.node(lY.borderBottom).rank, QY = Math.max(QY, lY.maxRank))
        })), YY.graph().maxRank = QY
      }(YY))), QY("    removeEdgeLabelProxies", (() => function(YY) {
        YY.nodes().forEach((QY => {
          let bY = YY.node(QY);
          if ("edge-proxy" === bY.dummy) {
            let lY = bY;
            YY.edge(lY.e).labelRank = bY.rank, YY.removeNode(QY)
          }
        }))
      }(YY))), QY("    normalize.run", (() => oQ(YY))), QY("    parentDummyChains", (() => WQ(YY))), QY("    addBorderSegments", (() => UQ(YY))), QY("    order", (() => bb(YY, bY, VY))), QY("    insertSelfEdges", (() => function(YY) {
        nY(YY).forEach((QY => {
          let bY = 0;
          QY.forEach(((QY, lY) => {
            let HY = YY.node(QY);
            "number" != typeof HY.rank && (HY.rank = 0), HY.order = lY + bY, (HY.selfEdges || []).forEach((QY => {
              NY(YY, "selfedge", {
                width: QY.label.width,
                height: QY.label.height,
                rank: HY.rank,
                order: lY + ++bY,
                e: QY.e,
                edgeLabel: QY.label
              }, "_se"), (!Array.isArray(QY.label.points) || 7 !== QY.label.points.length) && (QY.label.points = [{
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
            })), delete HY.selfEdges
          }))
        }))
      }(YY))), QY("    adjustCoordinateSystem", (() => function(YY) {
        var QY;
        let bY = null == (QY = YY.graph().rankdir) ? void 0 : QY.toLowerCase();
        ("lr" === bY || "rl" === bY) && sQ(YY)
      }(YY))), QY("    position", (() => Zb(YY, bY.corePath))), QY("    positionSelfEdges", (() => function(YY) {
        YY.nodes().forEach((QY => {
          let bY = YY.node(QY),
            lY = YY => "number" == typeof YY && isFinite(YY);
          if ("selfedge" === bY.dummy) {
            let HY = bY,
              vY = YY.node(HY.e.v),
              qY = lY(null == vY ? void 0 : vY.x) ? vY.x : 0,
              BY = lY(null == vY ? void 0 : vY.y) ? vY.y : 0,
              VY = lY(null == vY ? void 0 : vY.width) ? vY.width : 0,
              yY = lY(null == vY ? void 0 : vY.height) ? vY.height : 0,
              pY = lY(bY.x) ? bY.x : qY,
              ZY = lY(bY.y) ? bY.y : BY,
              fY = VY / 2,
              CY = yY / 2;
            HY.edgeLabel.points = [{
              x: pY + fY,
              y: ZY - CY
            }, {
              x: pY + fY,
              y: ZY - CY
            }, {
              x: pY,
              y: ZY
            }, {
              x: pY - fY,
              y: ZY + CY
            }, {
              x: pY - fY,
              y: ZY + CY
            }, {
              x: pY,
              y: ZY
            }, {
              x: pY,
              y: ZY
            }], HY.edgeLabel.x = pY, HY.edgeLabel.y = ZY, YY.setEdge(HY.e, HY.edgeLabel), YY.removeNode(QY)
          } else bY && Array.isArray(bY.selfEdges) && bY.selfEdges.forEach((YY => {
            if (!Array.isArray(YY.label.points) || 7 !== YY.label.points.length) {
              let QY = lY(bY.x) ? bY.x : 0,
                HY = lY(bY.y) ? bY.y : 0,
                vY = (lY(bY.width) ? bY.width : 0) / 2,
                qY = (lY(bY.height) ? bY.height : 0) / 2;
              YY.label.points = [{
                x: QY + vY,
                y: HY - qY
              }, {
                x: QY + vY,
                y: HY - qY
              }, {
                x: QY,
                y: HY
              }, {
                x: QY - vY,
                y: HY + qY
              }, {
                x: QY - vY,
                y: HY + qY
              }, {
                x: QY,
                y: HY
              }, {
                x: QY,
                y: HY
              }]
            }
          }))
        }))
      }(YY)));
      let yY = JSON.parse(JSON.stringify(YY._nodes));
      return QY("    removeBorderNodes", (() => function(YY) {
        YY.nodes().forEach((QY => {
          if (YY.children(QY).length) {
            let bY = YY.node(QY),
              lY = YY.node(bY.borderTop),
              HY = YY.node(bY.borderBottom),
              vY = YY.node(bY.borderLeft[bY.borderLeft.length - 1]),
              qY = YY.node(bY.borderRight[bY.borderRight.length - 1]);
            bY.width = Math.abs(qY.x - vY.x), bY.height = Math.abs(HY.y - lY.y), bY.x = vY.x + bY.width / 2, bY.y = lY.y + bY.height / 2
          }
        })), YY.nodes().forEach((QY => {
          "border" === YY.node(QY).dummy && YY.removeNode(QY)
        }))
      }(YY))), QY("    normalize.undo", (() => function(YY) {
        YY.graph().dummyChains.forEach((QY => {
          let bY, lY = YY.node(QY),
            HY = lY.edgeLabel;
          for (YY.setEdge(lY.edgeObj, HY); lY.dummy;) bY = YY.successors(QY)[0], YY.removeNode(QY), HY.points.push({
            x: lY.x,
            y: lY.y
          }), "edge-label" === lY.dummy && (HY.x = lY.x, HY.y = lY.y, HY.width = lY.width, HY.height = lY.height), QY = bY, lY = YY.node(QY)
        }))
      }(YY))), QY("    fixupEdgeLabelCoords", (() => function(YY) {
        YY.edges().forEach((QY => {
          let bY = YY.edge(QY);
          if (Object.hasOwn(bY, "x")) switch (("l" === bY.labelpos || "r" === bY.labelpos) && (bY.width -= bY.labeloffset), bY.labelpos) {
            case "l":
              bY.x -= bY.width / 2 + bY.labeloffset;
              break;
            case "r":
              bY.x += bY.width / 2 + bY.labeloffset
          }
        }))
      }(YY))), QY("    undoCoordinateSystem", (() => IQ(YY))), QY("    translateGraph", (() => function(YY) {
        let QY = Number.POSITIVE_INFINITY,
          bY = 0,
          lY = Number.POSITIVE_INFINITY,
          HY = 0,
          vY = YY.graph(),
          qY = vY.marginx || 0,
          BY = vY.marginy || 0;

        function VY(YY) {
          let vY = YY.x,
            qY = YY.y,
            BY = YY.width,
            VY = YY.height;
          QY = Math.min(QY, vY - BY / 2), bY = Math.max(bY, vY + BY / 2), lY = Math.min(lY, qY - VY / 2), HY = Math.max(HY, qY + VY / 2)
        }
        YY.nodes().forEach((QY => VY(YY.node(QY)))), YY.edges().forEach((QY => {
          let bY = YY.edge(QY);
          Object.hasOwn(bY, "x") && VY(bY)
        })), QY -= qY, lY -= BY, YY.nodes().forEach((bY => {
          let HY = YY.node(bY);
          HY.x -= QY, HY.y -= lY
        })), YY.edges().forEach((bY => {
          let HY = YY.edge(bY);
          HY.points.forEach((YY => {
            YY.x -= QY, YY.y -= lY
          })), Object.hasOwn(HY, "x") && (HY.x -= QY), Object.hasOwn(HY, "y") && (HY.y -= lY)
        })), vY.width = bY - QY + qY, vY.height = HY - lY + BY
      }(YY))), QY("    assignNodeIntersects", (() => function(YY) {
        YY.edges().forEach((QY => {
          if (QY.v === QY.w) return;
          let bY, lY, HY = YY.edge(QY),
            vY = YY.node(QY.v),
            qY = YY.node(QY.w);
          HY.points ? (bY = HY.points[0], lY = HY.points[HY.points.length - 1]) : (HY.points = [], bY = qY, lY = vY), HY.points.unshift(sY(vY, bY)), HY.points.push(sY(qY, lY))
        }))
      }(YY))), QY("    reversePoints", (() => function(YY) {
        YY.edges().forEach((QY => {
          let bY = YY.edge(QY);
          bY.reversed && bY.points.reverse()
        }))
      }(YY))), QY("    acyclic.undo", (() => function(YY) {
        YY.edges().forEach((QY => {
          let bY = YY.edge(QY);
          if (bY.reversed) {
            YY.removeEdge(QY);
            let lY = bY.forwardName;
            delete bY.reversed, delete bY.forwardName, YY.setEdge(QY.w, QY.v, bY, lY)
          }
        }))
      }(YY))), {
        graph: YY,
        rawNodes: yY
      }
    }

    function Kb(YY, QY) {
      YY.nodes().forEach((bY => {
        let lY = YY.node(bY),
          HY = QY.node(bY);
        lY && (lY.x = HY.x, lY.y = HY.y, lY.order = HY.order, lY.rank = HY.rank, QY.children(bY).length && (lY.width = HY.width, lY.height = HY.height))
      })), YY.edges().forEach((bY => {
        let lY = YY.edge(bY),
          HY = QY.edge(bY);
        lY.points = HY.points, Object.hasOwn(HY, "x") && (lY.x = HY.x, lY.y = HY.y)
      })), YY.graph().width = QY.graph().width, YY.graph().height = QY.graph().height
    }
    var eb = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Db = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Gb = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Ab = ["width", "height", "rank"],
      Lb = {
        width: 0,
        height: 0
      },
      mb = ["minlen", "weight", "width", "height", "labeloffset"],
      Pb = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      rb = ["labelpos"];

    function jb(YY) {
      let QY = new UY({
          multigraph: !0,
          compound: !0
        }),
        bY = hb(YY.graph());
      return QY.setGraph(Object.assign({}, Db, cb(bY, eb), QQ(bY, Gb))), YY.nodes().forEach((bY => {
        let lY = cb(hb(YY.node(bY)), Ab);
        Object.keys(Lb).forEach((YY => {
          void 0 === lY[YY] && (lY[YY] = Lb[YY])
        })), QY.setNode(bY, lY);
        let HY = YY.parent(bY);
        void 0 !== HY && QY.setParent(bY, HY)
      })), YY.edges().forEach((bY => {
        let lY = hb(YY.edge(bY));
        QY.setEdge(bY, Object.assign({}, Pb, cb(lY, mb), QQ(lY, rb)))
      })), QY
    }

    function cb(YY, QY) {
      return bQ(QQ(YY, QY), Number)
    }

    function hb(YY) {
      let QY = {};
      return YY && Object.entries(YY).forEach((YY => {
        let [bY, lY] = YY;
        "string" == typeof bY && (bY = bY.toLowerCase()), QY[bY] = lY
      })), QY
    }

    function wb(YY) {
      let QY = nY(YY),
        bY = new UY({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return YY.nodes().forEach((QY => {
        bY.setNode(QY, {
          label: QY
        }), bY.setParent(QY, "layer" + YY.node(QY).rank)
      })), YY.edges().forEach((YY => bY.setEdge(YY.v, YY.w, {}, YY.name))), QY.forEach(((YY, QY) => {
        let lY = "layer" + QY;
        bY.setNode(lY, {
          rank: "same"
        }), YY.reduce(((YY, QY) => (bY.setEdge(YY, QY, {
          style: "invis"
        }), QY)))
      })), bY
    }
    var db = {
        time: RY,
        notime: SY
      },
      gb = {
        graphlib: vY,
        version: vQ,
        layout: Cb,
        debug: wb,
        util: {
          time: RY,
          notime: SY
        }
      }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);