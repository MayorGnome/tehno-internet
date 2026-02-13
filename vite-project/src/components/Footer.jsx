import React, { Component } from "react";

export default class Footer extends Component {
  render() {
    return <div class="min-h-screen flex flex-col"> 
      <div class="flex-grow"></div>
        <footer class ="bg-gray-100 dark:bg-gray-900 py-8 px-4 mt-12">
          <div class ="max-w-6x1 mx-auto text-center">
            <p class="text-2x1 md:text-3x1 font-light text-gray-700 dark:text-gray-300 tracking-wide">Просто сайт</p>
            <p class="text-sm text-gray-500">Зачем сюда смотреть</p>
          </div>
        </footer>;
    </div>
  }
}
