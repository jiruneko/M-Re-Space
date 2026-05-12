"use client";

import { useEffect, useState } from "react";

import Phaser from "phaser";

export default function Home() {

  const [message, setMessage] =
    useState("");

  useEffect(() => {

    let player: Phaser.GameObjects.Sprite;

    let npc: Phaser.GameObjects.Sprite;

    let cursors:
      Phaser.Types.Input.Keyboard.CursorKeys;

    let isNearNpc = false;

    let talkText:
      Phaser.GameObjects.Text;

    const config: Phaser.Types.Core.GameConfig = {

      type: Phaser.AUTO,

      width: window.innerWidth,

      height: window.innerHeight,

      parent: "game-container",

      physics: {
        default: "arcade",
      },

      scene: {

        preload,

        create,

        update,

      },

    };

    const game = new Phaser.Game(config);

    // =========================
    // preload
    // =========================

    function preload(this: Phaser.Scene) {

      this.load.image(
        "bg",
        "/background.png"
      );

      this.load.image(
        "front",
        "/player-front.png"
      );

      this.load.image(
        "left",
        "/player-left.png"
      );

      this.load.image(
        "back",
        "/player-back.png"
      );

      this.load.image(
        "right",
        "/player-right.png"
      );

      this.load.image(
        "npc",
        "/npc.png"
      );

    }

    // =========================
    // create
    // =========================

    function create(this: Phaser.Scene) {

      // 背景

      this.add.image(
        window.innerWidth / 2,
        window.innerHeight / 2,
        "bg"
      )
      .setDisplaySize(
        window.innerWidth,
        window.innerHeight
      );

      // プレイヤー

      player = this.add.sprite(
        300,
        300,
        "front"
      );

      player.setDisplaySize(64, 64);

      // NPC

      npc = this.add.sprite(
        700,
        300,
        "npc"
      );

      npc.setDisplaySize(90, 90);

      // プレイヤー名

      this.add.text(
        player.x - 40,
        player.y + 45,
        "🙂 あなた",
        {
          fontSize: "18px",
          color: "#ffffff",
          backgroundColor: "#00000088",
          padding: {
            x: 8,
            y: 4,
          },
        }
      );

      // NPC名

      this.add.text(
        npc.x - 55,
        npc.y + 55,
        "🧑‍🏫 みな先生",
        {
          fontSize: "18px",
          color: "#ffffff",
          backgroundColor: "#00000088",
          padding: {
            x: 8,
            y: 4,
          },
        }
      );

      // NPC吹き出し

      this.add.text(
        npc.x - 90,
        npc.y - 110,
        "今日はどんな日でしたか？",
        {
          fontSize: "18px",
          color: "#333333",
          backgroundColor: "#ffffffdd",
          padding: {
            x: 10,
            y: 6,
          },
        }
      );

      // [E] 話しかける

      talkText = this.add.text(

        npc.x - 80,
        npc.y - 70,

        "[E] 話しかける",

        {
          fontSize: "20px",
          color: "#ffffff",
          backgroundColor: "#000000bb",
          padding: {
            x: 10,
            y: 6,
          },
        }

      );

      talkText.setVisible(false);

      // キー操作

      cursors =
        this.input.keyboard!
          .createCursorKeys();

      // Eキー

      this.input.keyboard!.on(
        "keydown-E",
        () => {

          if (isNearNpc) {

            setMessage(
              "ここでは、無理に話さなくても大丈夫ですよ。"
            );

          }

        }
      );

    }

    // =========================
    // update
    // =========================

    function update() {

      const speed = 4;

      if (cursors.left.isDown) {

        player.x -= speed;

        player.setTexture("left");

      }

      else if (cursors.right.isDown) {

        player.x += speed;

        player.setTexture("right");

      }

      else if (cursors.up.isDown) {

        player.y -= speed;

        player.setTexture("back");

      }

      else if (cursors.down.isDown) {

        player.y += speed;

        player.setTexture("front");

      }

      // NPCとの距離

      const distance =
        Phaser.Math.Distance.Between(
          player.x,
          player.y,
          npc.x,
          npc.y
        );

      if (distance < 120) {

        isNearNpc = true;

        talkText.setVisible(true);

      }

      else {

        isNearNpc = false;

        talkText.setVisible(false);

        setMessage("");

      }

    }

    return () => {

      game.destroy(true);

    };

  }, []);

  return (

    <main className="relative w-screen h-screen overflow-hidden">

      {/* Phaser */}

      <div
        id="game-container"
        className="w-full h-full"
      />

      {/* 会話吹き出し */}

      {message && (

        <div
          className="
            absolute
            bottom-10
            left-1/2
            -translate-x-1/2
            bg-white/95
            text-black
            px-6
            py-4
            rounded-2xl
            shadow-2xl
            max-w-lg
            text-lg
            leading-relaxed
          "
        >
          {message}
        </div>

      )}

      {/* 左上UI */}

      <div
        className="
          absolute
          top-6
          left-6
          bg-black/40
          text-white
          px-4
          py-2
          rounded-xl
          text-sm
          backdrop-blur-sm
        "
      >
        矢印キーで移動 / NPCに近づいて E
      </div>

    </main>

  );

}