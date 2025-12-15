/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1280.0, "series": [{"data": [[0.0, 1.0], [0.1, 3.0], [0.2, 4.0], [0.3, 4.0], [0.4, 5.0], [0.5, 6.0], [0.6, 6.0], [0.7, 6.0], [0.8, 7.0], [0.9, 7.0], [1.0, 7.0], [1.1, 8.0], [1.2, 8.0], [1.3, 8.0], [1.4, 8.0], [1.5, 9.0], [1.6, 9.0], [1.7, 9.0], [1.8, 9.0], [1.9, 9.0], [2.0, 10.0], [2.1, 10.0], [2.2, 10.0], [2.3, 10.0], [2.4, 10.0], [2.5, 10.0], [2.6, 11.0], [2.7, 11.0], [2.8, 11.0], [2.9, 11.0], [3.0, 11.0], [3.1, 11.0], [3.2, 11.0], [3.3, 12.0], [3.4, 12.0], [3.5, 12.0], [3.6, 12.0], [3.7, 12.0], [3.8, 12.0], [3.9, 12.0], [4.0, 12.0], [4.1, 13.0], [4.2, 13.0], [4.3, 13.0], [4.4, 13.0], [4.5, 13.0], [4.6, 13.0], [4.7, 13.0], [4.8, 13.0], [4.9, 13.0], [5.0, 13.0], [5.1, 14.0], [5.2, 14.0], [5.3, 14.0], [5.4, 14.0], [5.5, 14.0], [5.6, 14.0], [5.7, 14.0], [5.8, 14.0], [5.9, 14.0], [6.0, 14.0], [6.1, 14.0], [6.2, 15.0], [6.3, 15.0], [6.4, 15.0], [6.5, 15.0], [6.6, 15.0], [6.7, 15.0], [6.8, 15.0], [6.9, 15.0], [7.0, 15.0], [7.1, 15.0], [7.2, 15.0], [7.3, 15.0], [7.4, 16.0], [7.5, 16.0], [7.6, 16.0], [7.7, 16.0], [7.8, 16.0], [7.9, 16.0], [8.0, 16.0], [8.1, 16.0], [8.2, 16.0], [8.3, 16.0], [8.4, 16.0], [8.5, 16.0], [8.6, 16.0], [8.7, 16.0], [8.8, 17.0], [8.9, 17.0], [9.0, 17.0], [9.1, 17.0], [9.2, 17.0], [9.3, 17.0], [9.4, 17.0], [9.5, 17.0], [9.6, 17.0], [9.7, 17.0], [9.8, 17.0], [9.9, 17.0], [10.0, 17.0], [10.1, 17.0], [10.2, 17.0], [10.3, 18.0], [10.4, 18.0], [10.5, 18.0], [10.6, 18.0], [10.7, 18.0], [10.8, 18.0], [10.9, 18.0], [11.0, 18.0], [11.1, 18.0], [11.2, 18.0], [11.3, 18.0], [11.4, 18.0], [11.5, 18.0], [11.6, 18.0], [11.7, 18.0], [11.8, 18.0], [11.9, 19.0], [12.0, 19.0], [12.1, 19.0], [12.2, 19.0], [12.3, 19.0], [12.4, 19.0], [12.5, 19.0], [12.6, 19.0], [12.7, 19.0], [12.8, 19.0], [12.9, 19.0], [13.0, 19.0], [13.1, 19.0], [13.2, 19.0], [13.3, 19.0], [13.4, 19.0], [13.5, 20.0], [13.6, 20.0], [13.7, 20.0], [13.8, 20.0], [13.9, 20.0], [14.0, 20.0], [14.1, 20.0], [14.2, 20.0], [14.3, 20.0], [14.4, 20.0], [14.5, 20.0], [14.6, 20.0], [14.7, 20.0], [14.8, 20.0], [14.9, 20.0], [15.0, 20.0], [15.1, 20.0], [15.2, 21.0], [15.3, 21.0], [15.4, 21.0], [15.5, 21.0], [15.6, 21.0], [15.7, 21.0], [15.8, 21.0], [15.9, 21.0], [16.0, 21.0], [16.1, 21.0], [16.2, 21.0], [16.3, 21.0], [16.4, 21.0], [16.5, 21.0], [16.6, 21.0], [16.7, 21.0], [16.8, 21.0], [16.9, 22.0], [17.0, 22.0], [17.1, 22.0], [17.2, 22.0], [17.3, 22.0], [17.4, 22.0], [17.5, 22.0], [17.6, 22.0], [17.7, 22.0], [17.8, 22.0], [17.9, 22.0], [18.0, 22.0], [18.1, 22.0], [18.2, 22.0], [18.3, 22.0], [18.4, 22.0], [18.5, 22.0], [18.6, 23.0], [18.7, 23.0], [18.8, 23.0], [18.9, 23.0], [19.0, 23.0], [19.1, 23.0], [19.2, 23.0], [19.3, 23.0], [19.4, 23.0], [19.5, 23.0], [19.6, 23.0], [19.7, 23.0], [19.8, 23.0], [19.9, 23.0], [20.0, 23.0], [20.1, 23.0], [20.2, 23.0], [20.3, 23.0], [20.4, 24.0], [20.5, 24.0], [20.6, 24.0], [20.7, 24.0], [20.8, 24.0], [20.9, 24.0], [21.0, 24.0], [21.1, 24.0], [21.2, 24.0], [21.3, 24.0], [21.4, 24.0], [21.5, 24.0], [21.6, 24.0], [21.7, 24.0], [21.8, 24.0], [21.9, 24.0], [22.0, 24.0], [22.1, 24.0], [22.2, 25.0], [22.3, 25.0], [22.4, 25.0], [22.5, 25.0], [22.6, 25.0], [22.7, 25.0], [22.8, 25.0], [22.9, 25.0], [23.0, 25.0], [23.1, 25.0], [23.2, 25.0], [23.3, 25.0], [23.4, 25.0], [23.5, 25.0], [23.6, 25.0], [23.7, 25.0], [23.8, 25.0], [23.9, 25.0], [24.0, 26.0], [24.1, 26.0], [24.2, 26.0], [24.3, 26.0], [24.4, 26.0], [24.5, 26.0], [24.6, 26.0], [24.7, 26.0], [24.8, 26.0], [24.9, 26.0], [25.0, 26.0], [25.1, 26.0], [25.2, 26.0], [25.3, 26.0], [25.4, 26.0], [25.5, 26.0], [25.6, 26.0], [25.7, 26.0], [25.8, 27.0], [25.9, 27.0], [26.0, 27.0], [26.1, 27.0], [26.2, 27.0], [26.3, 27.0], [26.4, 27.0], [26.5, 27.0], [26.6, 27.0], [26.7, 27.0], [26.8, 27.0], [26.9, 27.0], [27.0, 27.0], [27.1, 27.0], [27.2, 27.0], [27.3, 27.0], [27.4, 27.0], [27.5, 28.0], [27.6, 28.0], [27.7, 28.0], [27.8, 28.0], [27.9, 28.0], [28.0, 28.0], [28.1, 28.0], [28.2, 28.0], [28.3, 28.0], [28.4, 28.0], [28.5, 28.0], [28.6, 28.0], [28.7, 28.0], [28.8, 28.0], [28.9, 28.0], [29.0, 28.0], [29.1, 28.0], [29.2, 28.0], [29.3, 29.0], [29.4, 29.0], [29.5, 29.0], [29.6, 29.0], [29.7, 29.0], [29.8, 29.0], [29.9, 29.0], [30.0, 29.0], [30.1, 29.0], [30.2, 29.0], [30.3, 29.0], [30.4, 29.0], [30.5, 29.0], [30.6, 29.0], [30.7, 29.0], [30.8, 29.0], [30.9, 29.0], [31.0, 29.0], [31.1, 30.0], [31.2, 30.0], [31.3, 30.0], [31.4, 30.0], [31.5, 30.0], [31.6, 30.0], [31.7, 30.0], [31.8, 30.0], [31.9, 30.0], [32.0, 30.0], [32.1, 30.0], [32.2, 30.0], [32.3, 30.0], [32.4, 30.0], [32.5, 30.0], [32.6, 30.0], [32.7, 30.0], [32.8, 30.0], [32.9, 31.0], [33.0, 31.0], [33.1, 31.0], [33.2, 31.0], [33.3, 31.0], [33.4, 31.0], [33.5, 31.0], [33.6, 31.0], [33.7, 31.0], [33.8, 31.0], [33.9, 31.0], [34.0, 31.0], [34.1, 31.0], [34.2, 31.0], [34.3, 31.0], [34.4, 31.0], [34.5, 31.0], [34.6, 31.0], [34.7, 32.0], [34.8, 32.0], [34.9, 32.0], [35.0, 32.0], [35.1, 32.0], [35.2, 32.0], [35.3, 32.0], [35.4, 32.0], [35.5, 32.0], [35.6, 32.0], [35.7, 32.0], [35.8, 32.0], [35.9, 32.0], [36.0, 32.0], [36.1, 32.0], [36.2, 32.0], [36.3, 32.0], [36.4, 32.0], [36.5, 33.0], [36.6, 33.0], [36.7, 33.0], [36.8, 33.0], [36.9, 33.0], [37.0, 33.0], [37.1, 33.0], [37.2, 33.0], [37.3, 33.0], [37.4, 33.0], [37.5, 33.0], [37.6, 33.0], [37.7, 33.0], [37.8, 33.0], [37.9, 33.0], [38.0, 33.0], [38.1, 33.0], [38.2, 33.0], [38.3, 34.0], [38.4, 34.0], [38.5, 34.0], [38.6, 34.0], [38.7, 34.0], [38.8, 34.0], [38.9, 34.0], [39.0, 34.0], [39.1, 34.0], [39.2, 34.0], [39.3, 34.0], [39.4, 34.0], [39.5, 34.0], [39.6, 34.0], [39.7, 34.0], [39.8, 34.0], [39.9, 35.0], [40.0, 35.0], [40.1, 35.0], [40.2, 35.0], [40.3, 35.0], [40.4, 35.0], [40.5, 35.0], [40.6, 35.0], [40.7, 35.0], [40.8, 35.0], [40.9, 35.0], [41.0, 35.0], [41.1, 35.0], [41.2, 35.0], [41.3, 35.0], [41.4, 35.0], [41.5, 35.0], [41.6, 36.0], [41.7, 36.0], [41.8, 36.0], [41.9, 36.0], [42.0, 36.0], [42.1, 36.0], [42.2, 36.0], [42.3, 36.0], [42.4, 36.0], [42.5, 36.0], [42.6, 36.0], [42.7, 36.0], [42.8, 36.0], [42.9, 36.0], [43.0, 36.0], [43.1, 36.0], [43.2, 37.0], [43.3, 37.0], [43.4, 37.0], [43.5, 37.0], [43.6, 37.0], [43.7, 37.0], [43.8, 37.0], [43.9, 37.0], [44.0, 37.0], [44.1, 37.0], [44.2, 37.0], [44.3, 37.0], [44.4, 37.0], [44.5, 37.0], [44.6, 37.0], [44.7, 38.0], [44.8, 38.0], [44.9, 38.0], [45.0, 38.0], [45.1, 38.0], [45.2, 38.0], [45.3, 38.0], [45.4, 38.0], [45.5, 38.0], [45.6, 38.0], [45.7, 38.0], [45.8, 38.0], [45.9, 38.0], [46.0, 38.0], [46.1, 38.0], [46.2, 39.0], [46.3, 39.0], [46.4, 39.0], [46.5, 39.0], [46.6, 39.0], [46.7, 39.0], [46.8, 39.0], [46.9, 39.0], [47.0, 39.0], [47.1, 39.0], [47.2, 39.0], [47.3, 39.0], [47.4, 39.0], [47.5, 39.0], [47.6, 39.0], [47.7, 40.0], [47.8, 40.0], [47.9, 40.0], [48.0, 40.0], [48.1, 40.0], [48.2, 40.0], [48.3, 40.0], [48.4, 40.0], [48.5, 40.0], [48.6, 40.0], [48.7, 40.0], [48.8, 40.0], [48.9, 40.0], [49.0, 40.0], [49.1, 41.0], [49.2, 41.0], [49.3, 41.0], [49.4, 41.0], [49.5, 41.0], [49.6, 41.0], [49.7, 41.0], [49.8, 41.0], [49.9, 41.0], [50.0, 41.0], [50.1, 41.0], [50.2, 41.0], [50.3, 41.0], [50.4, 42.0], [50.5, 42.0], [50.6, 42.0], [50.7, 42.0], [50.8, 42.0], [50.9, 42.0], [51.0, 42.0], [51.1, 42.0], [51.2, 42.0], [51.3, 42.0], [51.4, 42.0], [51.5, 42.0], [51.6, 42.0], [51.7, 43.0], [51.8, 43.0], [51.9, 43.0], [52.0, 43.0], [52.1, 43.0], [52.2, 43.0], [52.3, 43.0], [52.4, 43.0], [52.5, 43.0], [52.6, 43.0], [52.7, 43.0], [52.8, 43.0], [52.9, 44.0], [53.0, 44.0], [53.1, 44.0], [53.2, 44.0], [53.3, 44.0], [53.4, 44.0], [53.5, 44.0], [53.6, 44.0], [53.7, 44.0], [53.8, 44.0], [53.9, 44.0], [54.0, 44.0], [54.1, 45.0], [54.2, 45.0], [54.3, 45.0], [54.4, 45.0], [54.5, 45.0], [54.6, 45.0], [54.7, 45.0], [54.8, 45.0], [54.9, 45.0], [55.0, 45.0], [55.1, 45.0], [55.2, 45.0], [55.3, 46.0], [55.4, 46.0], [55.5, 46.0], [55.6, 46.0], [55.7, 46.0], [55.8, 46.0], [55.9, 46.0], [56.0, 46.0], [56.1, 46.0], [56.2, 46.0], [56.3, 46.0], [56.4, 46.0], [56.5, 47.0], [56.6, 47.0], [56.7, 47.0], [56.8, 47.0], [56.9, 47.0], [57.0, 47.0], [57.1, 47.0], [57.2, 47.0], [57.3, 47.0], [57.4, 47.0], [57.5, 47.0], [57.6, 47.0], [57.7, 48.0], [57.8, 48.0], [57.9, 48.0], [58.0, 48.0], [58.1, 48.0], [58.2, 48.0], [58.3, 48.0], [58.4, 48.0], [58.5, 48.0], [58.6, 48.0], [58.7, 48.0], [58.8, 49.0], [58.9, 49.0], [59.0, 49.0], [59.1, 49.0], [59.2, 49.0], [59.3, 49.0], [59.4, 49.0], [59.5, 49.0], [59.6, 49.0], [59.7, 49.0], [59.8, 49.0], [59.9, 50.0], [60.0, 50.0], [60.1, 50.0], [60.2, 50.0], [60.3, 50.0], [60.4, 50.0], [60.5, 50.0], [60.6, 50.0], [60.7, 50.0], [60.8, 50.0], [60.9, 50.0], [61.0, 51.0], [61.1, 51.0], [61.2, 51.0], [61.3, 51.0], [61.4, 51.0], [61.5, 51.0], [61.6, 51.0], [61.7, 51.0], [61.8, 51.0], [61.9, 51.0], [62.0, 52.0], [62.1, 52.0], [62.2, 52.0], [62.3, 52.0], [62.4, 52.0], [62.5, 52.0], [62.6, 52.0], [62.7, 52.0], [62.8, 52.0], [62.9, 53.0], [63.0, 53.0], [63.1, 53.0], [63.2, 53.0], [63.3, 53.0], [63.4, 53.0], [63.5, 53.0], [63.6, 53.0], [63.7, 53.0], [63.8, 53.0], [63.9, 54.0], [64.0, 54.0], [64.1, 54.0], [64.2, 54.0], [64.3, 54.0], [64.4, 54.0], [64.5, 54.0], [64.6, 54.0], [64.7, 54.0], [64.8, 55.0], [64.9, 55.0], [65.0, 55.0], [65.1, 55.0], [65.2, 55.0], [65.3, 55.0], [65.4, 55.0], [65.5, 55.0], [65.6, 56.0], [65.7, 56.0], [65.8, 56.0], [65.9, 56.0], [66.0, 56.0], [66.1, 56.0], [66.2, 56.0], [66.3, 56.0], [66.4, 56.0], [66.5, 57.0], [66.6, 57.0], [66.7, 57.0], [66.8, 57.0], [66.9, 57.0], [67.0, 57.0], [67.1, 57.0], [67.2, 57.0], [67.3, 58.0], [67.4, 58.0], [67.5, 58.0], [67.6, 58.0], [67.7, 58.0], [67.8, 58.0], [67.9, 58.0], [68.0, 58.0], [68.1, 59.0], [68.2, 59.0], [68.3, 59.0], [68.4, 59.0], [68.5, 59.0], [68.6, 59.0], [68.7, 59.0], [68.8, 60.0], [68.9, 60.0], [69.0, 60.0], [69.1, 60.0], [69.2, 60.0], [69.3, 60.0], [69.4, 60.0], [69.5, 60.0], [69.6, 61.0], [69.7, 61.0], [69.8, 61.0], [69.9, 61.0], [70.0, 61.0], [70.1, 61.0], [70.2, 61.0], [70.3, 62.0], [70.4, 62.0], [70.5, 62.0], [70.6, 62.0], [70.7, 62.0], [70.8, 62.0], [70.9, 62.0], [71.0, 63.0], [71.1, 63.0], [71.2, 63.0], [71.3, 63.0], [71.4, 63.0], [71.5, 63.0], [71.6, 63.0], [71.7, 63.0], [71.8, 64.0], [71.9, 64.0], [72.0, 64.0], [72.1, 64.0], [72.2, 64.0], [72.3, 64.0], [72.4, 64.0], [72.5, 65.0], [72.6, 65.0], [72.7, 65.0], [72.8, 65.0], [72.9, 65.0], [73.0, 65.0], [73.1, 65.0], [73.2, 66.0], [73.3, 66.0], [73.4, 66.0], [73.5, 66.0], [73.6, 66.0], [73.7, 66.0], [73.8, 67.0], [73.9, 67.0], [74.0, 67.0], [74.1, 67.0], [74.2, 67.0], [74.3, 67.0], [74.4, 67.0], [74.5, 68.0], [74.6, 68.0], [74.7, 68.0], [74.8, 68.0], [74.9, 68.0], [75.0, 68.0], [75.1, 69.0], [75.2, 69.0], [75.3, 69.0], [75.4, 69.0], [75.5, 69.0], [75.6, 69.0], [75.7, 70.0], [75.8, 70.0], [75.9, 70.0], [76.0, 70.0], [76.1, 70.0], [76.2, 70.0], [76.3, 71.0], [76.4, 71.0], [76.5, 71.0], [76.6, 71.0], [76.7, 71.0], [76.8, 72.0], [76.9, 72.0], [77.0, 72.0], [77.1, 72.0], [77.2, 72.0], [77.3, 72.0], [77.4, 73.0], [77.5, 73.0], [77.6, 73.0], [77.7, 73.0], [77.8, 73.0], [77.9, 74.0], [78.0, 74.0], [78.1, 74.0], [78.2, 74.0], [78.3, 74.0], [78.4, 75.0], [78.5, 75.0], [78.6, 75.0], [78.7, 75.0], [78.8, 75.0], [78.9, 76.0], [79.0, 76.0], [79.1, 76.0], [79.2, 76.0], [79.3, 76.0], [79.4, 77.0], [79.5, 77.0], [79.6, 77.0], [79.7, 77.0], [79.8, 77.0], [79.9, 78.0], [80.0, 78.0], [80.1, 78.0], [80.2, 78.0], [80.3, 78.0], [80.4, 79.0], [80.5, 79.0], [80.6, 79.0], [80.7, 79.0], [80.8, 79.0], [80.9, 80.0], [81.0, 80.0], [81.1, 80.0], [81.2, 80.0], [81.3, 81.0], [81.4, 81.0], [81.5, 81.0], [81.6, 81.0], [81.7, 81.0], [81.8, 82.0], [81.9, 82.0], [82.0, 82.0], [82.1, 82.0], [82.2, 83.0], [82.3, 83.0], [82.4, 83.0], [82.5, 83.0], [82.6, 84.0], [82.7, 84.0], [82.8, 84.0], [82.9, 84.0], [83.0, 85.0], [83.1, 85.0], [83.2, 85.0], [83.3, 85.0], [83.4, 86.0], [83.5, 86.0], [83.6, 86.0], [83.7, 87.0], [83.8, 87.0], [83.9, 87.0], [84.0, 87.0], [84.1, 88.0], [84.2, 88.0], [84.3, 88.0], [84.4, 89.0], [84.5, 89.0], [84.6, 89.0], [84.7, 89.0], [84.8, 90.0], [84.9, 90.0], [85.0, 90.0], [85.1, 91.0], [85.2, 91.0], [85.3, 91.0], [85.4, 92.0], [85.5, 92.0], [85.6, 92.0], [85.7, 93.0], [85.8, 93.0], [85.9, 93.0], [86.0, 94.0], [86.1, 94.0], [86.2, 94.0], [86.3, 95.0], [86.4, 95.0], [86.5, 95.0], [86.6, 96.0], [86.7, 96.0], [86.8, 96.0], [86.9, 97.0], [87.0, 97.0], [87.1, 97.0], [87.2, 98.0], [87.3, 98.0], [87.4, 98.0], [87.5, 99.0], [87.6, 99.0], [87.7, 100.0], [87.8, 100.0], [87.9, 100.0], [88.0, 101.0], [88.1, 101.0], [88.2, 101.0], [88.3, 102.0], [88.4, 102.0], [88.5, 103.0], [88.6, 103.0], [88.7, 104.0], [88.8, 104.0], [88.9, 104.0], [89.0, 105.0], [89.1, 105.0], [89.2, 106.0], [89.3, 106.0], [89.4, 107.0], [89.5, 107.0], [89.6, 108.0], [89.7, 108.0], [89.8, 109.0], [89.9, 109.0], [90.0, 109.0], [90.1, 110.0], [90.2, 110.0], [90.3, 111.0], [90.4, 111.0], [90.5, 112.0], [90.6, 112.0], [90.7, 113.0], [90.8, 113.0], [90.9, 114.0], [91.0, 115.0], [91.1, 115.0], [91.2, 116.0], [91.3, 116.0], [91.4, 117.0], [91.5, 117.0], [91.6, 118.0], [91.7, 119.0], [91.8, 119.0], [91.9, 120.0], [92.0, 120.0], [92.1, 121.0], [92.2, 122.0], [92.3, 122.0], [92.4, 123.0], [92.5, 124.0], [92.6, 124.0], [92.7, 125.0], [92.8, 126.0], [92.9, 126.0], [93.0, 127.0], [93.1, 128.0], [93.2, 129.0], [93.3, 129.0], [93.4, 130.0], [93.5, 131.0], [93.6, 132.0], [93.7, 133.0], [93.8, 134.0], [93.9, 134.0], [94.0, 135.0], [94.1, 136.0], [94.2, 137.0], [94.3, 138.0], [94.4, 139.0], [94.5, 140.0], [94.6, 141.0], [94.7, 142.0], [94.8, 143.0], [94.9, 144.0], [95.0, 146.0], [95.1, 147.0], [95.2, 148.0], [95.3, 149.0], [95.4, 150.0], [95.5, 151.0], [95.6, 153.0], [95.7, 154.0], [95.8, 155.0], [95.9, 157.0], [96.0, 158.0], [96.1, 160.0], [96.2, 161.0], [96.3, 163.0], [96.4, 164.0], [96.5, 166.0], [96.6, 168.0], [96.7, 170.0], [96.8, 172.0], [96.9, 174.0], [97.0, 176.0], [97.1, 178.0], [97.2, 181.0], [97.3, 183.0], [97.4, 185.0], [97.5, 188.0], [97.6, 190.0], [97.7, 193.0], [97.8, 196.0], [97.9, 199.0], [98.0, 203.0], [98.1, 206.0], [98.2, 210.0], [98.3, 214.0], [98.4, 219.0], [98.5, 223.0], [98.6, 229.0], [98.7, 234.0], [98.8, 240.0], [98.9, 247.0], [99.0, 255.0], [99.1, 263.0], [99.2, 273.0], [99.3, 284.0], [99.4, 297.0], [99.5, 315.0], [99.6, 334.0], [99.7, 366.0], [99.8, 406.0], [99.9, 484.0], [100.0, 1280.0]], "isOverall": false, "label": "POST /api/metrics", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 415465.0, "series": [{"data": [[0.0, 415465.0], [600.0, 119.0], [700.0, 59.0], [200.0, 7150.0], [800.0, 15.0], [900.0, 29.0], [1000.0, 5.0], [1100.0, 2.0], [300.0, 1775.0], [1200.0, 2.0], [100.0, 48532.0], [400.0, 563.0], [500.0, 210.0]], "isOverall": false, "label": "POST /api/metrics", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 439.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 473487.0, "series": [{"data": [[0.0, 473487.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 439.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 30.26938401048481, "minX": 1.76580774E12, "maxY": 100.0, "series": [{"data": [[1.7658078E12, 85.12604990118555], [1.76580798E12, 100.0], [1.76580792E12, 100.0], [1.76580804E12, 99.94713503173635], [1.76580774E12, 30.26938401048481], [1.76580786E12, 100.0]], "isOverall": false, "label": "Load Test Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76580804E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 3.7657657657657655, "minX": 1.0, "maxY": 101.20214669051884, "series": [{"data": [[2.0, 6.274853801169591], [3.0, 4.725373134328358], [4.0, 6.491525423728815], [5.0, 5.061946902654864], [6.0, 8.355721393034825], [7.0, 10.240875912408768], [8.0, 7.558484349258651], [9.0, 7.522431259044865], [10.0, 11.703406813627273], [11.0, 15.344262295081993], [12.0, 10.158959537572246], [13.0, 13.46193771626299], [14.0, 14.602189781021893], [15.0, 12.521067415730345], [16.0, 13.005449591280648], [17.0, 14.354285714285721], [18.0, 20.017208413001896], [19.0, 22.057312252964415], [20.0, 23.030534351145022], [21.0, 20.47342192691029], [22.0, 17.522727272727302], [23.0, 18.790502793296074], [24.0, 14.676891615541898], [25.0, 14.062675397567801], [26.0, 16.664488017429193], [27.0, 17.557714285714287], [28.0, 30.51473136915077], [29.0, 17.44654088050312], [30.0, 15.971656333038075], [31.0, 21.173165137614657], [32.0, 17.840909090909093], [33.0, 18.957341269841276], [34.0, 30.160636758321274], [35.0, 33.62363636363636], [36.0, 36.94947735191637], [37.0, 26.361803084223], [38.0, 26.504161712247335], [39.0, 28.1371359223301], [40.0, 48.446985446985444], [41.0, 26.561310782241012], [42.0, 22.68127853881277], [43.0, 22.224561403508734], [44.0, 31.83210784313728], [45.0, 29.396456256921383], [46.0, 24.2859633827376], [47.0, 25.41354723707663], [48.0, 26.87654320987658], [49.0, 23.14701257861633], [50.0, 23.833468067906235], [51.0, 26.316509837467898], [52.0, 36.54908675799085], [53.0, 40.03053435114501], [54.0, 44.409812409812375], [55.0, 36.25106382978723], [56.0, 37.39601769911506], [57.0, 33.85414585414585], [58.0, 32.72248353715902], [59.0, 28.614881439084208], [60.0, 36.41807909604518], [61.0, 63.51712328767113], [62.0, 32.575184880854565], [63.0, 34.442844284428446], [64.0, 62.54166666666666], [65.0, 37.72420443587279], [66.0, 29.53905053598772], [67.0, 33.7624584717608], [68.0, 41.75311203319498], [69.0, 37.72379216043756], [70.0, 36.065160729800155], [71.0, 33.969155844155836], [72.0, 34.60489795918361], [73.0, 45.41334661354588], [74.0, 32.17004341534005], [75.0, 34.824670287044206], [76.0, 48.007329842931966], [77.0, 39.63270777479892], [78.0, 73.73990306946682], [79.0, 40.449875724937854], [80.0, 45.567103935418785], [81.0, 45.92692307692311], [82.0, 36.38007117437723], [83.0, 38.53668261562992], [84.0, 52.14225053078553], [85.0, 38.24332344213647], [86.0, 44.292074799643736], [87.0, 42.72577996715935], [88.0, 42.52240000000002], [89.0, 46.033183856502255], [90.0, 56.48712667353238], [91.0, 50.605970149253714], [92.0, 47.600405679513244], [93.0, 70.35419274092611], [94.0, 71.58800521512396], [95.0, 63.62156215621564], [96.0, 59.84228187919464], [97.0, 101.20214669051884], [98.0, 65.61279069767441], [99.0, 82.23007712082263], [100.0, 61.051248636041905], [1.0, 3.7657657657657655]], "isOverall": false, "label": "POST /api/metrics", "isController": false}, {"data": [[91.83953191004565, 56.00599249671996]], "isOverall": false, "label": "POST /api/metrics-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 149118.9, "minX": 1.76580774E12, "maxY": 493311.86666666664, "series": [{"data": [[1.7658078E12, 353908.51666666666], [1.76580798E12, 493311.86666666664], [1.76580792E12, 418417.2166666667], [1.76580804E12, 251348.65], [1.76580774E12, 166755.45], [1.76580786E12, 387767.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7658078E12, 316461.6], [1.76580798E12, 441167.93333333335], [1.76580792E12, 374178.15], [1.76580804E12, 224773.55], [1.76580774E12, 149118.9], [1.76580786E12, 346776.01666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76580804E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 20.41035386631703, "minX": 1.76580774E12, "maxY": 65.69013052593675, "series": [{"data": [[1.7658078E12, 64.51752717391302], [1.76580798E12, 52.61263799549938], [1.76580792E12, 60.969110073437925], [1.76580804E12, 51.09533084079624], [1.76580774E12, 20.41035386631703], [1.76580786E12, 65.69013052593675]], "isOverall": false, "label": "POST /api/metrics", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76580804E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 19.991323722149406, "minX": 1.76580774E12, "maxY": 65.01501386415276, "series": [{"data": [[1.7658078E12, 63.76032608695633], [1.76580798E12, 51.91129303776144], [1.76580792E12, 60.27634836566469], [1.76580804E12, 50.37073297974102], [1.76580774E12, 19.991323722149406], [1.76580786E12, 65.01501386415276]], "isOverall": false, "label": "POST /api/metrics", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76580804E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.004190939918267974, "minX": 1.76580774E12, "maxY": 0.007994757536042018, "series": [{"data": [[1.7658078E12, 0.004767786561264857], [1.76580798E12, 0.004226250598054385], [1.76580792E12, 0.004679975346558395], [1.76580804E12, 0.004190939918267974], [1.76580774E12, 0.007994757536042018], [1.76580786E12, 0.004610112942131271]], "isOverall": false, "label": "POST /api/metrics", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76580804E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 1.0, "minX": 1.76580774E12, "maxY": 1280.0, "series": [{"data": [[1.7658078E12, 1220.0], [1.76580798E12, 624.0], [1.76580792E12, 564.0], [1.76580804E12, 464.0], [1.76580774E12, 185.0], [1.76580786E12, 1280.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7658078E12, 261.0], [1.76580798E12, 94.0], [1.76580792E12, 137.0], [1.76580804E12, 97.0], [1.76580774E12, 44.0], [1.76580786E12, 111.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7658078E12, 590.0], [1.76580798E12, 212.9900000000016], [1.76580792E12, 260.9900000000016], [1.76580804E12, 194.9900000000016], [1.76580774E12, 82.0], [1.76580786E12, 246.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7658078E12, 344.0], [1.76580798E12, 124.0], [1.76580792E12, 172.0], [1.76580804E12, 125.0], [1.76580774E12, 56.0], [1.76580786E12, 148.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7658078E12, 2.0], [1.76580798E12, 3.0], [1.76580792E12, 2.0], [1.76580804E12, 4.0], [1.76580774E12, 1.0], [1.76580786E12, 4.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7658078E12, 75.0], [1.76580798E12, 37.0], [1.76580792E12, 62.0], [1.76580804E12, 41.0], [1.76580774E12, 22.0], [1.76580786E12, 49.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76580804E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 3.0, "minX": 96.0, "maxY": 187.0, "series": [{"data": [[96.0, 3.0], [303.0, 3.0], [419.0, 178.0], [493.0, 124.0], [531.0, 187.0], [552.0, 108.0], [592.0, 95.5], [637.0, 144.0], [641.0, 4.0], [663.0, 110.0], [693.0, 12.0], [682.0, 97.5], [689.0, 113.0], [686.0, 103.0], [731.0, 72.0], [753.0, 7.0], [742.0, 123.5], [754.0, 97.0], [765.0, 82.0], [743.0, 99.0], [779.0, 108.0], [819.0, 20.0], [812.0, 65.0], [805.0, 80.0], [854.0, 80.5], [862.0, 66.0], [837.0, 88.0], [876.0, 5.0], [886.0, 13.0], [881.0, 19.0], [892.0, 65.0], [877.0, 67.0], [871.0, 64.0], [882.0, 104.0], [875.0, 96.0], [900.0, 29.0], [923.0, 73.0], [896.0, 44.0], [909.0, 97.0], [987.0, 79.0], [976.0, 62.0], [968.0, 81.0], [988.0, 74.0], [1013.0, 61.0], [1004.0, 56.0], [1014.0, 66.0], [1082.0, 14.0], [1085.0, 9.0], [1051.0, 32.0], [1071.0, 66.0], [1080.0, 66.0], [1035.0, 84.0], [1028.0, 68.0], [1031.0, 77.0], [1076.0, 77.0], [1099.0, 54.0], [1108.0, 7.0], [1137.0, 41.0], [1088.0, 48.0], [1091.0, 75.0], [1111.0, 69.0], [1139.0, 87.0], [1089.0, 55.0], [1142.0, 77.0], [1198.0, 35.0], [1164.0, 48.0], [1173.0, 68.0], [1171.0, 56.0], [1202.0, 73.0], [1165.0, 63.0], [1184.0, 56.0], [1212.0, 35.0], [1277.0, 67.0], [1263.0, 16.0], [1278.0, 18.0], [1262.0, 60.0], [1242.0, 72.0], [1241.0, 61.0], [1235.0, 57.0], [1243.0, 70.0], [1230.0, 72.0], [1268.0, 64.0], [1228.0, 73.0], [1312.0, 14.0], [1286.0, 28.0], [1308.0, 35.0], [1288.0, 43.0], [1340.0, 51.0], [1298.0, 64.0], [1282.0, 64.0], [1327.0, 63.0], [1359.0, 56.0], [1388.0, 22.0], [1365.0, 33.0], [1374.0, 62.5], [1345.0, 58.0], [1389.0, 55.0], [1347.0, 54.0], [1377.0, 55.0], [1349.0, 46.0], [1355.0, 61.0], [1406.0, 61.0], [1393.0, 57.0], [1402.0, 57.0], [1398.0, 65.0], [1451.0, 17.0], [1446.0, 63.5], [1427.0, 53.0], [1467.0, 60.0], [1438.0, 57.0], [1454.0, 62.0], [1444.0, 54.0], [1535.0, 41.0], [1510.0, 14.0], [1481.0, 22.0], [1483.0, 37.0], [1479.0, 54.0], [1480.0, 62.0], [1499.0, 53.0], [1529.0, 53.0], [1509.0, 56.0], [1584.0, 50.0], [1586.0, 52.0], [1560.0, 49.0], [1563.0, 58.0], [1544.0, 48.0], [1577.0, 54.0], [1575.0, 55.0], [1591.0, 51.0], [1554.0, 52.0], [1578.0, 49.0], [1562.0, 54.0], [1605.0, 47.0], [1655.0, 29.0], [1622.0, 32.0], [1639.0, 54.0], [1621.0, 44.0], [1643.0, 45.0], [1603.0, 47.0], [1629.0, 51.0], [1616.0, 54.0], [1662.0, 44.0], [1657.0, 43.0], [1713.0, 14.0], [1682.0, 15.0], [1701.0, 17.0], [1727.0, 24.0], [1714.0, 43.0], [1715.0, 39.0], [1723.0, 47.0], [1712.0, 40.0], [1694.0, 51.0], [1707.0, 44.0], [1711.0, 48.0], [1777.0, 49.0], [1763.0, 47.0], [1761.0, 32.0], [1768.0, 33.0], [1773.0, 38.0], [1738.0, 41.0], [1735.0, 45.0], [1736.0, 48.0], [1731.0, 49.0], [1760.0, 45.0], [1744.0, 46.0], [1745.0, 46.0], [1785.0, 41.0], [1800.0, 23.0], [1809.0, 30.0], [1846.0, 32.0], [1847.0, 40.0], [1855.0, 35.0], [1798.0, 42.0], [1819.0, 44.0], [1813.0, 36.0], [1811.0, 38.0], [1851.0, 44.0], [1834.0, 43.0], [1838.0, 39.0], [1836.0, 43.0], [1806.0, 47.0], [1918.0, 46.0], [1898.0, 43.0], [1903.0, 47.0], [1888.0, 38.0], [1891.0, 44.0], [1861.0, 48.0], [1882.0, 36.0], [1908.0, 43.0], [1900.0, 36.0], [1878.0, 44.0], [1915.0, 41.0], [1911.0, 42.0], [1872.0, 43.0], [1926.0, 40.0], [1982.0, 24.0], [1923.0, 20.0], [1960.0, 31.0], [1963.0, 36.0], [1966.0, 37.0], [1940.0, 32.0], [1959.0, 39.0], [1977.0, 45.0], [1929.0, 43.0], [1933.0, 29.0], [1956.0, 36.0], [1955.0, 42.0], [1952.0, 41.0], [1924.0, 42.0], [2044.0, 39.0], [2033.0, 40.0], [2016.0, 36.0], [2019.0, 38.0], [2018.0, 38.0], [2040.0, 40.0], [2043.0, 39.0], [2010.0, 45.0], [2011.0, 41.0], [2000.0, 32.0], [2012.0, 36.0], [2021.0, 44.0], [2025.0, 39.0], [2023.0, 36.0], [2027.0, 41.0], [2030.0, 40.0], [2034.0, 39.0], [2013.0, 39.0], [1985.0, 35.0], [1999.0, 39.0], [2062.0, 25.0], [2087.0, 27.0], [2089.0, 40.0], [2102.0, 30.0], [2100.0, 40.0], [2094.0, 40.0], [2095.0, 38.0], [2068.0, 34.0], [2065.0, 36.0], [2056.0, 31.0], [2104.0, 33.0], [2060.0, 42.5], [2110.0, 39.0], [2126.0, 33.0], [2166.0, 35.0], [2169.0, 34.0], [2113.0, 40.0], [2170.0, 35.0], [2139.0, 38.0], [2132.0, 38.0], [2136.0, 38.0], [2156.0, 35.0], [2149.0, 35.0], [2076.0, 38.5], [2071.0, 36.0], [2187.0, 37.0], [2177.0, 28.0], [2234.0, 29.0], [2183.0, 38.0], [2262.0, 31.0], [2255.0, 35.0], [2200.0, 34.0], [2254.0, 36.0], [2226.0, 36.0], [2217.0, 35.0], [2227.0, 34.0], [2192.0, 34.0], [2189.0, 38.0], [2211.0, 36.0], [2195.0, 32.0], [2212.0, 37.0], [2419.0, 31.0], [2411.0, 37.0], [2357.0, 37.0], [2340.0, 35.0], [2554.0, 36.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 2554.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 3.0, "minX": 96.0, "maxY": 183.0, "series": [{"data": [[96.0, 3.0], [303.0, 3.0], [419.0, 177.0], [493.0, 124.0], [531.0, 183.0], [552.0, 107.5], [592.0, 93.0], [637.0, 144.0], [641.0, 4.0], [663.0, 106.0], [693.0, 12.0], [682.0, 97.0], [689.0, 111.0], [686.0, 103.0], [731.0, 71.0], [753.0, 7.0], [742.0, 122.5], [754.0, 95.5], [765.0, 80.0], [743.0, 98.0], [779.0, 106.0], [819.0, 20.0], [812.0, 64.0], [805.0, 79.0], [854.0, 77.5], [862.0, 66.0], [837.0, 87.0], [876.0, 5.0], [886.0, 13.0], [881.0, 18.0], [892.0, 65.0], [877.0, 65.0], [871.0, 62.0], [882.0, 103.0], [875.0, 96.0], [900.0, 28.0], [923.0, 72.0], [896.0, 42.0], [909.0, 96.0], [987.0, 79.0], [976.0, 61.0], [968.0, 81.0], [988.0, 73.0], [1013.0, 60.0], [1004.0, 55.0], [1014.0, 65.5], [1082.0, 14.0], [1085.0, 9.0], [1051.0, 31.0], [1071.0, 65.0], [1080.0, 65.0], [1035.0, 83.0], [1028.0, 67.0], [1031.0, 75.0], [1076.0, 76.0], [1099.0, 54.0], [1108.0, 7.0], [1137.0, 40.0], [1088.0, 47.0], [1091.0, 74.0], [1111.0, 68.0], [1139.0, 86.0], [1089.0, 54.0], [1142.0, 76.0], [1198.0, 34.0], [1164.0, 47.0], [1173.0, 67.0], [1171.0, 55.0], [1202.0, 72.5], [1165.0, 62.0], [1184.0, 55.0], [1212.0, 34.0], [1277.0, 66.0], [1263.0, 15.0], [1278.0, 17.0], [1262.0, 60.0], [1242.0, 71.5], [1241.0, 60.0], [1235.0, 55.0], [1243.0, 69.0], [1230.0, 72.0], [1268.0, 64.0], [1228.0, 73.0], [1312.0, 14.0], [1286.0, 27.0], [1308.0, 35.0], [1288.0, 42.0], [1340.0, 49.0], [1298.0, 63.0], [1282.0, 63.0], [1327.0, 62.0], [1359.0, 55.5], [1388.0, 22.0], [1365.0, 33.0], [1374.0, 62.0], [1345.0, 56.0], [1389.0, 54.0], [1347.0, 54.0], [1377.0, 54.0], [1349.0, 45.0], [1355.0, 60.0], [1406.0, 60.0], [1393.0, 56.0], [1402.0, 56.5], [1398.0, 64.5], [1451.0, 16.0], [1446.0, 63.0], [1427.0, 52.0], [1467.0, 60.0], [1438.0, 56.0], [1454.0, 61.0], [1444.0, 54.0], [1535.0, 40.0], [1510.0, 13.0], [1481.0, 21.0], [1483.0, 37.0], [1479.0, 54.0], [1480.0, 61.0], [1499.0, 52.0], [1529.0, 51.0], [1509.0, 56.0], [1584.0, 49.0], [1586.0, 51.0], [1560.0, 49.0], [1563.0, 57.0], [1544.0, 47.0], [1577.0, 53.0], [1575.0, 54.0], [1591.0, 50.0], [1554.0, 51.0], [1578.0, 48.0], [1562.0, 53.0], [1605.0, 46.0], [1655.0, 29.0], [1622.0, 31.0], [1639.0, 54.0], [1621.0, 43.0], [1643.0, 44.0], [1603.0, 45.0], [1629.0, 51.0], [1616.0, 53.0], [1662.0, 44.0], [1657.0, 42.0], [1713.0, 13.0], [1682.0, 15.0], [1701.0, 17.0], [1727.0, 23.0], [1714.0, 43.0], [1715.0, 38.0], [1723.0, 46.0], [1712.0, 38.0], [1694.0, 50.0], [1707.0, 43.0], [1711.0, 48.0], [1777.0, 48.0], [1763.0, 47.0], [1761.0, 32.0], [1768.0, 32.0], [1773.0, 38.0], [1738.0, 40.0], [1735.0, 45.0], [1736.0, 47.0], [1731.0, 48.0], [1760.0, 44.0], [1744.0, 46.0], [1745.0, 46.0], [1785.0, 40.0], [1800.0, 23.0], [1809.0, 29.0], [1846.0, 32.0], [1847.0, 39.0], [1855.0, 35.0], [1798.0, 41.0], [1819.0, 43.0], [1813.0, 35.0], [1811.0, 38.0], [1851.0, 44.0], [1834.0, 42.0], [1838.0, 37.0], [1836.0, 42.5], [1806.0, 47.0], [1918.0, 45.0], [1898.0, 41.0], [1903.0, 46.0], [1888.0, 37.0], [1891.0, 43.0], [1861.0, 47.0], [1882.0, 35.0], [1908.0, 43.0], [1900.0, 35.0], [1878.0, 43.0], [1915.0, 40.0], [1911.0, 42.0], [1872.0, 42.0], [1926.0, 39.0], [1982.0, 24.0], [1923.0, 20.0], [1960.0, 31.0], [1963.0, 36.0], [1966.0, 36.5], [1940.0, 31.0], [1959.0, 38.0], [1977.0, 44.0], [1929.0, 42.0], [1933.0, 29.0], [1956.0, 35.0], [1955.0, 40.0], [1952.0, 40.0], [1924.0, 41.0], [2044.0, 38.0], [2033.0, 39.0], [2016.0, 36.0], [2019.0, 38.0], [2018.0, 37.5], [2040.0, 40.0], [2043.0, 38.0], [2010.0, 45.0], [2011.0, 41.0], [2000.0, 31.0], [2012.0, 36.0], [2021.0, 43.0], [2025.0, 38.0], [2023.0, 35.0], [2027.0, 40.0], [2030.0, 39.0], [2034.0, 38.0], [2013.0, 38.0], [1985.0, 34.0], [1999.0, 37.0], [2062.0, 25.0], [2087.0, 26.0], [2089.0, 39.0], [2102.0, 30.0], [2100.0, 40.0], [2094.0, 39.0], [2095.0, 37.0], [2068.0, 34.0], [2065.0, 34.0], [2056.0, 31.0], [2104.0, 32.0], [2060.0, 42.0], [2110.0, 38.0], [2126.0, 33.0], [2166.0, 35.0], [2169.0, 33.0], [2113.0, 40.0], [2170.0, 35.0], [2139.0, 37.0], [2132.0, 38.0], [2136.0, 37.0], [2156.0, 35.0], [2149.0, 35.0], [2076.0, 38.0], [2071.0, 36.0], [2187.0, 36.0], [2177.0, 27.0], [2234.0, 29.0], [2183.0, 38.0], [2262.0, 30.0], [2255.0, 33.0], [2200.0, 33.0], [2254.0, 36.0], [2226.0, 36.0], [2217.0, 33.0], [2227.0, 34.0], [2192.0, 34.0], [2189.0, 38.0], [2211.0, 35.0], [2195.0, 32.0], [2212.0, 36.0], [2419.0, 31.0], [2411.0, 36.0], [2357.0, 36.0], [2340.0, 34.0], [2554.0, 35.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 2554.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 636.6666666666666, "minX": 1.76580774E12, "maxY": 1881.1, "series": [{"data": [[1.7658078E12, 1350.1666666666667], [1.76580798E12, 1881.1], [1.76580792E12, 1595.45], [1.76580804E12, 956.75], [1.76580774E12, 636.6666666666666], [1.76580786E12, 1478.6333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76580804E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 635.8333333333334, "minX": 1.76580774E12, "maxY": 1881.1, "series": [{"data": [[1.7658078E12, 1349.3333333333333], [1.76580798E12, 1881.1], [1.76580792E12, 1595.45], [1.76580804E12, 958.4166666666666], [1.76580774E12, 635.8333333333334], [1.76580786E12, 1478.6333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76580804E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 635.8333333333334, "minX": 1.76580774E12, "maxY": 1881.1, "series": [{"data": [[1.7658078E12, 1349.3333333333333], [1.76580798E12, 1881.1], [1.76580792E12, 1595.45], [1.76580804E12, 958.4166666666666], [1.76580774E12, 635.8333333333334], [1.76580786E12, 1478.6333333333334]], "isOverall": false, "label": "POST /api/metrics-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76580804E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 635.8333333333334, "minX": 1.76580774E12, "maxY": 1881.1, "series": [{"data": [[1.7658078E12, 1349.3333333333333], [1.76580798E12, 1881.1], [1.76580792E12, 1595.45], [1.76580804E12, 958.4166666666666], [1.76580774E12, 635.8333333333334], [1.76580786E12, 1478.6333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76580804E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

