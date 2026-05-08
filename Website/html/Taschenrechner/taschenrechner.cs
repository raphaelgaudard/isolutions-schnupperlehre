Console.WriteLine("Willkommen beim Taschenrechner");
Console.WriteLine("Tippe schrittweise eine Rechnung");

double x = Convert.ToDouble(Console.ReadLine()); // first number
string input = Console.ReadLine();               // operator
double y = Convert.ToDouble(Console.ReadLine()); // second number

switch(input)
{
    case "+":
        Console.WriteLine(x + y);
        break;

    case "-":
        Console.WriteLine(x - y);
        break;

    case "*":
        Console.WriteLine(x * y);
        break;

    case "/":
        Console.WriteLine(x / y);
        break;

    default:
        Console.WriteLine("Wrong operator");
        break;
}

Console.Readkey();
