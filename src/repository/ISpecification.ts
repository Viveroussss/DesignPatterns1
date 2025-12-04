export interface ISpecification<T> {
  isSatisfiedBy(item: T): boolean;
}

export class AndSpecification<T> implements ISpecification<T> {
  private readonly spec1: ISpecification<T>;

  private readonly spec2: ISpecification<T>;

  constructor(spec1: ISpecification<T>, spec2: ISpecification<T>) {
    this.spec1 = spec1;
    this.spec2 = spec2;
  }

  isSatisfiedBy(item: T): boolean {
    return this.spec1.isSatisfiedBy(item) && this.spec2.isSatisfiedBy(item);
  }
}

export class OrSpecification<T> implements ISpecification<T> {
  private readonly spec1: ISpecification<T>;

  private readonly spec2: ISpecification<T>;

  constructor(spec1: ISpecification<T>, spec2: ISpecification<T>) {
    this.spec1 = spec1;
    this.spec2 = spec2;
  }

  isSatisfiedBy(item: T): boolean {
    return this.spec1.isSatisfiedBy(item) || this.spec2.isSatisfiedBy(item);
  }
}

export class NotSpecification<T> implements ISpecification<T> {
  private readonly spec: ISpecification<T>;

  constructor(spec: ISpecification<T>) {
    this.spec = spec;
  }

  isSatisfiedBy(item: T): boolean {
    return !this.spec.isSatisfiedBy(item);
  }
}

