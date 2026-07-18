var app = angular.module("myApp", []);

app.controller("mainController", function ($scope) {

    // Jab page open ho, Dashboard dikhna chahiye
    $scope.page = "dashboard";
    $scope.book = {};

    $scope.books = JSON.parse(localStorage.getItem("books")) || [];
    $scope.editIndex = -1;

    $scope.addBook = function () {

        $scope.books.push({
            id: $scope.book.id,
            name: $scope.book.name,
            author: $scope.book.author,
            category: $scope.book.category,
            quantity: $scope.book.quantity,
            year: $scope.book.year,
            shelf: $scope.book.shelf
        });
        localStorage.setItem("books", JSON.stringify($scope.books));

        $scope.book = {};

    };
    $scope.deleteBook = function (index) {
        $scope.books.splice(index, 1);
        $scope.deleteBook = function (index) {

            $scope.books.splice(index, 1);

            localStorage.setItem("books", JSON.stringify($scope.books));

        }
    };
    $scope.editBook = function (index) {

        $scope.book = angular.copy($scope.books[index]);

        $scope.editIndex = index;

    };
    $scope.updateBook = function () {

        $scope.books[$scope.editIndex] = angular.copy($scope.book);

        $scope.book = {};

        $scope.editIndex = -1;

        $scope.updateBook = function () {

            $scope.books[$scope.editIndex] = angular.copy($scope.book);

            localStorage.setItem("books", JSON.stringify($scope.books));

            $scope.book = {};

            $scope.editIndex = -1;

        }

    };

});