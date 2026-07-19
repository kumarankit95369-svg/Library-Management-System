var app = angular.module("myApp", []);

app.controller("mainController", function ($scope) {

    // Jab page open ho, Dashboard dikhna chahiye
    $scope.page = "dashboard";

    $scope.book = {};

    $scope.books = JSON.parse(localStorage.getItem("books")) || [];
    $scope.editIndex = -1;

    $scope.student = {};
    $scope.studentEditIndex = -1;

    $scope.students = JSON.parse(localStorage.getItem("students")) || [];

    $scope.studentEditIndex = -1;
    $scope.issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];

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

        localStorage.setItem("books", JSON.stringify($scope.books));


    };
    $scope.addStudent = function () {

        $scope.students.push(angular.copy($scope.student));

        localStorage.setItem("students", JSON.stringify($scope.students));

        $scope.student = {};
        $scope.issue = {};

    }
    $scope.deleteStudent = function (index) {

        $scope.students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify($scope.students));

    }
    $scope.editStudent = function (index) {

        $scope.student = angular.copy($scope.students[index]);

        $scope.studentEditIndex = index;

    }
    $scope.updateStudent = function () {

        $scope.students[$scope.studentEditIndex] = angular.copy($scope.student);

        localStorage.setItem("students", JSON.stringify($scope.students));

        $scope.student = {};

        $scope.studentEditIndex = -1;

    }
    $scope.issueBook = function () {

        $scope.issuedBooks.push({
            book: angular.copy($scope.issue.book),
            student: angular.copy($scope.issue.student),
            issueDate: $scope.issue.issueDate,
            returnDate: $scope.issue.returnDate,
            status: "Issued"
        });

        localStorage.setItem("issuedBooks", JSON.stringify($scope.issuedBooks));

        $scope.issue = {};

    };
    $scope.returnBook = function (index) {

        $scope.issuedBooks[index].status = "Returned";

        localStorage.setItem("issuedBooks", JSON.stringify($scope.issuedBooks));

    }
    $scope.getIssuedCount = function () {

        var count = 0;

        for (var i = 0; i < $scope.issuedBooks.length; i++) {

            if ($scope.issuedBooks[i].status == "Issued") {

                count++;

            }

        }

        return count;

    }
    $scope.getReturnedCount = function(){

    var count = 0;

    for(var i=0;i<$scope.issuedBooks.length;i++){

        if($scope.issuedBooks[i].status=="Returned"){

            count++;

        }

    }

    return count;

}

});